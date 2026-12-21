import React, { Suspense } from "react";
import { Metadata } from "next";
import ProjectsMasonry from "@/components/sections/ProjectsMasonry";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Client Case Studies & Projects | DADA'S I.T Services & Security Solutions",
  description:
    "Explore verified deployments and case studies for Ador Welding, MCA Mumbai, Godrej Lawkim, EMH Tools, Group Inteltek, and B.G. Shirke Construction.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-16 pb-16 bg-background">
      {/* Projects Section (matching home project section format, with descriptions & View All toggle) */}
      <Suspense fallback={null}>
        <ProjectsMasonry showFilter={false} showDescription={true} limit={3} />
      </Suspense>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
