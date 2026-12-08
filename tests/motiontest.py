from playwright.sync_api import sync_playwright
res=[]
def ck(n,c,d=""): res.append(("PASS" if c else "FAIL", n, d))

with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={"width":1440,"height":900})   # motion ON
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(f"console.{m.type}: {m.text}") if m.type=="error" else None)

    pg.goto("http://localhost:8099/", wait_until="domcontentloaded")
    pg.wait_for_timeout(400)
    ck("Intro curtain appears on first visit", pg.locator(".intro").count()==1)
    ck("Scroll is locked during the intro", pg.evaluate("document.documentElement.classList.contains('intro-lock')"))
    pg.screenshot(path="/home/claude/shots/mo-intro.png")

    pg.wait_for_timeout(2400)
    ck("Intro clears itself", pg.locator(".intro").count()==0)
    ck("Scroll lock released", not pg.evaluate("document.documentElement.classList.contains('intro-lock')"))

    # hero finished
    pg.wait_for_timeout(1200)
    op = pg.evaluate("getComputedStyle(document.querySelector('[data-hero-copy]')).opacity")
    ck("Hero copy revealed", float(op) > 0.95, f"opacity={op}")

    # seal spins
    t1 = pg.evaluate("document.querySelector('[data-seal]').style.transform")
    pg.wait_for_timeout(700)
    t2 = pg.evaluate("document.querySelector('[data-seal]').style.transform")
    ck("Brand seal rotates", t1 != t2 and "rotate" in t2, f"{t1} -> {t2}")

    # marquee drifts
    m1 = pg.evaluate("document.querySelector('.overflow-hidden > .flex.w-max')?.style.transform || ''")
    pg.wait_for_timeout(600)
    m2 = pg.evaluate("document.querySelector('.overflow-hidden > .flex.w-max')?.style.transform || ''")
    ck("Marquee drifts", m1 != m2 and "translate3d" in m2, f"{m1} -> {m2}")

    # word-split headings
    ck("Headings are split into word masks", pg.locator(".w-mask").count() > 10,
       f"{pg.locator('.w-mask').count()} masks")

    # scroll down in steps (Lenis eases, so jump-scrolling can outrun triggers)
    for y in (600, 1200, 1800, 2300):
        pg.evaluate(f"window.scrollTo(0, {y})"); pg.wait_for_timeout(500)
    pg.wait_for_timeout(1500)
    stuck = pg.evaluate("""() => {
        const out=[];
        document.querySelectorAll('[data-split]').forEach(h => {
          const r=h.getBoundingClientRect();
          if (r.top > -200 && r.top < 760) {
            const sp=h.querySelector('.w-mask > span');
            const t=sp?getComputedStyle(sp).transform:'none';
            if (t!=='none' && t!=='matrix(1, 0, 0, 1, 0, 0)')
              out.push({text:h.textContent.slice(0,40), top:Math.round(r.top), t});
          }
        });
        return out;
    }""")
    ck("Headings in view have finished revealing", not stuck, str(stuck)[:200])

    # progress bar
    sx = pg.evaluate("document.querySelector('.fixed.inset-x-0.top-0 > div').style.transform")
    ck("Scroll progress tracks the page", "scaleX" in sx and sx != "scaleX(0)", sx)

    # gallery pin
    ck("Gallery uses sticky, not a GSAP pin spacer", pg.locator(".pin-spacer").count() == 0)
    # scroll into the gallery and confirm horizontal travel
    gy = pg.evaluate("""() => {
        const g=document.querySelector('[data-gallery]');
        return g ? g.getBoundingClientRect().top + window.scrollY : 0; }""")
    pg.evaluate(f"window.scrollTo(0, {gy}+700)"); pg.wait_for_timeout(1400)
    tx = pg.evaluate("document.querySelector('[data-gallery-track]').style.transform")
    ck("Gallery scrolls horizontally while pinned", "translate" in tx and "-" in tx, tx)
    pg.screenshot(path="/home/claude/shots/mo-gallery.png")

    # page curtain on client nav
    pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(500)
    pg.click("a[href='/menu/']", no_wait_after=True)
    pg.wait_for_timeout(170)
    cls = pg.evaluate("document.querySelector('.curtain') ? document.querySelector('.curtain').className : 'none'")
    ck("Curtain closes before navigating", pg.locator(".curtain-in").count()==1, f"classes={cls}")
    ck("Still on home while the curtain closes", pg.url.rstrip('/').endswith('8099'), pg.url)
    pg.wait_for_timeout(900)
    ck("Landed on the menu", "/menu" in pg.url, pg.url)
    ck("Curtain lifts after landing", pg.locator(".curtain-out").count()==1 or pg.locator(".curtain").count()==0)
    pg.wait_for_timeout(1200)
    ck("Curtain clears", pg.locator(".curtain").count()==0)

    ck("No uncaught errors", not errs, "; ".join(dict.fromkeys(errs))[:220])
    b.close()

for s,n,d in res: print(f"{s}  {n}" + (f"   >> {d}" if s=="FAIL" and d else ""))
print(f"\n{sum(1 for r in res if r[0]=='PASS')}/{len(res)} passed")
