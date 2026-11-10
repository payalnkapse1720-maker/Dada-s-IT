"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Package, ArrowRight, Send } from "lucide-react";
import { productsData } from "@/data/products";
import { Product } from "@/types";
import ProductQuoteModal from "@/components/forms/ProductQuoteModal";

export default function FeaturedProducts() {
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Select 4 core featured products across different key categories
  const featuredProducts = productsData.filter((p) => p.featured).slice(0, 4);

  const handleOpenQuote = (product: Product) => {
    setSelectedProductForQuote(product);
    setIsModalOpen(true);
  };

  return (
    <section className="py-24 px-6 md:px-12 lg:px-16 max-w-[1440px] mx-auto bg-background">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 font-manrope">
            <Package className="w-3.5 h-3.5" />
            <span>Enterprise Procurement</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-on-surface font-manrope tracking-tight leading-tight">
            Featured Enterprise <span className="gradient-text">Hardware</span>
          </h2>
          <p className="text-on-surface-variant text-base md:text-lg mt-3 leading-relaxed">
            Direct OEM-certified procurement for managed switches, 4K AI surveillance, dual Xeon servers, and high-performance commercial workstations.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-primary font-manrope font-bold text-sm hover:translate-x-1 transition-transform group shrink-0"
        >
          <span>View Full Product Catalogue</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="surface-card rounded-3xl overflow-hidden flex flex-col justify-between hover-lift group border border-outline-variant/30"
          >
            <div>
              {/* Image Container */}
              <div className="relative h-48 w-full bg-surface-container overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-primary text-white rounded-full text-[10px] font-bold shadow-xs">
                    {product.badge}
                  </span>
                )}
                <span className="absolute top-3 right-3 px-2.5 py-0.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-on-surface border border-outline-variant/20">
                  {product.brand}
                </span>
              </div>

              {/* Body Content */}
              <div className="p-6">
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-1">
                  {product.category}
                </span>
                <h3 className="text-base font-bold text-on-surface font-manrope mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed mb-4">
                  {product.description}
                </p>

                {/* Quick Specs */}
                <div className="space-y-1.5 p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 mb-4">
                  {Object.entries(product.specs).slice(0, 2).map(([key, value], sIdx) => (
                    <div key={sIdx} className="flex justify-between text-[11px]">
                      <span className="text-on-surface-variant font-medium">{key}:</span>
                      <span className="text-on-surface font-bold truncate max-w-[120px]">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="p-6 pt-0">
              <button
                onClick={() => handleOpenQuote(product)}
                className="w-full py-2.5 px-4 rounded-xl bg-primary text-white text-xs font-bold font-manrope hover:bg-primary/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Request Price Quote</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quote Modal */}
      <ProductQuoteModal
        product={selectedProductForQuote}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}

