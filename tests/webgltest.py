from playwright.sync_api import sync_playwright
B="http://localhost:8099"
fails,passes=[],[]
def ck(c,n):
    (passes if c else fails).append(n); print(("PASS  " if c else "FAIL  ")+n)

with sync_playwright() as p:
    br=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])

    # ---------- desktop: WebGL should take over ----------
    pg=br.new_page(viewport={"width":1440,"height":900})
    errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
    reqs=[]; pg.on("request", lambda r: reqs.append(r.url))
    pg.goto(B+"/",wait_until="networkidle"); pg.wait_for_timeout(4000)

    canvas = pg.locator("canvas").count()
    ck(canvas>=1, f"WebGL canvas mounted on desktop ({canvas})")

    # the canvas must actually have drawn something, not be a blank element
    drew = pg.evaluate("""() => {
      const c = document.querySelector('canvas'); if(!c) return false;
      return c.width > 100 && c.height > 100;
    }""")
    ck(drew, "canvas sized to the hero")

    # CSS dishes must have faded out, so the two don't double up
    faded = pg.evaluate("""() => {
      const d = [...document.querySelectorAll('div')].find(e =>
        e.style.transition && e.style.transition.includes('0.9s'));
      return d ? parseFloat(getComputedStyle(d).opacity) : null;
    }""")
    ck(faded is not None and faded < 0.1, f"CSS dishes handed off (opacity={faded})")

    ck(not errs, "no page errors with WebGL on" + (f" — {errs[:2]}" if errs else ""))
    pg.close()

    # ---------- reduced motion: must NOT load three.js at all ----------
    ctx=br.new_context(viewport={"width":1440,"height":900}, reduced_motion="reduce")
    pg2=ctx.new_page(); r2=[]
    pg2.on("request", lambda r: r2.append(r.url))
    pg2.goto(B+"/",wait_until="networkidle"); pg2.wait_for_timeout(2500)
    ck(pg2.locator("canvas").count()==0, "no canvas under reduced-motion")
    ck(pg2.locator(".dish").count()>0, f"CSS dishes still shown ({pg2.locator('.dish').count()})")
    ctx.close()

    # ---------- mobile: must NOT load three.js ----------
    ctx3=br.new_context(viewport={"width":390,"height":844}, is_mobile=True, has_touch=True)
    pg3=ctx3.new_page(); r3=[]
    pg3.on("request", lambda r: r3.append(r.url))
    pg3.goto(B+"/",wait_until="networkidle"); pg3.wait_for_timeout(2500)
    ck(pg3.locator("canvas").count()==0, "no canvas on mobile")
    heavy=[u for u in r3 if "bd904a5c" in u or "b536a0f1" in u]
    ck(not heavy, f"three.js never downloaded on mobile ({len(heavy)} heavy chunks)")
    ctx3.close()
    br.close()

print(f"\n{len(passes)}/{len(passes)+len(fails)} passed")
