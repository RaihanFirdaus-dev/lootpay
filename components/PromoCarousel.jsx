"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
const INTERVAL = 5000; // ms. Ubah teks promo di SLIDES.
const SLIDES = [
  { slug: "mobile-legends", name: "Mobile Legends", t: "Promo Weekend Gaming: Bonus Up to 30% Diamonds", d: "Dapatkan cashback instan dan bonus kuota voucher untuk game terpopuler favoritmu hari ini. Transaksi kilat tanpa antre!" },
  { slug: "free-fire", name: "Free Fire", t: "Diamond Free Fire Mulai Rp10.000", d: "Pilih nominal, bayar dengan QRIS atau e-wallet, diamond langsung masuk ke akunmu." },
  { slug: "valorant", name: "Valorant", t: "Garansi 100% untuk Setiap Top-up VP", d: "Pembayaran terenkripsi dan ID akun tujuan selalu ditampilkan sebelum bayar." },
];
export default function PromoCarousel() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false); const [reduce, setReduce] = useState(false);
  const n = SLIDES.length; const s = SLIDES[i];
  useEffect(() => { setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (hold || reduce) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), INTERVAL);
    return () => clearInterval(id);
  }, [hold, reduce, n, i]);
  return (
    <section aria-roledescription="carousel" aria-label="Promo" className="panel mb-5 grid gap-6 p-6 md:grid-cols-2"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge bg-red text-white">[ PROMO SPESIAL ]</span><span className="badge bg-line text-mute">[ FLASH EVENT ]</span>
          <span className="tag">SLIDE {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        </div>
        <h2 className="mt-4 font-head text-2xl font-bold md:text-3xl" aria-live={hold ? "polite" : "off"}>{s.t}</h2>
        <p className="mt-2 text-mute">{s.d}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <Link href={`/game/${s.slug}`} className="btn btn-red">Top-up {s.name}</Link>
          <div className="flex gap-2">{SLIDES.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Ke promo ${k + 1}`} aria-current={k === i} className={`h-1.5 rounded-full ${k === i ? "w-8 bg-red" : "w-3 bg-line"}`} />)}</div>
        </div>
      </div>
      <Link href={`/game/${s.slug}`} aria-label={s.name}><Logo slug={s.slug} name={s.name} className="h-56 rounded" /></Link>
    </section>
  );
}
