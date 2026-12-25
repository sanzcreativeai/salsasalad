/**
 * SALSA SALAD — single source of truth.
 *
 * Every number here is transcribed from the client brief
 * (Salsa_Salad_Website_Brief.pdf) and the menu catalog (Salsa_Salad_Catalog_v6.pdf).
 * Nothing is estimated or invented. Items the client has not supplied yet are
 * marked `null` and render as a visible "to be confirmed" placeholder.
 */

/* ------------------------------------------------------------------ brand */

export const BRAND = {
  name: "Salsa Salad",
  tagline: "Fresh. Bold. Healing.",
  /**
   * The client's designer proposes "Fresh food. Good mood. Every day." across
   * all seven pages. Not switched on: a tagline is brand identity and the
   * brief says not to change business information without the client saying
   * so. Swap the two lines once Jemima confirms — nothing else needs editing.
   */
  taglineProposed: "Fresh food. Good mood. Every day.",
  philosophy: "Know what is on your plate. Eat the right food at the right time.",
  founded: 2024,
  founder: "Jemima",
  city: "Chennai",
  kitchen: "Karapakkam, Chennai, Tamil Nadu, India",
  phone: "+91 70102 62208",
  phoneHref: "tel:+917010262208",
  whatsapp: "https://wa.me/917010262208",
  instagram: "https://www.instagram.com/salsa_salad88/",
  instagramHandle: "@salsa_salad88",
  dietitianInstagram: "https://www.instagram.com/dietitian.sebatini/",
  dietitianHandle: "@dietitian.sebatini",
  /** Google Maps pin not yet supplied by the client. */
  mapsUrl: null as string | null,
} as const;

/* -------------------------------------------------------------------- days */

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
export type Day = (typeof DAYS)[number] | "Any day";
export const DAY_SHORT: Record<string, string> = {
  Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed",
  Thursday: "Thu", Friday: "Fri", Saturday: "Sat", "Any day": "Any",
};

const WEEKDAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"] as const;

/**
 * Today, clamped to the Mon–Sat kitchen week (Sunday previews Monday).
 *
 * Resolved in the kitchen's own timezone, deliberately. `new Date().getDay()`
 * reads the *caller's* clock, which is wrong twice over: the build machine runs
 * UTC and is a day behind Chennai from 18:30 IST onward, and a customer abroad
 * would be shown their day rather than the day Jemima is actually cooking.
 *
 * CALLERS: never seed server-rendered state with this. The site is a static
 * export, so anything this returns at build time is frozen into the HTML. Call
 * it after mount — see WeekRail.
 */
export function kitchenToday(): (typeof DAYS)[number] {
  const name = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const i = Math.max(0, WEEKDAY_NAMES.indexOf(name as (typeof WEEKDAY_NAMES)[number]));
  return DAYS[i === 0 ? 0 : i - 1];
}

/* ------------------------------------------------------------------- types */

export type Diet = "veg" | "nonveg";
export type Macros = { kcal: number; protein: number; carbs?: number; fat?: number };

export type MenuItem = {
  id: string;
  name: string;
  diet: Diet;
  day: Day;
  volume?: string;
  /** Item photograph, when the client has supplied one for this exact dish. */
  image?: string;
  /** Single-size items (bowls, breakfast, fruit bowl). */
  macros?: Macros | null;
  /** Two-size items (wraps). */
  sizes?: { label: "Small" | "Large"; note: string; price: number; macros: Macros }[];
  price?: number | null;
  surcharge?: number;
  badge?: string;
  note?: string;
};

export type Category = {
  id: string;
  title: string;
  kicker: string;
  blurb: string;
  image: string;
  items: MenuItem[];
};

/* -------------------------------------------------------------------- menu */

