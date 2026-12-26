"""Alignment audit for laptop widths.

   Jemima reports 'uneven alignment' on a laptop. The other suites check
   overflow and overlap, not whether blocks share an edge.

   Two things are actually checkable here, and a naive left-edge sweep is not
   one of them: a centred headline and a second grid column both sit legally
   inboard of the rail. So this checks only what must hold:

     1. every .shell on a page sits on the same left and right edge — they are
        the same centred container, so a section whose shell is inset
        differently is the thing that reads as crooked;
     2. inside each shell, the left rail (the leftmost block child that is
        neither centred nor a grid column) matches the page's rail;
     3. anything centred is really centred — equal gap each side.
"""
from playwright.sync_api import sync_playwright
from collections import Counter

B = "http://localhost:8099"
ROUTES = ["/", "/story/", "/menu/", "/plans/", "/delivery/", "/dietitian/", "/contact/"]
SIZES = [(1280, 800), (1366, 768), (1440, 900), (1536, 864)]
TOL = 1.5
problems = []

MEASURE = """() => {
  const shells = [...document.querySelectorAll('.shell')]
    .map(s => ({ el: s, r: s.getBoundingClientRect() }))
    .filter(x => x.r.width > 200 && x.r.height > 10);

  const shellEdges = shells.map(x => ({
    left: +x.r.left.toFixed(1), right: +(innerWidth - x.r.right).toFixed(1),
    tag: x.el.className.split(' ').slice(0,2).join('.'),
    text: (x.el.innerText || '').trim().slice(0,30).replace(/\\s+/g,' '),
  }));

  // The left rail: leftmost child that is a plain block, not centred,
  // not one of several grid/flex columns.
  const rails = [], offcentre = [];
  shells.forEach(({ el, r }) => {
    const kids = [...el.children].filter(c => {
      const cr = c.getBoundingClientRect(), cs = getComputedStyle(c);
      if (cr.width < 40 || cr.height < 10) return false;
      if (cs.position === 'absolute' || cs.position === 'fixed') return false;
      return true;
    });
    const multiCol = (p) => {
      const cs = getComputedStyle(p);
      if (cs.display === 'grid')
        return cs.gridTemplateColumns.split(' ').filter(Boolean).length > 1;
      if (cs.display === 'flex') return cs.flexDirection.startsWith('row') && kids.length > 1;
      return false;
    };
    const cols = multiCol(el);
    kids.forEach(c => {
      const cr = c.getBoundingClientRect();
      const l = cr.left - r.left, rt = r.right - cr.right;
      const centred = Math.abs(l - rt) < 2 && l > 2;
      if (centred) {
        if (Math.abs(l - rt) > 1.5)
          offcentre.push({ t: c.tagName.toLowerCase(), l: +l.toFixed(1), r: +rt.toFixed(1) });
        return;
      }
      if (cols) return;                      // a column may legally start inboard
      rails.push({ l: +l.toFixed(1),
                   tag: c.tagName.toLowerCase() + '.' + (c.className+'').split(' ')[0],
                   text: (c.innerText||'').trim().slice(0,30).replace(/\\s+/g,' ') });
    });
  });
  return { shellEdges, rails, offcentre };
}"""

with sync_playwright() as p:
    br = p.chromium.launch()
    for w, h in SIZES:
        pg = br.new_context(viewport={"width": w, "height": h}).new_page()
        for r in ROUTES:
            pg.goto(B + r, wait_until="networkidle")
            pg.add_style_tag(content="[data-reveal]{opacity:1!important;transform:none!important}")
            pg.wait_for_timeout(700)
            d = pg.evaluate(MEASURE)

            ls = Counter(round(s["left"]) for s in d["shellEdges"])
            if ls:
                base = ls.most_common(1)[0][0]
                for s in d["shellEdges"]:
                    if abs(s["left"] - base) > TOL:
                        problems.append(f"{w}px {r}: a .shell starts at {s['left']:.0f}px, "
                                        f"the others at {base}px  [{s['text']}]")
            for s in d["shellEdges"]:
                if abs(s["left"] - s["right"]) > TOL:
                    problems.append(f"{w}px {r}: .shell not centred — {s['left']:.0f}px left, "
                                    f"{s['right']:.0f}px right  [{s['text']}]")

            rs = Counter(round(x["l"]) for x in d["rails"])
            if rs:
                rail = rs.most_common(1)[0][0]
                for x in d["rails"]:
                    if abs(x["l"] - rail) > TOL and abs(x["l"] - rail) >= 4:
                        problems.append(f"{w}px {r}: {x['tag']} starts {x['l']:.0f}px in, "
                                        f"rail is {rail}px  [{x['text']}]")
            for o in d["offcentre"]:
                problems.append(f"{w}px {r}: <{o['t']}> looks centred but is "
                                f"{o['l']:.0f}px / {o['r']:.0f}px")
    br.close()

seen, uniq = set(), []
for q in problems:
    k = q.split(": ", 1)[1]
    if k not in seen:
        seen.add(k); uniq.append(q)

if uniq:
    print(f"{len(uniq)} alignment problem(s):")
    for q in uniq[:40]: print("  " + q)
else:
    print("No alignment problems found.")
print(f"checked {len(ROUTES)} pages x {len(SIZES)} widths")
