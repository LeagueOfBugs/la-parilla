"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-foreground text-background py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-body text-sm uppercase tracking-[0.25em] text-background/60 mb-4">
            Get in Touch
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="font-body text-background/60 max-w-md mx-auto">
            We&apos;d love to hear from you. Reservations, catering, private
            events — just reach out.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl font-bold text-foreground mb-8">
              Visit La Parrilla
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-sm shrink-0">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-body text-sm font-semibold text-foreground">
                    Address
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    123 Court Street
                    <br />
                    Binghamton, NY 13901
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-sm shrink-0">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-body text-sm font-semibold text-foreground">
                    Phone
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    (607) 555-0123
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-sm shrink-0">
                  <Mail size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-body text-sm font-semibold text-foreground">
                    Email
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    hello@laparrillabinghamton.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-sm shrink-0">
                  <Clock size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-body text-sm font-semibold text-foreground">
                    Hours
                  </h3>
                  <div className="font-body text-sm text-muted-foreground mt-1 space-y-1">
                    <p>Monday: Closed</p>
                    <p>Tue – Thu: 5:00 PM – 10:00 PM</p>
                    <p>Fri – Sat: 5:00 PM – 11:00 PM</p>
                    <p>Sunday: 4:00 PM – 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-sm overflow-hidden h-[400px] lg:h-full min-h-[400px] bg-secondary"
          >
            <iframe
              title="La Parrilla Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2966.0!2d-75.9114!3d42.0987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDA1JzU1LjIiTiA3NcKwNTQnNDEuMCJX!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
