from playwright.sync_api import sync_playwright
from urllib.parse import urljoin, urlparse
BASE="http://localhost:8099"
PAGES=["/","/story/","/menu/","/plans/","/delivery/","/dietitian/","/contact/"]

problems=[]
def flag(kind, where, detail): problems.append(f"[{kind}] {where} — {detail}")

with sync_playwright() as p:
    b=p.chromium.launch()
    for label, vp, dsf, motion in [("desktop",{"width":1440,"height":900},1,"no-preference"),
                                   ("mobile",{"width":390,"height":844},2,"no-preference"),
                                   ("reduced",{"width":1440,"height":900},1,"reduce")]:
        ctx=b.new_context(viewport=vp, device_scale_factor=dsf, reduced_motion=motion)
        pg=ctx.new_page()
        for path in PAGES:
            console=[]; bad=[]
            pg.on("console", lambda m: console.append(f"{m.type}: {m.text}") if m.type in ("error",) else None)
            pg.on("pageerror", lambda e: console.append(f"pageerror: {e}"))
            pg.on("response", lambda r: bad.append(f"{r.status} {r.url.replace(BASE,'')}") if r.status>=400 else None)

            pg.goto(BASE+path, wait_until="networkidle")
            # walk the page so lazy assets load and triggers fire
            pg.evaluate("""() => new Promise(r=>{const s=innerHeight*.8;let y=0;
              const t=setInterval(()=>{scrollTo(0,y);y+=s;
              if(y>document.documentElement.scrollHeight){clearInterval(t);r();}},55);})""")
            pg.wait_for_timeout(900)

            # images that failed to decode
            broken = pg.evaluate("""() => [...document.images]
                .filter(i => i.complete && i.naturalWidth === 0)
                .map(i => i.currentSrc || i.src)""")
            for s_ in broken: flag("IMG", f"{label} {path}", s_)

            # anything hidden that should not be
            if label == "reduced":
                hidden = pg.evaluate("""() => {
                  const out=[];
                  document.querySelectorAll('[data-anim],[data-enter3d],[data-split] .w-mask > span').forEach(e=>{
                    const st=getComputedStyle(e);
                    if (parseFloat(st.opacity) < 0.6) out.push(e.className.slice(0,40)||e.tagName);
                  });
                  return out.slice(0,5);
                }""")
                for h in hidden: flag("HIDDEN", f"reduced {path}", h)

            # horizontal overflow
            if pg.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth + 1"):
                flag("OVERFLOW", f"{label} {path}", "page scrolls sideways")

            for c in dict.fromkeys(console): flag("CONSOLE", f"{label} {path}", c[:150])
            for r_ in dict.fromkeys(bad):    flag("HTTP",    f"{label} {path}", r_)
            pg.remove_listener("console", lambda m: None) if False else None
        ctx.close()

    # internal link integrity, once
    ctx=b.new_context(viewport={"width":1440,"height":900}); pg=ctx.new_page()
    seen=set()
    for path in PAGES:
        pg.goto(BASE+path, wait_until="networkidle")
        hrefs = pg.evaluate("""() => [...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'))""")
        for h in hrefs:
            if not h or h.startswith(("#","mailto:","tel:","http")): continue
            target = urljoin(path, h).split("#")[0]
            if target in seen: continue
            seen.add(target)
            r = pg.request.get(BASE+target)
            if r.status >= 400: flag("LINK", path, f"{h} -> {r.status}")
    print(f"internal links checked: {len(seen)}")
    b.close()

print()
if problems:
    print(f"{len(problems)} ISSUES:")
    for x in dict.fromkeys(problems): print("  ", x)
else:
    print("✓ No console errors, failed requests, broken images, dead links or overflow — desktop, mobile and reduced-motion.")
