"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// Ubah teks, tautan, atau warna promo di sini. INTERVAL dalam milidetik.
const INTERVAL = 5000;
const SLIDES = [
  { t: "Biaya layanan Rp0", d: "Top-up tanpa daftar, proses otomatis 24 jam.", cta: "Top-up Mobile Legends", href: "/game/mobile-legends", bg: "bg-red" },
  { t: "UC PUBG Mobile mulai Rp15.000", d: "Pilih nominal, bayar dengan QRIS atau e-wallet, UC langsung masuk.", cta: "Top-up PUBG Mobile", href: "/game/pubg-mobile", bg: "bg-[#3a4bb8]" },
  { t: "Garansi 100% untuk setiap transaksi", d: "Pembayaran terenkripsi dan ID akun tujuan selalu ditampilkan sebelum bayar.", cta: "Top-up Valorant", href: "/game/valorant", bg: "bg-[#12805c]" },
  { t: "Daftar gratis, kumpulkan Poin Reward", d: "Riwayat transaksi tersimpan dan tier akunmu naik tiap top-up.", cta: "Daftar sekarang", href: "/daftar", bg: "bg-ink" },
];

export default function PromoCarousel() {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [reduce, setReduce] = useState(false);
  const n = SLIDES.length;
  const halted = hover || stopped || reduce;
  useEffect(() => { setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (halted) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), INTERVAL);
    return () => clearInterval(id);
  }, [halted, n, i]);
  const go = (k) => setI((k + n) % n);
  return (
    <section aria-roledescription="carousel" aria-label="Promo" className="relative mb-8 overflow-hidden rounded-lg"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${i * 100}%)` }} aria-live={halted ? "polite" : "off"}>
        {SLIDES.map((s, k) => (
          <div key={k} role="group" aria-roledescription="slide" aria-label={`${k + 1} dari ${n}`} aria-hidden={k !== i}
            className={`${s.bg} min-h-[12rem] w-full shrink-0 px-14 py-6 text-white md:px-16 md:py-8`}>
            <p className="font-head text-2xl font-bold md:text-3xl">{s.t}</p>
            <p className="mt-1 max-w-lg">{s.d}</p>
            <Link href={s.href} tabIndex={k === i ? 0 : -1} className="btn mt-4 border-white bg-white text-ink hover:bg-white/90">{s.cta}</Link>
          </div>
        ))}
      </div>
      <button onClick={() => go(i - 1)} aria-label="Promo sebelumnya" className="absolute left-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-black/30 text-xl text-white hover:bg-black/50 focus-visible:ring-2 focus-visible:ring-white">‹</button>
      <button onClick={() => go(i + 1)} aria-label="Promo berikutnya" className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-black/30 text-xl text-white hover:bg-black/50 focus-visible:ring-2 focus-visible:ring-white">›</button>
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {SLIDES.map((_, k) => (
          <button key={k} onClick={() => go(k)} aria-label={`Ke promo ${k + 1}`} aria-current={k === i} className={`h-2.5 rounded-full bg-white transition-all ${k === i ? "w-6" : "w-2.5 opacity-50"}`} />
        ))}
        {!reduce && <button onClick={() => setStopped(!stopped)} className="ml-2 rounded bg-black/30 px-2 text-sm text-white hover:bg-black/50">{stopped ? "Putar" : "Jeda"}</button>}
      </div>
    </section>
  );
}
