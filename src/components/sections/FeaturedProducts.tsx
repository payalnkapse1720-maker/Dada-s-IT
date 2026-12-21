"use client";

import React from "react";
import ProductCategoriesGrid from "@/components/sections/ProductCategoriesGrid";

export default function FeaturedProducts() {
  return <ProductCategoriesGrid showTopLink={true} limit={2} />;
}
