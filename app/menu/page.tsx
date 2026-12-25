import type { Metadata } from "next";
import { breadcrumbLd, jsonLd, menuLd, pageMeta } from "@/lib/seo";
import MenuClient from "@/components/menu/MenuClient";
import CTABand from "@/components/CTABand";
import { PRICE_NOTE } from "@/lib/data";

const meta = pageMeta("menu");
export const metadata: Metadata = {
  title: meta.title, description: meta.description,
  alternates: meta.alternates, openGraph: meta.openGraph, twitter: meta.twitter,
};

export default function MenuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(menuLd())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
        { name: "Home", path: "/" }, { name: "Menu", path: "/menu/" },
      ]))} />

      <main className="shell pb-24 pt-10">
        <section data-reveal className="pb-8">
          <h1 className="t-display">Something fresh is waiting for you.</h1>
          <p className="t-body-lg mt-2 max-w-2xl text-charcoal">
            Find your favourites, discover something new and enjoy freshly prepared food from Salsa Salad.
          </p>
          <p className="t-label-sm mt-3 text-subtle">{PRICE_NOTE}</p>
        </section>

        <MenuClient />
      </main>

      <CTABand />
    </>
  );
}