export const VEG_BOWLS: MenuItem[] = [
  { id: "multi-sprouts", name: "Multi-Sprouts Bowl", diet: "veg", day: "Monday", volume: "750 mL", image: "/images/items/multi-sprouts-card.webp", macros: { kcal: 397, protein: 18 } },
  { id: "grilled-paneer", name: "Grilled Paneer Bowl", diet: "veg", day: "Tuesday", volume: "750 mL", image: "/images/items/grilled-paneer-card.webp", macros: { kcal: 548, protein: 26 } },
  { id: "protein-xl", name: "Protein XL Bowl", diet: "veg", day: "Wednesday", volume: "750 mL", macros: { kcal: 766, protein: 47 }, surcharge: 30, badge: "High protein" },
  { id: "burrito-veg", name: "Burrito Veg Bowl", diet: "veg", day: "Thursday", volume: "750 mL", macros: { kcal: 404, protein: 18 } },
  { id: "multiveggie", name: "Multiveggie Bowl with Protein", diet: "veg", day: "Friday", volume: "750 mL", macros: { kcal: 516, protein: 24 } },
  { id: "caesar-veg", name: "Caesar Bowl (veg)", diet: "veg", day: "Saturday", volume: "750 mL", image: "/images/items/caesar-veg-card.webp", macros: { kcal: 493, protein: 26 } },
];

export const NONVEG_BOWLS: MenuItem[] = [
  { id: "chicken-tikka", name: "Chicken Tikka Bowl", diet: "nonveg", day: "Monday", volume: "750 mL", image: "/images/items/chicken-tikka-card.webp", macros: { kcal: 400, protein: 42 } },
  { id: "grilled-chicken", name: "Grilled Chicken Bowl", diet: "nonveg", day: "Tuesday", volume: "750 mL", image: "/images/items/grilled-chicken-card.webp", macros: { kcal: 473, protein: 49 } },
  { id: "mexican-salsa", name: "Mexican Salsa Bowl", diet: "nonveg", day: "Wednesday", volume: "750 mL", macros: { kcal: 532, protein: 52 } },
  { id: "burrito-nonveg", name: "Burrito Non-Veg Bowl", diet: "nonveg", day: "Thursday", volume: "750 mL", macros: { kcal: 524, protein: 56 } },
  { id: "mega-protein", name: "Mega Protein Bowl", diet: "nonveg", day: "Friday", volume: "750 mL", macros: { kcal: 663, protein: 61 }, surcharge: 30, badge: "High protein" },
  { id: "roasted-chicken", name: "Roasted Chicken Bowl", diet: "nonveg", day: "Saturday", volume: "750 mL", macros: { kcal: 493, protein: 42 } },
];

export const BREAKFAST: MenuItem[] = [
  { id: "apple-cinnamon", name: "Apple Cinnamon Oats", diet: "veg", day: "Monday", volume: "750 mL", macros: { kcal: 599, protein: 19 }, note: "Oats bowl" },
  { id: "tiramisu-chia", name: "Tiramisu Chia Oats", diet: "veg", day: "Tuesday", volume: "750 mL", image: "/images/items/tiramisu-chia-card.webp", macros: { kcal: 550, protein: 26 }, note: "Chia oats" },
  { id: "dark-choc-chia", name: "Dark Chocolate Chia Oats", diet: "veg", day: "Wednesday", volume: "750 mL", macros: { kcal: 626, protein: 25 }, note: "Chia oats" },
  { id: "muesli", name: "Muesli Oats Bowl", diet: "veg", day: "Thursday", volume: "750 mL", image: "/images/items/muesli-card.webp", macros: { kcal: 608, protein: 24 }, note: "Oats bowl" },
  { id: "dry-fruits-chia", name: "Dry Fruits Chia Oats Bowl", diet: "veg", day: "Friday", volume: "750 mL", macros: { kcal: 651, protein: 23 }, note: "Chia oats" },
  { id: "peanuts-fruits", name: "Peanuts Mixed Fruits Oats", diet: "veg", day: "Saturday", volume: "750 mL", macros: { kcal: 660, protein: 24 }, note: "Oats bowl" },
];

