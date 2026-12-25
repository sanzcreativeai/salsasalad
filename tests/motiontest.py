"""
Motion, after the client's design system removed the decorative layer.

Their spec: "Nothing loops, bounces, or animates purely for decoration, and
all transitions respect prefers-reduced-motion." So this checks two things —
that the one remaining animation (a section entrance) actually completes on
every page, and that nothing loops.
"""
from playwright.sync_api import sync_playwright

B = "http://localhost:8099"
PAGES = ["/", "/menu/", "/plans/", "/story/", "/dietitian/", "/delivery/", "/contact/"]
passes, fails = [], []

def ck(cond, label, extra=""):
    (passes if cond else fails).append(label)
    print(("  ok   " if cond else "  FAIL ") + label + (f"  {extra}" if extra and not cond else ""))

SCROLL = """async () => {
  const H = document.body.scrollHeight, step = innerHeight * 0.45;
  for (let y = 0; y <= H; y += step) { scrollTo({top: y}); await new Promise(r => setTimeout(r, 380)); }
  scrollTo({top: H}); await new Promise(r => setTimeout(r, 1600));
}"""

with sync_playwright() as p:
    br = p.chromium.launch()

    # ---- 1. every reveal completes -----------------------------------------
    pg = br.new_page(viewport={"width": 1440, "height": 950})
    for path in PAGES:
        pg.goto(B + path, wait_until="networkidle"); pg.wait_for_timeout(700)
        pg.evaluate(SCROLL)
        stuck = pg.evaluate("""() => [...document.querySelectorAll('[data-reveal]')]
            .filter(e => e.getClientRects().length && parseFloat(getComputedStyle(e).opacity) < 0.95).length""")
        total = pg.evaluate("""() => [...document.querySelectorAll('[data-reveal]')]
            .filter(e => e.getClientRects().length).length""")
        ck(stuck == 0, f"{path} — all {total} reveals complete", f"{stuck} stuck")
    pg.close()

    # ---- 2. nothing loops ---------------------------------------------------
    pg = br.new_page(viewport={"width": 1440, "height": 950})
    pg.goto(B + "/", wait_until="networkidle"); pg.wait_for_timeout(2500)
    looping = pg.evaluate("""() => [...document.querySelectorAll('*')]
        .filter(e => { const s = getComputedStyle(e);
          return s.animationName !== 'none' && s.animationIterationCount === 'infinite'; })
        .map(e => e.tagName + '.' + String(e.className).slice(0, 40))""")
    ck(not looping, "no element animates on an infinite loop", str(looping[:3]))

    # ---- 3. reduced motion is honoured --------------------------------------
    ctx = br.new_context(viewport={"width": 1440, "height": 950}, reduced_motion="reduce")
    rp = ctx.new_page()
    rp.goto(B + "/", wait_until="networkidle"); rp.wait_for_timeout(1200)
    hidden = rp.evaluate("""() => [...document.querySelectorAll('[data-reveal]')]
        .filter(e => e.getClientRects().length && parseFloat(getComputedStyle(e).opacity) < 0.95).length""")
    ck(hidden == 0, "under reduced motion everything is visible immediately", f"{hidden} hidden")
    ctx.close()

    # ---- 4. the spec's durations --------------------------------------------
    pg.goto(B + "/plans/", wait_until="networkidle"); pg.wait_for_timeout(600)
    dur = pg.evaluate("""() => {
      const b = document.querySelector('.btn-primary');
      return getComputedStyle(b).transitionDuration;
    }""")
    ck("0.15s" in dur, f"buttons use the spec's 150ms state change ({dur})")
    br.close()

print(f"\n{len(passes)}/{len(passes) + len(fails)} passed")
raise SystemExit(1 if fails else 0)
