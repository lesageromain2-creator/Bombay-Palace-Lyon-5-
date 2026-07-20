"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Heart, MessageCircle, ChevronLeft, ChevronRight, Instagram } from "lucide-react";

interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  likeCount?: number;
  date: string;
  type?: string;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function truncateCaption(text: string, max = 110): { short: string; truncated: boolean } {
  const clean = text.replace(/#\w+/g, "").trim();
  if (clean.length <= max) return { short: clean, truncated: false };
  return { short: clean.slice(0, max).trim() + "…", truncated: true };
}

function PostCard({ post, handle, profileUrl }: { post: InstagramPost; handle: string; profileUrl: string }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likeCount ?? 0);
  const [expanded, setExpanded] = useState(false);
  const caption = truncateCaption(post.caption);

  const toggleLike = () => {
    setLiked((v) => !v);
    setLikeCount((n) => (liked ? Math.max(0, n - 1) : n + 1));
  };

  return (
    <article className="flex-shrink-0 w-[290px] sm:w-[320px] snap-start rounded-2xl overflow-hidden bg-white border border-primary/10 shadow-soft transition-shadow duration-300 hover:shadow-card">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3">
        <span
          className="w-9 h-9 flex-shrink-0 rounded-full grid place-items-center text-white font-heading text-lg"
          style={{ background: "linear-gradient(135deg,#7A1B25 0%,#E2952A 100%)" }}
          aria-hidden
        >
          B
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm leading-tight truncate text-dark">{handle}</p>
          <p className="text-xs text-dark/50">{formatDate(post.date)}</p>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 p-1.5 rounded-lg hover:bg-ivory transition-colors"
          aria-label="Voir sur Instagram"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <defs>
              <linearGradient id={`ig-grad-${post.id}`} x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f09433" />
                <stop offset="50%" stopColor="#dc2743" />
                <stop offset="100%" stopColor="#bc1888" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke={`url(#ig-grad-${post.id})`} />
            <circle cx="12" cy="12" r="4" stroke={`url(#ig-grad-${post.id})`} />
            <circle cx="17.5" cy="6.5" r="0.5" fill={`url(#ig-grad-${post.id})`} />
          </svg>
        </a>
      </div>

      {/* Image */}
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative aspect-square overflow-hidden group"
        aria-label={`Voir la publication : ${post.caption.slice(0, 60)}…`}
      >
        <Image
          src={post.image}
          alt=""
          fill
          sizes="320px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {post.type === "VIDEO" && (
          <span className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full font-medium">▶ Vidéo</span>
        )}
      </a>

      {/* Actions */}
      <div className="flex items-center gap-4 px-4 pt-3 pb-1">
        <button onClick={toggleLike} className="flex items-center gap-1.5 group" aria-label={liked ? "Retirer le like" : "Liker"}>
          <Heart
            size={22}
            className={`transition-all duration-200 group-hover:scale-110 ${liked ? "fill-primary text-primary" : "text-dark/50"}`}
          />
          <span className={`text-sm font-semibold tabular-nums ${liked ? "text-primary" : "text-dark/50"}`}>
            {likeCount > 0 ? likeCount.toLocaleString("fr-FR") : ""}
          </span>
        </button>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer" aria-label="Commenter">
          <MessageCircle size={22} className="text-dark/50 hover:text-secondary transition-colors" />
        </a>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-xs font-semibold text-secondary hover:underline"
        >
          Voir →
        </a>
      </div>

      {/* Caption */}
      <div className="px-4 pb-4 pt-1">
        <p className="text-sm leading-relaxed text-dark/75">
          {expanded ? post.caption : caption.short}
          {caption.truncated && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="ml-1 font-semibold text-dark hover:underline"
            >
              {expanded ? "moins" : "plus"}
            </button>
          )}
        </p>
      </div>
    </article>
  );
}

export default function InstagramFeed({
  posts,
  handle,
  profileUrl,
}: {
  posts: InstagramPost[];
  handle: string;
  profileUrl: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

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

  const scroll = (dir: "left" | "right") =>
    scrollRef.current?.scrollBy({ left: dir === "left" ? -336 : 336, behavior: "smooth" });

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-heading text-h3 text-primary">Suivez-nous sur Instagram</h3>
          <p className="text-sm text-dark/60 mt-0.5">Nos plats, l&apos;ambiance et les nouveautés du palais</p>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canLeft}
            className="w-9 h-9 rounded-full border border-primary/20 grid place-items-center transition-all disabled:opacity-30 hover:bg-ivory"
            aria-label="Publication précédente"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canRight}
            className="w-9 h-9 rounded-full border border-primary/20 grid place-items-center transition-all disabled:opacity-30 hover:bg-ivory"
            aria-label="Publication suivante"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Profil */}
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 p-3.5 rounded-2xl border border-primary/10 bg-white mb-5 hover:shadow-soft transition-all group"
      >
        <span
          className="w-12 h-12 flex-shrink-0 rounded-full grid place-items-center text-white font-heading text-2xl group-hover:scale-105 transition-transform"
          style={{ background: "linear-gradient(135deg,#7A1B25 0%,#E2952A 100%)" }}
          aria-hidden
        >
          B
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-heading text-lg text-primary leading-tight">Bombay Palace</p>
          <p className="text-sm text-dark/55">@{handle} · Lyon 5 🇮🇳</p>
        </div>
        <span
          className="px-4 py-2 rounded-full text-sm font-semibold text-white flex-shrink-0 transition-transform hover:scale-105"
          style={{ background: "linear-gradient(135deg,#f09433 0%,#dc2743 50%,#bc1888 100%)" }}
        >
          S&apos;abonner
        </span>
      </a>

      {/* Carrousel */}
      <div className="relative">
        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory no-scrollbar">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} handle={handle} profileUrl={profileUrl} />
          ))}
        </div>
        {canRight && (
          <div className="absolute right-0 top-0 bottom-3 w-12 pointer-events-none bg-gradient-to-l from-ivory to-transparent" />
        )}
      </div>

      {/* Lien */}
      <div className="text-center mt-4">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:underline"
        >
          <Instagram size={16} />
          Voir tous nos posts sur Instagram
        </a>
      </div>
    </div>
  );
}
