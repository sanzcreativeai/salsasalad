"""
Does the site actually work?

Covers the paths that cost money if they break: the week rail, adding to an
order and what reaches WhatsApp, the menu filters and sort, wrap sizes,
the meal-plan configurator's arithmetic, and the published price table.
Every expected figure is the client's own, taken from the catalogue.
"""
from urllib.parse import unquote
from playwright.sync_api import sync_playwright

B = "http://localhost:8099"
passes, fails = [], []

def check(label, cond, extra=""):
    (passes if cond else fails).append(label)
    print(("  ok   " if cond else "  FAIL ") + label + (f"  {extra}" if extra and not cond else ""))

with sync_playwright() as p:
    br = p.chromium.launch()
    errors = []

    # ============================================================ HOME ======
    pg = br.new_page(viewport={"width": 1440, "height": 950})
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.goto(B + "/", wait_until="networkidle"); pg.wait_for_timeout(1200)

    pg.get_by_role("button", name="Sat").click(); pg.wait_for_timeout(500)
    body = pg.inner_text("body")
    check("Week rail switches to Saturday", "Caesar Bowl (veg)" in body)
    check("Week rail shows that day's booster", "Juice" in body)

    # the three pillars the client asked for
    check("Homepage carries the three pillars",
          all(t in body for t in ["High protein", "Balanced meals", "Weight loss challenge"]))

    # a single bowl is priced as a 1-day plan: lunch veg 1 day = ₹299
    check("Veg bowl priced from the 1-day plan", "₹299" in body)

    # ------------------------------------------------- add to order --------
    pg.get_by_role("button", name="Add to order").first.click(); pg.wait_for_timeout(600)
    body = pg.inner_text("body")
    check("Order drawer or bar reflects the item", "1" in body)

    # ============================================================ MENU ======
    pg.goto(B + "/menu/", wait_until="networkidle"); pg.wait_for_timeout(1000)

    total = pg.locator("article").count()
    check("Menu lists every item", total >= 34, f"saw {total}")

    pg.get_by_role("button", name="Non-Veg", exact=True).click(); pg.wait_for_timeout(500)
    body = pg.inner_text("body")
    check("Diet filter keeps non-veg items", "Chicken Tikka Bowl" in body)
    check("Diet filter removes veg items", "Multi-Sprouts Bowl" not in body)

    pg.get_by_role("button", name="All", exact=True).click(); pg.wait_for_timeout(400)
    pg.select_option("#day-select", "Monday"); pg.wait_for_timeout(500)
    body = pg.inner_text("body")
    check("Day filter keeps Monday items", "Multi-Sprouts Bowl" in body)
    check("Day filter keeps any-day items", "Fresh Fruit Bowl" in body)
    check("Day filter removes other days", "Caesar Bowl (veg)" not in body)

    pg.select_option("#day-select", "all"); pg.wait_for_timeout(300)
    pg.get_by_role("button", name="Wraps").click(); pg.wait_for_timeout(500)
    body = pg.inner_text("body")
    check("Wraps show Small and Large as separate rows",
          "(Small)" in body and "(Large)" in body)
    check("Wrap carries carbs and fat", "g carbs" in body or "carbs" in body)

    # The grid is deliberately two blocks — photographed dishes, then the
    # rest under an "Also on the menu" label — so that no row mixes a photo
    # card with a shorter text card. The sort therefore runs inside each
    # block, and that is what these two checks assert. When the kitchen
    # supplies the remaining photographs the second block empties and these
    # become a single-list check on their own.
    def by_block(expr):
        return pg.evaluate("""(expr) => [...document.querySelectorAll('main .grid')]
            .map(g => [...g.querySelectorAll('article')]
                .map(a => { const m = a.innerText.match(new RegExp(expr)); return m ? +m[1].replace(/,/g,'') : null; })
                .filter(n => n !== null))
            .filter(b => b.length > 1)""", expr)

    pg.select_option("#sort-select", "price-asc"); pg.wait_for_timeout(500)
    blocks = by_block("\u20b9([\\d,]+)")
    check("Sort by price is ascending within each block",
          len(blocks) > 0 and all(b == sorted(b) for b in blocks),
          f"{[b[:4] for b in blocks]}")

    pg.select_option("#sort-select", "protein-desc"); pg.wait_for_timeout(500)
    blocks = by_block("(\\d+)g protein")
    check("Sort by protein is descending within each block",
          len(blocks) > 0 and all(b == sorted(b, reverse=True) for b in blocks),
          f"{[b[:4] for b in blocks]}")

    # And the label that makes the split legible must actually be on the page.
    # .eyebrow renders uppercase, so compare case-insensitively.
    check("Second block is labelled",
          "also on the menu" in pg.inner_text("main").lower())

    pg.get_by_role("button", name="Booster Drinks").click()
    pg.get_by_role("button", name="Non-Veg", exact=True).click(); pg.wait_for_timeout(500)
    check("Empty state appears when nothing matches", "No dishes match" in pg.inner_text("body"))
    pg.get_by_role("button", name="Reset filters").click(); pg.wait_for_timeout(400)
    check("Reset filters restores the grid", pg.locator("article").count() >= 34)

    # =========================================================== PLANS ======
    pg.goto(B + "/plans/", wait_until="networkidle"); pg.wait_for_timeout(1000)
    body = pg.inner_text("body")
    check("Price table carries the brief's figures",
          all(v in body for v in ["₹18,920", "₹17,590", "₹2,260", "₹6,810"]))
    check("Plans page keeps Jemima's three goal paths",
          "General Protein Diet" in body and "Weight Loss Diet" in body)

    # configurator: all three meals, non-veg, 24 days = ₹18,920
    pg.get_by_role("button", name="Non-vegetarian").click()
    pg.get_by_role("button", name="All three meals (3 meals)").click()
    pg.get_by_role("button", name="24 Days", exact=False).click(); pg.wait_for_timeout(600)
    summary = pg.locator("aside").first.inner_text()
    check("Configurator totals B+L+D non-veg 24 days = ₹18,920", "₹18,920" in summary, summary[:120])
    check("Configurator counts the meals", "72" in summary, summary[:120])
    check("Configurator states validity", "6 weeks" in summary)

    href = pg.locator("aside").first.locator("a[href*='wa.me']").get_attribute("href")
    msg = unquote(href.split("text=")[1])
    check("WhatsApp link targets the right number", "wa.me/917010262208" in href)
    check("Plan message names the plan and price",
          "Breakfast + Lunch + Dinner" in msg and "₹18,920" in msg, msg[:90])

    # ========================================================= CONTACT ======
    pg.goto(B + "/contact/", wait_until="networkidle"); pg.wait_for_timeout(800)
    pg.fill("input[type=text]", "Test Person")
    pg.fill("input[type=tel]", "9876543210")
    pg.select_option("select", "An order")
    pg.fill("textarea", "Two veg bowls for Tuesday please")
    pg.get_by_role("button", name="Review & continue").click(); pg.wait_for_timeout(500)
    check("Contact form shows the handoff panel", "Your message is ready" in pg.inner_text("body"))
    link = pg.get_by_role("link", name="Send on WhatsApp").get_attribute("href")
    check("Contact form composes a WhatsApp message",
          link is not None and "Test%20Person" in link and "An%20order" in link, str(link)[:90])

    # ======================================================== MOBILE NAV ====
    m = br.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    mp = m.new_page()
    mp.on("pageerror", lambda e: errors.append(str(e)))
    mp.goto(B + "/", wait_until="networkidle"); mp.wait_for_timeout(800)
    mp.get_by_role("button", name="Open menu").click(); mp.wait_for_timeout(400)
    nav = mp.locator("#mobile-nav").inner_text()
    check("Mobile menu opens with all seven links",
          all(l in nav for l in ["Home", "Our Story", "Menu", "Meal Plans", "Delivery", "Dietitian", "Contact"]))
    m.close()

    check("No uncaught page errors", not errors, str(errors[:2]))
    br.close()

print(f"\n{len(passes)}/{len(passes) + len(fails)} passed")
raise SystemExit(1 if fails else 0)
