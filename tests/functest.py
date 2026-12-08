from playwright.sync_api import sync_playwright, expect

BASE="http://localhost:8099"
results=[]
def check(name, cond, detail=""):
    results.append((("PASS" if cond else "FAIL"), name, detail))

with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={"width":1440,"height":950}, reduced_motion="reduce")
    pg=ctx.new_page()
    errors=[]
    pg.on("pageerror", lambda e: errors.append(str(e)))

    # ---------------------------------------------------------- 1. week rail
    pg.goto(f"{BASE}/", wait_until="networkidle")
    pg.get_by_role("tab", name="Saturday").click()
    pg.wait_for_timeout(350)
    body=pg.inner_text("body")
    check("Week rail switches to Saturday", "Caesar Bowl (veg)" in body and "Roasted Chicken Bowl" in body)
    check("Week rail shows Saturday booster", "Watermelon Mint Lemon Juice" in body)

    # The back-link only exists when the shown day ISN'T today, so pick a day
    # that cannot be today. Asserting it after clicking Saturday failed every
    # Saturday — the test was wrong, not the site.
    from datetime import datetime, timezone, timedelta
    _ist = datetime.now(timezone.utc) + timedelta(hours=5, minutes=30)
    _today = "Monday" if _ist.strftime("%A") == "Sunday" else _ist.strftime("%A")
    _other = next(d for d in ["Tuesday","Wednesday","Thursday","Friday","Saturday","Monday"]
                  if d != _today)
    pg.get_by_role("tab", name=_other).click()
    pg.wait_for_timeout(350)
    check(f"Back-to-today link appears (viewing {_other}, today is {_today})",
          "Back to today" in pg.inner_text("body"))

    # ------------------------------------------------- 2. nutrition toggle
    pg.get_by_role("tab", name="Veg", exact=True).click()
    pg.wait_for_timeout(300)
    check("Nutrition chart switches to veg bowls", "Multi-Sprouts Bowl" in pg.inner_text("figure:has-text('Protein across the week')"))

    # ------------------------------------------------------ 3. menu: add item
    pg.goto(f"{BASE}/menu/", wait_until="networkidle")
    row=pg.locator("article").filter(has_text="Multi-Sprouts Bowl").first
    check("Veg bowl priced from the 1-day plan", "₹299" in row.inner_text(), row.inner_text()[:80])
    row.get_by_role("button", name="Add", exact=True).click()
    pg.wait_for_timeout(300)
    check("Floating order button appears", pg.locator("button:has-text('Review order')").count()==1)

    pg.locator("button:has-text('Review order')").click()
    pg.wait_for_timeout(500)
    ta=pg.locator("#order-message")
    msg=ta.input_value()
    check("Order message names the item", "Multi-Sprouts Bowl" in msg, msg[:70])
    check("Order message carries the day", "Monday" in msg)
    check("Order message totals correctly", "₹299" in msg)
    href=pg.locator("a:has-text('Send on WhatsApp')").get_attribute("href")
    check("WhatsApp link targets the right number", href.startswith("https://wa.me/917010262208?text="))
    from urllib.parse import unquote
    check("WhatsApp link encodes the message", "Multi-Sprouts Bowl" in unquote(href))
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(400)

    # ---------------------------------------------------- 4. wrap size switch
    wrap=pg.locator("article").filter(has_text="Shredded Chicken Wrap").first
    small=wrap.inner_text()
    check("Wrap shows Small price first", "₹169" in small and "334" in small)
    wrap.get_by_role("button", name="Large").click()
    pg.wait_for_timeout(250)
    large=wrap.inner_text()
    check("Wrap Large switches price", "₹229" in large, large.replace("\n"," ")[:90])
    check("Wrap Large switches macros", "506" in large and "46" in large)
    check("Wrap shows carbs and fat", "carbs" in large.lower() and "fat" in large.lower())

    # ------------------------------------------------------- 5. day filtering
    pg.get_by_role("button", name="MON", exact=False).first.click()
    pg.wait_for_timeout(400)
    txt=pg.inner_text("body")
    check("Day filter keeps Monday items", "Multi-Sprouts Bowl" in txt)
    check("Day filter keeps any-day items", "Multigrain Paneer Wrap" in txt)
    check("Day filter removes other days", "Grilled Paneer Bowl" not in txt, "Tuesday bowl still present")

    # --------------------------------------------------------- 6. diet filter
    pg.get_by_role("button", name="Non-veg", exact=True).first.click()
    pg.wait_for_timeout(400)
    pg.wait_for_timeout(300)
    # Scope to the menu itself: the order drawer also holds a previously added item.
    check("Diet filter removes the veg sections", pg.locator("#veg-bowls").count()==0 and pg.locator("#breakfast").count()==0)
    check("Diet filter keeps non-veg items", "Chicken Tikka Bowl" in pg.inner_text("#non-veg-bowls"))
    check("Diet filter hides booster section for non-veg", pg.locator("#booster-drinks").count()==0)

    # ------------------------------------------------------ 7. plans configurator
    pg.goto(f"{BASE}/plans/", wait_until="networkidle")
    pg.get_by_role("button", name="Breakfast + Lunch + Dinner").click()
    pg.get_by_role("button", name="Non-vegetarian").click()
    pg.locator("button[aria-pressed]").filter(has_text="24").first.click()
    pg.wait_for_timeout(900)
    aside=pg.locator("aside").first.inner_text()
    check("Plan price matches the brief (B+L+D non-veg, 24 days = ₹18,920)", "₹18,920" in aside, aside.replace("\n"," ")[:120])
    check("Plan validity shown", "Use within 6 weeks" in aside)

    pg.get_by_role("button", name="Vegetarian", exact=True).click()
    pg.wait_for_timeout(900)
    check("Veg 24-day B+L+D = ₹17,590", "₹17,590" in pg.locator("aside").first.inner_text())

    pg.get_by_role("button", name="Start this plan").click()
    pg.wait_for_timeout(500)
    msg=pg.locator("#order-message").input_value()
    check("Plan message names plan and price", "Breakfast + Lunch + Dinner" in msg and "₹17,590" in msg, msg[:80])
    check("Plan message states delivery included", "delivery included" in msg.lower())
    pg.keyboard.press("Escape")

    # ------------------------------------------------------ 8. price table spot
    tbl=pg.inner_text("table")
    check("Price table carries brief figures", "₹2,260" in tbl and "₹7,260" in tbl)

    # ------------------------------------------------ 9. delivery calculator
    pg.goto(f"{BASE}/delivery/", wait_until="networkidle")
    sl=pg.locator("#km")
    sl.fill("3"); pg.wait_for_timeout(250)
    check("Within 5 km is free", "Free" in pg.inner_text("#km-result"))
    sl.fill("8"); pg.wait_for_timeout(250)
    check("8 km costs ₹30", "₹30" in pg.inner_text("#km-result"), pg.inner_text("#km-result")[:60])
    sl.fill("20"); pg.wait_for_timeout(250)
    check("20 km costs ₹150", "₹150" in pg.inner_text("#km-result"))

    # -------------------------------------------------------- 10. contact form
    pg.goto(f"{BASE}/contact/", wait_until="networkidle")
    pg.fill("#c-name","Test")
    pg.fill("#c-msg","Two paneer wraps please")
    pg.get_by_role("button", name="A meal plan").click()
    pg.get_by_role("button", name="Review & send on WhatsApp").click()
    pg.wait_for_timeout(500)
    msg=pg.locator("#order-message").input_value()
    check("Contact form composes a message", "Test" in msg and "Two paneer wraps please" in msg and "A meal plan" in msg)

    # ------------------------------------------------------ 11. mobile nav
    m=ctx.new_page(); m.set_viewport_size({"width":390,"height":844})
    m.goto(f"{BASE}/", wait_until="networkidle")
    m.get_by_role("button", name="Open menu").click()
    m.wait_for_timeout(500)
    check("Mobile menu opens with all links", all(x in m.inner_text("nav[aria-label='Mobile']") for x in ["Home","Our Story","Menu","Meal Plans","Delivery","Dietitian","Contact"]))

    check("No uncaught page errors", not errors, "; ".join(errors[:2]))
    b.close()

fails=[r for r in results if r[0]=="FAIL"]
for s,n,d in results:
    print(f"{s}  {n}" + (f"   >> {d}" if s=="FAIL" and d else ""))
print(f"\n{len(results)-len(fails)}/{len(results)} passed")
