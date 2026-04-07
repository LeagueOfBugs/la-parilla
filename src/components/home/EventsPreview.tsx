"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Music, Calendar } from "lucide-react";

export default function EventsPreview() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-sm uppercase tracking-[0.25em] text-primary mb-4">
              What&apos;s Happening
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              More Than a Restaurant
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              From live tango nights and acoustic performances to futbol watch
              parties and Argentine wine tastings — La Parrilla is the heart of
              Binghamton&apos;s community. There&apos;s always something special
              happening.
            </p>
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4 p-4 bg-secondary/60 rounded-sm">
                <Music size={20} className="text-primary shrink-0" />
                <div>
                  <p className="font-body text-sm font-semibold text-foreground">
                    Live Tango Fridays
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    Every Friday — 8 PM
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-secondary/60 rounded-sm">
                <Calendar size={20} className="text-primary shrink-0" />
                <div>
                  <p className="font-body text-sm font-semibold text-foreground">
                    Sunday Asado Brunch
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    Every Sunday — 11 AM
                  </p>
                </div>
              </div>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-body text-sm font-semibold tracking-wide uppercase rounded-sm hover:bg-primary/90 transition-all"
            >
              See All Events
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <img
              src="/more than a restaurant.png"
              alt="Live tango performance at La Parrilla"
              className="w-full h-[550px] object-cover rounded-sm"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
