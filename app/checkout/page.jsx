"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCart, removeFromCart } from "@/lib/cart";
import { CS_WA } from "@/lib/config";
import { rp } from "@/lib/data";
import { saveOrder } from "@/lib/orders";
import { supabase } from "@/lib/supabase";
const CH = [
  { k: "QRIS", sub: "(SEMUA E-WALLET & M-BANKING)", d: "Instant clearing via Dynamic QR Code", m: "QRIS", pop: true },
  { k: "DANA", d: "Direct e-wallet connection", m: "E-Wallet" },
  { k: "OVO", d: "Push-notification authorization", m: "E-Wallet" },
  { k: "GOPAY", d: "GoJek auto-debit link", m: "E-Wallet" },
  { k: "TRANSFER BANK", sub: "(BCA, MANDIRI, BRI, BNI)", d: "Virtual Account otomatis 24 Jam", m: "Virtual Account" },
];
function receipt(o) {
  const t = ["LOOTPAY - STRUK PEMBELIAN", "-".repeat(34), `ID Pesanan  : ${o.id}`, `Waktu       : ${new Date(o.date).toLocaleString("id-ID")}`, `Game        : ${o.game}`, `Item        : ${o.item}`, `Akun tujuan : ${o.accountId}`, `Metode      : ${o.method}`, ...(o.discount ? [`Diskon      : -${rp(o.discount)}`] : []), `Total       : ${rp(o.price)}`, `Status      : ${o.status}`, "-".repeat(34)].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/plain" })); a.download = `struk-${o.id}.txt`; a.click(); URL.revokeObjectURL(a.href);
}
export default function Checkout() {
  const [items, setItems] = useState([]); const [promo, setPromo] = useState(null); const [ch, setCh] = useState(0); const [sess, setSess] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [done, setDone] = useState(null); const [loggedIn, setLoggedIn] = useState(false);
  useEffect(() => {
    setItems(getCart()); setSess("LP-" + Math.floor(10000 + Math.random() * 90000));
    try { setPromo(JSON.parse(sessionStorage.getItem("lootpay_promo") || "null")); } catch {}
  }, []);
  const disc = (p) => (promo ? Math.min(Math.floor((p * promo.percent) / 100), promo.max || Infinity) : 0);
  const sub = items.reduce((s, i) => s + i.price, 0); const discount = items.reduce((s, i) => s + disc(i.price), 0);
  async function pay() {
    if (!supabase) return setErr("Supabase belum dikonfigurasi (cek .env.local).");
    setErr(""); setBusy(true);
    await new Promise((r) => setTimeout(r, 1200)); // simulasi pembayaran
    const orders = [];
    for (const it of items) {
      const args = { p_game_slug: it.slug, p_qty: it.qty, p_account_id: it.gid, p_server_id: it.sid || null, p_method: CH[ch].m };
      if (promo) args.p_coupon = promo.code;
      const { data, error } = await supabase.rpc("create_order", args);
      if (error) { setBusy(false); setItems(getCart()); return setErr(`${it.game}: ${error.message}`); }
      orders.push(saveOrder({ id: data.code, game: data.game_name, item: data.item_label, accountId: data.server_id ? `${data.account_id} (${data.server_id})` : data.account_id, method: CH[ch].k === "TRANSFER BANK" ? "Virtual Account" : CH[ch].k, price: data.price, discount: data.discount || 0, status: data.status }));
      removeFromCart(it.id);
    }
    sessionStorage.removeItem("lootpay_promo");
    const { data: s } = await supabase.auth.getSession(); setLoggedIn(!!s.session);
    setBusy(false); setItems([]); setDone(orders);
  }
  if (done) return (
    <div className="mx-auto max-w-2xl">
      <div className="bar mb-6"><span><b className="text-red">●</b> [ STATUS TRANSAKSI ] / ORDER_SUCCESS_SETTLED</span><span><b className="text-ok">●</b> [ STATUS: BERHASIL // TERSINKRONISASI ]</span></div>
      <div className="text-center">
        <span className="badge bg-bg text-ink">[ Transaksi selesai &amp; terkirim ]</span>
        <h1 className="mt-4 font-head text-3xl font-bold">Pembayaran &amp; Pengiriman Berhasil!</h1>
        <p className="mx-auto mt-2 max-w-md text-mute">Item top-up game Anda telah dikreditkan ke akun tujuan. Simpan struk sebagai bukti transaksi.</p>
      </div>
      {done.map((o) => {
        const pts = Math.floor(o.price / 1000);
        return (
          <section key={o.id} className="panel mt-6 border-t-4 border-t-red p-5">
            <div className="flex flex-wrap justify-between gap-3 rounded bg-bg p-4">
              <div><p className="tag">ID transaksi resmi</p><p className="text-2xl font-bold">#{o.id}</p></div>
              <div className="text-right"><p className="tag">Waktu transaksi</p><p className="font-bold">{new Date(o.date).toLocaleString("id-ID")}</p><p className="text-sm text-ok">{o.method}</p></div>
            </div>
            <div className="mt-5 flex items-center justify-between"><p className="tag">[ 01 // Informasi item &amp; tujuan ]</p><span className="badge bg-ok/15 text-ok">● Terkirim</span></div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><div><p className="font-bold uppercase">{o.game}</p><p className="text-red">{o.item}</p></div><div className="rounded bg-bg p-3 text-right"><p className="text-xs text-mute">User ID &amp; Server</p><p className="font-mono text-lg font-bold">{o.accountId}</p></div></div>
            <p className="tag mt-5">[ 02 // Rincian pembayaran kasir ]</p>
            <dl className="mt-3 space-y-1 rounded bg-bg p-4 text-sm">
              <div className="flex justify-between"><dt className="text-mute">Subtotal item ({o.item})</dt><dd>{rp(o.price + (o.discount || 0))}</dd></div>
              {o.discount > 0 && <div className="flex justify-between"><dt className="text-mute">Diskon kupon</dt><dd>-{rp(o.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-mute">Biaya transaksi / gateway</dt><dd className="font-bold text-ok">Rp0 (Gratis)</dd></div>
              <div className="flex justify-between"><dt className="text-mute">Pajak Pertambahan Nilai (PPN 11%)</dt><dd className="font-bold">Termasuk</dd></div>
            </dl>
            <div className="mt-3 flex items-center justify-between rounded bg-bg p-4"><div><p className="font-bold uppercase">Total pembayaran akhir</p><p className="text-sm text-ok">Status settlement: LUNAS</p></div><p className="text-3xl font-bold text-red">{rp(o.price)}</p></div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded bg-bg p-4 text-sm"><p><b>Loyalty Points: <span className="text-red">+{pts} PTS</span></b></p><p className="text-mute">{loggedIn ? "Ditambahkan ke akun LootPay Anda." : <>Masuk saat top-up berikutnya untuk mengumpulkan poin. <Link href="/daftar" className="underline">Daftar</Link></>}</p></div>
            <button className="btn mt-3" onClick={() => receipt(o)}>Unduh struk</button>
          </section>
        );
      })}
      <div className="mt-5 grid gap-3 sm:grid-cols-2"><Link href="/" className="btn btn-red py-3.5">[ KEMBALI KE BERANDA ]</Link><Link href="/akun" className="btn py-3.5">[ LIHAT DI RIWAYAT TRANSAKSI ]</Link></div>
      <p className="panel mt-4 p-4 text-sm text-mute">Butuh bantuan atau saldo belum bertambah? {CS_WA ? <a className="font-bold text-red" href={`https://wa.me/${CS_WA}`} target="_blank" rel="noreferrer">Hubungi CS WhatsApp 24/7</a> : "Hubungi CS 24/7 (kontak segera hadir)."}</p>
      <p className="tag mt-4 text-center">256-bit SSL enkripsi • Distributor resmi games • SLA pengiriman &lt; 5 menit</p>
    </div>
  );
  if (!items.length) return <p className="panel mt-5 p-6 text-mute">Tidak ada item untuk dibayar. <Link href="/katalog" className="text-ink underline">Kembali ke katalog</Link></p>;
  return (
    <div className="mx-auto max-w-3xl">
      <p className="tag mb-3">[ SECURE_SESSION: #{sess} ]</p>
      <h1 className="font-head text-3xl font-bold">[ METODE PEMBAYARAN ]</h1>
      <p className="mt-1 text-mute">Pilih gateway settlement berlisensi resmi untuk menyelesaikan pesanan Anda secara instan.</p>
      <section className="panel mt-5 p-5">
        <p className="tag">Item_validation_spec</p>
        {items.map((it) => (
          <div key={it.id} className="mt-3 flex flex-wrap justify-between gap-3 border-t border-line pt-3 first:border-0 first:pt-0">
            <div><p className="font-bold uppercase">{it.game}</p><p className="text-red">{it.label}</p></div>
            <div className="text-right text-sm"><p className="font-mono text-xs font-bold text-ok">● STATUS: SIAP DIBAYAR</p><p className="text-mute">TARGET ACCOUNT: ID: <b className="text-ink">{it.sid ? `${it.gid} (${it.sid})` : it.gid}</b></p></div>
          </div>
        ))}
      </section>
      <section className="panel mt-4 p-5">
        <div className="flex items-center justify-between"><p className="tag">Select_payment_channel ({CH.length} gateways online)</p><p className="font-mono text-xs font-bold text-ok">256-BIT ENCRYPTED</p></div>
        <div className="mt-4 space-y-3" role="radiogroup" aria-label="Kanal pembayaran">
          {CH.map((c, i) => (
            <button key={c.k} role="radio" aria-checked={ch === i} onClick={() => setCh(i)} className={`flex w-full items-center gap-3 rounded border p-4 text-left ${ch === i ? "border-red bg-red/5" : "border-line hover:border-mute"}`}>
              <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${ch === i ? "border-red bg-red" : "border-mute"}`} />
              <span className="flex-1"><span className="font-bold">{c.k} <span className="text-xs font-normal text-mute">{c.sub}</span> {c.pop && <span className="badge bg-red text-white">Populer</span>}</span><span className="block text-sm text-mute">{c.d}</span></span>
              <span className="badge bg-ok/10 text-ok">Biaya admin: Rp0</span>
            </button>
          ))}
        </div>
      </section>
      <section className="panel mt-4 p-5">
        <p className="tag">[ Ledger_settlement_breakdown ]</p>
        <dl className="mt-3 space-y-2"><div className="flex justify-between"><dt className="text-mute">Subtotal Item</dt><dd className="font-bold">{rp(sub)}</dd></div>
          {discount > 0 && <div className="flex justify-between"><dt className="text-mute">Kupon {promo.code}</dt><dd className="font-bold">-{rp(discount)}</dd></div>}
          <div className="flex justify-between"><dt className="text-mute">Biaya Admin Payment Rail</dt><dd className="font-bold text-ok">Rp0</dd></div></dl>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3"><p className="font-bold">TOTAL BAYAR <span className="tag">[ Termasuk PPN 11% ]</span></p><p className="text-3xl font-bold text-red">{rp(sub - discount)}</p></div>
      </section>
      {err && <p className="mt-3 text-warn" role="alert">{err}</p>}
      <button className="btn btn-red mt-4 w-full py-4 text-base" onClick={pay} disabled={busy}>{busy ? "MEMPROSES PEMBAYARAN..." : "[ BAYAR ]"}</button>
      <p className="tag mt-3 text-center">[ Instruksi pembayaran akan diproses otomatis setelah klik bayar ]</p>
    </div>
  );
}
