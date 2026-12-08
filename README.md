# Salsa Salad — Website

Fresh. Bold. Healing. Marketing and ordering site for Salsa Salad, Karapakkam, Chennai.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · lucide-react
**Output:** fully static (`output: "export"`) — no server, no database, no API keys.

---

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site written to ./out
```

## Deploy it

**Vercel** — import the repo. Framework preset "Next.js". No environment variables.
Nothing else to configure.

**GitHub Pages / Netlify / any static host** — run `npm run build` and publish the
`out/` folder.

> If you serve it from a *subpath* (e.g. `username.github.io/salsa-salad/`), add
> `basePath: "/salsa-salad"` and `assetPrefix: "/salsa-salad/"` to `next.config.mjs`
> first. At a domain root, no change is needed.

---

## Where everything lives

| What | Where |
|---|---|
| **All menu items, macros, prices, meal plans, delivery rules** | `lib/data.ts` — single source of truth |
| WhatsApp message templates | `lib/whatsapp.ts` |
| Colours, type scale, buttons, shared classes | `app/globals.css` (`@theme` block at the top) |
| Photography and logo | `public/images/` |
| Pages | `app/<route>/page.tsx` |

### Changing a price or a macro
Edit `lib/data.ts` only. The menu, the plan configurator, the price table, the
homepage figures and the WhatsApp messages all read from it, so nothing can drift
out of sync.

### Replacing the photography
Drop the new files into `public/images/` using the **same filenames** and rebuild.
No code changes needed.

```
logo.png                 the brand mark (transparent rounded corners)
photo-veg-bowl.webp      veg bowls      — landscape, ~16:9
photo-nonveg-bowl.webp   non-veg bowls  — landscape, ~16:9
photo-breakfast.webp     oats & chia    — landscape, ~16:9
photo-wrap.webp          wraps          — landscape, ~16:9
photo-fruit-bowl.webp    fruit bowl     — square
photo-booster.webp       juices         — wide panorama, ~3:1