export const WRAPS: MenuItem[] = [
  { id: "shredded-chicken", name: "Shredded Chicken Wrap", diet: "nonveg", day: "Monday", sizes: [
    { label: "Small", note: "Regular", price: 169, macros: { kcal: 334, protein: 31, carbs: 37, fat: 7 } },
    { label: "Large", note: "1.5× filling", price: 229, macros: { kcal: 506, protein: 46, carbs: 56, fat: 10 } }] },
  { id: "shredded-paneer", name: "Shredded Paneer Wrap", diet: "veg", day: "Monday", sizes: [
    { label: "Small", note: "Regular", price: 159, macros: { kcal: 399, protein: 21, carbs: 39, fat: 18 } },
    { label: "Large", note: "1.5× filling", price: 219, macros: { kcal: 602, protein: 32, carbs: 59, fat: 27 } }] },
  { id: "soya-chops", name: "Soya Chops Wrap", diet: "veg", day: "Tuesday", sizes: [
    { label: "Small", note: "Regular", price: 139, macros: { kcal: 328, protein: 20, carbs: 43, fat: 9 } },
    { label: "Large", note: "1.5× filling", price: 189, macros: { kcal: 495, protein: 30, carbs: 65, fat: 13 } }] },
  { id: "paneer-tikka", name: "Paneer Tikka Wrap", diet: "veg", day: "Wednesday", image: "/images/photo-wrap.webp", sizes: [
    { label: "Small", note: "Regular", price: 159, macros: { kcal: 401, protein: 20, carbs: 38, fat: 18 } },
    { label: "Large", note: "1.5× filling", price: 219, macros: { kcal: 611, protein: 31, carbs: 58, fat: 28 } }] },
  { id: "peri-chicken", name: "Peri Peri Chicken Wrap", diet: "nonveg", day: "Thursday", sizes: [
    { label: "Small", note: "Regular", price: 169, macros: { kcal: 326, protein: 26, carbs: 37, fat: 8 } },
    { label: "Large", note: "1.5× filling", price: 229, macros: { kcal: 491, protein: 40, carbs: 55, fat: 12 } }] },
  { id: "peri-paneer", name: "Peri Peri Paneer Wrap", diet: "veg", day: "Thursday", sizes: [
    { label: "Small", note: "Regular", price: 159, macros: { kcal: 399, protein: 19, carbs: 38, fat: 19 } },
    { label: "Large", note: "1.5× filling", price: 219, macros: { kcal: 608, protein: 29, carbs: 57, fat: 29 } }] },
  { id: "egg-wrap", name: "Egg Wrap", diet: "nonveg", day: "Friday", sizes: [
    { label: "Small", note: "Regular", price: 139, macros: { kcal: 372, protein: 17, carbs: 36, fat: 17 } },
    { label: "Large", note: "1.5× filling", price: 189, macros: { kcal: 558, protein: 26, carbs: 54, fat: 26 } }] },
  { id: "multigrain-chicken", name: "Multigrain Chicken Wrap", diet: "nonveg", day: "Any day", sizes: [
    { label: "Small", note: "Regular", price: 169, macros: { kcal: 337, protein: 30, carbs: 36, fat: 8 } },
    { label: "Large", note: "1.5× filling", price: 229, macros: { kcal: 517, protein: 46, carbs: 55, fat: 12 } }] },
  { id: "multigrain-paneer", name: "Multigrain Paneer Wrap", diet: "veg", day: "Any day", sizes: [
    { label: "Small", note: "Regular", price: 159, macros: { kcal: 402, protein: 20, carbs: 37, fat: 19 } },
    { label: "Large", note: "1.5× filling", price: 219, macros: { kcal: 613, protein: 31, carbs: 58, fat: 29 } }] },
];

export const FRUIT_BOWL: MenuItem[] = [
  { id: "fresh-fruit-bowl", name: "Fresh Fruit Bowl", diet: "veg", day: "Any day", price: 199,
    macros: null, note: "Seasonal fruits, cut and packed fresh for you" },
];

/** Booster drinks: the client has not supplied a price yet. */
export const BOOSTERS: { id: string; name: string; day: Day; accent: string }[] = [
  { id: "amla", name: "Amla, Curry Leaves & Ginger Juice", day: "Monday", accent: "#4F7A3A" },
  { id: "abc", name: "ABC Juice (Apple, Beet, Carrot)", day: "Tuesday", accent: "#B0215B" },
  { id: "ash-gourd", name: "Ash Gourd Juice", day: "Wednesday", accent: "#6FA368" },
  { id: "carrot-ginger", name: "Carrot Ginger Lemon Juice", day: "Thursday", accent: "#D97B22" },
  { id: "mint-pineapple", name: "Mint Pineapple Glow Juice", day: "Friday", accent: "#D9AE2B" },
  { id: "watermelon", name: "Watermelon Mint Lemon Juice", day: "Saturday", accent: "#D94B6A" },
];

