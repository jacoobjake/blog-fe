import { LandingDoors, LandingIntro } from "@/components/landing";
import { LANDING_DOORS, LANDING_INTRO } from "@/constants/landing";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[1200px] grow flex-col gap-14 px-4 pb-14 pt-6 sm:px-8">
      <LandingIntro content={LANDING_INTRO} />
      <LandingDoors content={LANDING_DOORS} />
    </main>
  );
}
