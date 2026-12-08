import { AwardsAndFeedback } from "@/components/sections/AwardsAndFeedback";
import { CtaBand } from "@/components/sections/CtaBand";
import { Departments } from "@/components/sections/Departments";
import { DoctorsGrid } from "@/components/sections/DoctorsGrid";
import { Hero } from "@/components/sections/Hero";
import { QuickActions } from "@/components/sections/QuickActions";
import { Stats } from "@/components/sections/Stats";
import { VisitUs } from "@/components/sections/VisitUs";
import { WhyFacilities } from "@/components/sections/WhyFacilities";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <Departments />
      <Stats />
      <DoctorsGrid />
      <WhyFacilities />
      <AwardsAndFeedback />
      <VisitUs />
      <CtaBand />
    </>
  );
}
