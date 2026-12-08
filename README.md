# LootPay (prototipe)

Next.js 14 + Tailwind + Supabase Auth. Katalog dan top-up memakai data dummy (`lib/data.js`); pesanan disimpan di localStorage (`lib/orders.js`). Top-up tidak butuh login.

## Jalankan lokal
1. `npm install`
2. Salin `.env.example` ke `.env.local`, isi dari Supabase (Project Settings > API): URL dan anon key.
3. Di Supabase: Authentication > Providers > Email. Untuk uji coba, matikan "Confirm email" agar daftar langsung masuk.
4. `npm run dev` lalu buka http://localhost:3000

## Publish: GitHub lalu Vercel
1. `git init && git add . && git commit -m "init"`, buat repo di GitHub, lalu `git remote add origin <url> && git push -u origin main`
2. vercel.com > Add New Project > import repo GitHub tadi (framework Next.js terdeteksi otomatis).
3. Isi Environment Variables yang sama dengan `.env.local`, lalu Deploy.
4. Supabase > Authentication > URL Configuration: isi Site URL dengan domain Vercel kamu.

## Tahap berikutnya
Tabel `orders` di Supabase (user_id boleh null untuk tamu), payment gateway sandbox, mock supplier, LootCash dan poin sungguhan.
