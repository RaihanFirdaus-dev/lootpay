-- LootPay: jalankan seluruh isi file ini di Supabase > SQL Editor > New query > Run

create table if not exists public.games (
  slug text primary key,
  name text not null,
  developer text,
  platform text check (platform in ('MOBILE','PC')),
  currency text not null,
  needs_server boolean not null default false,
  popularity int not null default 0,
  active boolean not null default true
);

create table if not exists public.products (
  id bigint generated always as identity primary key,
  game_slug text not null references public.games(slug) on delete cascade,
  qty int not null,
  price int not null check (price > 0),
  active boolean not null default true,
  unique (game_slug, qty)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  user_id uuid references auth.users(id) on delete set null,  -- kosong jika pembeli tamu
  game_slug text not null references public.games(slug),
  game_name text not null,
  item_label text not null,
  account_id text not null,
  server_id text,
  payment_method text not null,
  price int not null,
  status text not null default 'PENDING' check (status in ('PENDING','PAID','PROCESSING','SUCCESS','FAILED')),
  created_at timestamptz not null default now()
);

alter table public.games enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

drop policy if exists "games dibaca semua" on public.games;
create policy "games dibaca semua" on public.games for select using (active);
drop policy if exists "products dibaca semua" on public.products;
create policy "products dibaca semua" on public.products for select using (active);
drop policy if exists "order milik sendiri" on public.orders;
create policy "order milik sendiri" on public.orders for select to authenticated using (user_id = auth.uid());

grant select on public.games, public.products to anon, authenticated;
grant select on public.orders to authenticated;

-- Satu-satunya jalan membuat pesanan: harga diambil dari tabel products, bukan dari browser.
-- Tamu (anon) boleh memanggilnya. Status SUCCESS dulu karena pembayaran masih simulasi.
create or replace function public.create_order(
  p_game_slug text, p_qty int, p_account_id text, p_server_id text, p_method text
) returns public.orders
language plpgsql security definer set search_path = public as $$
declare g public.games; p public.products; o public.orders;
begin
  select * into g from games where slug = p_game_slug and active;
  if not found then raise exception 'Game tidak ditemukan'; end if;
  select * into p from products where game_slug = p_game_slug and qty = p_qty and active;
  if not found then raise exception 'Nominal tidak ditemukan'; end if;
  if length(trim(coalesce(p_account_id,''))) = 0 then raise exception 'Game ID wajib diisi'; end if;
  if g.needs_server and length(trim(coalesce(p_server_id,''))) = 0 then raise exception 'Server ID wajib diisi'; end if;
  if p_method not in ('QRIS','E-Wallet','Virtual Account') then raise exception 'Metode pembayaran tidak valid'; end if;
  insert into orders (code, user_id, game_slug, game_name, item_label, account_id, server_id, payment_method, price, status)
  values ('LP' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 8)), auth.uid(), g.slug, g.name,
          p.qty::text || ' ' || g.currency, trim(p_account_id), nullif(trim(coalesce(p_server_id,'')), ''), p_method, p.price, 'SUCCESS')
  returning * into o;
  return o;
end $$;

revoke all on function public.create_order(text, int, text, text, text) from public;
grant execute on function public.create_order(text, int, text, text, text) to anon, authenticated;

-- Data dummy (sama dengan lib/data.js)
insert into public.games (slug, name, developer, platform, currency, needs_server, popularity) values
('mobile-legends', 'Mobile Legends', 'Moonton', 'MOBILE', 'Diamonds', true, 98),
('free-fire', 'Free Fire', 'Garena', 'MOBILE', 'Diamonds', false, 95),
('pubg-mobile', 'PUBG Mobile', 'Krafton', 'MOBILE', 'UC', false, 90),
('genshin-impact', 'Genshin Impact', 'HoYoverse', 'PC', 'Genesis Crystals', true, 88),
('valorant', 'Valorant', 'Riot Games', 'PC', 'VP', false, 85),
('honkai-star-rail', 'Honkai: Star Rail', 'HoYoverse', 'PC', 'Oneiric Shards', true, 80),
('call-of-duty-mobile', 'Call of Duty Mobile', 'Activision', 'MOBILE', 'CP', false, 76),
('roblox', 'Roblox', 'Roblox Corp', 'PC', 'Robux', false, 74),
('steam-wallet', 'Steam Wallet', 'Valve', 'PC', 'IDR', false, 70),
('clash-of-clans', 'Clash of Clans', 'Supercell', 'MOBILE', 'Gems', false, 65),
('ragnarok-m', 'Ragnarok M', 'Gravity', 'MOBILE', 'Gold', true, 60),
('point-blank', 'Point Blank', 'Zepetto', 'PC', 'Cash', false, 55)
on conflict (slug) do nothing;

insert into public.products (game_slug, qty, price) values
('mobile-legends', 86, 20000),
('mobile-legends', 172, 40000),
('mobile-legends', 257, 60000),
('mobile-legends', 706, 160000),
('free-fire', 70, 10000),
('free-fire', 140, 20000),
('free-fire', 355, 50000),
('free-fire', 720, 100000),
('pubg-mobile', 60, 15000),
('pubg-mobile', 325, 75000),
('pubg-mobile', 660, 150000),
('pubg-mobile', 1800, 400000),
('genshin-impact', 60, 16000),
('genshin-impact', 330, 79000),
('genshin-impact', 1090, 249000),
('genshin-impact', 2240, 479000),
('valorant', 475, 59000),
('valorant', 1000, 119000),
('valorant', 2050, 239000),
('valorant', 3650, 419000),
('honkai-star-rail', 60, 16000),
('honkai-star-rail', 330, 79000),
('honkai-star-rail', 1090, 249000),
('call-of-duty-mobile', 80, 15000),
('call-of-duty-mobile', 400, 75000),
('call-of-duty-mobile', 800, 150000),
('roblox', 80, 15000),
('roblox', 400, 75000),
('roblox', 800, 150000),
('steam-wallet', 12000, 14000),
('steam-wallet', 45000, 50000),
('steam-wallet', 120000, 130000),
('clash-of-clans', 500, 79000),
('clash-of-clans', 1200, 189000),
('clash-of-clans', 2500, 379000),
('ragnarok-m', 300, 50000),
('ragnarok-m', 680, 100000),
('ragnarok-m', 1500, 200000),
('point-blank', 1200, 10000),
('point-blank', 6000, 50000),
('point-blank', 12000, 100000)
on conflict (game_slug, qty) do nothing;