export const BOOSTER_PRICE: number | null = null; // awaiting client

export const CATEGORIES: Category[] = [
  { id: "veg-bowls", title: "Veg Bowls", kicker: "Lunch & dinner", blurb: "Six bowls, one for each day of the week. Built on fibre-rich vegetables and a proper serving of protein.", image: "/images/items/multi-sprouts-card.webp", items: VEG_BOWLS },
  { id: "non-veg-bowls", title: "Non-Veg Bowls", kicker: "Lunch & dinner", blurb: "Grilled, roasted and tikka-spiced. Every bowl clears 42 g of protein, and the highest clears 61 g.", image: "/images/items/grilled-chicken-card.webp", items: NONVEG_BOWLS },
  { id: "breakfast", title: "Breakfast", kicker: "Before 9 AM", blurb: "Chia oats and oats bowls, soaked overnight and finished in the morning. At your door before the day starts.", image: "/images/items/muesli-card.webp", items: BREAKFAST },
  { id: "wraps", title: "Wraps", kicker: "Small & Large", blurb: "The one thing on the menu you can eat with one hand. Large is the same wrap with 1.5× the filling.", image: "/images/photo-wrap.webp", items: WRAPS },
  { id: "fruit-bowl", title: "Fruit Bowl", kicker: "Any day", blurb: "Seasonal fruit, cut the morning it goes out. No syrup, no dressing, nothing added.", image: "/images/photo-fruit-bowl.webp", items: FRUIT_BOWL },
];

/* ------------------------------------------------------------- pillars ---
 * The three things the brand leads with, supplied by the client (22 Dec) as
 * their motto. These are the short form; PATHS below carries Jemima's own
 * longer wording for the Meal Plans page.
 *
 * The client's designer's seven-page deck has no section for these, so the
 * homepage slot for them is ours. They are deliberately set without emoji:
 * the design system rules out "excessive icons", and 💪🥗⚖️ next to DM Serif
 * Display reads as a different, cheaper brand.
 */
export const PILLARS = [
  {
    id: "high-protein",
    index: "01",
    name: "High protein",
    blurb: "To support your daily protein needs.",
  },
  {
    id: "balanced",
    index: "02",
    name: "Balanced meals",
    blurb:
      "The right mix of protein, fibre and carbs, instead of plates heavy in rice and light on vegetables.",
  },
  {
    id: "weight-loss",
    index: "03",
    name: "Weight loss challenge",
    blurb: "Curated meals with dietitian support.",
  },
] as const;

/* ------------------------------------------------------ delivery areas ---
 * Supplied in the client's designer's Delivery and Contact pages. Named
 * neighbourhoods are worth more than "across Chennai" both to a reader
 * checking whether they are covered and to local search.
 */
export const DELIVERY_AREAS = {
  free: [
    "Karapakkam", "Thoraipakkam", "Perungudi", "Sholinganallur",
    "Navalur", "Okkiyam Thoraipakkam", "Kandanchavadi", "Semmancheri",
  ],
  beyond: ["Medavakkam", "Pallikaranai", "Siruseri", "Velachery"],
} as const;

/* ------------------------------------------------------------- the FAQs ---
 * Wording from the designer's pages, checked against DELIVERY, PLANS and
 * DURATIONS above. Anything the client has not confirmed — the order
 * cut-off, payment methods — is left as "message us", which is true.
 */
