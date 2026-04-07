"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />
      </div>
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
            Bring the Flavor Home
          </h2>
          <p className="font-body text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
            Rep your favorite Argentine restaurant with our exclusive merch —
            tees, mugs, sauces, and more.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-10 py-4 bg-background text-foreground font-body text-sm font-semibold tracking-wide uppercase rounded-sm hover:bg-background/90 transition-all"
          >
            Shop Merch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
