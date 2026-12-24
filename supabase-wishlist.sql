-- NFC Co. wishlist. Run once in Supabase: SQL Editor > New query > Run.
create table public.wishlist (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 5 and 254),
  phone text not null check (phone ~ '^\+[1-9][0-9]{6,14}$'), -- saved like +919876543210
  country text not null check (char_length(country) between 2 and 60),
  product text not null check (product in ('card', 'stickers', 'both')),
  created_at timestamptz not null default now()
);

-- one entry per email, capital letters ignored
create unique index wishlist_email_unique on public.wishlist (lower(email));

-- the website may only ADD an entry. Nobody can read, change or delete the list with the website's key.
alter table public.wishlist enable row level security;
revoke all on public.wishlist from anon, authenticated;
grant insert (name, email, phone, country, product) on public.wishlist to anon;
create policy "website can add to the wishlist" on public.wishlist
  for insert to anon
  with check (product in ('card', 'stickers', 'both') and email = lower(email));
