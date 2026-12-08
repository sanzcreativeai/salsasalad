"""Guards the assembly section: it composes on scroll, and the composed state
   is what you get with reduced motion or no JavaScript at all."""
from playwright.sync_api import sync_playwright
B="http://localhost:8099"
fails,passes=[],[]
def ck(c,n):
    (passes if c else fails).append(n); print(("PASS  " if c else "FAIL  ")+n)

def spread(pg):
    """Bounding-box spread of the pieces: wide when scattered, tight when composed."""
    return pg.evaluate("""()=>{
      const els=[...document.querySelectorAll('[data-assemble-item]')];
      const xs=els.map(e=>{const r=e.getBoundingClientRect();return r.left+r.width/2});
      const ys=els.map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2});
      return Math.round(Math.max(...xs)-Math.min(...xs)) + Math.round(Math.max(...ys)-Math.min(...ys));
    }""")

with sync_playwright() as p:
    br=p.chromium.launch()
    pg=br.new_page(viewport={"width":1440,"height":900})
    errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B+"/",wait_until="networkidle"); pg.wait_for_timeout(2500)
    top = pg.evaluate("()=>document.querySelector('[data-assemble]').offsetTop")
    n = pg.locator("[data-assemble-item]").count()
    ck(n==6, f"six dishes in the ring ({n})")
    # grilled-paneer is a hand-held shot — arm, watch, pavement — and must not
    # return to a flat-lay where everything else is a clean overhead crop.
    srcs = pg.evaluate("""()=>[...document.querySelectorAll('[data-assemble-item] img')]
        .map(i=>i.src.split('/').pop())""")
    ck(not any("grilled-paneer" in x for x in srcs), f"no hand-held shot in the ring ({srcs})")

    pg.evaluate(f"window.scrollTo(0,{top}+window.innerHeight*0.25)"); pg.wait_for_timeout(1500)
    early = spread(pg)
    pg.evaluate(f"window.scrollTo(0,{top}+window.innerHeight*1.9)"); pg.wait_for_timeout(1800)
    late = spread(pg)
    ck(early > late, f"pieces converge as you scroll (spread {early} -> {late})")

    opac = pg.evaluate("""()=>[...document.querySelectorAll('[data-assemble-item]')]
        .map(e=>parseFloat(getComputedStyle(e).opacity))""")
    ck(all(o > 0.9 for o in opac), f"all pieces fully visible once composed ({min(opac):.2f} lowest)")
    ck(not errs, "no page errors" + (f" — {errs[:1]}" if errs else ""))
    pg.close()

    # reduced motion: composed immediately, nothing hidden
    ctx=br.new_context(viewport={"width":1440,"height":900}, reduced_motion="reduce")
    p2=ctx.new_page(); p2.goto(B+"/",wait_until="networkidle"); p2.wait_for_timeout(1800)
    t2=p2.evaluate("()=>document.querySelector('[data-assemble]').offsetTop")
    p2.evaluate(f"window.scrollTo(0,{t2}+window.innerHeight*0.6)"); p2.wait_for_timeout(1500)
    o2=p2.evaluate("""()=>[...document.querySelectorAll('[data-assemble-item]')]
        .map(e=>parseFloat(getComputedStyle(e).opacity))""")
    ck(all(o > 0.9 for o in o2), f"reduced motion: composed and visible ({min(o2):.2f} lowest)")
    ctx.close()

    # no JavaScript
    ctx3=br.new_context(viewport={"width":1440,"height":900}, java_script_enabled=False)
    p3=ctx3.new_page(); p3.goto(B+"/",wait_until="load"); p3.wait_for_timeout(800)
    ck(p3.locator("[data-assemble-item]").count()==6, "all six present with JS disabled")
    ctx3.close(); br.close()

print(f"\n{len(passes)}/{len(passes)+len(fails)} passed")
