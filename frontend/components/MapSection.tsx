"use client";

import { MapPin, Phone, Clock, Train } from "lucide-react";
import address from "@/content/address.json";
import brand from "@/content/brand.json";

const DAYS: { key: keyof typeof address.hours; label: string }[] = [
  { key: "lundi", label: "Lun" },
  { key: "mardi", label: "Mar" },
  { key: "mercredi", label: "Mer" },
  { key: "jeudi", label: "Jeu" },
  { key: "vendredi", label: "Ven" },
  { key: "samedi", label: "Sam" },
  { key: "dimanche", label: "Dim" },
];

export default function MapSection() {
  const query = encodeURIComponent(address.mapsQuery);
  return (
    <section id="acces" className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 grid gap-10 lg:grid-cols-2 items-stretch">
        <div className="flex flex-col justify-center">
          <p className="text-secondary text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Nous trouver
          </p>
          <h2 className="font-heading text-h2 text-primary mb-6">
            Au cœur du Vieux Lyon
          </h2>

          <ul className="space-y-4 text-dark/85">
            <li className="flex gap-3">
              <MapPin className="text-secondary shrink-0 mt-1" size={20} />
              <span>
                <strong>{address.address}</strong>
                <br />
                <span className="text-dark/60 text-sm">{address.quartier}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Train className="text-secondary shrink-0 mt-1" size={20} />
              <span className="text-sm">{address.transport}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="text-secondary shrink-0 mt-1" size={20} />
              <a href={`tel:${brand.contact.phoneIntl}`} className="hover:text-primary font-medium">
                {brand.contact.phone}
              </a>
            </li>
          </ul>

          <div className="mt-6 bg-spice-cream rounded-2xl p-5 shadow-soft">
            <p className="flex items-center gap-2 font-semibold text-primary mb-3">
              <Clock size={18} /> Horaires d'ouverture
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
              {DAYS.map((d) => (
                <li key={d.key} className="flex justify-between gap-2">
                  <span className="text-dark/60">{d.label}</span>
                  <span
                    className={
                      address.hours[d.key] === "Fermé"
                        ? "text-primary font-semibold"
                        : "text-dark/90"
                    }
                  >
                    {address.hours[d.key]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
          >
            <MapPin size={18} /> Itinéraire Google Maps
          </a>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-card min-h-[420px] lg:min-h-full">
          <iframe
            title="Localisation du Bombay Palace, Lyon 5"
            src={`https://maps.google.com/maps?q=${query}&z=16&output=embed`}
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0 min-h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}
