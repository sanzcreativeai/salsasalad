# Deploying salsasalad.in

The site is a Next.js **static export** — `npm run build` writes plain HTML, CSS,
JS and images into `out/`. There is no server, no database and no Node process at
request time, so it runs on any static host, and on the free tier of all of them.

---

## Do these in this order

The order matters: **the domain goes last.** Point `salsasalad.in` at the site only
after Jemima has seen it and said yes, so nobody lands on a URL that is still being
argued over.

### 1. Put the code in a private GitHub repo

```bash
git init
git add .
git commit -m "Salsa Salad website"
git branch -M main
git remote add origin git@github.com:<you>/salsa-salad.git
git push -u origin main
```

`.gitignore` already excludes `node_modules/`, `.next/`, `out/` and `out-artifact/`.
Keep the repo **private** — it holds Jemima's full price list and the WhatsApp number.

Hosting from a repo rather than dragging a folder in is what makes steps 5 and 6
possible. A drag-and-drop deploy cannot rebuild itself.

### 2. Connect the repo to a host

| | Netlify | Vercel | Cloudflare Pages |
|---|---|---|---|
| Config file in repo | `netlify.toml` ✓ | `vercel.json` ✓ | set in dashboard |
| Build command | `npm run build` | `npm run build` | `npm run build` |
| Publish directory | `out` | `out` | `out` |
| Free custom domain + SSL | ✓ | ✓ | ✓ |

All three are fine. **Netlify** is the one I'd pick for this: the config is already
committed, build hooks are on the free plan, and the headers in `netlify.toml`
apply without touching a dashboard.

One environment variable to set, whichever host:

```
NEXT_PUBLIC_SITE_URL = https://salsasalad.in
```

Canonical tags, `sitemap.xml`, `robots.txt` and the WhatsApp/social preview URLs are
all built from it. Netlify reads it from `netlify.toml` already; on Vercel and
Cloudflare add it in the project's environment-variables screen.

### 3. Check it on the host's temporary URL

The first deploy gives you something like `salsa-salad.netlify.app`. Walk every page
on a phone before going further:

- `/` — hero cross-dissolve runs, bowls assemble on scroll, week rail shows the real
  current day
- `/menu` — all 34 items, prices match the catalogue, the price table scrolls
  sideways with the fade cue visible at the edge
- `/plans` — the three paths read correctly
- `/dietitian` — Sebatini's section (see the open items below)
- `/story`, `/delivery`, `/contact`
- every WhatsApp button opens a chat with +91 70102 62208 and a pre-filled message

### 4. Show Jemima, on that temporary URL

This is the step to not skip. Everything still outstanding in her column — the 27
items without photos, the booster price, the fruit-bowl macros, the order cut-off,
the Maps pin, Sebatini's qualifications and his consent to be named — is easier to
collect while she's looking at the live site than over WhatsApp in the abstract.

### 5. Point the domain

Add `salsasalad.in` in the host's domain settings **first** — it then shows you the
exact records for your project, which beats copying them from anywhere, including
here. The shape is the same everywhere: an A record on the apex, a CNAME on `www`.

At the registrar's DNS panel, delete any existing A/AAAA records on the apex first;
a stale record from a parked page blocks verification.

**Netlify**
<cite index="9-1">If the DNS provider supports ALIAS, ANAME or flattened CNAME records, point the apex at `apex-loadbalancer.netlify.com`; if it does not, add an A record pointing to `75.2.60.5`</cite>, and <cite index="5-1">a CNAME on `www` pointing to `{your-site-name}.netlify.app`</cite>.

**Vercel**
<cite index="21-1">An A record on the apex, value `76.76.21.21` for most projects, paired with a `www` CNAME to the target shown on the domain card; SSL is provisioned automatically once DNS propagates</cite>.

Prefer the ALIAS/ANAME form on Netlify if your registrar offers it — it survives a
load-balancer IP change, and <cite index="8-1">Netlify has rotated those IPs before</cite>.

Then set the redirect direction in the host (apex → www, or www → apex) so only one
of them is canonical. `NEXT_PUBLIC_SITE_URL` must match whichever you choose.

HTTPS is automatic and free on all three. Give DNS up to a day, though it is usually
minutes.

### 6. Turn on the nightly rebuild

`.github/workflows/nightly.yml` is committed and ready; it needs one secret.

1. Host → create a **build hook** (Netlify: Site configuration → Build & deploy →
   Build hooks. Vercel: Settings → Git → Deploy Hooks). Copy the URL.
2. GitHub repo → Settings → Secrets and variables → Actions → New repository secret,
   named `BUILD_HOOK_URL`, pasting that URL.
3. Actions tab → Nightly rebuild → Run workflow, to confirm it fires.

It runs at 00:50 IST and does nothing but ask the host to rebuild.

**Why it is not optional.** In the browser, the week rail reads the real date in
`Asia/Kolkata` and highlights the right day — a visitor always sees the truth. But
the HTML sitting on the CDN was written at build time. Without a nightly rebuild,
the page Google indexes says "today" above whichever day the site last deployed, and
the footer's copyright year freezes on 2026.

### 7. Google

Code cannot do this part, and it outranks everything in the repo for local search.

1. **Google Business Profile** — claim and verify the Karapakkam listing. Category,
   hours, the real photos, the WhatsApp number, the service area. A verified profile
   is what puts Salsa Salad in the map pack for "salad delivery Karapakkam"; no
   amount of schema markup substitutes for it.
2. **Search Console** — add `salsasalad.in`, verify by DNS TXT, submit
   `https://salsasalad.in/sitemap.xml`.
3. Once the profile is live, send me the `google.com/maps/place/...` URL so the
   `Restaurant` schema can carry `hasMap` and the contact page can link the pin.

---

## What is still open

**Needs Jemima**
- photos for 27 of the 34 items
- booster price
- fruit bowl: kcal and protein
- order cut-off time, and which payment methods
- the Google Maps pin
- Sebatini's qualifications, bio, and his consent to be named on the site
- PMOS or PCOS — the catalogue says one, the convention is the other
- whether the 5 new items in catalogue v8 are real and on sale
- tofu, and portion sizes

**Needs you**
- the line claiming "calories and macros shown for every item" — the fruit bowl has
  none, so it is currently false. "every bowl" fixes it
- keep or soften "Life-Altering Healthy Lifestyle" and "Weight Loss Diet"
- 3 stock tiles on the homepage, 1 stock breakfast shot on Our Story, and one gallery
  slide captioned with a real dish over a stock photo — all should be swapped for
  Jemima's own images or pulled
- final wording for the three paths, so the page metadata can be finished

None of these block a deploy. They block telling Jemima it is finished.

---

## Rebuilding locally

```bash
npm ci
npm run build      # → out/
npx serve out      # preview the real static output
```

Tests, all of which should pass before any deploy:

```bash
python3 tests/verify_data.py    # all 49 prices and macros against the catalogue
python3 tests/qa.py
python3 tests/a11y.py
python3 tests/datetest.py       # guards the build-time-date trap
python3 tests/functest.py
python3 tests/layoutaudit.py
```

## One warning

`out-artifact/` is only for the Claude artifact host, which rejects paths beginning
with an underscore, so `pack-artifact.sh` renames `_next` to `next-assets`. **Never
deploy `out-artifact/`.** Real hosts want plain `out/` with `_next` intact.
