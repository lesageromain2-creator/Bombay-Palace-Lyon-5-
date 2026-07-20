"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { animate } from "animejs";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = { src: string; alt: string; cat?: string };

export default function GalleryCarousel({
  slides,
  interval = 4500,
}: {
  slides: Slide[];
  interval?: number;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (next: number) => setIdx((prev) => (next + slides.length) % slides.length),
    [slides.length]
  );

  // Transition anime.js à chaque changement de slide (crossfade + léger zoom)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const nodes = stage.querySelectorAll<HTMLElement>("[data-slide]");
    nodes.forEach((node, i) => {
      animate(node, {
        opacity: i === idx ? [0, 1] : 0,
        scale: i === idx ? [1.06, 1] : 1,
        duration: 900,
        ease: "out(3)",
      });
    });
  }, [idx]);

  // Défilement automatique
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(idx + 1), interval);
    return () => clearInterval(id);
  }, [idx, paused, interval, go]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={stageRef}
        className="relative aspect-[16/10] md:aspect-[16/9] rounded-3xl overflow-hidden shadow-card bg-dark"
      >
        {slides.map((s, i) => (
          <div
            key={s.src}
            data-slide={i}
            className="absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 70vw"
              priority={i === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent" />
            {s.cat && (
              <span className="absolute top-4 left-4 bg-accent/90 text-dark text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                {s.cat}
              </span>
            )}
            <p className="absolute bottom-5 left-6 right-6 text-white/95 font-body text-sm md:text-base">
              {s.alt}
            </p>
          </div>
        ))}

        <button
          aria-label="Photo précédente"
          onClick={() => go(idx - 1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 grid place-items-center rounded-full bg-white/85 text-dark hover:bg-accent transition-colors shadow-lg"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          aria-label="Photo suivante"
          onClick={() => go(idx + 1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 grid place-items-center rounded-full bg-white/85 text-dark hover:bg-accent transition-colors shadow-lg"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Miniatures */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {slides.map((s, i) => (
          <button
            key={s.src}
            onClick={() => go(i)}
            aria-label={`Voir ${s.alt}`}
            className={`relative h-16 w-24 shrink-0 rounded-lg overflow-hidden transition-all duration-300 ${
              i === idx ? "ring-2 ring-accent scale-100" : "opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={s.src} alt="" fill className="object-cover" sizes="96px" />
          </button>
        ))}
      </div>
    </div>
  );
}
