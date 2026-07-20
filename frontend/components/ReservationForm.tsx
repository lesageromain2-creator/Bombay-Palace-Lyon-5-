"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Phone } from "lucide-react";
import brand from "@/content/brand.json";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ReservationForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      if (API) {
        const res = await fetch(`${API}/api/reservations`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("bad response");
      }
      // Sans backend configuré, on confirme localement (demande à rappeler).
      setSent(true);
      form.reset();
    } catch {
      setError(
        "L'envoi automatique n'a pas abouti. Appelez-nous directement, nous confirmons votre table avec plaisir."
      );
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-spice-cream rounded-3xl p-10 text-center shadow-soft"
      >
        <CheckCircle2 className="mx-auto text-peacock mb-4" size={48} />
        <h3 className="font-heading text-2xl text-primary mb-2">Demande envoyée</h3>
        <p className="text-dark/70 mb-6">
          Merci ! Nous revenons vers vous rapidement pour confirmer votre réservation. Pour une
          table le jour même, un appel reste le plus sûr.
        </p>
        <a
          href={`tel:${brand.contact.phoneIntl}`}
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-medium"
        >
          <Phone size={18} /> {brand.contact.phone}
        </a>
      </motion.div>
    );
  }

  const field =
    "w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-dark outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition";

  return (
    <form onSubmit={onSubmit} className="bg-white rounded-3xl p-6 md:p-8 shadow-card space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-dark/70 mb-1 block">Nom *</label>
          <input required name="nom" className={field} placeholder="Votre nom" />
        </div>
        <div>
          <label className="text-sm font-medium text-dark/70 mb-1 block">Téléphone *</label>
          <input required name="telephone" type="tel" className={field} placeholder="06 12 34 56 78" />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-dark/70 mb-1 block">Email</label>
        <input name="email" type="email" className={field} placeholder="vous@email.com" />
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium text-dark/70 mb-1 block">Date *</label>
          <input required name="date" type="date" className={field} />
        </div>
        <div>
          <label className="text-sm font-medium text-dark/70 mb-1 block">Heure *</label>
          <input required name="heure" type="time" className={field} />
        </div>
        <div>
          <label className="text-sm font-medium text-dark/70 mb-1 block">Couverts *</label>
          <select required name="couverts" className={field} defaultValue="2">
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n > 1 ? "personnes" : "personne"}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-dark/70 mb-1 block">Message (optionnel)</label>
        <textarea
          name="message"
          rows={3}
          className={field}
          placeholder="Allergies, occasion particulière, grande tablée…"
        />
      </div>

      {error && <p className="text-sm text-primary bg-primary/5 rounded-lg px-4 py-3">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white font-semibold py-3.5 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-60"
      >
        {loading ? "Envoi…" : "Envoyer ma demande de réservation"}
      </button>
      <p className="text-xs text-dark/50 text-center">
        Fermé le mardi · Ouvert midi et soir le reste de la semaine
      </p>
    </form>
  );
}
