"""Layout audit across real device widths: overflow, overlaps, and whether the
   sticky menu bar collides with anything."""
from playwright.sync_api import sync_playwright
B="http://localhost:8099"
ROUTES=["/","/story/","/menu/","/plans/","/delivery/","/dietitian/","/contact/"]
SIZES=[(360,780,"small phone"),(390,844,"phone"),(768,1024,"tablet"),(1024,768,"small laptop"),(1440,900,"laptop"),(1920,1080,"desktop")]
problems=[]

with sync_playwright() as p:
    br=p.chromium.launch()
    for w,h,label in SIZES:
        ctx=br.new_context(viewport={"width":w,"height":h}, is_mobile=w<768, has_touch=w<768)
        pg=ctx.new_page()
        for r in ROUTES:
            pg.goto(B+r, wait_until="networkidle"); pg.wait_for_timeout(1100)
            # horizontal overflow
            ov = pg.evaluate("()=>document.documentElement.scrollWidth - document.documentElement.clientWidth")
            if ov > 1: problems.append(f"{label} {w}px {r}: page scrolls {ov}px sideways")
            # any element wider than the viewport
            # An element wider than the viewport is only a bug if nothing
            # above it clips or scrolls — a zoomed hero frame inside
            # overflow:hidden, or a wide table inside overflow-x:auto, is
            # deliberate. Walk the ancestors before calling it a problem.
            wide = pg.evaluate("""(vw)=>{
              const contained = (el) => {
                for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
                  const o = getComputedStyle(n);
                  if (/hidden|auto|scroll|clip/.test(o.overflowX + o.overflow)) return true;
                }
                return false;
              };
              const out=[];
              document.querySelectorAll('body *').forEach(e=>{
                const r=e.getBoundingClientRect();
                if(r.width>vw+2 && r.height>0 && getComputedStyle(e).position!=='fixed' && !contained(e))
                  out.push(e.tagName+'.'+(e.className+'').split(' ')[0]+' '+Math.round(r.width)+'px');
              });
              return [...new Set(out)].slice(0,3);
            }""", w)
            if wide: problems.append(f"{label} {w}px {r}: too wide -> {wide}")
            # nav must not sit on top of the first heading
            clash = pg.evaluate("""()=>{
              const nav=document.querySelector('header');
              const h1=document.querySelector('h1');
              if(!nav||!h1) return null;
              const n=nav.getBoundingClientRect(), t=h1.getBoundingClientRect();
              return (t.top < n.bottom - 4 && t.bottom > n.top) ? `h1 top ${Math.round(t.top)} under nav bottom ${Math.round(n.bottom)}` : null;
            }""")
            if clash: problems.append(f"{label} {w}px {r}: nav overlaps heading — {clash}")
        # menu page: the sticky header must stay pinned and keep its height
        pg.goto(B+"/menu/", wait_until="networkidle"); pg.wait_for_timeout(1200)
        pg.evaluate("window.scrollTo(0,1200)"); pg.wait_for_timeout(900)
        bar = pg.evaluate("""()=>{
          const b=document.querySelector('body > header'); if(!b) return 'no sticky header';
          const r=b.getBoundingClientRect();
          return (r.top>=-1 && r.height>20) ? null : `sticky bar misplaced: top ${Math.round(r.top)} h ${Math.round(r.height)}`;
        }""")
        if bar: problems.append(f"{label} {w}px /menu/: {bar}")
        ctx.close()
    br.close()

print(f"checked {len(ROUTES)} pages x {len(SIZES)} widths")
if problems:
    print(f"\n{len(problems)} PROBLEMS:")
    for x in problems: print("  -", x)
else:
    print("\nNo layout problems found.")
