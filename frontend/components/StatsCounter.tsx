"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";

type Stat = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done.current) {
            done.current = true;
            const obj = { v: 0 };
            animate(obj, {
              v: stat.value,
              duration: 1800,
              ease: "out(3)",
              onUpdate: () => setDisplay(obj.v),
            });
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stat.value]);

  const formatted = display.toLocaleString("fr-FR", {
    minimumFractionDigits: stat.decimals ?? 0,
    maximumFractionDigits: stat.decimals ?? 0,
  });

  return (
    <div ref={ref} className="text-center px-4">
      <p className="font-heading text-4xl md:text-5xl text-accent">
        {stat.prefix ?? ""}
        {formatted}
        {stat.suffix ?? ""}
      </p>
      <p className="mt-2 text-sm uppercase tracking-wider text-white/70">{stat.label}</p>
    </div>
  );
}

export default function StatsCounter({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-primary text-white py-14 spice-noise">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
        {stats.map((s) => (
          <Counter key={s.label} stat={s} />
        ))}
      </div>
    </section>
  );
}
