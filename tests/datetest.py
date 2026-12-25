"""
Guards the build-time-date trap.

This site is a static export: anything derived from `new Date()` while the
page is being generated is frozen into the HTML that Google downloads. The
week rail must therefore render a fixed, honest default on the server and
resolve the real Chennai day only in the browser — and a visitor in another
timezone must still be shown the day the KITCHEN is cooking, not their own.
"""
import urllib.request
from datetime import datetime, timedelta, timezone
from playwright.sync_api import sync_playwright

B = "http://localhost:8099"
DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
passes, fails = [], []

def ck(cond, label):
    (passes if cond else fails).append(label)
    print(("  ok   " if cond else "  FAIL ") + label)

def chennai_day():
    ist = datetime.now(timezone.utc) + timedelta(hours=5, minutes=30)
    n = ist.strftime("%A")
    return "Monday" if n == "Sunday" else n   # kitchen is closed Sundays

def pressed(page):
    """The day the rail is currently showing, read off aria-pressed."""
    return page.evaluate("""() => {
      const b = [...document.querySelectorAll('button[aria-pressed="true"]')]
        .find(x => /^(Mon|Tue|Wed|Thu|Fri|Sat)/.test(x.textContent.trim()));
      return b ? b.textContent.trim().slice(0,3) : null;
    }""")

# ---- 1. the HTML a crawler downloads ----------------------------------------
html = urllib.request.urlopen(B + "/").read().decode()
ck("(today)" not in html, "server HTML never labels a baked-in day as today")
ck(html.count('aria-pressed="true"') >= 1, "server HTML renders a deterministic default day")

with sync_playwright() as p:
    br = p.chromium.launch()

    # ---- 2. no hydration mismatch -------------------------------------------
    pg = br.new_page(viewport={"width": 1440, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B + "/", wait_until="networkidle"); pg.wait_for_timeout(2000)
    ck(not errs, "no hydration or page errors" + (f" — {errs[:1]}" if errs else ""))

    # ---- 3. after mount it resolves to the real Chennai day -----------------
    want = chennai_day()
    ck(pressed(pg) == want[:3], f"after mount the rail shows the Chennai day ({want})")
    pg.close()

    # ---- 4. a customer abroad still sees the kitchen's day ------------------
    for tz, label in [("America/New_York", "New York"), ("Pacific/Auckland", "Auckland")]:
        ctx = br.new_context(viewport={"width": 1440, "height": 900}, timezone_id=tz)
        p2 = ctx.new_page()
        p2.goto(B + "/", wait_until="networkidle"); p2.wait_for_timeout(1800)
        ck(pressed(p2) == want[:3], f"visitor in {label} sees the kitchen's day, not their own")
        ctx.close()

    br.close()

print(f"\n{len(passes)}/{len(passes) + len(fails)} passed")
raise SystemExit(1 if fails else 0)
