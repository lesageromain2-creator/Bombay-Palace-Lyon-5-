"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import menu from "@/content/menu.json";

export default function BuffetPricing({ withCta = true }: { withCta?: boolean }) {
  return (
    <section id="buffet" className="py-20 bg-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-spice-radial" />
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.3em] mb-3">
            {menu.buffet.title}
          </p>
          <h2 className="font-heading text-h2 mb-4">Un festin indien, à volonté</h2>
          <p className="text-white/70 max-w-2xl mx-auto">{menu.buffet.subtitle}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {menu.buffet.formules.map((f, i) => (
            <motion.div
              key={f.nom}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-accent/60 hover:bg-white/10 transition-all"
            >
              <div className="h-1 w-10 gold-rule mx-auto mb-4 rounded-full" />
              <p className="font-heading text-xl mb-1">{f.nom}</p>
              <p className="text-white/50 text-sm mb-4">{f.detail}</p>
              <p className="font-heading text-4xl text-accent">{f.prix}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-white/40 text-xs mt-8">{menu.buffet.note}</p>

        {withCta && (
          <div className="text-center mt-10">
            <Link
              href="/reservation"
              className="inline-block bg-accent text-dark font-semibold px-8 py-3.5 rounded-full hover:bg-secondary transition-colors shadow-glow"
            >
              Réserver ma table
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
