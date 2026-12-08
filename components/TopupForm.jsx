"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Tip from "./Tip";
import { rp } from "@/lib/data";
import { addToCart } from "@/lib/cart";
const Head = ({ n, t, r }) => (
  <div className="flex items-center justify-between border-b border-line pb-3">
    <h2 className="flex items-center gap-3 font-bold uppercase"><span className="bg-ink px-2 py-0.5 font-mono text-sm text-white">{n}</span>{t}</h2>
    <span className="badge bg-red/10 text-red">{r}</span>
  </div>
);
export default function TopupForm({ game }) {
  const router = useRouter();
  const [gid, setGid] = useState(""); const [sid, setSid] = useState(""); const [pack, setPack] = useState(null); const [err, setErr] = useState("");
  function go() {
    if (!gid.trim()) return setErr("Isi Game ID dulu.");
    if (game.server && !sid.trim()) return setErr("Isi Server ID / Zone ID dulu.");
    if (pack === null) return setErr("Pilih nominal top-up.");
    const [qty, price] = game.packs[pack];
    addToCart({ slug: game.slug, game: game.name, qty, price, label: `${qty.toLocaleString("id-ID")} ${game.currency}`, gid: gid.trim(), sid: sid.trim() });
    router.push("/keranjang");
  }
  const Label = ({ t, tip }) => <p className="mb-1.5 flex items-center justify-between font-mono text-xs font-bold uppercase">{t} <span className="text-red">*</span><span className="ml-auto"><Tip text={tip} /></span></p>;
  return (
    <div className="space-y-4">
      <section className="panel p-5">
        <Head n="1" t="Masukkan data akun" r="Wajib" />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><Label t="Game ID" tip="Game ID ada di halaman profil di dalam game." /><input className="input" placeholder="Contoh: 12345678" value={gid} onChange={(e) => setGid(e.target.value)} aria-label="Game ID" /><p className="mt-1 text-sm text-mute">ID numerik akun dalam profil</p></div>
          {game.server && <div><Label t="Server ID / Zone ID" tip="Zona server ada di samping Game ID di profil game." /><input className="input" placeholder="Contoh: 2024" value={sid} onChange={(e) => setSid(e.target.value)} aria-label="Server ID" /><p className="mt-1 text-sm text-mute">4-5 digit zona kurung</p></div>}
        </div>
      </section>
      <section className="panel p-5">
        <Head n="2" t="Pilih nominal" r="Pilih 1 unit" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3" role="radiogroup" aria-label="Nominal">
          {game.packs.map(([qty, price], i) => {
            const on = pack === i;
            return (
              <button key={i} role="radio" aria-checked={on} onClick={() => setPack(i)} className={`rounded border p-3 text-left ${on ? "border-red bg-red/5" : "border-line bg-bg hover:border-mute"}`}>
                <span className="flex items-center gap-2 font-bold uppercase">
                  <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${on ? "border-red bg-red" : "border-mute"}`} />{qty.toLocaleString("id-ID")} {game.currency}
                  {on && <span className="badge ml-auto bg-red text-white">Terpilih</span>}
                </span>
                <span className="mt-3 flex items-end justify-between"><span className="text-sm text-mute">Harga</span><span className="font-bold">{rp(price)}</span></span>
              </button>
            );
          })}
        </div>
      </section>
      {err && <p className="text-warn" role="alert">{err}</p>}
      <button onClick={go} className="btn btn-red w-full py-4 text-base">LANJUT KE KERANJANG</button>
      <p className="tag text-center">Proses instan 24/7 // verifikasi akun sebelum dialihkan ke pembayaran</p>
    </div>
  );
}
