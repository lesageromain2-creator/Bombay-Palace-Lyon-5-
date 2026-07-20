import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MapSection from "@/components/MapSection";

export const metadata: Metadata = {
  title: "Contact & accès",
  description:
    "Contacter le Bombay Palace, restaurant indien à Lyon 5 : adresse 1 rue Bellièvre, téléphone, horaires et itinéraire Google Maps.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact & accès"
        title="Venir au Bombay Palace"
        subtitle="1 rue Bellièvre, 69005 Lyon — à deux pas du Vieux Lyon. On vous attend midi et soir."
        image="/images/guru-09.jpg"
      />
      <MapSection />
    </>
  );
}
