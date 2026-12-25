import { BRAND, DIETITIAN, CATEGORIES, DELIVERY, PLANS, VEG_BOWLS, NONVEG_BOWLS, BREAKFAST, WRAPS, FRUIT_BOWL, planPrice } from "./data";

/** The live domain. Canonicals, the sitemap and social previews build off it. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://salsasalad.in").replace(/\/$/, "");

/** Kitchen coordinates — Karapakkam, Chennai. Confirm against the Maps pin. */
export const GEO = { lat: 12.9165, lng: 80.2297 } as const;

/**
 * Neighbourhoods inside the free 5 km radius of the Karapakkam kitchen.
 * Delivery is measured by distance, not by area, so treat this as the list we
 * advertise — worth confirming with the founder before launch.
 */
export const AREAS = [
  "Karapakkam", "Thoraipakkam", "Perungudi", "Sholinganallur",
  "Navalur", "Okkiyam Thoraipakkam", "Kandanchavadi", "Semmancheri",
] as const;

export const KEYWORDS = [
  "salad delivery Chennai", "healthy food Chennai", "healthy food OMR",
  "salad delivery OMR", "meal plans Chennai", "diet food delivery Chennai",
  "high protein bowls Chennai", "healthy breakfast delivery Chennai",
  "salad Thoraipakkam", "healthy food Karapakkam", "meal plan Sholinganallur",
  "weight management meals Chennai", "fresh salad bowls Chennai",
  "chia oats Chennai", "healthy wraps Chennai", "Salsa Salad",
  /* Goal-led queries: how people search when they know what they want, rather
     than what the food is called. */
  "protein meal plan Chennai", "weight loss meal plan Chennai",
  "diet meal plan OMR", "weight loss food delivery Chennai",
  "high protein meal plan OMR", "dietitian meal plan Chennai",
  "healthy tiffin service OMR", "subscription meal plan Chennai",
  "salad near me Thoraipakkam", "healthy food delivery Perungudi",
  "diet food Navalur", "healthy meal subscription Sholinganallur",
];

export const SOCIAL_IMAGE = "/og.jpg";

type PageSeo = { title: string; description: string; path: string };

export const PAGE_SEO: Record<string, PageSeo> = {
  home: {
    title: "Salsa Salad — Healthy Food Delivery in Chennai | OMR & Thoraipakkam",
    description:
      "Fresh salad bowls, wraps and chia oats made daily in Karapakkam and delivered across OMR, Thoraipakkam, Perungudi and Sholinganallur. Calories and protein on every item. Monday to Saturday.",
    path: "/",
  },
  story: {
    title: "Our Story — Clean, Honest Food from Chennai",
    description:
      `${BRAND.founder} started Salsa Salad in Chennai in 2024 with one idea: clean, honest food you can trust, with the calories and macros printed on every item.`,
    path: "/story/",
  },
  menu: {
    title: "Menu — Salad Bowls, Wraps & Chia Oats | Chennai Delivery",
    description:
      "Every bowl, wrap, oats bowl and juice with calories, protein and prices. Veg and non-veg, a different dish each day, Monday to Saturday across OMR and Thoraipakkam.",
    path: "/menu/",
  },
  plans: {
    /* Names the three goal paths, because "protein meal plan" and "weight loss
       meal plan" are what people actually type — "meal plan" alone is not. */
    title: "Meal Plans Chennai — Protein, Weight Loss & Healthy Eating Plans",
    description:
      "Protein, weight-loss and healthy-lifestyle meal plans from ₹199 a day, veg or non-veg, 1 to 24 days. Curated with a clinical dietitian. Delivery included across OMR, Thoraipakkam and Sholinganallur.",
    path: "/plans/",
  },
  delivery: {
    title: "Delivery Areas & How to Order — OMR, Thoraipakkam, Perungudi",
    description:
      "Free delivery within 5 km of our Karapakkam kitchen, ₹10 per extra kilometre. Breakfast and lunch before 9 AM, dinner before 6 PM, Monday to Saturday.",
    path: "/delivery/",
  },
  dietitian: {
    title: "Our Dietitian — Sebatini Ignatius Manoj, Clinical Dietitian",
    description:
      "Salsa Salad works with clinical dietitian Sebatini Ignatius Manoj, founder of Nourish & Cherish, so every bowl, wrap and oats bowl supports healthy everyday eating.",
    path: "/dietitian/",
  },
  contact: {
    title: "Contact — Order on WhatsApp | Karapakkam, Chennai",
    description:
      "Order or ask us anything on WhatsApp at +91 70102 62208. Salsa Salad is based in Karapakkam, Chennai and delivers across OMR Monday to Saturday.",
    path: "/contact/",
  },
};

