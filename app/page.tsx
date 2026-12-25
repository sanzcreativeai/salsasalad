import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import Favourites from "@/components/home/Favourites";
import ExploreMenu from "@/components/home/ExploreMenu";
import WhySalsa from "@/components/home/WhySalsa";
import WeekRail from "@/components/home/WeekRail";
import PlansTeaser from "@/components/home/PlansTeaser";
import FounderStory from "@/components/home/FounderStory";
import CTABand from "@/components/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* The client's three pillars. Not in the designer's deck — see
          components/home/Pillars.tsx for how it is built from their parts. */}
      <Pillars />
      <Favourites />
      <ExploreMenu />
      <WhySalsa />
      <WeekRail />
      <PlansTeaser />
      <FounderStory />
      <CTABand />
    </>
  );
}
