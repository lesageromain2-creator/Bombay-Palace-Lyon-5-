"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface Review {
  name: string;
  role: string;
  text: string;
  rating: number;
  date: string;
  source?: string;
}

export default function ReviewsCarousel({
  reviews,
  rating,
  count,
}: {
  reviews: Review[];
  rating: number;
  count: number;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIdx((p) => (p + 1) % reviews.length), 5000);
    return () => clearInterval(id);
  }, [paused, reviews.length]);

  const r = reviews[idx];

  return (
    <section
      className="py-20 bg-ivory spice-noise border-y border-primary/10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="flex flex-col items-center gap-2 mb-8">
          <span className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={20}
                className={i < Math.round(rating) ? "fill-accent text-accent" : "text-primary/20"}
              />
            ))}
          </span>
          <p className="text-sm text-dark/70">
            <strong className="text-primary text-base">{rating.toString().replace(".", ",")}/5</strong>{" "}
            · {count.toLocaleString("fr-FR")}+ avis Google
          </p>
        </div>

        <Quote className="mx-auto text-secondary/40 mb-4" size={40} />

        <div className="min-h-[9rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.4 }}
              className="font-heading text-xl md:text-2xl leading-relaxed text-dark"
            >
              «&nbsp;{r.text}&nbsp;»
              <footer className="mt-6 font-body not-italic">
                <span className="block font-semibold text-base text-primary">{r.name}</span>
                <span className="block text-sm text-dark/60">
                  {r.role} · {r.source ?? "Avis"}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Avis ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === idx ? "w-8 bg-primary" : "w-2 bg-primary/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
