from playwright.sync_api import sync_playwright
B = "http://localhost:8099"
fails, passes = [], []
def ck(c, n):
    (passes if c else fails).append(n)
    print(("PASS  " if c else "FAIL  ") + n)

with sync_playwright() as p:
    br = p.chromium.launch()

    # --- motion ON ---
    pg = br.new_page(viewport={"width": 1440, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B + "/", wait_until="networkidle")
    pg.wait_for_timeout(3000)

    ck(pg.locator("[data-draw]").count() >= 2, f"ornaments present ({pg.locator('[data-draw]').count()} on home)")

    # scroll to the very bottom so every ornament has been passed
    pg.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    pg.wait_for_timeout(3500)

    # every path must end fully drawn: dashoffset cleared or ~0
    bad = pg.evaluate("""() => {
      const out = [];
      document.querySelectorAll('[data-draw]').forEach((svg, i) => {
        svg.querySelectorAll('path').forEach((pa, j) => {
          const off = parseFloat(getComputedStyle(pa).strokeDashoffset) || 0;
          const len = pa.getTotalLength() || 1;
          if (off > len * 0.02) out.push(`svg${i}/path${j} offset=${off.toFixed(1)} of ${len.toFixed(1)}`);
        });
      });
      return out;
    }""")
    ck(not bad, "every ornament line fully drawn after scroll" + (f" — {bad[:3]}" if bad else ""))

    # ornaments must occupy real space (a zero-height SVG is invisible)
    boxes = pg.evaluate("""() => [...document.querySelectorAll('[data-draw]')]
      .map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; })""")
    ck(all(w > 40 and h > 10 for w, h in boxes), f"all ornaments have real geometry {boxes}")

    ck(not errs, "no page errors with motion on" + (f" — {errs[:2]}" if errs else ""))

    # stroke must resolve to a real colour, not transparent
    col = pg.evaluate("""() => { const pa = document.querySelector('[data-draw] path');
      return getComputedStyle(pa).stroke; }""")
    ck("rgb" in col and "rgba(0, 0, 0, 0)" not in col, f"stroke resolves to a visible colour ({col})")

    # ornaments on every page
    counts = {}
    for r in ["/", "/story/", "/menu/", "/plans/", "/delivery/", "/dietitian/", "/contact/"]:
        pg.goto(B + r, wait_until="networkidle"); pg.wait_for_timeout(900)
        counts[r] = pg.locator("[data-draw]").count()
    ck(all(v >= 1 for v in counts.values()), f"an ornament on every page {counts}")
    pg.close()

    # --- reduced motion: must be visible with no JS drawing at all ---
    ctx = br.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    pg2 = ctx.new_page()
    pg2.goto(B + "/", wait_until="networkidle"); pg2.wait_for_timeout(1500)
    off = pg2.evaluate("""() => { const pa = document.querySelector('[data-draw] path');
      return parseFloat(getComputedStyle(pa).strokeDashoffset) || 0; }""")
    ck(off == 0, f"reduced-motion: ornaments visible, never dashed (offset={off})")
    ctx.close()

    # --- no JS at all ---
    ctx3 = br.new_context(viewport={"width": 1440, "height": 900}, java_script_enabled=False)
    pg3 = ctx3.new_page()
    pg3.goto(B + "/", wait_until="load"); pg3.wait_for_timeout(600)
    ck(pg3.locator("[data-draw]").count() >= 2, "ornaments present with JS disabled")
    ctx3.close()
    br.close()

print(f"\n{len(passes)}/{len(passes)+len(fails)} passed")
