"""Guards the procedural light field: present where expected, never animating
   under reduced motion, and genuinely moving otherwise."""
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
import numpy as np, io

B="http://localhost:8099"
fails,passes=[],[]
def ck(c,n):
    (passes if c else fails).append(n); print(("PASS  " if c else "FAIL  ")+n)

def shot(pg):
    return Image.open(io.BytesIO(pg.locator("canvas").first.screenshot())).convert("RGB")

with sync_playwright() as p:
    br=p.chromium.launch()

    pg=br.new_page(viewport={"width":1440,"height":950})
    errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B+"/plans/",wait_until="networkidle"); pg.wait_for_timeout(2000)
    ck(pg.locator("canvas").count()>=1, "light field present on the CTA band")
    pg.evaluate('document.querySelector(".stage-green").scrollIntoView({block:"center"})')
    pg.wait_for_timeout(2500)

    a=shot(pg); pg.wait_for_timeout(8000); b=shot(pg)
    d=np.asarray(ImageChops.difference(a,b)).astype(float).mean()
    ck(d>0.05, f"it animates (mean delta {d:.3f})")
    ck(not errs, "no page errors" + (f" — {errs[:1]}" if errs else ""))
    pg.close()

    # reduced motion: drawn once, never animated
    ctx=br.new_context(viewport={"width":1440,"height":950}, reduced_motion="reduce")
    p2=ctx.new_page()
    p2.goto(B+"/plans/",wait_until="networkidle"); p2.wait_for_timeout(1500)
    p2.evaluate('document.querySelector(".stage-green").scrollIntoView({block:"center"})')
    p2.wait_for_timeout(1500)
    ck(p2.locator("canvas").count()>=1, "still drawn under reduced motion")
    a2=shot(p2); p2.wait_for_timeout(6000); b2=shot(p2)
    d2=np.asarray(ImageChops.difference(a2,b2)).astype(float).mean()
    ck(d2==0, f"frozen under reduced motion (delta {d2:.4f})")
    ctx.close(); br.close()

print(f"\n{len(passes)}/{len(passes)+len(fails)} passed")
