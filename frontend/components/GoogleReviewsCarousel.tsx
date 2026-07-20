"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, PenLine, X } from "lucide-react";

interface Review {
  name: string;
  role: string;
  text: string;
  rating: number;
  date?: string;
  source?: string;
}

const AVATAR_COLORS = ["#7A1B25", "#E2952A", "#0F5B5B", "#C1440E", "#5C6B3B", "#D4A93A", "#43261C"];
function avatarColor(name: string): string {
  return AVATAR_COLORS[(name.charCodeAt(0) || 0) % AVATAR_COLORS.length];
}

function Stars({ rating, size = 15 }: { rating: number; size?: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${rating} étoiles sur 5`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} size={size} className={s <= rating ? "fill-accent text-accent" : "text-primary/20"} />
      ))}
    </span>
  );
}

const GoogleG = ({ className = "h-5 w-auto" }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_48dp.png"
    alt="Google"
    className={className}
    loading="lazy"
  />
);

function ReviewCard({
  review,
  onReadMore,
  reviewsUrl,
}: {
  review: Review;
  onReadMore: (r: Review) => void;
  reviewsUrl: string;
}) {
  const shouldTruncate = review.text.length > 160;
  const displayText = shouldTruncate ? review.text.slice(0, 160).trim() + "…" : review.text;

  return (
    <article className="flex-shrink-0 w-[300px] sm:w-[380px] snap-start rounded-2xl bg-white border border-primary/10 shadow-soft flex flex-col">
      {/* Header auteur */}
      <div className="flex items-center gap-3 p-4 pb-3">
        <span
          className="w-10 h-10 rounded-full grid place-items-center text-white font-bold text-sm flex-shrink-0"
          style={{ background: avatarColor(review.name) }}
        >
          {(review.name || "A").charAt(0).toUpperCase()}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm leading-tight truncate text-dark">{review.name}</p>
          <p className="text-xs mt-0.5 text-dark/50">
            {review.role} · <span style={{ color: "#4285F4" }}>{review.source ?? "Google"}</span>
          </p>
        </div>
        <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-1" aria-label="Voir sur Google">
          <GoogleG />
        </a>
      </div>

      {/* Étoiles */}
      <div className="px-4 pb-2">
        <Stars rating={review.rating} />
      </div>

      {/* Texte */}
      <div className="px-4 pb-3 flex-1">
        <p className="text-sm leading-relaxed text-dark/75" style={{ lineHeight: 1.65 }}>
          {displayText}
        </p>
        {shouldTruncate && (
          <button
            onClick={() => onReadMore(review)}
            className="text-xs font-semibold mt-1 text-secondary hover:underline"
          >
            Lire la suite
          </button>
        )}
      </div>

      {/* CTA */}
      <a
        href={reviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-4 mb-4 mt-auto py-2.5 rounded-xl text-center text-xs font-semibold transition-colors"
        style={{ background: "rgba(66,133,244,0.08)", color: "#4285F4", border: "1px solid rgba(66,133,244,0.18)" }}
      >
        Voir l&apos;avis sur Google Maps →
      </a>
    </article>
  );
}

export default function GoogleReviewsCarousel({
  reviews,
  rating,
  count,
  reviewsUrl,
  writeReviewUrl,
}: {
  reviews: Review[];
  rating: number;
  count: number;
  reviewsUrl: string;
  writeReviewUrl: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [modal, setModal] = useState<Review | null>(null);
  const scrollYRef = useRef(0);

  const update = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 10);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    update();
    return () => el.removeEventListener("scroll", update);
  }, [update]);

  // Verrou du scroll + Escape quand la modale est ouverte
  useEffect(() => {
    if (!modal) return;
    scrollYRef.current = window.scrollY;
    const b = document.body.style;
    b.position = "fixed";
    b.top = `-${scrollYRef.current}px`;
    b.left = "0";
    b.right = "0";
    b.width = "100%";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModal(null);
    window.addEventListener("keydown", onKey);
    return () => {
      b.position = "";
      b.top = "";
      b.left = "";
      b.right = "";
      b.width = "";
      window.removeEventListener("keydown", onKey);
      window.scrollTo({ top: scrollYRef.current, behavior: "instant" as ScrollBehavior });
    };
  }, [modal]);

  const scroll = (dir: "left" | "right") =>
    scrollRef.current?.scrollBy({ left: dir === "left" ? -400 : 400, behavior: "smooth" });

  return (
    <div>
      {/* Header note */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <h3 className="font-heading text-h3 text-primary">Avis Google</h3>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-3xl font-heading text-primary leading-none tabular-nums">
              {rating.toString().replace(".", ",")}
            </span>
            <div>
              <Stars rating={Math.round(rating)} size={18} />
              <p className="text-xs mt-0.5 text-dark/50">{count.toLocaleString("fr-FR")}+ avis</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end">
          <button
            onClick={() => scroll("left")}
            disabled={!canLeft}
            className="w-9 h-9 rounded-full border border-primary/20 grid place-items-center transition-all disabled:opacity-30 hover:bg-ivory"
            aria-label="Avis précédent"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canRight}
            className="w-9 h-9 rounded-full border border-primary/20 grid place-items-center transition-all disabled:opacity-30 hover:bg-ivory"
            aria-label="Avis suivant"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Bandeau laisser un avis */}
      <a
        href={writeReviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 px-4 py-3 rounded-xl mb-5 border transition-all hover:shadow-soft group"
        style={{ borderColor: "rgba(66,133,244,0.25)", background: "rgba(66,133,244,0.04)" }}
      >
        <PenLine size={20} style={{ color: "#4285F4" }} />
        <span className="text-sm font-medium" style={{ color: "#4285F4" }}>
          Partagez votre expérience sur Google
        </span>
        <ChevronRight size={14} style={{ color: "#4285F4" }} className="ml-auto opacity-60 group-hover:opacity-100" />
      </a>

      {/* Carrousel */}
      <div className="relative">
        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory no-scrollbar">
          {reviews.map((review, i) => (
            <ReviewCard key={i} review={review} onReadMore={setModal} reviewsUrl={reviewsUrl} />
          ))}
        </div>
        {canRight && (
          <div className="absolute right-0 top-0 bottom-3 w-12 pointer-events-none bg-gradient-to-l from-ivory to-transparent" />
        )}
      </div>

      {/* Lien */}
      <div className="text-center mt-4">
        <a
          href={reviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:underline"
        >
          <GoogleG className="h-4 w-auto" />
          Voir tous les avis sur Google
        </a>
      </div>

      {/* Modale avis complet */}
      <AnimatePresence>
        {modal && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
          >
            <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" />
            <motion.div
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-card p-6 max-h-[85vh] overflow-y-auto"
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModal(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-ivory transition-colors"
                aria-label="Fermer"
              >
                <X size={20} className="text-dark/60" />
              </button>
              <div className="flex items-center gap-3 mb-4 pr-8">
                <span
                  className="w-11 h-11 rounded-full grid place-items-center text-white font-bold flex-shrink-0"
                  style={{ background: avatarColor(modal.name) }}
                >
                  {(modal.name || "A").charAt(0).toUpperCase()}
                </span>
                <div>
                  <p className="font-semibold text-dark">{modal.name}</p>
                  <p className="text-xs text-dark/50">
                    {modal.role} · <span style={{ color: "#4285F4" }}>{modal.source ?? "Google"}</span>
                  </p>
                </div>
              </div>
              <Stars rating={modal.rating} size={18} />
              <p className="text-sm leading-relaxed text-dark/80 mt-4" style={{ lineHeight: 1.7 }}>
                {modal.text}
              </p>
              <a
                href={reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block w-full py-2.5 rounded-xl text-center text-sm font-semibold transition-colors"
                style={{ background: "rgba(66,133,244,0.08)", color: "#4285F4", border: "1px solid rgba(66,133,244,0.18)" }}
              >
                Voir sur Google Maps →
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
