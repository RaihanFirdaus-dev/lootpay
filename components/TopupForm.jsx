"use client";
import Link from "next/link";
import Tip from "./Tip";
import { useState } from "react";
import { rp } from "@/lib/data";
import { saveOrder } from "@/lib/orders";
import { supabase } from "@/lib/supabase";
const METHODS = ["QRIS", "E-Wallet", "Virtual Account"];
function downloadReceipt(o) {
  const line = "-".repeat(34);
  const t = ["LOOTPAY - STRUK PEMBELIAN", line, `ID Pesanan  : ${o.id}`, `Waktu       : ${new Date(o.date).toLocaleString("id-ID")}`, `Game        : ${o.game}`, `Item        : ${o.item}`, `Akun tujuan : ${o.accountId}`, `Metode      : ${o.method}`, `Total       : ${rp(o.price)}`, `Status      : ${o.status}`, line, "Terima kasih telah top-up di LootPay."].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([t], { type: "text/plain" }));
  a.download = `struk-${o.id}.txt`; a.click(); URL.revokeObjectURL(a.href);
}
export default function TopupForm({ game }) {
  const [gid, setGid] = useState(""); const [sid, setSid] = useState("");
  const [pack, setPack] = useState(null); const [method, setMethod] = useState("QRIS");
  const [loggedIn, setLoggedIn] = useState(false);
  const [busy, setBusy] = useState(false); const [done, setDone] = useState(null); const [err, setErr] = useState("");
  async function pay() {
    if (!gid.trim()) return setErr("Isi Game ID dulu.");
    if (game.server && !sid.trim()) return setErr("Isi Server ID dulu.");
    if (pack === null) return setErr("Pilih nominal top-up.");
    if (!supabase) return setErr("Supabase belum dikonfigurasi (cek .env.local).");
    setErr(""); setBusy(true);
    await new Promise((r) => setTimeout(r, 1200)); // simulasi pembayaran
    const { data, error } = await supabase.rpc("create_order", {
      p_game_slug: game.slug, p_qty: game.packs[pack][0], p_account_id: gid.trim(), p_server_id: sid.trim() || null, p_method: method,
    });
    setBusy(false);
    if (error) return setErr(error.message);
    const { data: sess } = await supabase.auth.getSession();
    setLoggedIn(!!sess.session);
    setDone(saveOrder({ id: data.code, game: data.game_name, item: data.item_label, accountId: data.server_id ? `${data.account_id} (${data.server_id})` : data.account_id, method, price: data.price, status: data.status }));
  }
  if (done) {
    const pts = Math.floor(done.price / 1000);
    const row = (k, v) => <div className="flex justify-between gap-4"><dt className="text-mute">{k}</dt><dd className="text-right">{v}</dd></div>;
    return (
      <div className="panel p-6">
        <span className="badge bg-ok/15 text-ok">SUKSES</span>
        <h2 className="mt-3 font-head text-2xl font-bold">Top-up berhasil</h2>
        <dl className="mt-4 space-y-1">
          {row("ID pesanan", done.id)}{row("Waktu", new Date(done.date).toLocaleString("id-ID"))}{row("Item", done.item)}
          {row("Akun tujuan", done.accountId)}{row("Metode", done.method)}{row("Total", rp(done.price))}
        </dl>
        <p className="mt-4 rounded-md bg-ok/10 p-3 text-ok">
          {loggedIn ? `+${pts} Poin Reward ditambahkan ke akunmu.` : <>Top-up ini senilai {pts} Poin Reward. <Link href="/daftar" className="underline">Daftar</Link> lalu masuk di top-up berikutnya untuk mengumpulkan poin.</>}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button className="btn" onClick={() => downloadReceipt(done)}>Unduh struk</button>
          <Link href="/akun" className="btn">Lihat riwayat</Link>
          <Link href="/" className="btn btn-red">Top-up lagi</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <section className="panel p-5">
        <h2 className="flex items-center gap-2 font-semibold">1. Masukkan data akun <Tip text="Game ID dan Server ID ada di halaman profil di dalam game. Periksa dengan teliti, karena top-up tidak bisa dipindah ke akun lain." /></h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input className="input" placeholder="Game ID, mis. 12345678" value={gid} onChange={(e) => setGid(e.target.value)} aria-label="Game ID" />
          {game.server && <input className="input" placeholder="Server ID, mis. 2001" value={sid} onChange={(e) => setSid(e.target.value)} aria-label="Server ID" />}
        </div>
      </section>
      <section className="panel p-5">
        <h2 className="font-semibold">2. Pilih nominal</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {game.packs.map(([qty, price], i) => (
            <button key={i} onClick={() => setPack(i)} className={`rounded-md border p-3 text-left ${pack === i ? "border-red bg-red/10" : "border-line hover:border-mute"}`}>
              <p className="font-semibold">{qty.toLocaleString("id-ID")} {game.currency}</p>
              <p className="text-base text-mute">{rp(price)}</p>
            </button>
          ))}
        </div>
      </section>
      <section className="panel p-5">
        <h2 className="font-semibold">3. Metode pembayaran</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {METHODS.map((m) => <button key={m} onClick={() => setMethod(m)} className={`btn ${method === m ? "btn-red" : ""}`}>{m}</button>)}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-base">
          <span className="text-mute">Biaya layanan Rp0 · Total</span>
          <span className="text-lg font-bold">{pack === null ? "Rp0" : rp(game.packs[pack][1])}</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="badge bg-ok/15 text-ok">GARANSI 100%</span>
          <span className="badge bg-ok/15 text-ok">ENKRIPSI 256-BIT</span>
          <span className="badge bg-ok/15 text-ok">PROSES INSTAN 24/7</span>
          {gid.trim() && pack !== null && (!game.server || sid.trim())
            ? <span className="badge bg-ok/15 text-ok">STATUS: READY</span>
            : <span className="badge bg-warn/15 text-warn">STATUS: LENGKAPI DATA</span>}
        </div>
        {err && <p className="mt-3 text-base text-warn" role="alert">{err}</p>}
        <button onClick={pay} disabled={busy} className="btn btn-red mt-4 w-full">{busy ? "Memproses pembayaran..." : "Bayar"}</button>
      </section>
    </div>
  );
}
