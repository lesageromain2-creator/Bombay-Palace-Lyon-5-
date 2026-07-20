"use client";

import { motion } from "framer-motion";
import menu from "@/content/menu.json";

export default function MenuList() {
  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-4xl mx-auto px-4">
        <div className="space-y-14">
          {menu.categories.map((cat, ci) => (
            <div key={cat.id}>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="font-heading text-h3 text-primary whitespace-nowrap">{cat.nom}</h3>
                <span className="h-px flex-1 bg-gradient-to-r from-accent/60 to-transparent" />
              </div>
              <ul className="space-y-5">
                {cat.plats.map((p, i) => (
                  <motion.li
                    key={p.nom}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                  >
                    <span className="font-body font-semibold text-dark">{p.nom}</span>
                    <span className="hidden sm:block flex-1 border-b border-dotted border-primary/20 translate-y-[-4px]" />
                    <span className="text-dark/60 text-sm sm:text-right sm:max-w-sm">{p.desc}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-center text-dark/50 text-sm mt-14 max-w-xl mx-auto">
          Sélection de spécialités de la maison. La composition du buffet évolue à chaque
          service selon le marché et la saison.
        </p>
      </div>
    </section>
  );
}
