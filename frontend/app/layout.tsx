import type { Metadata } from "next";
import { Marcellus, Mukta } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

const fontHeading = Marcellus({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const fontBody = Mukta({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bombay Palace — Restaurant indien & buffet à volonté · Lyon 5",
    template: "%s · Bombay Palace Lyon",
  },
  description:
    "Restaurant indien au cœur du Vieux Lyon (5e). Buffet à volonté midi et soir dès 14,90 €, currys maison, four tandoor et spécialités indiennes & pakistanaises. Réservez au 04 72 77 56 56.",
  keywords: [
    "restaurant indien Lyon",
    "buffet indien Lyon",
    "buffet à volonté Lyon 5",
    "Bombay Palace Lyon",
    "cuisine indienne Vieux Lyon",
    "tandoori Lyon",
  ],
  authors: [{ name: "Bombay Palace" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Bombay Palace",
    title: "Bombay Palace — Restaurant indien & buffet à volonté · Lyon 5",
    description:
      "Buffet indien à volonté dès 14,90 €, currys maison et four tandoor, dans un décor de palais au cœur du Vieux Lyon.",
    images: ["/images/gallery-official-04.png"],
  },
  robots: "index, follow",
  alternates: { canonical: siteUrl },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fontHeading.variable} ${fontBody.variable}`}>
      <body className="antialiased font-body bg-ivory text-dark min-h-screen flex flex-col">
        <StructuredData />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
