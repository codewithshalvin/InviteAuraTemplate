-- InviteAura Supabase / PostgreSQL Schema + RLS Policies + Seed Data

create extension if not exists "pgcrypto";

-- 1. Templates
create table if not exists public.templates (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null check (category in ('Engagement', 'Wedding', 'Reception', 'Birthday', 'Save the Date')),
  description text not null,
  price integer not null default 999, -- in INR (or smallest display unit)
  preview_image text not null,
  default_data jsonb not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Invitations
create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  slug text unique not null,
  template_id text not null references public.templates(id) on delete restrict,
  data jsonb not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  video_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_invitations_slug on public.invitations(slug);
create index if not exists idx_invitations_user_id on public.invitations(user_id);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_invitations_updated_at on public.invitations;
create trigger trg_invitations_updated_at
before update on public.invitations
for each row execute function public.set_updated_at();

-- 3. Wishes (Guestbook / Scratch-off Magical Wish Card)
create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  guest_name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_wishes_invitation_id on public.wishes(invitation_id);

-- 4. Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  amount integer not null,
  payment_id text,
  status text not null default 'pending' check (status in ('pending', 'paid')),
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_invitation_id on public.orders(invitation_id);
create index if not exists idx_orders_user_id on public.orders(user_id);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================

alter table public.templates enable row level security;
alter table public.invitations enable row level security;
alter table public.wishes enable row level security;
alter table public.orders enable row level security;

-- Templates: publicly readable if active
drop policy if exists "Templates are publicly readable" on public.templates;
create policy "Templates are publicly readable"
  on public.templates for select
  using (is_active = true);

-- Invitations: published are publicly readable; owners can CRUD their own
drop policy if exists "Published invitations are publicly readable" on public.invitations;
create policy "Published invitations are publicly readable"
  on public.invitations for select
  using (status = 'published');

drop policy if exists "Users can view own invitations" on public.invitations;
create policy "Users can view own invitations"
  on public.invitations for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own invitations" on public.invitations;
create policy "Users can insert own invitations"
  on public.invitations for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own invitations" on public.invitations;
create policy "Users can update own invitations"
  on public.invitations for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own invitations" on public.invitations;
create policy "Users can delete own invitations"
  on public.invitations for delete
  using (auth.uid() = user_id);

-- Wishes: guests can insert on published invitations; owners can view wishes on their invitations
drop policy if exists "Guests can send wishes to published invitations" on public.wishes;
create policy "Guests can send wishes to published invitations"
  on public.wishes for insert
  with check (
    exists (
      select 1 from public.invitations i
      where i.id = invitation_id and i.status = 'published'
    )
  );

drop policy if exists "Owners can view wishes for their invitations" on public.wishes;
create policy "Owners can view wishes for their invitations"
  on public.wishes for select
  using (
    exists (
      select 1 from public.invitations i
      where i.id = invitation_id and i.user_id = auth.uid()
    )
  );

-- Orders: users can view and create their own orders
drop policy if exists "Users can view own orders" on public.orders;
create policy "Users can view own orders"
  on public.orders for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own orders" on public.orders;
create policy "Users can create own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- ==========================================
-- STORAGE BUCKET (invitation-media)
-- ==========================================
insert into storage.buckets (id, name, public)
values ('invitation-media', 'invitation-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read access for invitation media" on storage.objects;
create policy "Public read access for invitation media"
  on storage.objects for select
  using (bucket_id = 'invitation-media');

drop policy if exists "Authenticated users can upload invitation media" on storage.objects;
create policy "Authenticated users can upload invitation media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'invitation-media');

-- ==========================================
-- SEED TEMPLATES
-- ==========================================
insert into public.templates (id, slug, name, category, description, price, preview_image, default_data, is_active)
values
  (
    'emerald-gatefold',
    'emerald-gatefold',
    'Emerald Filigree Gatefold',
    'Engagement',
    '3D Emerald Green & Gold filigree gatefold doors with draggable gold satin bow & AA wax seal, 3D flippable hero card, claymorphic celebration cards, flip-cube countdown, 3D stage schedule, and Scratch-Off Magical Wish Card.',
    1499,
    '/previews/emerald-gatefold.svg',
    '{}'::jsonb,
    true
  ),
  (
    'royal-cobalt-arch',
    'royal-cobalt-arch',
    'Royal Cobalt Archway',
    'Wedding',
    'Royal Cobalt Blue & Gold 3D archway invitation with ornate floral corners, interactive 3D tilt celebration cards, live countdown, and guest wish card.',
    1299,
    '/previews/royal-cobalt-arch.svg',
    '{}'::jsonb,
    true
  ),
  (
    'ivory-floral-scroll',
    'ivory-floral-scroll',
    'Ivory & Rose Gold Scroll',
    'Reception',
    'Warm Ivory & Rose Gold 3D unfolding scroll invitation with botanical accents, timeline stages, photo gallery, and interactive wish card.',
    1199,
    '/previews/ivory-floral-scroll.svg',
    '{}'::jsonb,
    true
  ),
  (
    'modern-midnight-minimal',
    'modern-midnight-minimal',
    'Midnight Champagne Bento',
    'Save the Date',
    'Sleek Midnight Navy & Champagne Gold interactive 3D bento invitation with glassmorphic depth, kinetic typography, countdown, and wish card.',
    0,
    '/previews/modern-midnight-minimal.svg',
    '{}'::jsonb,
    true
  ),
  (
    'blush-peony-envelope',
    'blush-peony-envelope',
    'Blush Peony 3D Envelope',
    'Wedding',
    'Soft Pastel Blush & Dusty Rose 3D pocket envelope with unfolding botanical letter, Polaroid keepsakes, countdown, and Scratch-Off Wish Card.',
    1299,
    '/previews/blush-peony-envelope.svg',
    '{}'::jsonb,
    true
  ),
  (
    'sage-lavender-prism',
    'sage-lavender-prism',
    'Sage & Lavender 3D Carousel',
    'Birthday',
    'Pastel Sage Green & Lavender 3D rotating photo deck with frosted glass celebration cards, countdown, and Scratch-Off Wish Card.',
    1,
    '/previews/sage-lavender-prism.svg',
    '{}'::jsonb,
    true
  )
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  description = excluded.description,
  price = excluded.price,
  preview_image = excluded.preview_image;

-- ==========================================
-- GRANTS FOR API ROLES
-- ==========================================
grant usage on schema public to anon, authenticated, service_role;
grant select on public.templates to anon, authenticated;
grant all on public.templates, public.invitations, public.wishes, public.orders to service_role;
grant select, insert, update, delete on public.invitations to authenticated;
grant select on public.invitations to anon;
grant select, insert on public.wishes to anon, authenticated;
grant select, insert on public.orders to authenticated;

-- 5. Site Visits Analytics
create table if not exists public.site_visits (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  created_at timestamptz not null default now()
);

alter table public.site_visits enable row level security;
grant all on public.site_visits to service_role;
