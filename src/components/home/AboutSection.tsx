"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <img
                src="/restaurant.png"
                alt="Warm interior of La Parrilla restaurant"
                className="w-full h-[500px] object-cover rounded-sm"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-primary/30 rounded-sm hidden lg:block" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="font-body text-sm uppercase tracking-[0.25em] text-primary mb-4">
              Our Story
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              A Taste of Argentina in the Southern Tier
            </h2>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                Born from a deep love for Argentine tradition, La Parrilla
                brings the warmth of a Buenos Aires parrilla to Binghamton.
                Every dish tells a story — from the slow-charred asado to the
                hand-folded empanadas passed down through generations.
              </p>
              <p>
                Our chef sources the finest cuts, fires up the parrilla with
                real hardwood, and serves each plate with the pride and passion
                of an Argentine family gathering. This isn&apos;t just dinner —
                it&apos;s an experience.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-8 mt-10 pt-10 border-t border-border">
              <div>
                <p className="font-heading text-3xl font-bold text-primary">
                  15+
                </p>
                <p className="font-body text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  Years of Tradition
                </p>
              </div>
              <div>
                <p className="font-heading text-3xl font-bold text-primary">
                  100%
                </p>
                <p className="font-body text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  Wood-Fired
                </p>
              </div>
              <div>
                <p className="font-heading text-3xl font-bold text-primary">
                  &#9829;
                </p>
                <p className="font-body text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  Made with Love
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
