"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Factory, Building2, HeartPulse, Building, Briefcase, CheckCircle2 } from "lucide-react";
import { industriesData } from "@/data/industries";

interface IndustriesSectionProps {
  limit?: number;
  showExploreLink?: boolean;
}

export default function IndustriesSection({
  limit,
  showExploreLink = false,
}: IndustriesSectionProps) {
  const [activeTab, setActiveTab] = useState(0);

  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Factory,
    Building2,
    HeartPulse,
    Building,
    Briefcase,
  };

  const displayedIndustries = limit ? industriesData.slice(0, limit) : industriesData;
  const currentIndustry = displayedIndustries[activeTab] || displayedIndustries[0];
  const Icon = iconMap[currentIndustry.icon] || Factory;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-16 max-w-[1440px] mx-auto bg-background">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3 font-manrope">
          <span>Tailored Deployments</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-on-surface font-manrope tracking-tight">
          Engineered for Every <span className="gradient-text">Industry</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg mt-2">
          Specialized infrastructure architectures tailored to stringent regulatory compliance and sector-specific requirements.
        </p>
      </div>

      {/* Industry Vertical Cards */}
      <div
        role="tablist"
        aria-label="Industry verticals"
        className={
          limit && limit <= 3
            ? "grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-5xl mx-auto mb-6"
            : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 mb-10 sm:mb-12"
        }
      >
        {displayedIndustries.map((ind, idx) => {
          const TabIcon = iconMap[ind.icon] || Factory;
          const isActive = activeTab === idx;

          return (
            <button
              key={ind.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(idx)}
              className={`group flex flex-col items-start justify-between text-left p-3.5 sm:p-4 md:p-3.5 lg:p-5 rounded-2xl border transition-all duration-200 cursor-pointer h-full min-h-[104px] sm:min-h-[118px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${isActive
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 -translate-y-0.5 ring-2 ring-primary/20"
                  : "bg-white border-outline-variant/40 text-on-surface shadow-xs hover:border-primary/40 hover:bg-surface-container-low/60 hover:shadow-md hover:-translate-y-0.5"
                }`}
            >
              <div className="w-full flex items-center justify-between mb-3">
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${isActive
                      ? "bg-white/15 text-white"
                      : "bg-primary/10 text-primary group-hover:bg-primary/15"
                    }`}
                >
                  <TabIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-primary-fixed shrink-0"
                  />
                )}
              </div>
              <span
                className={`text-xs sm:text-[13px] font-bold font-manrope leading-snug break-words ${isActive ? "text-white" : "text-on-surface group-hover:text-primary transition-colors"
                  }`}
              >
                {ind.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Explore Other Industries Option (only on Home preview) */}
      {showExploreLink && (
        <div className="flex justify-center mb-10 sm:mb-12">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white font-manrope font-bold text-xs sm:text-sm transition-colors group"
          >
            <span>Explore Other Industries</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      )}

      {/* Active Tab Showcase Card */}
      <div
        role="tabpanel"
        className="surface-card rounded-3xl p-8 md:p-12 border border-outline-variant/30 overflow-hidden relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary-container/25 text-primary flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-secondary font-manrope">
                  Industry Focus
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-on-surface font-manrope">
                  {currentIndustry.name}
                </h3>
              </div>
            </div>

            <h4 className="text-lg font-bold text-primary font-manrope">
              {currentIndustry.headline}
            </h4>

            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
              {currentIndustry.description}
            </p>

            {/* Key Benefits */}
            <div className="space-y-2.5 pt-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-on-surface font-manrope">
                Key Architecture Deliverables:
              </h5>
              {currentIndustry.keyBenefits.map((benefit, bIdx) => (
                <div key={bIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-on-surface-variant">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full text-xs font-bold font-manrope hover:bg-primary/90 transition-all hover:shadow-md"
              >
                <span>Consult on {currentIndustry.name} Architecture</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Media Illustration */}
          <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-surface-container">
            <Image
              src={currentIndustry.image}
              alt={currentIndustry.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="p-4 rounded-xl bg-white/90 backdrop-blur-md border border-white/40 shadow-lg">
                <div className="text-xs font-bold text-on-surface font-manrope">
                  Turnkey Infrastructure Package
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {currentIndustry.solutionsProvided.map((sol, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold"
                    >
                      {sol}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