export const FAQS = {
  plans: [
    { q: "How do the plan days and start dates work?",
      a: "Plans run Monday to Saturday. A 3-day plan is used within 1 week, 6 days within 2 weeks, 12 days within 4 weeks, and 24 days within 6 weeks. You tell us which days you want." },
    { q: "Can I mix vegetarian and non-vegetarian meals?",
      a: "Plan prices are set per diet, but message us on WhatsApp with what you would like and we will work out the right plan and total with you." },
    { q: "Is delivery included in the plan price?",
      a: "Yes, delivery is free within 5 km of our Karapakkam kitchen. Beyond that it is ₹10 for every additional kilometre. Breakfast and lunch arrive before 9:00 AM; dinner arrives before 6:00 PM." },
    { q: "How do I pay for a meal plan?",
      a: "Meal plans are paid in advance. Nothing is charged online — we confirm your total and share payment details when we reply to your WhatsApp message." },
  ],
  delivery: [
    { q: "Do you deliver to my area?",
      a: "We deliver from our Karapakkam kitchen across OMR and the surrounding Chennai neighbourhoods. Share your pin on WhatsApp if you would like us to check your exact address." },
    { q: "How do I place an order?",
      a: "Pick your meals from the menu or choose a meal plan, then message us on WhatsApp with your selection and delivery address. Your order is confirmed once we reply." },
    { q: "What are your delivery charges?",
      a: "Delivery is free within 5 km of our Karapakkam kitchen. Beyond 5 km the charge is ₹10 for every additional kilometre." },
    { q: "Can I schedule an order?",
      a: "Yes. Message us ahead of time to schedule your delivery for the morning window (before 9:00 AM) or the evening one (before 6:00 PM), or choose a recurring 3, 6, 12 or 24-day plan." },
  ],
  contact: [
    { q: "What is on the menu?",
      a: "Fresh 750 mL salad bowls, whole-wheat wraps, overnight and chia oats breakfast jars, and both vegetarian and non-vegetarian meals, Monday to Saturday." },
    { q: "How do meal plans work?",
      a: "Choose 1, 3, 6, 12 or 24-day plans for breakfast, lunch, dinner or a combination. Recurring plans are paid in advance and delivered Monday to Saturday." },
    { q: "Where and when do you deliver?",
      a: "From Karapakkam across OMR and the surrounding neighbourhoods, Monday to Saturday: breakfast and lunch before 9:00 AM, dinner before 6:00 PM. Free within 5 km, ₹10 per additional kilometre." },
    { q: "How do I place an order?",
      a: "Message us on WhatsApp with your meal selection and delivery address. Your order is confirmed once our team replies." },
    { q: "Where can I see nutrition information?",
      a: "Calories and protein are listed on every bowl, breakfast and wrap, with carbohydrate and fat shown on wraps as well." },
  ],
} as const;

/* -------------------------------------------------------- meal plans */

export const DURATIONS = [1, 3, 6, 12, 24] as const;
export type Duration = (typeof DURATIONS)[number];

export const DURATION_META: Record<Duration, { label: string; validity: string; badge?: "Popular" | "Best value" }> = {
  1:  { label: "1 day",   validity: "Single day" },
  3:  { label: "3 days",  validity: "Use within 1 week" },
  6:  { label: "6 days",  validity: "Use within 2 weeks" },
  12: { label: "12 days", validity: "Use within 4 weeks", badge: "Popular" },
  24: { label: "24 days", validity: "Use within 6 weeks", badge: "Best value" },
};

export type PlanId = "breakfast" | "lunch" | "dinner" | "bl" | "ld" | "bld";

export type Plan = {
  id: PlanId;
  name: string;
  meals: string[];
  /** Breakfast is vegetarian for everyone, so the diet toggle does not apply. */
  dietApplies: boolean;
  price: Record<Diet, Record<Duration, number>>;
};

const BF = { 1: 199, 3: 590, 6: 1150, 12: 2260, 24: 4390 } as const;

export const PLANS: Plan[] = [
  { id: "breakfast", name: "Breakfast only", meals: ["Breakfast"], dietApplies: false,
    price: { veg: { ...BF }, nonveg: { ...BF } } },
  { id: "lunch", name: "Lunch only", meals: ["Lunch"], dietApplies: true,
    price: { veg: { 1: 299, 3: 890, 6: 1740, 12: 3400, 24: 6600 },
             nonveg: { 1: 329, 3: 980, 6: 1910, 12: 3750, 24: 7260 } } },
  { id: "dinner", name: "Dinner only", meals: ["Dinner"], dietApplies: true,
    price: { veg: { 1: 299, 3: 890, 6: 1740, 12: 3400, 24: 6600 },
             nonveg: { 1: 329, 3: 980, 6: 1910, 12: 3750, 24: 7260 } } },
  { id: "bl", name: "Breakfast + Lunch", meals: ["Breakfast", "Lunch"], dietApplies: true,
    price: { veg: { 1: 498, 3: 1490, 6: 2890, 12: 5670, 24: 10990 },
             nonveg: { 1: 528, 3: 1580, 6: 3070, 12: 6010, 24: 11650 } } },
  { id: "ld", name: "Lunch + Dinner", meals: ["Lunch", "Dinner"], dietApplies: true,
    price: { veg: { 1: 598, 3: 1790, 6: 3480, 12: 6810, 24: 13200 },
             nonveg: { 1: 658, 3: 1970, 6: 3820, 12: 7500, 24: 14520 } } },
  { id: "bld", name: "Breakfast + Lunch + Dinner", meals: ["Breakfast", "Lunch", "Dinner"], dietApplies: true,
    price: { veg: { 1: 797, 3: 2390, 6: 4630, 12: 9080, 24: 17590 },
             nonveg: { 1: 857, 3: 2570, 6: 4980, 12: 9760, 24: 18920 } } },
];

