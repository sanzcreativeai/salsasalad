import pathlib
"""Cross-check the site's figures against the brief PDF, independently of how
they were typed into lib/data.ts. Exits non-zero on any mismatch."""
import re, subprocess, sys

brief = subprocess.run(
    ["pdftotext","-layout","/mnt/user-data/uploads/f9f3253b-Salsa_Salad_Website_Brief.pdf","-"],
    capture_output=True, text=True).stdout
flat = re.sub(r"\n\s+", " ", brief)
src  = open(pathlib.Path(__file__).resolve().parent.parent / "lib" / "data.ts").read()

problems, checked = [], 0

# ------------------------------------------- bowls & breakfast (name/day/kcal/protein)
row = re.compile(r"^\s*(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)\s{2,}"
                 r"(.+?)\s{2,}(\d{3})\s{2,}(\d{1,2})\s*g\s*$", re.M)
for day, name, kcal, prot in row.findall(brief):
    name = re.sub(r"\s*\(high protein, \+₹30\)", "", re.sub(r"\s+"," ",name).strip())
    checked += 1
    m = re.search(r'name: "'+re.escape(name)+r'".*?day: "(\w+)".*?macros: \{ kcal: (\d+), protein: (\d+) \}', src, re.S)
    if not m:
        problems.append(f"bowl/breakfast missing from data.ts: {name}")
    elif (m.group(1), int(m.group(2)), int(m.group(3))) != (day, int(kcal), int(prot)):
        problems.append(f"{name}: brief={day},{kcal},{prot}g  site={m.group(1)},{m.group(2)},{m.group(3)}g")

# ------------------------------------------------------------------------------ wraps
# The brief's wrap names wrap across PDF lines, so verify by the numeric row instead:
# every wrap's own numbers from data.ts must appear as a contiguous row in the brief.
wraps = re.findall(
    r'name: "([A-Za-z ]+Wrap)", diet: "(\w+)", day: "([\w ]+)", (?:image: "[^"]*", )?sizes: \[\s*'
    r'\{ label: "Small", note: "[^"]*", price: (\d+), macros: \{ kcal: (\d+), protein: (\d+), carbs: (\d+), fat: (\d+) \} \},\s*'
    r'\{ label: "Large", note: "[^"]*", price: (\d+), macros: \{ kcal: (\d+), protein: (\d+), carbs: (\d+), fat: (\d+) \} \}', src)
if len(wraps) != 9:
    problems.append(f"expected 9 wraps in data.ts, parsed {len(wraps)}")
for name, diet, day, sp, sk, spr, sc, sf, lp, lk, lpr, lc, lf in wraps:
    checked += 1
    pat = rf"{sk}, {spr}, {sc}, {sf}\s+₹{sp}\s+{lk}, {lpr}, {lc}, {lf}\s+₹{lp}"
    if not re.search(pat, flat):
        problems.append(f"{name}: row not found in brief -> S {sk}/{spr}/{sc}/{sf} ₹{sp} | L {lk}/{lpr}/{lc}/{lf} ₹{lp}")
    # the name must still exist somewhere in the brief (allowing the line break)
    if not all(re.search(r"\b" + re.escape(w) + r"\b", brief) for w in name.split()):
        problems.append(f"{name}: name words not found in brief")
    # day/diet sanity
    if day not in ("Any day",) and day not in brief:
        problems.append(f"{name}: day {day} not in brief")

# ------------------------------------------------------------------------ meal plans
PLAN_ROWS = {
 r"Breakfast only \(oats or chia oats\)": ("breakfast","veg"),
 r"Lunch only, veg":                       ("lunch","veg"),
 r"Lunch only, non-veg":                   ("lunch","nonveg"),
 r"Dinner only, veg":                      ("dinner","veg"),
 r"Dinner only, non-veg":                  ("dinner","nonveg"),
 r"Breakfast \+ Lunch \+ Dinner, veg":     ("bld","veg"),
 r"Breakfast \+ Lunch \+ Dinner, non-veg": ("bld","nonveg"),
 r"Breakfast \+ Lunch, veg":               ("bl","veg"),
 r"Breakfast \+ Lunch, non-veg":           ("bl","nonveg"),
 r"Lunch \+ Dinner, veg":                  ("ld","veg"),
 r"Lunch \+ Dinner, non-veg":              ("ld","nonveg"),
}
PLANS_SRC = src[src.index("export const PLANS: Plan[]"):src.index("export function planPrice")]
BF = [int(x) for x in re.search(r"const BF = \{ 1: (\d+), 3: (\d+), 6: (\d+), 12: (\d+), 24: (\d+) \}", src).groups()]

for label, (pid, diet) in PLAN_ROWS.items():
    checked += 1
    # anchor at line start so "Lunch + Dinner" can't match inside "Breakfast + Lunch + Dinner"
    m = re.search(r"^\s*" + label + r"\s+₹([\d,]+)\s+₹([\d,]+)\s+₹([\d,]+)\s+₹([\d,]+)\s+₹([\d,]+)", brief, re.M)
    if not m:
        problems.append(f"brief row unreadable: {label}"); continue
    want = [int(x.replace(",","")) for x in m.groups()]

    seg = re.search(r'id: "' + pid + r'",(.*?)(?=\n  \{ id: "|\n\];)', PLANS_SRC, re.S)
    if not seg:
        problems.append(f"plan {pid} not found in data.ts"); continue
    dm = re.search(diet + r": \{ 1: (\d+), 3: (\d+), 6: (\d+), 12: (\d+), 24: (\d+) \}", seg.group(1))
    if dm:
        got = [int(x) for x in dm.groups()]
    elif re.search(r"\.\.\.BF", seg.group(1)):
        got = BF
    else:
        problems.append(f"plan {pid}/{diet} prices unreadable in data.ts"); continue
    if got != want:
        problems.append(f"{label.replace(chr(92),'')}: brief={want} site={got}")

# ----------------------------------------------------------------------- other facts
for label, cond in [
    ("Fresh Fruit Bowl ₹199",      "price: 199" in src and "₹199" in brief),
    ("Booster price left unset",   "BOOSTER_PRICE: number | null = null" in src),
    ("Fruit bowl macros unset",    "macros: null" in src),
    ("Free radius 5 km",           "freeRadiusKm: 5" in src and "Within 5 km" in brief),
    ("₹10 per extra km",           "perExtraKm: 10" in src and "₹10 for every additional kilometre" in brief),
    ("Protein surcharge ₹30",      src.count("surcharge: 30") == 2 and "+₹30" in brief),
    ("WhatsApp number",            "917010262208" in src and "70102 62208" in brief),
    ("Instagram handle",           "salsa_salad88" in src and "salsa_salad88" in brief),
    ("Dietitian Instagram",        "dietitian.sebatini" in src and "dietitian.sebatini" in brief),
    ("12 days = Popular",          '12: { label: "12 days", validity: "Use within 4 weeks", badge: "Popular" }' in src),
    ("24 days = Best value",       '24: { label: "24 days", validity: "Use within 6 weeks", badge: "Best value" }' in src),
]:
    checked += 1
    if not cond: problems.append(f"check failed: {label}")

print(f"Checked {checked} figures and facts against the brief PDF.")
if problems:
    print(f"\n{len(problems)} MISMATCHES:")
    for p in problems: print("  -", p)
    sys.exit(1)
print("✓ Every figure on the site matches the brief.")
