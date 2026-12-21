import React from "react";
import { Metadata } from "next";
import IndustriesSection from "@/components/sections/IndustriesSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Industries Served | DADA'S I.T Services & Security Solutions",
  description:
    "Tailored enterprise infrastructure and security architectures for Manufacturing, Banking, Healthcare, Real Estate, and Corporate IT Parks.",
};

export default function IndustriesPage() {
  return (
    <div className="pt-16 pb-16 bg-background">
      <IndustriesSection />
      <CTASection />
    </div>
  );
}
