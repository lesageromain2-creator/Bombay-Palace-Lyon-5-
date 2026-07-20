import Image from "next/image";
import Link from "next/link";
import { Flame, UtensilsCrossed, Leaf, Heart, ArrowRight } from "lucide-react";
import HeroAnime from "@/components/HeroAnime";
import StatsCounter from "@/components/StatsCounter";
import BuffetPricing from "@/components/BuffetPricing";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import GalleryCarousel from "@/components/GalleryCarousel";
import MapSection from "@/components/MapSection";
import Reveal from "@/components/Reveal";

import home from "@/content/home.json";
import brand from "@/content/brand.json";
import reviews from "@/content/reviews.json";
import imagesMap from "@/content/images-map.json";

const ICONS = { Flame, UtensilsCrossed, Leaf, Heart } as const;

export default function HomePage() {
  return (
    <>
      <HeroAnime />

      <StatsCounter stats={home.stats} />

      {/* À PROPOS */}
      <section className="py-24 bg-ivory overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid gap-12 lg:grid-cols-2 items-center">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              <div className="absolute -inset-3 border border-accent/40 rounded-t-[999px] rounded-b-3xl" />
              <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-3xl shadow-card">
                <Image
                  src={imagesMap.about.src}
                  alt={imagesMap.about.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-secondary text-sm font-semibold uppercase tracking-[0.25em] mb-3">
                {home.about.kicker}
              </p>
              <h2 className="font-heading text-h1 text-primary mb-6">{home.about.title}</h2>
            </Reveal>
            {home.about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p className="text-dark/80 leading-relaxed mb-4">{p}</p>
              </Reveal>
            ))}

            <div className="grid sm:grid-cols-2 gap-5 mt-8">
              {home.features.map((f, i) => {
                const Icon = ICONS[f.icon as keyof typeof ICONS] ?? UtensilsCrossed;
                return (
                  <Reveal key={f.title} delay={0.15 + i * 0.08}>
                    <div className="flex gap-4">
                      <span className="shrink-0 w-11 h-11 grid place-items-center rounded-full bg-primary/10 text-primary">
                        <Icon size={20} />
                      </span>
                      <div>
                        <p className="font-semibold text-dark">{f.title}</p>
                        <p className="text-sm text-dark/60">{f.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PLATS SIGNATURE — carrousel anime.js */}
      <section className="py-24 bg-spice-cream">
        <div className="max-w-6xl mx-auto px-4">
          <Reveal className="text-center mb-12">
            <p className="text-secondary text-sm font-semibold uppercase tracking-[0.25em] mb-3">
              Nos spécialités
            </p>
            <h2 className="font-heading text-h1 text-primary">Les plats signature</h2>
          </Reveal>
          <Reveal>
            <GalleryCarousel slides={imagesMap.signature} />
          </Reveal>
        </div>
      </section>

      <BuffetPricing />

      <ReviewsCarousel reviews={reviews} rating={brand.rating} count={brand.reviewCount} />

      <MapSection />

      {/* CTA FINAL */}
      <section className="relative py-24 bg-primary text-white text-center overflow-hidden">
        <div className="absolute inset-0 spice-noise opacity-40" />
        <div className="relative max-w-2xl mx-auto px-4">
          <h2 className="font-heading text-h1 mb-4">Réservez votre voyage en Inde</h2>
          <p className="text-white/80 mb-8">
            Table pour deux ou grande tablée en famille — le Bombay Palace vous accueille midi et
            soir, du mercredi au lundi.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/reservation"
              className="bg-accent text-dark font-semibold px-8 py-3.5 rounded-full hover:bg-secondary transition-colors shadow-glow inline-flex items-center gap-2"
            >
              Réserver une table <ArrowRight size={18} />
            </Link>
            <a
              href={`tel:${brand.contact.phoneIntl}`}
              className="border border-white/40 px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors"
            >
              {brand.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
