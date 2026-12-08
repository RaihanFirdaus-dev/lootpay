-- LootPay: samakan daftar game dengan mockup. Jalankan di Supabase > SQL Editor > New query > Run
insert into public.games (slug, name, developer, platform, currency, needs_server, popularity) values
 ('honor-of-kings','Honor of Kings','Level Infinite','MOBILE','Tokens',false,76),
 ('apex-legends','Apex Legends','Electronic Arts','PC','Apex Coins',false,62),
 ('fc-mobile','FC Mobile','EA Sports','PC','FC Points',false,58)
on conflict (slug) do nothing;
insert into public.products (game_slug, qty, price) values
 ('honor-of-kings',80,15000),('honor-of-kings',400,75000),('honor-of-kings',800,150000),
 ('apex-legends',100,15000),('apex-legends',500,75000),('apex-legends',1000,150000),
 ('fc-mobile',100,15000),('fc-mobile',520,75000),('fc-mobile',1070,150000)
on conflict (game_slug, qty) do nothing;
-- Nominal Mobile Legends sesuai mockup
update public.products set active = false where game_slug = 'mobile-legends';
insert into public.products (game_slug, qty, price) values
 ('mobile-legends',50,13000),('mobile-legends',86,20000),('mobile-legends',170,38000),('mobile-legends',257,58000),('mobile-legends',706,155000)
on conflict (game_slug, qty) do update set price = excluded.price, active = true;
-- Game yang tidak ada di mockup dinonaktifkan
update public.games set active = false where slug in ('roblox','clash-of-clans','ragnarok-m');
