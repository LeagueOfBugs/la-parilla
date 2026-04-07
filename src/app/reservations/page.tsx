"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format, addDays, startOfToday } from "date-fns";
import { Calendar, Clock, Users, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TIME_SLOTS = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];

const PARTY_SIZES = [1, 2, 3, 4, 5, 6, 7, 8];

const OCCASIONS = [
  { value: "none", label: "No Special Occasion" },
  { value: "birthday", label: "Birthday" },
  { value: "anniversary", label: "Anniversary" },
  { value: "business", label: "Business Dinner" },
  { value: "date_night", label: "Date Night" },
  { value: "other", label: "Other" },
];

const STEPS = ["Your Info", "Date & Time", "Details"];

const today = startOfToday();
const minDate = format(addDays(today, 1), "yyyy-MM-dd");
const maxDate = format(addDays(today, 90), "yyyy-MM-dd");

interface FormData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  party_size: string | number;
  occasion: string;
  special_requests: string;
}

export default function ReservationsPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<FormData>({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    party_size: "",
    occasion: "none",
    special_requests: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (field: string, value: string | number) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  };

  const validateStep = () => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!form.first_name.trim()) e.first_name = "Required";
      if (!form.last_name.trim()) e.last_name = "Required";
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
        e.email = "Valid email required";
      if (!form.phone.trim()) e.phone = "Required";
    }
    if (step === 1) {
      if (!form.date) e.date = "Please select a date";
      if (!form.time) e.time = "Please select a time";
      if (!form.party_size) e.party_size = "Please select party size";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) setStep((s) => s + 1);
  };
  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = () => {
    if (validateStep()) {
      setSubmitting(true);
      setTimeout(() => {
        setSubmitting(false);
        setSubmitted(true);
      }, 1500);
    }
  };

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <div className="flex justify-center mb-6">
            <CheckCircle size={64} className="text-primary" />
          </div>
          <h2 className="font-heading text-4xl font-bold text-foreground mb-4">
            You&apos;re on the list!
          </h2>
          <p className="font-body text-muted-foreground mb-2">
            We&apos;ve received your reservation request for{" "}
            <strong>
              {format(new Date(form.date + "T12:00:00"), "MMMM d, yyyy")}
            </strong>{" "}
            at <strong>{form.time}</strong> for{" "}
            <strong>
              {form.party_size} guest
              {Number(form.party_size) > 1 ? "s" : ""}
            </strong>
            .
          </p>
          <p className="font-body text-sm text-muted-foreground mb-8">
            A confirmation will be sent to <strong>{form.email}</strong>. We
            can&apos;t wait to welcome you!
          </p>
          <Button
            onClick={() => {
              setSubmitted(false);
              setStep(0);
              setForm({
                first_name: "",
                last_name: "",
                email: "",
                phone: "",
                date: "",
                time: "",
                party_size: "",
                occasion: "none",
                special_requests: "",
              });
            }}
            variant="outline"
            className="font-body text-sm uppercase tracking-wide"
          >
            Make Another Reservation
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-foreground text-background py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-body text-sm uppercase tracking-[0.25em] text-background/60 mb-4">
            La Parrilla
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-4">
            Reserve a Table
          </h1>
          <p className="font-body text-background/60 max-w-md mx-auto">
            Book your Argentine dining experience. We look forward to hosting
            you.
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Step Indicators */}
        <div className="flex items-center justify-center gap-0 mb-12">
          {STEPS.map((label, i) => (
            <React.Fragment key={label}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-body transition-all duration-300 ${
                    i <= step
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {i < step ? "\u2713" : i + 1}
                </div>
                <span
                  className={`font-body text-xs mt-1.5 ${
                    i === step
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`h-px w-16 sm:w-24 mb-5 mx-1 transition-all duration-300 ${
                    i < step ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 && (
              <div className="space-y-5">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                  Your Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label className="font-body text-sm mb-1.5 block">
                      First Name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      value={form.first_name}
                      onChange={(e) => set("first_name", e.target.value)}
                      placeholder="Sofia"
                      className={
                        errors.first_name ? "border-destructive" : ""
                      }
                    />
                    {errors.first_name && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.first_name}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="font-body text-sm mb-1.5 block">
                      Last Name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      value={form.last_name}
                      onChange={(e) => set("last_name", e.target.value)}
                      placeholder="Martinez"
                      className={
                        errors.last_name ? "border-destructive" : ""
                      }
                    />
                    {errors.last_name && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.last_name}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block">
                    Email Address <span className="text-primary">*</span>
                  </Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="sofia@email.com"
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block">
                    Phone Number <span className="text-primary">*</span>
                  </Label>
                  <Input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="(607) 555-0000"
                    className={errors.phone ? "border-destructive" : ""}
                  />
                  {errors.phone && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                  Date & Time
                </h2>
                <div>
                  <Label className="font-body text-sm mb-1.5 block flex items-center gap-2">
                    <Calendar size={14} /> Date{" "}
                    <span className="text-primary">*</span>
                  </Label>
                  <Input
                    type="date"
                    value={form.date}
                    min={minDate}
                    max={maxDate}
                    onChange={(e) => set("date", e.target.value)}
                    className={errors.date ? "border-destructive" : ""}
                  />
                  {errors.date && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.date}
                    </p>
                  )}
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    Open Tue–Sun. Reservations up to 90 days in advance.
                  </p>
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block flex items-center gap-2">
                    <Clock size={14} /> Time{" "}
                    <span className="text-primary">*</span>
                  </Label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => set("time", slot)}
                        className={`py-2.5 px-2 text-sm font-body font-medium rounded-sm border transition-all ${
                          form.time === slot
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background border-border text-foreground hover:border-primary/50"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {errors.time && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.time}
                    </p>
                  )}
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block flex items-center gap-2">
                    <Users size={14} /> Party Size{" "}
                    <span className="text-primary">*</span>
                  </Label>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {PARTY_SIZES.map((size) => (
                      <button
                        key={size}
                        onClick={() => set("party_size", size)}
                        className={`py-2.5 text-sm font-body font-semibold rounded-sm border transition-all ${
                          Number(form.party_size) === size
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background border-border text-foreground hover:border-primary/50"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {errors.party_size && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.party_size}
                    </p>
                  )}
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    For parties larger than 8, please call us directly.
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                  Final Details
                </h2>

                {/* Summary */}
                <div className="bg-secondary/60 rounded-sm p-5 space-y-2 border border-border">
                  <h3 className="font-body text-xs uppercase tracking-wider text-muted-foreground mb-3">
                    Reservation Summary
                  </h3>
                  <div className="grid grid-cols-2 gap-y-2 font-body text-sm">
                    <span className="text-muted-foreground">Guest</span>
                    <span className="font-semibold">
                      {form.first_name} {form.last_name}
                    </span>
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-semibold">
                      {form.date
                        ? format(
                            new Date(form.date + "T12:00:00"),
                            "MMMM d, yyyy"
                          )
                        : "\u2014"}
                    </span>
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-semibold">{form.time}</span>
                    <span className="text-muted-foreground">Party Size</span>
                    <span className="font-semibold">
                      {form.party_size} guest
                      {Number(form.party_size) > 1 ? "s" : ""}
                    </span>
                  </div>
                </div>

                <div>
                  <Label className="font-body text-sm mb-1.5 block">
                    Special Occasion
                  </Label>
                  <Select
                    value={form.occasion}
                    onValueChange={(v) => set("occasion", v ?? "none")}
                  >
                    <SelectTrigger className="font-body">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {OCCASIONS.map((o) => (
                        <SelectItem
                          key={o.value}
                          value={o.value}
                          className="font-body"
                        >
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block">
                    Special Requests or Dietary Notes
                  </Label>
                  <Textarea
                    value={form.special_requests}
                    onChange={(e) => set("special_requests", e.target.value)}
                    placeholder="Allergies, dietary restrictions, accessibility needs, high chair required..."
                    className="font-body text-sm resize-none h-28"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-10">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 0}
            className="font-body text-sm uppercase tracking-wide"
          >
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button
              onClick={handleNext}
              className="font-body text-sm uppercase tracking-wide px-8"
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={submitting}
              className="font-body text-sm uppercase tracking-wide px-8 bg-primary"
            >
              {submitting ? "Submitting..." : "Confirm Reservation"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
