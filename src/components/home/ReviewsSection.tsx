"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, Send, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { reviews as mockReviews } from "@/data/mock-data";
import type { Review } from "@/data/mock-data";

function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange?: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange?.(star)}
          onMouseEnter={() => onChange && setHovered(star)}
          onMouseLeave={() => onChange && setHovered(0)}
          className={onChange ? "cursor-pointer" : "cursor-default"}
        >
          <Star
            size={onChange ? 24 : 16}
            className={`transition-colors ${
              star <= (hovered || value)
                ? "fill-yellow-400 text-yellow-400"
                : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="bg-card border border-border rounded-sm p-7 flex flex-col gap-4 relative"
    >
      <Quote size={28} className="text-primary/20 absolute top-5 right-6" />
      <StarRating value={review.rating} />
      <p className="font-body text-sm text-foreground leading-relaxed line-clamp-4">
        &ldquo;{review.comment}&rdquo;
      </p>
      <div className="mt-auto pt-4 border-t border-border">
        <p className="font-heading text-sm font-semibold text-foreground">
          {review.author_name}
        </p>
      </div>
    </motion.div>
  );
}

function SubmitForm() {
  const [form, setForm] = useState({
    author_name: "",
    rating: 0,
    comment: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (field: string, value: string | number) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!form.author_name.trim()) newErrors.author_name = "Please enter your name";
    if (!form.rating) newErrors.rating = "Please select a rating";
    if (!form.comment.trim() || form.comment.trim().length < 10)
      newErrors.comment = "Please write at least 10 characters";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitting(true);
      setTimeout(() => {
        setSubmitting(false);
        setSubmitted(true);
      }, 1000);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center gap-3 py-12 text-center"
      >
        <CheckCircle size={44} className="text-primary" />
        <p className="font-heading text-xl font-semibold text-foreground">
          Thank you for your feedback!
        </p>
        <p className="font-body text-sm text-muted-foreground">
          Your review will appear once approved by our team.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ author_name: "", rating: 0, comment: "" });
          }}
          className="font-body text-xs text-primary underline mt-2"
        >
          Submit another review
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Label className="font-body text-sm mb-1.5 block">
          Your Name <span className="text-primary">*</span>
        </Label>
        <Input
          value={form.author_name}
          onChange={(e) => set("author_name", e.target.value)}
          placeholder="Maria Garcia"
          className={`font-body ${errors.author_name ? "border-destructive" : ""}`}
        />
        {errors.author_name && (
          <p className="text-destructive text-xs mt-1">{errors.author_name}</p>
        )}
      </div>
      <div>
        <Label className="font-body text-sm mb-2 block">
          Rating <span className="text-primary">*</span>
        </Label>
        <StarRating value={form.rating} onChange={(v) => set("rating", v)} />
        {errors.rating && (
          <p className="text-destructive text-xs mt-1">{errors.rating}</p>
        )}
      </div>
      <div>
        <Label className="font-body text-sm mb-1.5 block">
          Your Review <span className="text-primary">*</span>
        </Label>
        <Textarea
          value={form.comment}
          onChange={(e) => set("comment", e.target.value)}
          placeholder="Tell us about your experience at La Parrilla..."
          className={`font-body text-sm resize-none h-28 ${errors.comment ? "border-destructive" : ""}`}
        />
        {errors.comment && (
          <p className="text-destructive text-xs mt-1">{errors.comment}</p>
        )}
      </div>
      <Button
        type="submit"
        disabled={submitting}
        className="font-body text-sm uppercase tracking-wide w-full"
      >
        <Send size={14} className="mr-2" />
        {submitting ? "Submitting..." : "Submit Review"}
      </Button>
    </form>
  );
}

export default function ReviewsSection() {
  const approvedReviews = mockReviews.filter((r) => r.approved);
  const featured = approvedReviews.filter((r) => r.featured);
  const display =
    featured.length >= 3 ? featured : approvedReviews.slice(0, 3);

  return (
    <section className="py-24 lg:py-32 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="font-body text-sm uppercase tracking-[0.25em] text-primary mb-4">
            What Our Guests Say
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Reviews
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Review Cards */}
          <div className="lg:col-span-2">
            {display.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {display.map((review, i) => (
                  <ReviewCard key={review.id} review={review} index={i} />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[200px]">
                <p className="font-body text-muted-foreground text-sm">
                  No reviews yet. Be the first to share your experience!
                </p>
              </div>
            )}
          </div>

          {/* Submission Form */}
          <div className="bg-card border border-border rounded-sm p-7">
            <h3 className="font-heading text-xl font-semibold text-foreground mb-6">
              Share Your Experience
            </h3>
            <SubmitForm />
          </div>
        </div>
      </div>
    </section>
  );
}
