import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

export const runtime = "nodejs";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const MAIL_FROM = process.env.RESERVATION_MAIL_FROM;
const MAIL_TO = process.env.RESERVATION_MAIL_TO;

type Payload = {
  nom?: string;
  telephone?: string;
  email?: string;
  date?: string;
  heure?: string;
  couverts?: string | number;
  message?: string;
};

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps de requête invalide." }, { status: 400 });
  }

  const { nom, telephone, email, date, heure, couverts, message } = body;

  if (!nom || !telephone || !date || !heure) {
    return NextResponse.json(
      { ok: false, error: "Merci de renseigner le nom, le téléphone, la date et l'heure." },
      { status: 422 }
    );
  }

  const configured = Boolean(SUPABASE_URL && SUPABASE_SERVICE_KEY) || Boolean(RESEND_API_KEY);

  // 1) Persistance dans Supabase (service_role côté serveur, jamais exposée au client)
  if (SUPABASE_URL && SUPABASE_SERVICE_KEY) {
    try {
      const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
        auth: { persistSession: false },
      });
      const { error } = await supabase.from("reservations").insert({
        nom,
        telephone,
        email: email || null,
        date,
        heure,
        couverts: couverts ? Number(couverts) : null,
        message: message || null,
        source: "site",
      });
      if (error) console.error("[reservations] supabase:", error.message);
    } catch (e) {
      console.error("[reservations] supabase exception:", e);
    }
  }

  // 2) Notification email au restaurant (Resend)
  if (RESEND_API_KEY && MAIL_FROM && MAIL_TO) {
    try {
      const resend = new Resend(RESEND_API_KEY);
      await resend.emails.send({
        from: MAIL_FROM,
        to: MAIL_TO,
        replyTo: email || undefined,
        subject: `Nouvelle réservation — ${nom} · ${couverts ?? "?"} couv. · ${date} ${heure}`,
        text: [
          "Nouvelle demande de réservation via le site :",
          "",
          `Nom       : ${nom}`,
          `Téléphone : ${telephone}`,
          `Email     : ${email || "—"}`,
          `Date      : ${date}`,
          `Heure     : ${heure}`,
          `Couverts  : ${couverts ?? "—"}`,
          `Message   : ${message || "—"}`,
        ].join("\n"),
      });
    } catch (e) {
      console.error("[reservations] resend exception:", e);
    }
  }

  // Sans backend configuré (ex. local), on confirme quand même pour ne pas bloquer l'UX.
  return NextResponse.json({ ok: true, persisted: configured });
}
