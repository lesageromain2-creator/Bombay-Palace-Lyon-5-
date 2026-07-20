"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import brand from "@/content/brand.json";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "Le buffet & la carte" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-md shadow-soft py-2 text-white"
          : "bg-gradient-to-b from-dark/70 to-transparent py-4 text-white"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-heading text-2xl tracking-wide text-white">
            Bombay <span className="text-accent">Palace</span>
          </span>
          <span className="text-[0.6rem] uppercase tracking-[0.35em] text-white/70">
            Restaurant indien · Lyon 5
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/90 hover:text-accent transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:after:w-full"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${brand.contact.phoneIntl}`}
            className="flex items-center gap-2 text-sm text-white/90 hover:text-accent transition-colors"
          >
            <Phone size={15} /> {brand.contact.phone}
          </a>
          <Link
            href="/reservation"
            className="bg-accent text-dark font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-secondary transition-colors shadow-glow"
          >
            Réserver
          </Link>
        </div>

        <button
          className="lg:hidden text-white"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-primary/98 backdrop-blur-md px-6 py-6 flex flex-col gap-4 text-white">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base py-1 border-b border-white/10"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${brand.contact.phoneIntl}`}
            className="flex items-center gap-2 py-1"
          >
            <Phone size={16} /> {brand.contact.phone}
          </a>
          <Link
            href="/reservation"
            onClick={() => setOpen(false)}
            className="bg-accent text-dark font-semibold text-center px-5 py-3 rounded-full mt-2"
          >
            Réserver une table
          </Link>
        </div>
      )}
    </header>
  );
}
