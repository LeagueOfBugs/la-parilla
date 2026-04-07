"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/data/mock-data";

export default function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-sm bg-secondary/30 mb-4">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-72 flex items-center justify-center">
            <ShoppingBag size={48} className="text-muted-foreground/30" />
          </div>
        )}
        {!product.in_stock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge className="bg-background text-foreground font-body text-sm">
              Sold Out
            </Badge>
          </div>
        )}
      </div>
      <div className="space-y-2">
        {product.category && (
          <p className="font-body text-xs uppercase tracking-wider text-muted-foreground">
            {product.category}
          </p>
        )}
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {product.name}
        </h3>
        {product.description && (
          <p className="font-body text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between pt-2">
          <p className="font-heading text-xl font-bold text-primary">
            ${product.price.toFixed(2)}
          </p>
          <Button
            size="sm"
            disabled={!product.in_stock}
            className="font-body text-xs uppercase tracking-wide"
          >
            <ShoppingBag size={14} className="mr-1.5" />
            {product.in_stock !== false ? "Add to Cart" : "Sold Out"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
