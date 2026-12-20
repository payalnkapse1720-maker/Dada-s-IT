import React from "react";
import { Metadata } from "next";
import ProductCategoriesGrid from "@/components/sections/ProductCategoriesGrid";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "IT & Security Product Categories | DADA'S I.T Services & Security Solutions",
  description:
    "Explore our 10 enterprise IT, CCTV surveillance, networking, telecom, biometric access control, automation, server, power backup, software, and accessory categories.",
};

export default function ProductsPage() {
  return (
    <div className="pt-20 pb-12 min-h-screen w-full bg-white">
      <ProductCategoriesGrid />
      <div className="bg-white">
        <CTASection />
      </div>
    </div>
  );
}
