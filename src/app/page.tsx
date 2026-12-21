import React, { Suspense } from "react";
import HeroSection from "@/components/sections/HeroSection";
import MarqueeSection from "@/components/sections/MarqueeSection";
import StatsSection from "@/components/sections/StatsSection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import ProjectsMasonry from "@/components/sections/ProjectsMasonry";
import IndustriesSection from "@/components/sections/IndustriesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <StatsSection />
      <FeaturedProducts />
      <Suspense fallback={null}>
        <ProjectsMasonry limit={3} showFilter={false} showDescription={false} isHomePreview={true} />
      </Suspense>
      <IndustriesSection limit={3} showExploreLink={true} />
      <ProcessSection />
      <CTASection />
    </>
  );
}
