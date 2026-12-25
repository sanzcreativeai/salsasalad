import json
from playwright.sync_api import sync_playwright

import pathlib
# Resolve relative to this file so the suite runs from any checkout.
ROOT = pathlib.Path(__file__).resolve().parent.parent
AXE = str(ROOT / "node_modules" / "axe-core" / "axe.min.js")
PAGES = ["/","/story/","/menu/","/plans/","/delivery/","/dietitian/","/contact/"]

with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={"width":1440,"height":950}, reduced_motion="reduce")
    pg=ctx.new_page()
    total={}
    for path in PAGES:
        pg.goto(f"http://localhost:8099{path}", wait_until="networkidle")
        pg.add_script_tag(path=AXE)
        res=pg.evaluate("""async () => {
            const r = await axe.run(document, { runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa'] });
            return r.violations.map(v => ({
                id: v.id, impact: v.impact, help: v.help,
                nodes: v.nodes.slice(0,6).map(n => n.html.slice(0,140))
            }));
        }""")
        total[path]=res
        print(f"{path:<14} violations: {len(res)}")
        for v in res:
            print(f"    [{v['impact']}] {v['id']}: {v['help']}")
            for n in v["nodes"]: print(f"        {n}")
    b.close()
    n=sum(len(v) for v in total.values())
    print(f"\nTotal WCAG 2.1 AA violations across {len(PAGES)} pages: {n}")
