import React from "react";
import { Metadata } from "next";
import {
  Factory,
  Building2,
  HeartPulse,
  Building,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { industriesData } from "@/data/industries";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Industries Served | DADA'S I.T Services & Security Solutions",
  description:
    "Tailored enterprise infrastructure and security architectures for Manufacturing, Banking, Healthcare, Real Estate, and Corporate IT Parks.",
};

export default function IndustriesPage() {
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Factory,
    Building2,
    HeartPulse,
    Building,
    Briefcase,
  };

  return (
    <div className="pt-24 pb-16 bg-background">
      {/* Header */}
      <section className="py-12 md:py-16 px-4 sm:px-6 md:px-12 lg:px-16 max-w-[1440px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 font-manrope">
          <Building2 className="w-3.5 h-3.5" />
          <span>Sector-Specific Capabilities</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-on-surface font-manrope tracking-tight max-w-4xl mx-auto leading-tight">
          Specialized Architectures For Every <span className="gradient-text">Industry</span>
        </h1>
        <p className="text-on-surface-variant text-base md:text-xl max-w-2xl mx-auto mt-4 leading-relaxed">
          From EMI-immune industrial fiber backbones to RBI-compliant banking data rooms and smart township intercom networks.
        </p>
      </section>

      {/* Explore Our Industry Expertise — Direct 5-Card Grid */}
      <section
        aria-labelledby="explore-industry-expertise"
        className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-[1440px] mx-auto mb-14 md:mb-20"
      >
        <div className="text-center mb-8 md:mb-10">
          <h2
            id="explore-industry-expertise"
            className="text-2xl sm:text-3xl font-extrabold text-on-surface font-manrope tracking-tight"
          >
            Explore Our Industry Expertise
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 max-w-6xl mx-auto">
          {industriesData.map((ind) => {
            const CardIcon = iconMap[ind.icon] || Factory;

            return (
              <a
                key={ind.id}
                href={`#${ind.slug}`}
                className="group surface-card rounded-2xl p-3.5 sm:p-5 border border-outline-variant/30 flex flex-col justify-between h-full hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <CardIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h3 className="text-xs sm:text-sm lg:text-base font-bold text-on-surface font-manrope leading-snug group-hover:text-primary transition-colors break-words">
                    {ind.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                    {ind.headline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-outline-variant/20 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-primary font-manrope">
                  <span>Explore Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
