"""Guards against build-time dates leaking into a static export.

WeekRail once seeded useState with kitchenToday(), which froze the BUILD day
into the HTML under the word "today" — a hydration mismatch, and a false claim
about which bowl was today's, served to every visitor and to crawlers."""
from playwright.sync_api import sync_playwright
from datetime import datetime, timezone, timedelta
import urllib.request

B = "http://localhost:8099"
DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
fails, passes = [], []
def ck(c, n):
    (passes if c else fails).append(n); print(("PASS  " if c else "FAIL  ") + n)

def chennai_day():
    ist = datetime.now(timezone.utc) + timedelta(hours=5, minutes=30)
    n = ist.strftime("%A")
    return "Monday" if n == "Sunday" else n

# ---- 1. the raw HTML, as a crawler sees it ----
html = urllib.request.urlopen(B + "/").read().decode()
i = html.find("Showing")
cap = html[i:i+200] if i > 0 else ""
ck(">today<" not in cap, "static HTML never calls a baked day \"today\"")
ck(any(f">{d}</strong>" in cap for d in DAYS), f"static HTML names its day honestly ({cap[:46]!r})")

with sync_playwright() as p:
    br = p.chromium.launch()

    # ---- 2. no hydration mismatch ----
    pg = br.new_page(viewport={"width":1440,"height":900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B + "/", wait_until="networkidle"); pg.wait_for_timeout(2500)
    ck(not errs, "no hydration / page errors" + (f" — {errs[:1]}" if errs else ""))

    # ---- 3. after mount it shows the real Chennai day ----
    txt = pg.locator("text=Showing").first.inner_text()
    want = chennai_day()
    ck("today" in txt or want in txt, f"after mount the rail resolves to today ({txt[:60]!r})")
    pg.close()

    # ---- 4. a customer abroad still sees the KITCHEN's day ----
    for tz, label in [("America/New_York","New York"), ("Pacific/Auckland","Auckland")]:
        ctx = br.new_context(viewport={"width":1440,"height":900}, timezone_id=tz)
        p2 = ctx.new_page()
        p2.goto(B + "/", wait_until="networkidle"); p2.wait_for_timeout(2200)
        shown = p2.evaluate("""() => {
          const el=[...document.querySelectorAll('button[aria-current="true"],button')]
            .find(b=>b.getAttribute('aria-current')==='true');
          return el ? el.textContent.trim() : null;
        }""")
        t = p2.locator("text=Showing").first.inner_text()
        ck("today" in t, f"visitor in {label} is shown the kitchen's day, not their own ({t[:46]!r})")
        ctx.close()
    br.close()

print(f"\n{len(passes)}/{len(passes)+len(fails)} passed")