export function planPrice(id: PlanId, diet: Diet, days: Duration): number {
  const plan = PLANS.find((p) => p.id === id)!;
  return plan.price[plan.dietApplies ? diet : "veg"][days];
}

/** Per-day cost of a plan, used to show what the longer plans actually save. */
export function perDay(id: PlanId, diet: Diet, days: Duration): number {
  return planPrice(id, diet, days) / days;
}

/** Saving per day against the same plan bought one day at a time. */
export function savingVsSingleDay(id: PlanId, diet: Diet, days: Duration): number {
  if (days === 1) return 0;
  return Math.max(0, planPrice(id, diet, 1) * days - planPrice(id, diet, days));
}

export const PLAN_TERMS = [
  "All prices include door-to-door delivery.",
  "Plans run Monday to Saturday and are paid in advance.",
  "Protein XL and Mega Protein bowls are ₹30 extra per bowl.",
  "Booster drinks are extra and can be added to any plan.",
];

/* ---------------------------------------------------------------- delivery */

/**
 * The three goal-based paths, in Jemima's own words (supplied 5 Dec).
 *
 * Verbatim, deliberately: this is her marketing copy, not mine to rewrite.
 * Two lines in it are flagged in the README's "Claims to settle" note — the
 * macros sentence in particular is contradicted by the menu while the Fresh
 * Fruit Bowl's figures are still pending.
 */
export const PATHS = [
  {
    id: "protein",
    index: "01",
    name: "General Protein Diet",
    blurb:
      "Fuel your day with clean, protein-rich bowls. Great for gym-goers, busy professionals and anyone who wants to feel strong and full. Choose your protein (paneer, tofu, soya, chicken or egg) and your portion size, and we'll build the rest.",
    /** Her list, as given. Note: tofu appears nowhere else on the menu. */
    choices: ["Paneer", "Tofu", "Soya", "Chicken", "Egg"],
  },
  {
    id: "lifestyle",
    index: "02",
    name: "Life-Altering Healthy Lifestyle",
    blurb:
      "More than a diet, it's a new way of eating. Balanced, fresh and wholesome meals that help you build habits you can keep for life. Perfect if you want to eat right, feel energetic and start living healthier, one plate at a time.",
    choices: null as string[] | null,
  },
  {
    id: "weight-loss",
    index: "03",
    name: "Weight Loss Diet",
    blurb:
      "Portion-controlled, nutrient-dense meals with the calories and macros shown for every item, so you know exactly what's on your plate. Light on calories and big on flavour, so healthy eating never feels like punishment.",
    choices: null as string[] | null,
  },
] as const;

export const PATHS_INTRO = {
  eyebrow: "Our menus, built around you",
  title: "Pick the path that fits you.",
  blurb:
    "At Salsa Salad, every menu is curated around your goal. Pick the path that fits you, and we'll customise it to your taste, routine and expectations.",
  customise: {
    title: "Customise it your way",
    body:
      "Tell us your goal, food preferences and schedule, and we'll adjust your menu to match. Delivered to your doorstep, Monday to Saturday.",
  },
} as const;

export const DELIVERY = {
  days: "Monday to Saturday",
  slots: [
    { meal: "Breakfast & lunch", time: "Before 9:00 AM" },
    { meal: "Dinner", time: "Before 6:00 PM" },
  ],
  freeRadiusKm: 5,
  perExtraKm: 10,
} as const;

