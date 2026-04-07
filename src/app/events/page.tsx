"use client";

import { useState } from "react";
import { events as mockEvents } from "@/data/mock-data";
import EventCard from "@/components/events/EventCard";

const categoryFilters = [
  { label: "All", value: "all" },
  { label: "Live Music", value: "live_music" },
  { label: "Sports", value: "sports" },
  { label: "Tastings", value: "tasting" },
  { label: "Special", value: "special" },
  { label: "Community", value: "community" },
];

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? mockEvents
      : mockEvents.filter((e) => e.category === activeFilter);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = filtered.filter(
    (e) => !e.date || new Date(e.date + "T12:00:00") >= today
  );
  const past = filtered.filter(
    (e) => e.date && new Date(e.date + "T12:00:00") < today
  );

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-foreground text-background py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-body text-sm uppercase tracking-[0.25em] text-background/60 mb-4">
            What&apos;s Happening
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-4">
            Events
          </h1>
          <p className="font-body text-background/60 max-w-md mx-auto">
            Live bands, futbol watch parties, wine tastings, and more —
            there&apos;s always something at La Parrilla.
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

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        {upcoming.length > 0 && (
          <div className="mb-16">
            <h2 className="font-heading text-2xl font-bold text-foreground mb-8">
              Upcoming Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcoming.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </div>
        )}

        {past.length > 0 && (
          <div>
            <h2 className="font-heading text-2xl font-bold text-muted-foreground mb-8">
              Past Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-70">
              {past.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </div>
        )}

        {upcoming.length === 0 && past.length === 0 && (
          <div className="text-center py-20">
            <p className="font-heading text-2xl text-muted-foreground">
              No events found
            </p>
            <p className="font-body text-sm text-muted-foreground mt-2">
              Check back soon for upcoming events!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
