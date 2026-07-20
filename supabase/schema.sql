-- Bombay Palace — schéma Supabase
-- À exécuter dans Supabase → SQL Editor.

create table if not exists public.reservations (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  nom         text not null,
  telephone   text not null,
  email       text,
  date        date not null,
  heure       text not null,
  couverts    integer,
  message     text,
  source      text not null default 'site',
  status      text not null default 'nouvelle'  -- nouvelle | confirmee | annulee
);

-- RLS activée : aucune policy publique.
-- Les insertions se font UNIQUEMENT côté serveur (route /api/reservations)
-- avec la clé service_role, qui contourne la RLS. Le client n'accède jamais à la table.
alter table public.reservations enable row level security;

create index if not exists reservations_created_at_idx on public.reservations (created_at desc);
create index if not exists reservations_date_idx on public.reservations (date);