/** Delivery charge for a given distance from the Karapakkam kitchen. */
export function deliveryCharge(km: number): number {
  if (!Number.isFinite(km) || km <= DELIVERY.freeRadiusKm) return 0;
  return Math.ceil(km - DELIVERY.freeRadiusKm) * DELIVERY.perExtraKm;
}

/* ------------------------------------------------- client to-dos (visible) */

/**
 * The dietitian, taken only from what her own public professional profile
 * states. Formal qualifications, a photograph and a bio in her own words are
 * still to come — none of it is invented here.
 */
export const DIETITIAN = {
  name: "Sebatini Ignatius Manoj",
  title: "Clinical Dietitian",
  practice: "Nourish & Cherish",
  practiceRole: "Founder",
  /** Her own wording. Confirm "PMOS" — almost certainly PCOS. */
  focus: ["Diabetes", "Weight loss", "PCOS"] as string[],
  instagram: "https://www.instagram.com/dietitian.sebatini/",
  handle: "@dietitian.sebatini",
  /** Still outstanding. */
  qualifications: null as string | null,
  bio: null as string | null,
  photo: null as string | null,
} as const;

/** Rendered on the page as a quiet placeholder rather than silently invented. */
export const TBC = {
  boosterPrice: "Price to be confirmed",
  fruitBowlMacros: "Calories and protein to be confirmed",
  cutOff: "Order cut-off time and payment options to be confirmed",
  dietitianQualifications: "Formal qualifications to be supplied",
  dietitianBio: "Short bio to be supplied — in her own words, and how she works with Salsa Salad.",
  mapPin: "Google Maps pin to be added",
} as const;

/* ------------------------------------------------- single-item pricing --- */
/**
 * The brief states: "Single-bowl and breakfast prices are in the meal plans
 * below: a 1-day plan is the price of one meal." So a single item's price is
 * the 1-day plan price for that meal — derived, never hard-coded twice.
 */
export function singleItemPrice(categoryId: string, item: MenuItem): number | null {
  switch (categoryId) {
    case "veg-bowls":
      return planPrice("lunch", "veg", 1) + (item.surcharge ?? 0);
    case "non-veg-bowls":
      return planPrice("lunch", "nonveg", 1) + (item.surcharge ?? 0);
    case "breakfast":
      return planPrice("breakfast", "veg", 1);
    case "fruit-bowl":
      return item.price ?? null;
    default:
      return null; // wraps carry their own per-size prices
  }
}

export const PRICE_NOTE =
  "A single bowl or breakfast is priced as a 1-day plan. Delivery is included.";

/** Protein per 100 kcal — an honest way to compare items on the data we have. */
export function proteinDensity(m: Macros): number {
  return (m.protein / m.kcal) * 100;
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * The photograph to show for an item: its own if the client has supplied one,
 * otherwise the category shot. Drop a file at /images/items/<id>.webp and set
 * `image` on the item to upgrade it — nothing else needs changing.
 */
export function itemImage(item: MenuItem, categoryId: string): string | null {
  if (item.image) return item.image;
  return CATEGORIES.find((c) => c.id === categoryId)?.image ?? null;
}

/** True when this dish has its own photograph rather than a category stand-in. */
export const hasOwnPhoto = (item: MenuItem) => Boolean(item.image);

/**
 * Per-item photographs in the menu list.
 *
 * Off while only 7 of the 34 items have a real photograph: a list of seven
 * thumbnails and twenty-seven "photo soon" boxes reads as unfinished, and a
 * purely typographic menu reads as deliberate. Flip this to true once Jemima
 * has supplied the rest and the whole list can carry images.
 */
export const SHOW_ITEM_PHOTOS: boolean = false;

/**
 * Categories that carry a header photograph.
 *
 * Only the two main bowl categories, and only because both point at a real
 * photograph of Jemima's food (grilled paneer, chicken tikka). Wraps, the
 * fruit bowl and the boosters are stock shots, so they stay typographic rather
 * than showing someone else's food under her category heading. Breakfast has a
 * real photograph available too if it is ever wanted here.
 */
export const CATEGORY_PHOTOS = new Set(["veg-bowls", "non-veg-bowls"]);
