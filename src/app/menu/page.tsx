"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems } from "@/data/mock-data";

const categories = [
  "All",
  "Starters",
  "Parrilla",
  "Pasta & Sides",
  "Desserts",
  "Drinks",
];

export default function MenuPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-foreground text-background py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-body text-sm uppercase tracking-[0.25em] text-background/60 mb-4">
            La Parrilla
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-4">
            Our Menu
          </h1>
          <p className="font-body text-background/60 max-w-md mx-auto">
            From the grill to the table — every dish crafted with Argentine
            soul.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 font-body text-sm font-medium rounded-sm transition-all ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-0"
          >
            {filtered.map((item) => (
              <div
                key={item.name}
                className="flex items-start justify-between py-6 border-b border-border last:border-0"
              >
                <div className="flex-1 pr-6">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </div>
                <p className="font-heading text-lg font-bold text-primary shrink-0">
                  ${item.price}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
