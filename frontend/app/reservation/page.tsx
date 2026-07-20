import type { Metadata } from "next";
import { Phone, Clock, MapPin, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ReservationForm from "@/components/ReservationForm";
import brand from "@/content/brand.json";
import address from "@/content/address.json";

export const metadata: Metadata = {
  title: "Réserver une table",
  description:
    "Réservez votre table au Bombay Palace, restaurant indien à Lyon 5. Buffet à volonté midi et soir. Tél. 04 72 77 56 56.",
};

export default function ReservationPage() {
  return (
    <>
      <PageHeader
        kicker="Réservation"
        title="Réservez votre table"
        subtitle="Un dîner en amoureux ou une grande tablée en famille — indiquez-nous vos préférences, on s'occupe du reste."
        image="/images/gallery-official-03.png"
      />

      <section className="py-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 grid gap-10 lg:grid-cols-[1.3fr_1fr] items-start">
          <ReservationForm />

          <aside className="space-y-6">
            <div className="bg-spice-cream rounded-3xl p-6 shadow-soft">
              <h3 className="font-heading text-xl text-primary mb-4">Réserver par téléphone</h3>
              <a
                href={`tel:${brand.contact.phoneIntl}`}
                className="flex items-center gap-3 text-lg font-semibold text-dark hover:text-primary"
              >
                <Phone className="text-secondary" size={22} /> {brand.contact.phone}
              </a>
              <p className="text-sm text-dark/60 mt-2">
                Le plus rapide pour une table le jour même.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-soft space-y-4 text-sm">
              <p className="flex gap-3">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span>
                  {address.address}
                  <br />
                  <span className="text-dark/50">{address.quartier}</span>
                </span>
              </p>
              <p className="flex gap-3">
                <Clock className="text-secondary shrink-0" size={20} />
                <span>
                  Midi : 12h–15h · Soir : 19h–23h
                  <br />
                  <span className="text-primary font-medium">Fermé le mardi</span>
                </span>
              </p>
              <p className="flex gap-3">
                <Users className="text-secondary shrink-0" size={20} />
                <span>Groupes bienvenus — précisez le nombre dans le message.</span>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