/* ------------------------------------------------------- structured data --- */

export function localBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: BRAND.name,
    slogan: BRAND.tagline,
    description: PAGE_SEO.home.description,
    url: SITE_URL,
    telephone: "+917010262208",
    image: `${SITE_URL}${SOCIAL_IMAGE}`,
    logo: `${SITE_URL}/images/logo.png`,
    priceRange: "₹₹",
    servesCuisine: ["Healthy", "Salads", "Wraps", "Breakfast", "Juices"],
    foundingDate: "2024",
    founder: { "@type": "Person", name: BRAND.founder },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Karapakkam",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600097",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng },
    areaServed: AREAS.map((a) => ({ "@type": "Place", name: `${a}, Chennai` })),
    hasDeliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      opens: "07:00", closes: "18:00",
    }],
    sameAs: [BRAND.instagram],
    hasMenu: `${SITE_URL}/menu/`,
    potentialAction: {
      "@type": "OrderAction",
      target: { "@type": "EntryPoint", urlTemplate: BRAND.whatsapp, actionPlatform: "http://schema.org/MobileWebPlatform" },
      deliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
    },
  };
}

export function menuLd() {
  const section = (name: string, items: { name: string; macros?: { kcal: number; protein: number } | null; price?: number | null; sizes?: { price: number }[] }[], price?: number | null) => ({
    "@type": "MenuSection",
    name,
    hasMenuItem: items.map((i) => {
      const p = i.sizes?.length ? i.sizes[0].price : (i.price ?? price ?? null);
      return {
        "@type": "MenuItem",
        name: i.name,
        ...(i.macros ? {
          nutrition: {
            "@type": "NutritionInformation",
            calories: `${i.macros.kcal} kcal`,
            proteinContent: `${i.macros.protein} g`,
          },
        } : {}),
        ...(p != null ? { offers: { "@type": "Offer", price: p, priceCurrency: "INR" } } : {}),
      };
    }),
  });

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE_URL}/menu/#menu`,
    name: `${BRAND.name} Menu`,
    inLanguage: "en-IN",
    hasMenuSection: [
      section("Veg Bowls", VEG_BOWLS, planPrice("lunch", "veg", 1)),
      section("Non-Veg Bowls", NONVEG_BOWLS, planPrice("lunch", "nonveg", 1)),
      section("Breakfast", BREAKFAST, planPrice("breakfast", "veg", 1)),
      section("Wraps", WRAPS),
      section("Fruit Bowl", FRUIT_BOWL),
    ],
  };
}

export function faqLd(faq: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND.name,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#restaurant` },
  };
}

/** Drop-in <script type="application/ld+json"> payload. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data) });

/** Shared metadata shape for a page. */
export function pageMeta(key: keyof typeof PAGE_SEO) {
  const p = PAGE_SEO[key];
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `${SITE_URL}${p.path}` },
    openGraph: {
      title: p.title,
      description: p.description,
      url: `${SITE_URL}${p.path}`,
      siteName: BRAND.name,
      locale: "en_IN",
      type: "website" as const,
      images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: `${BRAND.name} — ${BRAND.tagline}` }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: p.title,
      description: p.description,
      images: [SOCIAL_IMAGE],
    },
  };
}

export { DELIVERY, CATEGORIES, PLANS };

/**
 * The dietitian as a Person, linked to the business she advises. Only fields
 * the client has actually supplied are emitted — no invented credentials.
 * `knowsAbout` carries her stated areas of focus, which is honest about what
 * she works on without claiming a qualification we have not seen.
 */
export function personLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: DIETITIAN.name,
    jobTitle: DIETITIAN.title,
    worksFor: { "@type": "Organization", name: DIETITIAN.practice },
    knowsAbout: DIETITIAN.focus,
    sameAs: [DIETITIAN.instagram],
    affiliation: { "@type": "Restaurant", name: BRAND.name, url: SITE_URL },
  };
}
