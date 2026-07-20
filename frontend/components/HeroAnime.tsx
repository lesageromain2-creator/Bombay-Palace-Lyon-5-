"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, stagger, createTimeline } from "animejs";
import { ChevronDown, Star } from "lucide-react";
import home from "@/content/home.json";
import brand from "@/content/brand.json";
import imagesMap from "@/content/images-map.json";

export default function HeroAnime() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = root.current;
    if (!scope) return;

    const reveals = scope.querySelectorAll<HTMLElement>(".hero-reveal");
    const rule = scope.querySelector<HTMLElement>(".hero-rule");
    const scroll = scope.querySelector<HTMLElement>(".hero-scroll");

    // Révélation orchestrée du contenu (anime.js v4)
    const tl = createTimeline({ defaults: { ease: "out(3)", duration: 900 } });
    if (reveals.length) {
      tl.add(reveals, { opacity: [0, 1], y: [36, 0], delay: stagger(130) });
    }

    // Filet doré qui se déploie sous le titre
    if (rule) {
      animate(rule, {
        scaleX: [0, 1],
        opacity: [0, 1],
        duration: 1100,
        delay: 500,
        ease: "inOut(4)",
      });
    }

    // Indicateur de scroll — pulsation infinie
    if (scroll) {
      animate(scroll, {
        y: [0, 10],
        opacity: [0.5, 1],
        loop: true,
        alternate: true,
        duration: 900,
        ease: "inOut(2)",
        delay: 1400,
      });
    }

    return () => {
      tl.pause();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-dark"
    >
      <div className="absolute inset-0">
        <Image
          src={imagesMap.hero.src}
          alt={imagesMap.hero.alt}
          fill
          priority
          className="object-cover object-center animate-slow-zoom"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pb-24 pt-32 md:pb-28">
        <div className="max-w-2xl text-white">
          <p className="hero-reveal reveal-init inline-flex items-center gap-2 text-accent text-xs md:text-sm font-semibold uppercase tracking-[0.35em] mb-5">
            <span className="h-px w-8 bg-accent" />
            {home.hero.kicker}
          </p>

          <h1 className="hero-reveal reveal-init font-heading text-hero leading-none mb-3">
            {home.hero.title}
          </h1>

          <div className="hero-rule reveal-init h-0.5 w-44 gold-rule origin-left mb-6" />

          <p className="hero-reveal reveal-init text-lg md:text-xl text-white/85 leading-relaxed mb-6 max-w-xl">
            {home.hero.subtitle}
          </p>

          <div className="hero-reveal reveal-init flex items-center gap-2 mb-8 text-sm text-white/80">
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.round(brand.rating) ? "fill-accent text-accent" : "text-white/30"}
                />
              ))}
            </span>
            <strong className="text-white">{brand.rating.toString().replace(".", ",")}/5</strong>
            <span className="text-white/60">· {brand.reviewCount.toLocaleString("fr-FR")}+ avis Google</span>
          </div>

          <div className="hero-reveal reveal-init flex flex-wrap gap-4">
            <Link
              href={home.hero.ctaPrimary.href}
              className="bg-accent text-dark font-semibold px-7 py-3.5 rounded-full hover:bg-secondary transition-colors shadow-glow"
            >
              {home.hero.ctaPrimary.label}
            </Link>
            <Link
              href={home.hero.ctaSecondary.href}
              className="border border-white/40 text-white font-medium px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              {home.hero.ctaSecondary.label}
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 z-10">
        <ChevronDown size={28} />
      </div>
    </section>
  );
}
