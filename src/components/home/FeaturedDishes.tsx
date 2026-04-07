"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const dishes = [
  {
    name: "Asado de Tira",
    description:
      "Short ribs grilled low and slow over hardwood charcoal, served with chimichurri and criolla salad.",
    image: "/Asado de Tira.png",
  },
  {
    name: "Empanadas Criollas",
    description:
      "Hand-folded pastries filled with seasoned beef, olives, and hard-boiled egg — baked golden.",
    image: "/Empanadas Criollas.png",
  },
  {
    name: "Flan con Dulce de Leche",
    description:
      "Silky caramel custard drizzled with house-made dulce de leche and a hint of vanilla.",
    image: "/Flan con Dulce de Leche.png",
  },
];

export default function FeaturedDishes() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.25em] text-primary mb-4">
            From Our Kitchen
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Signature Dishes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-sm mb-5">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                {dish.name}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {dish.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-wide text-primary hover:text-primary/80 transition-colors"
          >
            View Full Menu
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
