"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { getCart, removeFromCart } from "@/lib/cart";
import { rp } from "@/lib/data";
import { supabase } from "@/lib/supabase";
export default function Keranjang() {
  const router = useRouter();
  const [items, setItems] = useState([]); const [code, setCode] = useState(""); const [promo, setPromo] = useState(null); const [cMsg, setCMsg] = useState(""); const [sess, setSess] = useState("");
  useEffect(() => {
    setItems(getCart()); setSess("CRT-" + Math.floor(10000 + Math.random() * 90000));
    try { const p = JSON.parse(sessionStorage.getItem("lootpay_promo") || "null"); if (p) { setPromo(p); setCode(p.code); } } catch {}
  }, []);
  const disc = (p) => (promo ? Math.min(Math.floor((p * promo.percent) / 100), promo.max || Infinity) : 0);
  const sub = items.reduce((s, i) => s + i.price, 0); const discount = items.reduce((s, i) => s + disc(i.price), 0);
  const remove = (id) => { removeFromCart(id); setItems(getCart()); };
  async function applyCoupon() {
    if (!code.trim()) return;
    if (!supabase) return setCMsg("Supabase belum dikonfigurasi.");
    const { data, error } = await supabase.rpc("check_coupon", { p_code: code });
    if (error || !data) { setPromo(null); sessionStorage.removeItem("lootpay_promo"); return setCMsg("Kode kupon tidak valid."); }
    const p = { code: code.trim().toUpperCase(), percent: data.percent, max: data.max_discount };
    setPromo(p); sessionStorage.setItem("lootpay_promo", JSON.stringify(p)); setCMsg(`Kupon dipakai: diskon ${data.percent}% per item.`);
  }
  return (
    <>
      <div className="bar mb-4"><span>[ SESI KERANJANG ] • ID Sesi: #{sess}</span><span className="badge bg-red/10 text-red">● [ Siap checkout ]</span></div>
      <p className="tag">Katalog › Keranjang</p>
      <h1 className="mt-1 font-head text-3xl font-bold">[ KERANJANG BELANJA ]</h1>
      {!items.length ? (
        <p className="panel mt-5 p-6 text-mute">Keranjangmu kosong. <Link href="/katalog" className="text-ink underline">Kembali ke katalog</Link> untuk memilih game.</p>
      ) : (
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <section className="lg:col-span-2" aria-label="Isi keranjang">
            <div className="bar rounded-b-none"><span>Rincian game &amp; item</span><span>Subtotal</span></div>
            <div className="panel divide-y divide-line rounded-t-none">
              {items.map((it) => (
                <div key={it.id} className="flex flex-wrap items-center gap-4 p-4">
                  <Logo slug={it.slug} name={it.game} className="h-16 w-16 shrink-0 rounded" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-bold uppercase text-red">{it.game}</p>
                    <p className="font-bold">{it.label}</p>
                    <p className="mt-1 text-sm text-mute">Target: <span className="font-mono font-bold text-ink">{it.sid ? `${it.gid} (${it.sid})` : it.gid}</span></p>
                  </div>
                  <div className="text-right"><p className="font-bold">{rp(it.price)}</p><p className="text-sm text-mute">1x Pesanan</p>
                    <button className="mt-1 text-sm text-mute underline hover:text-red" onClick={() => remove(it.id)} aria-label={`Hapus ${it.game} ${it.label}`}>Hapus</button></div>
                </div>
              ))}
              <div className="flex items-center justify-between gap-3 bg-bg p-4 text-sm text-mute"><span>Top-up otomatis terkirim langsung ke akun Anda secara real-time. Periksa kembali ID tiap item.</span><span className="font-mono text-xs font-bold uppercase text-ink">Garansi 100%</span></div>
            </div>
          </section>
          <aside className="space-y-4">
            <section className="panel p-5">
              <div className="flex items-start justify-between"><h2 className="font-mono text-sm font-bold uppercase">[ Ringkasan tagihan ]</h2><span className="badge bg-bg text-mute">{items.length} item</span></div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-mute">Subtotal Produk</dt><dd>{rp(sub)}</dd></div>
                {discount > 0 && <div className="flex justify-between"><dt className="text-mute">Kupon {promo.code}</dt><dd>-{rp(discount)}</dd></div>}
                <div className="flex justify-between"><dt className="text-mute">Biaya Layanan</dt><dd className="font-bold text-red">Rp0 (Gratis)</dd></div>
                <div className="flex justify-between"><dt className="text-mute">Pajak (PPN 11%)</dt><dd>Sudah Termasuk</dd></div>
              </dl>
              <div className="mt-4 rounded bg-bg p-3"><p className="tag">Total tagihan akhir</p><p className="flex items-end justify-between"><b className="text-3xl text-red">{rp(sub - discount)}</b><span className="tag">IDR Nett</span></p></div>
              <p className="tag mt-4">Kode voucher / promo</p>
              <div className="mt-1 flex gap-2"><input className="input" placeholder="CONTOH: LOOT10" value={code} onChange={(e) => { setCode(e.target.value); setPromo(null); setCMsg(""); sessionStorage.removeItem("lootpay_promo"); }} aria-label="Kode voucher" /><button className="btn" onClick={applyCoupon}>Gunakan</button></div>
              {cMsg && <p className={`mt-2 text-sm ${promo ? "text-ok" : "text-warn"}`} role="status">{cMsg}</p>}
              <button className="btn btn-red mt-4 w-full py-3.5" onClick={() => router.push("/checkout")}>[ LANJUT KE CHECKOUT ]</button>
              <Link href="/katalog" className="mt-3 block text-center font-mono text-xs font-bold uppercase text-mute hover:text-ink">[ + Tambah game lain dari katalog ]</Link>
            </section>
            <section className="panel p-4"><p className="tag">Metode pembayaran didukung:</p><p className="mt-2 flex flex-wrap gap-2">{["QRIS", "GoPay", "OVO", "DANA", "ShopeePay", "BCA VA", "Mandiri VA"].map((m) => <span key={m} className="badge bg-bg text-ink">{m}</span>)}</p></section>
          </aside>
        </div>
      )}
    </>
  );
}
