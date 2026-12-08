-- NKÒ Marketplace: vendor directory and reviews.
-- Run once in Supabase → SQL Editor. Safe to run again.
--
-- Who can do what:
--   • Any signed-in user can browse vendors and reviews.
--   • Any signed-in user can list a business; they can edit or delete only their own listing.
--   • Only you (SQL Editor / service role) can mark a vendor Verified or Featured.
--   • Users can review a vendor once (and change their review), but not their own listing.
--     The vendor's rating and review count update automatically.

create extension if not exists pgcrypto;

-- ── Vendors ──
create table if not exists public.vendors (
  id            uuid primary key default gen_random_uuid(),
  name          text not null check (char_length(btrim(name)) between 2 and 120),
  category      text not null,
  city          text not null default '',
  country       text not null default 'Nigeria',
  services      text not null default '',   -- e.g. 'Cinema cameras · Lenses · Grip'
  about         text not null default '',
  phone         text not null default '',
  email         text not null default '',
  website       text not null default '',
  image_url     text not null default '',
  verified      boolean not null default false,
  featured      boolean not null default false,
  rating        numeric(2,1) not null default 0,
  review_count  integer not null default 0,
  created_by    uuid references auth.users(id) on delete set null default auth.uid(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
-- Profile fields (added after the first version; safe if the table already exists).
alter table public.vendors add column if not exists tagline   text  not null default '';  -- one-line headline, e.g. 'Cinema-ready equipment. People who know production.'
alter table public.vendors add column if not exists coverage  text  not null default '';  -- where they work / deliver
alter table public.vendors add column if not exists portfolio jsonb not null default '[]'::jsonb;  -- list of image URLs
create index if not exists vendors_category_idx on public.vendors (category);
create index if not exists vendors_created_by_idx on public.vendors (created_by);

alter table public.vendors enable row level security;

drop policy if exists "vendors readable by signed-in users" on public.vendors;
create policy "vendors readable by signed-in users" on public.vendors
  for select to authenticated using (true);

drop policy if exists "users list their own business" on public.vendors;
create policy "users list their own business" on public.vendors
  for insert to authenticated
  with check (created_by = auth.uid() and verified = false and featured = false and rating = 0 and review_count = 0);

drop policy if exists "owners edit their listing" on public.vendors;
create policy "owners edit their listing" on public.vendors
  for update to authenticated using (created_by = auth.uid()) with check (created_by = auth.uid());

drop policy if exists "owners delete their listing" on public.vendors;
create policy "owners delete their listing" on public.vendors
  for delete to authenticated using (created_by = auth.uid());

-- Owners can edit their details, never the badges, rating or owner.
create or replace function public.vendors_protect_fields() returns trigger
language plpgsql as $$
begin
  if current_user not in ('postgres', 'supabase_admin', 'service_role') then
    new.verified     := old.verified;
    new.featured     := old.featured;
    new.rating       := old.rating;
    new.review_count := old.review_count;
    new.created_by   := old.created_by;
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists vendors_protect_fields on public.vendors;
create trigger vendors_protect_fields before update on public.vendors
  for each row execute function public.vendors_protect_fields();

-- ── Reviews ──
create table if not exists public.vendor_reviews (
  id          uuid primary key default gen_random_uuid(),
  vendor_id   uuid not null references public.vendors(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade default auth.uid(),
  rating      smallint not null check (rating between 1 and 5),
  comment     text not null default '' check (char_length(comment) <= 1000),
  created_at  timestamptz not null default now(),
  unique (vendor_id, user_id)
);
alter table public.vendor_reviews add column if not exists reviewer_name text not null default '';  -- e.g. 'Adaeze O.'
alter table public.vendor_reviews add column if not exists reviewer_role text not null default '';  -- e.g. 'Producer'
create index if not exists vendor_reviews_vendor_idx on public.vendor_reviews (vendor_id);

alter table public.vendor_reviews enable row level security;

drop policy if exists "reviews readable by signed-in users" on public.vendor_reviews;
create policy "reviews readable by signed-in users" on public.vendor_reviews
  for select to authenticated using (true);

drop policy if exists "users review other businesses" on public.vendor_reviews;
create policy "users review other businesses" on public.vendor_reviews
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and not exists (select 1 from public.vendors v where v.id = vendor_id and v.created_by = auth.uid())
  );

drop policy if exists "users edit their review" on public.vendor_reviews;
create policy "users edit their review" on public.vendor_reviews
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "users delete their review" on public.vendor_reviews;
create policy "users delete their review" on public.vendor_reviews
  for delete to authenticated using (user_id = auth.uid());

-- Keep vendors.rating / review_count in step with the reviews.
create or replace function public.vendor_reviews_refresh() returns trigger
language plpgsql security definer set search_path = public as $$
declare vid uuid := coalesce(new.vendor_id, old.vendor_id);
begin
  update public.vendors v set
    rating       = coalesce((select round(avg(r.rating)::numeric, 1) from public.vendor_reviews r where r.vendor_id = vid), 0),
    review_count = (select count(*) from public.vendor_reviews r where r.vendor_id = vid)
  where v.id = vid;
  return null;
end $$;

drop trigger if exists vendor_reviews_refresh on public.vendor_reviews;
create trigger vendor_reviews_refresh after insert or update or delete on public.vendor_reviews
  for each row execute function public.vendor_reviews_refresh();

-- ── Enquiries ("Plan your next shoot") ──
-- The sender and the listing's owner can read an enquiry; the owner can delete it.
create table if not exists public.vendor_enquiries (
  id            uuid primary key default gen_random_uuid(),
  vendor_id     uuid not null references public.vendors(id) on delete cascade,
  user_id       uuid references auth.users(id) on delete set null default auth.uid(),
  name          text not null check (char_length(btrim(name)) between 1 and 120),
  email         text not null check (char_length(email) <= 200),
  start_date    date,
  end_date      date,
  message       text not null check (char_length(btrim(message)) between 1 and 4000),
  project_name  text not null default '',
  created_at    timestamptz not null default now()
);
create index if not exists vendor_enquiries_vendor_idx on public.vendor_enquiries (vendor_id);

alter table public.vendor_enquiries enable row level security;

drop policy if exists "users send enquiries" on public.vendor_enquiries;
create policy "users send enquiries" on public.vendor_enquiries
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "sender and listing owner read enquiries" on public.vendor_enquiries;
create policy "sender and listing owner read enquiries" on public.vendor_enquiries
  for select to authenticated using (
    user_id = auth.uid()
    or exists (select 1 from public.vendors v where v.id = vendor_id and v.created_by = auth.uid())
  );

drop policy if exists "listing owner deletes enquiries" on public.vendor_enquiries;
create policy "listing owner deletes enquiries" on public.vendor_enquiries
  for delete to authenticated using (
    exists (select 1 from public.vendors v where v.id = vendor_id and v.created_by = auth.uid())
  );

-- ── Vendors already in NKÒ ──
insert into public.vendors (name, category, city, country, services, phone, created_by)
select v.name, v.category, v.city, 'Nigeria', v.services, v.phone, null
from (values
  ('Peculiar Taste Catering', 'Catering',            '',      'Set meals · Crew catering',     '+234 802 933 5102'),
  ('Nkemdil Cooks',           'Catering',            '',      'Set meals · Crew catering',     '0806 287 3093'),
  ('Abazee',                  'Equipment Rental',    'Lagos', 'Camera · Grip · Equipment hire', '+234 809 219 7797'),
  ('Prints by H2H',           'Production Services', 'Abuja', 'Hardcover scripts · Merch',     '0703 499 2881'),
  ('Microom',                 'Production Services', 'Lagos', 'Sound design · Studio hire',    '+234 805 902 2131')
) as v(name, category, city, services, phone)
where not exists (select 1 from public.vendors x where lower(x.name) = lower(v.name));

-- To give a vendor a badge (run here, in the SQL Editor):
--   update public.vendors set verified = true where name = 'Abazee';
--   update public.vendors set featured = true where name = 'Abazee';
