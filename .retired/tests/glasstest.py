"""Guards the glass. Tailwind v4's minifier once dropped the unprefixed
   backdrop-filter from .glass-nav while keeping the -webkit- one, so the
   sticky bar shipped with no blur at all and nothing caught it."""
from playwright.sync_api import sync_playwright
B="http://localhost:8099"
GLASS=[".glass-nav",".glass-panel",".glass-dark",".glass",".glass-light"]
fails,passes=[],[]
def ck(c,n):
    (passes if c else fails).append(n); print(("PASS  " if c else "FAIL  ")+n)

with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={"width":1440,"height":1000})
    seen={}
    for route in ["/","/menu/","/plans/","/delivery/","/dietitian/","/contact/","/story/"]:
        pg.goto(B+route, wait_until="networkidle"); pg.wait_for_timeout(900)
        for cls in GLASS:
            v = pg.evaluate(f"""() => {{
              const e=document.querySelector('{cls}');
              return e ? getComputedStyle(e).backdropFilter : null; }}""")
            if v is not None:
                seen.setdefault(cls, set()).add(v)
    for cls in GLASS:
        if cls not in seen:
            print(f"SKIP  {cls} not present on any page"); continue
        vals = seen[cls]
        ck(all(v and v!="none" and "blur" in v for v in vals), f"{cls} blurs {sorted(vals)}")
    br.close()
print(f"\n{len(passes)}/{len(passes)+len(fails)} passed")
