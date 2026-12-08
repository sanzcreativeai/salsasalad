import Hero from "@/components/home/Hero";
import Philosophy from "@/components/home/Philosophy";
import WeekRail from "@/components/home/WeekRail";
import Gallery from "@/components/home/Gallery";
import Categories from "@/components/home/Categories";
import Nutrition from "@/components/home/Nutrition";
import PlansTeaser from "@/components/home/PlansTeaser";
import DeliveryStrip from "@/components/home/DeliveryStrip";
import CTABand from "@/components/CTABand";
import Marquee from "@/components/Marquee";
import DietitianBar from "@/components/home/DietitianBar";
import Assemble from "@/components/home/Assemble";

const TICKER = [
  "Fresh. Bold. Healing.",
  "Know what is on your plate",
  "750 mL bowls",
  "Calories & protein on every item",
  "Chennai, Monday to Saturday",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <div className="stage-cream">
        <Marquee items={TICKER} />
      </div>
      <WeekRail />
      <Assemble />
      <Gallery />
      <Categories />
      <Nutrition />
      <DietitianBar />
      <PlansTeaser />
      <DeliveryStrip />
      <CTABand />
    </>
  );
}
