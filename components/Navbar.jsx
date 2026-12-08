"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getCart } from "@/lib/cart";
const Ico = ({ d }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
export default function Navbar() {
  const [user, setUser] = useState(null); const [n, setN] = useState(0); const [q, setQ] = useState("");
  useEffect(() => {
    const sync = () => setN(getCart().length);
    sync(); window.addEventListener("lootpay-cart", sync); window.addEventListener("storage", sync);
    let sub;
    if (supabase) {
      supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
      sub = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null)).data.subscription;
    }
    return () => { window.removeEventListener("lootpay-cart", sync); window.removeEventListener("storage", sync); sub?.unsubscribe(); };
  }, []);
  function search(e) { e.preventDefault(); window.location.href = q.trim() ? `/katalog?q=${encodeURIComponent(q.trim())}` : "/katalog"; }
  return (
    <header className="border-b border-line bg-panel">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <Link href="/" className="font-head text-xl font-bold">Loot<span className="text-red">Pay</span></Link>
        <Link href="/" className="font-semibold">Beranda</Link>
        <Link href="/katalog" className="text-mute hover:text-ink">Katalog Game</Link>
        <form onSubmit={search} role="search" className="order-last w-full md:order-none md:mx-auto md:w-96">
          <input className="input" type="search" placeholder="Cari game, voucher, atau item..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari game" />
        </form>
        <div className="ml-auto flex items-center gap-3">
          <Link href="/keranjang" className="relative p-2" aria-label={`Keranjang, ${n} item`}><Ico d="M3 3h2l2.4 11.2a2 2 0 002 1.6h7.7a2 2 0 002-1.5L21 7H6M9 21a1 1 0 100-2 1 1 0 000 2zm9 0a1 1 0 100-2 1 1 0 000 2z" />{n > 0 && <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-red" />}</Link>
          <Link href={user ? "/akun" : "/masuk"} className="flex h-9 w-9 items-center justify-center rounded-full bg-red text-white" aria-label={user ? "Akun" : "Masuk"}><Ico d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" /></Link>
        </div>
      </nav>
    </header>
  );
}