items/<item-id>.webp     per-dish photo — set `image` on that item in data.ts
float/<item-id>.webp     circular medallion used by the floating-dish layer
```

The current images are crops lifted from `Salsa_Salad_Catalog_v6.pdf` and are only
about 785 px wide. They hold up at the sizes used, but real photography at
1600 px or wider will look noticeably better.

---

## Still needed from the client

These render on the site as visible dashed "to be confirmed" markers rather than
invented content. Each is a one-line edit in `lib/data.ts` (the `TBC` block at the
bottom) or in the page noted.

- [ ] **Booster drink price** — `BOOSTER_PRICE` in `lib/data.ts`
- [ ] **Fresh Fruit Bowl calories and protein** — `FRUIT_BOWL[0].macros`
- [ ] **Order cut-off time and payment options** — `TBC.cutOff`
- [ ] **Google Maps pin for the kitchen** — `BRAND.mapsUrl`
- [ ] **Confirm the delivery areas** listed in `AREAS` (`lib/seo.ts`) — delivery is
      measured by distance, so the named neighbourhoods are what we advertise
- [ ] **Verify the Google Business Profile** — the single biggest factor for
      local search
- [ ] **Dietitian: name, qualifications, short bio, photograph** — `TBC.dietitian*`
      and `app/dietitian/page.tsx`
- [ ] **Founder photograph** (optional) — `app/story/page.tsx`
- [ ] **Real food photography** — see above
- [ ] **Confirm the heading typeface.** The catalog's serif was matched to
      *Playfair Display*. If the original design file used something else, swap the
      `@fontsource-variable/...` import in `app/layout.tsx` and `--font-serif` in
      `app/globals.css`.

---

## How ordering works

There is no checkout and no payment on the site, by design.

1. The customer adds items (or builds a meal plan).
2. The site composes a WhatsApp message containing the exact items, size, quantity,
   day and total.
3. **The customer sees and can edit that message before it sends.**
4. It opens in WhatsApp addressed to +91 70102 62208.

The site never claims an order is confirmed — the copy states throughout that the
order is confirmed when Salsa Salad replies.

---

## SEO

Local search is handled in `lib/seo.ts` — titles, descriptions, keywords,
delivery areas and every structured-data graph live there.

The domain is **salsasalad.in**, set as the default for `SITE_URL` in
`lib/seo.ts`. Override per-environment with `NEXT_PUBLIC_SITE_URL` if you need a
staging URL.

What ships:
- Per-page titles and descriptions targeting Chennai, OMR, Thoraipakkam,
  Perungudi, Karapakkam and Sholinganallur
- `Restaurant` structured data with geo, opening hours, `areaServed` and an
  `OrderAction` pointing at WhatsApp
- `Menu` structured data — every dish with its price and nutrition
- `FAQPage` on the plans page, `BreadcrumbList` on every inner page, `WebSite`
  site-wide
- `sitemap.xml` and `robots.txt`, generated at build time
- Open Graph and Twitter cards with a designed 1200×630 preview (`public/og.jpg`)
- A delivery-areas section and footer list naming the neighbourhoods served

**What the site cannot do on its own:** `near me` searches are won by a verified
**Google Business Profile** with photos and reviews. That's free, it's the
highest-return thing the client can do, and this site supports it rather than
replaces it.

## Motion

All motion lives in one place: `components/Motion.tsx`. Markup opts in with data
attributes rather than each component wiring up its own GSAP.

| Attribute | Effect |
|---|---|
| `data-anim="fade-up \| fade \| mask \| scale \| line"` | entrance reveal |
| `data-split` | heading reveals word by word (wrap the text in `<Split>`) |
| `data-stagger` | sequences that parent's animated children |
| `data-parallax="0.1"` | drifts while in view |
| `data-count="766"` | counts a numeral up once |
| `data-magnetic` | button leans toward the cursor |
| `data-seal` | the brand seal's scroll-driven spin |
| `data-gallery` | the horizontal gallery |
| `data-depth="0.5"` | inside `[data-depth-root]`, drifts with the pointer |
| `data-tilt` | panel tilts in 3D toward the cursor |
| `data-scrollzoom` | eases back as it leaves view |
| `data-spin3d` | medallion turns in 3D on scroll |
| `data-enter3d` | panel rises out of depth on entry |
| `data-draw` | a stroked SVG draws itself in on scroll |

Set pieces: a first-visit intro curtain (`Preloader`), a rotating seal of the logo
in a ring of type (`Seal`), a gold reading-progress rule (`ScrollProgress`), a
scroll-velocity ticker (`Marquee`), a sticky horizontal photo gallery
(`home/Gallery`), and a curtain that closes before each route change and lifts
after it (`PageCurtain`).

**Ornaments** (`components/Ornament.tsx`) are the gold botanicals: a `sprig`
divider, a `crest` laurel that cradles the seal in the CTA band, and a `sprout`
glyph. They are hand-authored `<path>` geometry, not imported artwork, so the
gold is the exact brand token, they stay crisp at any size, and because they are
stroked they can be *drawn* on scroll rather than merely faded in. `<Divider>`
pairs the sprig with a hairline rule running out to each side. The stroke uses
`vectorEffect="non-scaling-stroke"`, so the same markup serves a 40px glyph and a
320px divider without the line thickening.

Three things worth knowing if you edit this:

1. **The gallery uses CSS `position: sticky`, not GSAP's `pin`.** A pin wraps the
   section in a spacer `<div>`, and React then throws `removeChild` when the
   route changes. Don't switch it back.
2. **Masked reveals seed their start value with `gsap.set(el, { y: 0, yPercent: 104 })`
   before tweening.** The offset is declared in CSS so nothing flashes before JS
   runs, but GSAP reads a CSS percentage back as pixels — tween `yPercent` without
   seeding it and the tween silently does nothing, leaving the text hidden.
3. **The intro locks scrolling,** so ScrollTrigger's first measurements are taken
   against an unscrollable page. `Preloader` fires a `ss:intro-done` event and
   `Motion` re-measures on it.

Everything is disabled under `prefers-reduced-motion`, and a failsafe sweep forces
any element scrolled past into its final state, so content can never be left
invisible.

### Hero backdrop and the 3D scene

The hero has two layers worth knowing about.

**`components/home/HeroBackdrop.tsx`** is the moving wallpaper — a slow push-in
cross-dissolving through Jemima's seven real dish photographs. Pure CSS, so it
runs with JavaScript off and costs no main-thread work. **When real kitchen
footage arrives**, pass `video="/video/kitchen.webm"` and the stills become the
poster automatically; nothing else changes. Keep it muted, short, under ~3 MB,
and ship an `.mp4` alongside for Safari. The photography's brightness
(`.hero-frame img`) and `.hero-scrim` together carry the headline's contrast —
change either and re-run `a11y.py`.

**`components/DishScene.tsx`** is a real WebGL scene: a perspective camera with
the dish medallions at true depths, so the far ones are genuinely smaller and
the pointer parallax is the rig turning rather than a transform being faked.

It is fenced in on purpose. Three.js is ~750 KB and most customers order from a
phone on mobile data, so it loads only where it is free: width ≥ 1024, a fine
pointer, motion allowed, no `saveData`, no 2G/3G, and WebGL actually present.
`HeroDishes` renders the CSS `FloatingDishes` immediately and only fades them
out once the scene reports it is live, so there is never a frame with no dishes
or two sets of them. Everywhere else three.js is **never downloaded** — the
home page's first-load JS stays at ~123 kB. `webgltest.py` asserts exactly that.

The dish sizes are tuned against the frame the camera sees: at FOV 42 from
z = 8.5 the view is about 10.4 × 6.5 units at the origin, so anything much over
1.2 units starts fighting the headline. If you move them, re-check that.

### Menu photographs

Two header photographs only — Veg Bowls and Non-Veg Bowls — controlled by
`CATEGORY_PHOTOS` in `lib/data.ts`. Both point at real photographs of Jemima's
food. Wraps, Fruit Bowl and Booster Drinks are stock shots, so those categories
stay typographic rather than putting someone else's food under her heading;
Breakfast has a real photograph available if it is ever wanted there. A
category without a photograph renders its header full width instead of as a
two-column split.


Per-item photographs in the menu list are **off**, via `SHOW_ITEM_PHOTOS` in
`lib/data.ts`. Only 7 of the 34 items have a real photograph, and a list of
seven thumbnails beside twenty-seven "photo soon" boxes reads as unfinished;
a purely typographic menu reads as deliberate. Flip the flag to `true` once
Jemima has supplied the rest — `ItemRow` restores the image column and widens
the grid back automatically. The category header photographs are separate and
still shown.

### A build trap worth knowing about

`.glass-nav` shipped with **no blur at all** for several versions. The source
declared `backdrop-filter` before `-webkit-backdrop-filter`, and in that order
Lightning CSS (Tailwind v4's minifier) emitted only the prefixed property and
dropped the standard one — for that rule alone; the other four glass rules were
fine. Nothing caught it because the CSS looked correct and the bar still had its
translucent background.

Every prefixed/standard pair in `globals.css` is now written `-webkit-` first,
standard last, which is the correct order anyway. `glasstest.py` reads the
*computed* `backdropFilter` of every glass class on every page and fails if any
is `none`, so this cannot come back silently.

### Dates in a static export — read this before touching WeekRail

`next build` renders every page **once**, at build time, and that HTML is served
to everyone until the next build. Anything derived from `new Date()` during
render is therefore frozen into the page.

`WeekRail` seeded `useState(kitchenToday())`, so the build day was baked into the
markup under the word *"today"*. Three consequences, only one of which was
visible: a React hydration mismatch (#418); every visitor's first paint showed
the build day's bowls labelled "today"; and that is what a crawler indexes — the
site telling customers the wrong dish was today's.

The rule: **never seed server-rendered state from the clock.** The HTML now
ships Monday, labelled honestly as Monday, and `useEffect` resolves the real day
after mount. Nothing calls itself "today" until `today` is non-null.

`kitchenToday()` also resolves in `Asia/Kolkata` rather than the caller's zone.
The build machine runs UTC and is a day behind Chennai from 18:30 IST, and a
customer abroad should see the day Jemima is cooking, not their own — a visitor
in Auckland was being shown tomorrow's menu.

`datetest.py` guards all of it: it reads the raw HTML as a crawler would and
fails if a baked day is called "today", and it loads the page under New York and
Auckland clocks to confirm the kitchen's day still wins.

### Claims to settle before launch

The three goal paths on `/plans/` are Jemima's own copy, added verbatim (5 Dec)
and held in `PATHS` in `lib/data.ts`. Her brief told me not to make unsupported
medical or weight-loss claims; her copy makes a few. Hers to decide, but they
are open items, not settled ones:

1. **"the calories and macros shown for every item"** — not true on this site.
   The Fresh Fruit Bowl's figures are still pending, so the menu contradicts
   this sentence. Either her numbers arrive, or the word becomes "every bowl".
   This is the one that should not ship as written.
2. **"Life-Altering Healthy Lifestyle"** and **"Weight Loss Diet"** — outcome
   claims for a food business. Ordinary marketing, but FSSAI regulates health
   and nutrition claims in India, and a named clinical dietitian appears
   elsewhere on the site, which raises the bar rather than lowering it.
3. **Tofu** is offered in the protein path but appears nowhere else on the menu.
4. **"your portion size"** — bowls are a fixed 750 mL; only wraps have sizes.

### The "background video" on the dark sections

`components/LightField.tsx` is a slow field of drifting light behind the CTA
band and the home gallery. It is generated in the browser, not shipped as a
file: a looping clip would be megabytes, would band badly on flat dark green,
and would visibly repeat. This never repeats and weighs nothing.

It draws at **160x90** and lets the browser scale it up — the upscale *is* the
blur, so it costs a few hundred pixels of fill per frame rather than a few
hundred thousand, and runs at half frame rate on top of that. It pauses when
off-screen or when the tab is hidden, and under `prefers-reduced-motion` it
draws exactly one frame and never animates. `lftest.py` asserts that last part
by screenshotting the canvas twice and requiring a pixel delta of zero.

### The founder, and her name

The founder is **Jemima** (confirmed 6 Dec). Earlier drafts of this project said
"Jemima" — that name was wrong and has been replaced everywhere, including the
first-person line on Our Story and both WhatsApp order messages. Her photograph
is in `public/images/founder-jemima.webp` and sits on Our Story at every width.

### Wide tables on a phone

The price table is 672px inside a ~350px phone window. It scrolls, but
`hide-scrollbar` removed the only cue that it does, so the 6, 12 and 24-day
columns — including "Best Value" — were undiscoverable. `.scroll-cue` in
`globals.css` fixes it with no JavaScript: two `background-attachment: local`
cover layers travel with the content and two `scroll` shadow layers stay pinned
to the box, so a shadow appears on whichever side has more content and
disappears at each end. Apply it alongside `overflow-x-auto`; there is a
dark-surface variant for `.stage-green` and `.stage-deep`.

### The assembly section

`components/home/Assemble.tsx` — seven of Jemima's real bowls fly in from the
edges and compose into a flat-lay as you scroll. Every medallion is a
photograph of a dish she sells; nothing is illustrated or generated.

Two things make it robust. It uses CSS `position: sticky`, never GSAP's `pin` —
pin wraps the section in a spacer div and React then throws `removeChild` on
the next route change, the same trap the horizontal gallery hit. And the
*composed* position is written in CSS via `left`/`top` percentages, so the
arrangement is already correct with JavaScript disabled and under
`prefers-reduced-motion`; the scroll timeline only animates an offset back to
zero. Nothing depends on a measured pixel position, so a resize cannot
misplace it. `assembletest.py` checks the bounding-box spread shrinks as you
scroll, and that both fallbacks land composed and visible.

## Quality checks performed

- 33 end-to-end interaction tests (filters, size switching, cart, plan pricing,
  delivery calculator, contact form, mobile nav) — all passing.
- 18 motion tests with animation enabled (intro, seal, marquee, word reveals,
  progress bar, horizontal gallery, page curtain) — all passing.
- All 49 prices, calorie and macro figures verified programmatically against
  `Salsa_Salad_Website_Brief.pdf`.
- axe-core WCAG 2.1 AA audit: **0 violations** across all seven pages.
- Desktop (1440) and mobile (390) rendering reviewed on every page; no horizontal
  overflow.
- `prefers-reduced-motion` honoured — all animation is disabled and content shown
  in its final state.
