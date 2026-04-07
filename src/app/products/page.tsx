"use client";

import { useState } from "react";
import { products as mockProducts } from "@/data/mock-data";
import ProductCard from "@/components/products/ProductCard";

const categoryFilters = [
  { label: "All", value: "all" },
  { label: "Apparel", value: "apparel" },
  { label: "Accessories", value: "accessories" },
  { label: "Drinkware", value: "drinkware" },
  { label: "Food", value: "food" },
];

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? mockProducts
      : mockProducts.filter((p) => p.category === activeFilter);

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-foreground text-background py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-body text-sm uppercase tracking-[0.25em] text-background/60 mb-4">
            La Parrilla
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-4">
            Merch Shop
          </h1>
          <p className="font-body text-background/60 max-w-md mx-auto">
            Take a piece of La Parrilla home. Tees, hats, sauces, and more.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-2">
          {categoryFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-5 py-2 font-body text-sm font-medium rounded-sm transition-all ${
                activeFilter === f.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="font-heading text-2xl text-muted-foreground">
              No products found
            </p>
            <p className="font-body text-sm text-muted-foreground mt-2">
              Check back soon for new merch!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
