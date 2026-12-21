"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Video,
  Laptop,
  Router,
  Phone,
  Fingerprint,
  Cpu,
  Server,
  Zap,
  ShieldCheck,
  Wrench,
  Package,
  MessageSquare,
  ArrowRight,
  Layers,
} from "lucide-react";
import { productMasterCategories } from "@/data/products";
import { ProductMasterCategory } from "@/types";
import CategoryEnquiryModal from "@/components/forms/CategoryEnquiryModal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Video,
  Laptop,
  Router,
  Phone,
  Fingerprint,
  Cpu,
  Server,
  Zap,
  ShieldCheck,
  Wrench,
};

interface ProductCategoriesGridProps {
  showTopLink?: boolean;
  limit?: number;
}

function ProductCategoriesPreview({ limit = 2 }: { limit?: number }) {
  const previewCategories = productMasterCategories.slice(0, limit);

  return (
    <section
      aria-label="Product Categories"
      className="w-full py-16 md:py-24 bg-white"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3 font-manrope">
              <Package className="w-3.5 h-3.5" />
              <span>IT &amp; Security Product Categories</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-on-surface font-manrope tracking-tight leading-tight">
              Product <span className="gradient-text">Categories</span>
            </h2>
            <p className="text-on-surface-variant text-sm md:text-lg mt-2.5 leading-relaxed">
              Explore our featured product categories or open the full categories page to browse all 10 categories.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-primary font-manrope font-bold text-sm hover:translate-x-1 transition-transform group shrink-0"
          >
            <span>Open Full Categories Page</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Preview Category Cards (2 cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {previewCategories.map((cat) => {
            const CardIcon = iconMap[cat.icon] || Package;

            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}#category-details`}
                className="group flex flex-col justify-between text-left p-5 sm:p-6 rounded-2xl border border-outline-variant/40 bg-white text-on-surface shadow-xs hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <CardIcon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-extrabold font-manrope tracking-wider text-on-surface-variant/60">
                      {cat.number}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold font-manrope leading-snug text-on-surface group-hover:text-primary transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                    {cat.scope}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-outline-variant/20 flex items-center justify-between text-xs font-bold font-manrope text-primary">
                  <span>View {cat.subcategories.length} Subcategories</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductCategoriesFull({ showTopLink = false }: { showTopLink?: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const matchedIndex = categoryParam
    ? productMasterCategories.findIndex((c) => c.id === categoryParam)
    : -1;
  const selectedIndex = matchedIndex >= 0 ? matchedIndex : 0;

  const [enquiryCategory, setEnquiryCategory] = useState<ProductMasterCategory | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedCategory =
    productMasterCategories[selectedIndex] ?? productMasterCategories[0];
  const SelectedIcon = iconMap[selectedCategory.icon] || Package;

  const handleSelectCategory = (cat: ProductMasterCategory) => {
    router.replace(`/products?category=${cat.id}`, { scroll: false });
    document.getElementById("category-details")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleOpenEnquiry = (category: ProductMasterCategory) => {
    setEnquiryCategory(category);
    setIsModalOpen(true);
  };

  return (
    <section
      aria-label="Product Categories"
      className="w-full py-16 md:py-24 bg-white"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3 font-manrope">
              <Package className="w-3.5 h-3.5" />
              <span>IT &amp; Security Product Categories</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-on-surface font-manrope tracking-tight leading-tight">
              Product <span className="gradient-text">Categories</span>
            </h2>
            <p className="text-on-surface-variant text-sm md:text-lg mt-2.5 leading-relaxed">
              Select a category below to view included product types and submit a category enquiry.
            </p>
          </div>

          {showTopLink && (
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-primary font-manrope font-bold text-sm hover:translate-x-1 transition-transform group shrink-0"
            >
              <span>Open Full Categories Page</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}
        </div>

        {/* 10 Category Cards Grid */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-10"
        >
          {productMasterCategories.map((cat, idx) => {
            const CardIcon = iconMap[cat.icon] || Package;
            const isSelected = selectedIndex === idx;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(cat)}
                className={`group flex flex-col justify-between text-left p-3.5 sm:p-4 lg:p-5 rounded-2xl border transition-all duration-200 cursor-pointer h-full min-h-[132px] sm:min-h-[144px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20 -translate-y-0.5 ring-2 ring-primary/20"
                    : "bg-white border-outline-variant/40 text-on-surface shadow-xs hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-primary/10 text-primary group-hover:bg-primary/15"
                      }`}
                    >
                      <CardIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span
                      className={`text-[10px] font-extrabold font-manrope tracking-wider ${
                        isSelected ? "text-white/80" : "text-on-surface-variant/60"
                      }`}
                    >
                      {cat.number}
                    </span>
                  </div>

                  <h3
                    className={`text-xs sm:text-[13px] font-bold font-manrope leading-snug break-words ${
                      isSelected
                        ? "text-white"
                        : "text-on-surface group-hover:text-primary transition-colors"
                    }`}
                  >
                    {cat.name}
                  </h3>
                  <p
                    className={`text-[11px] mt-1 leading-snug line-clamp-2 ${
                      isSelected ? "text-white/85" : "text-on-surface-variant"
                    }`}
                  >
                    {cat.scope}
                  </p>
                </div>

                <div
                  className={`mt-3 pt-2.5 border-t flex items-center justify-between text-[11px] font-bold font-manrope ${
                    isSelected
                      ? "border-white/20 text-white"
                      : "border-outline-variant/20 text-primary"
                  }`}
                >
                  <span>{cat.subcategories.length} Subcategories</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Category Products Breakdown Panel */}
        <div
          id="category-details"
          role="tabpanel"
          aria-label={selectedCategory.name}
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-outline-variant/40 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 mb-6 border-b border-outline-variant/25">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <SelectedIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-primary font-manrope">
                    Category {selectedCategory.number}
                  </span>
                  <span className="text-on-surface-variant/40">•</span>
                  <span className="text-[11px] font-semibold text-on-surface-variant">
                    {selectedCategory.subcategories.length} Subcategories
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-on-surface font-manrope mt-0.5">
                  {selectedCategory.name}
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  {selectedCategory.scope}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleOpenEnquiry(selectedCategory)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-full text-xs sm:text-sm font-bold font-manrope hover:bg-primary/90 transition-all shadow-sm cursor-pointer shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Enquire About This Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedCategory.subcategories.map((sub) => (
              <div
                key={sub.name}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-outline-variant/35"
              >
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-outline-variant/20">
                  <Layers className="w-4 h-4 text-primary shrink-0" />
                  <h4 className="text-sm font-bold text-on-surface font-manrope">
                    {sub.name}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sub.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white border border-outline-variant/40 text-xs font-medium text-on-surface-variant"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CategoryEnquiryModal
        key={enquiryCategory?.id ?? "none"}
        category={enquiryCategory}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}

export default function ProductCategoriesGrid({
  showTopLink = false,
  limit,
}: ProductCategoriesGridProps) {
  if (typeof limit === "number") {
    return <ProductCategoriesPreview limit={limit} />;
  }

  return <ProductCategoriesFull showTopLink={showTopLink} />;
}
