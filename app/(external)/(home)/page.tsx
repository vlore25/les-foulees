import FeaturedEvent from "@/components/PageComp/homePagComp/FeaturedEvent";
import HomeHero from "@/components/PageComp/homePagComp/HomeHero";
import SocialProof from "@/components/PageComp/homePagComp/SocialProof";
import TrainingSchedule from "@/components/PageComp/homePagComp/TrainingSchedule";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FeaturedEvent />
      <div className="flex flex-col gap-8 sm:gap-17 lg:gap-17 my-7 sm:my-16 lg:my-18 max-w-6xl mx-auto px-4">
        <SocialProof />
        <TrainingSchedule />
      </div>

    </>
  );
}