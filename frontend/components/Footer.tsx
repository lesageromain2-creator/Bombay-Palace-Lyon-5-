"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import brand from "@/content/brand.json";
import address from "@/content/address.json";
import LsdevFooterCredit from "@/components/LsdevFooterCredit";

const DAYS: { key: keyof typeof address.hours; label: string }[] = [
  { key: "lundi", label: "Lundi" },
  { key: "mardi", label: "Mardi" },
  { key: "mercredi", label: "Mercredi" },
  { key: "jeudi", label: "Jeudi" },
  { key: "vendredi", label: "Vendredi" },
  { key: "samedi", label: "Samedi" },
  { key: "dimanche", label: "Dimanche" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="h-1 gold-rule animate-shimmer" />
      <div className="max-w-7xl mx-auto px-4 py-16 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-heading text-3xl text-white">
            Bombay <span className="text-accent">Palace</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed max-w-xs">
            {brand.tagline}. Spécialités indiennes & pakistanaises au cœur du Vieux Lyon.
          </p>
          <div className="flex gap-3 mt-5">
            <a
              href={brand.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 grid place-items-center rounded-full bg-white/10 hover:bg-accent hover:text-dark transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href={brand.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 grid place-items-center rounded-full bg-white/10 hover:bg-accent hover:text-dark transition-colors"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div className="text-sm space-y-3">
          <p className="font-heading text-lg text-accent mb-2">Nous trouver</p>
          <p className="flex gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0 text-secondary" />
            {address.address}
          </p>
          <a href={`tel:${brand.contact.phoneIntl}`} className="flex gap-2 hover:text-accent">
            <Phone size={16} className="mt-0.5 shrink-0 text-secondary" />
            {brand.contact.phone}
          </a>
          <p className="flex gap-2 text-white/60">
            <Clock size={16} className="mt-0.5 shrink-0 text-secondary" />
            {address.transport}
          </p>
        </div>

        <div className="text-sm">
          <p className="font-heading text-lg text-accent mb-3">Horaires</p>
          <ul className="space-y-1.5">
            {DAYS.map((d) => (
              <li key={d.key} className="flex justify-between gap-4">
                <span className="text-white/70">{d.label}</span>
                <span
                  className={
                    address.hours[d.key] === "Fermé" ? "text-primary font-medium" : "text-white/90"
                  }
                >
                  {address.hours[d.key]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Bombay Palace — Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link href="/contact" className="hover:text-accent">
              Contact
            </Link>
            <span>1 rue Bellièvre, 69005 Lyon</span>
          </div>
        </div>
        <LsdevFooterCredit />
      </div>
    </footer>
  );
}
