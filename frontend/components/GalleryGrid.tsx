"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

type Img = { src: string; alt: string; cat?: string };

export default function GalleryGrid({ images }: { images: Img[] }) {
  const cats = useMemo(() => {
    const set = Array.from(new Set(images.map((i) => i.cat).filter(Boolean))) as string[];
    return ["Tout", ...set];
  }, [images]);
  const [active, setActive] = useState("Tout");
  const [lightbox, setLightbox] = useState<Img | null>(null);

  const filtered = active === "Tout" ? images : images.filter((i) => i.cat === active);

  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === c
                  ? "bg-primary text-white shadow-soft"
                  : "bg-white text-dark/70 hover:bg-primary/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          <AnimatePresence>
            {filtered.map((img) => (
              <motion.button
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(img)}
                className="group relative mb-4 block w-full overflow-hidden rounded-2xl shadow-soft"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <span className="absolute inset-0 bg-dark/0 group-hover:bg-dark/30 transition-colors" />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-dark/90 backdrop-blur-sm grid place-items-center p-4"
          >
            <button
              aria-label="Fermer"
              className="absolute top-5 right-5 text-white/80 hover:text-accent"
              onClick={() => setLightbox(null)}
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1200}
                height={800}
                className="w-full h-auto rounded-2xl"
              />
              <p className="text-center text-white/80 mt-3 text-sm">{lightbox.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
