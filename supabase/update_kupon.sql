-- LootPay: kupon diskon. Jalankan di Supabase > SQL Editor > New query > Run (sekali saja)

create table if not exists public.coupons (
  code text primary key,
  percent int not null check (percent between 1 and 100),
  max_discount int not null default 0,   -- 0 = tanpa batas
  active boolean not null default true
);
alter table public.coupons enable row level security;  -- tanpa policy: kode tidak bisa dibaca langsung
insert into public.coupons (code, percent, max_discount) values ('LOOT10', 10, 10000), ('HEMAT5', 5, 5000) on conflict do nothing;

alter table public.orders add column if not exists discount int not null default 0;
alter table public.orders add column if not exists coupon_code text;

create or replace function public.check_coupon(p_code text) returns json
language sql security definer set search_path = public as $$
  select json_build_object('percent', percent, 'max_discount', max_discount)
  from coupons where code = upper(trim(p_code)) and active;
$$;
revoke all on function public.check_coupon(text) from public;
grant execute on function public.check_coupon(text) to anon, authenticated;

drop function if exists public.create_order(text, int, text, text, text);
create or replace function public.create_order(
  p_game_slug text, p_qty int, p_account_id text, p_server_id text, p_method text, p_coupon text default null
) returns public.orders
language plpgsql security definer set search_path = public as $$
declare g public.games; p public.products; c public.coupons; o public.orders; d int := 0;
begin
  select * into g from games where slug = p_game_slug and active;
  if not found then raise exception 'Game tidak ditemukan'; end if;
  select * into p from products where game_slug = p_game_slug and qty = p_qty and active;
  if not found then raise exception 'Nominal tidak ditemukan'; end if;
  if length(trim(coalesce(p_account_id,''))) = 0 then raise exception 'Game ID wajib diisi'; end if;
  if g.needs_server and length(trim(coalesce(p_server_id,''))) = 0 then raise exception 'Server ID wajib diisi'; end if;
  if p_method not in ('QRIS','E-Wallet','Virtual Account') then raise exception 'Metode pembayaran tidak valid'; end if;
  if length(trim(coalesce(p_coupon,''))) > 0 then
    select * into c from coupons where code = upper(trim(p_coupon)) and active;
    if not found then raise exception 'Kode kupon tidak valid'; end if;
    d := floor(p.price * c.percent / 100.0)::int;
    if c.max_discount > 0 then d := least(d, c.max_discount); end if;
  end if;
  insert into orders (code, user_id, game_slug, game_name, item_label, account_id, server_id, payment_method, price, discount, coupon_code, status)
  values ('LP' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 8)), auth.uid(), g.slug, g.name,
          p.qty::text || ' ' || g.currency, trim(p_account_id), nullif(trim(coalesce(p_server_id,'')), ''), p_method,
          p.price - d, d, c.code, 'SUCCESS')
  returning * into o;
  return o;
end $$;
revoke all on function public.create_order(text, int, text, text, text, text) from public;
grant execute on function public.create_order(text, int, text, text, text, text) to anon, authenticated;
