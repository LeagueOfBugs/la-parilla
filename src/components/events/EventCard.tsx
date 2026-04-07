"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import {
  Calendar,
  Clock,
  Music,
  Trophy,
  Wine,
  Star,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Event } from "@/data/mock-data";

const categoryConfig: Record<
  string,
  {
    label: string;
    icon: typeof Music;
    color: string;
  }
> = {
  live_music: {
    label: "Live Music",
    icon: Music,
    color: "bg-primary/10 text-primary",
  },
  sports: {
    label: "Sports",
    icon: Trophy,
    color: "bg-accent/10 text-accent",
  },
  tasting: {
    label: "Tasting",
    icon: Wine,
    color: "bg-chart-3/20 text-chart-3",
  },
  special: {
    label: "Special",
    icon: Star,
    color: "bg-chart-5/20 text-chart-5",
  },
  community: {
    label: "Community",
    icon: Users,
    color: "bg-chart-2/20 text-chart-2",
  },
};

export default function EventCard({
  event,
  index,
}: {
  event: Event;
  index: number;
}) {
  const cat = categoryConfig[event.category] || categoryConfig.community;
  const IconComp = cat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-sm border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      {event.image_url && (
        <div className="relative h-52 overflow-hidden">
          <img
            src={event.image_url}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {event.featured && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-primary text-primary-foreground font-body text-xs uppercase tracking-wider">
                Featured
              </Badge>
            </div>
          )}
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge
            variant="secondary"
            className={`${cat.color} font-body text-xs`}
          >
            <IconComp size={12} className="mr-1" />
            {cat.label}
          </Badge>
        </div>
        <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
          {event.title}
        </h3>
        {event.description && (
          <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2">
            {event.description}
          </p>
        )}
        <div className="flex items-center gap-4 pt-3 border-t border-border">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar size={14} />
            <span className="font-body text-xs">
              {event.date
                ? format(new Date(event.date + "T12:00:00"), "MMM d, yyyy")
                : "TBD"}
            </span>
          </div>
          {event.time && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock size={14} />
              <span className="font-body text-xs">{event.time}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
