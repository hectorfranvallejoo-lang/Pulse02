-- Ejecutar en Supabase > SQL Editor (crea el proyecto en una región de la UE)
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  consent boolean not null default false check (consent = true),
  consent_text text not null,        -- texto exacto que aceptó la persona
  consent_at timestamptz not null default now(),
  source text default 'web',
  confirmed boolean not null default false,  -- para el doble opt-in (confirmación por email)
  unsubscribed_at timestamptz
);

alter table public.newsletter_subscribers enable row level security;

-- La web (clave anon) solo puede insertar; no puede leer ni modificar la lista.
create policy "anon puede suscribirse" on public.newsletter_subscribers
  for insert to anon with check (consent = true);
