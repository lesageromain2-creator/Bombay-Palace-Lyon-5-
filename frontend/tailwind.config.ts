import type { Config } from "tailwindcss";

/**
 * DA — Bombay Palace, Lyon 5.
 * Restaurant indien « palace », décor traditionnel : maroon royal, safran/curcuma,
 * or marigold, touche paon (textiles indiens) sur ivoire chaud.
 * Palette unique — ne réutilise aucune palette d'un autre site.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7A1B25", // maroon royal
        secondary: "#E2952A", // safran / curcuma
        accent: "#D4A93A", // or marigold
        peacock: "#0F5B5B", // bleu paon (textile indien)
        ivory: "#FBF3E7", // ivoire chaud (fond)
        dark: "#24140E", // brun très foncé (texte / hero)
        spice: {
          paprika: "#C1440E",
          cardamom: "#5C6B3B",
          clove: "#43261C",
          cream: "#FFFBF3",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.05" }],
        h1: ["clamp(2rem, 4.5vw, 3.25rem)", { lineHeight: "1.15" }],
        h2: ["clamp(1.6rem, 3.5vw, 2.5rem)", { lineHeight: "1.2" }],
        h3: ["clamp(1.25rem, 2.5vw, 1.75rem)", { lineHeight: "1.3" }],
      },
      boxShadow: {
        card: "0 10px 40px -12px rgba(36, 20, 14, 0.35)",
        glow: "0 0 40px rgba(212, 169, 58, 0.22)",
        soft: "0 4px 24px rgba(122, 27, 37, 0.12)",
      },
      backgroundImage: {
        "spice-radial":
          "radial-gradient(circle at 30% 20%, rgba(226,149,42,0.12), transparent 55%)",
      },
      keyframes: {
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "slow-zoom": "slow-zoom 14s ease-in-out infinite alternate",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
