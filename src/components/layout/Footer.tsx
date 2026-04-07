import Link from "next/link";
import { MapPin, Phone, Clock, Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              La Parrilla
            </h3>
            <p className="font-body text-background/70 text-sm leading-relaxed max-w-xs">
              Authentic Argentine cuisine in the heart of Binghamton, NY.
              Experience the flavors of Buenos Aires with every bite.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="text-background/60 hover:text-background transition-colors"
                aria-label="Social media"
              >
                <Globe size={20} />
              </a>
              <a
                href="#"
                className="text-background/60 hover:text-background transition-colors"
                aria-label="Contact us"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-wider mb-6 text-background/80">
              Quick Links
            </h4>
            <div className="space-y-3">
              {[
                { label: "Menu", path: "/menu" },
                { label: "Events", path: "/events" },
                { label: "Merch Shop", path: "/products" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="block font-body text-sm text-background/60 hover:text-background transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-wider mb-6 text-background/80">
              Visit Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-primary shrink-0" />
                <p className="font-body text-sm text-background/70">
                  123 Court Street
                  <br />
                  Binghamton, NY 13901
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary shrink-0" />
                <p className="font-body text-sm text-background/70">
                  (607) 555-0123
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="mt-1 text-primary shrink-0" />
                <div className="font-body text-sm text-background/70">
                  <p>Tue–Thu: 5 PM – 10 PM</p>
                  <p>Fri–Sat: 5 PM – 11 PM</p>
                  <p>Sun: 4 PM – 9 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8">
          <p className="font-body text-xs text-background/40 text-center">
            &copy; {new Date().getFullYear()} La Parrilla Binghamton. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
