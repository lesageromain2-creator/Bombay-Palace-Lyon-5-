import type { Metadata } from "next";
import GalleryCarousel from "@/components/GalleryCarousel";
import GalleryGrid from "@/components/GalleryGrid";
import PageHeader from "@/components/PageHeader";
import imagesMap from "@/content/images-map.json";

export const metadata: Metadata = {
  title: "Galerie photos",
  description:
    "Découvrez en images le Bombay Palace, Lyon 5 : plats indiens, buffet, décor traditionnel et ambiance. Photos du restaurant.",
};

export default function GaleriePage() {
  return (
    <>
      <PageHeader
        kicker="En images"
        title="La galerie"
        subtitle="Les plats, le buffet et l'ambiance chaleureuse de notre maison indienne au cœur du Vieux Lyon."
        image="/images/gallery-official-05.png"
      />

      <section className="py-16 bg-spice-cream">
        <div className="max-w-6xl mx-auto px-4">
          <GalleryCarousel slides={imagesMap.gallery} />
        </div>
      </section>

      <GalleryGrid images={imagesMap.gallery} />
    </>
  );
}
