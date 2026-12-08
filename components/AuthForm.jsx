"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
const LEVELS = ["Lemah", "Cukup", "Kuat", "Sangat kuat"];
const BAR = ["bg-red", "bg-warn", "bg-ok", "bg-ok"];
function strength(p) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return Math.max(s, 1);
}
const BENEFITS = [["LootCash", "Simpan saldo untuk top-up berikutnya."], ["Poin Reward", "Dapat poin di setiap transaksi."], ["Tier akun", "Naik tier untuk keuntungan lebih."]];
export default function AuthForm({ mode }) {
  const reg = mode === "daftar";
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "" });
  const [show, setShow] = useState(false); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [agree, setAgree] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const lv = strength(f.password);
  async function google() {
    if (!supabase) return setMsg("Supabase belum dikonfigurasi.");
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/akun` } });
    if (error) setMsg(error.message);
  }
  async function submit(e) {
    e.preventDefault(); setMsg("");
    if (f.password.length < 6) return setMsg("Sandi minimal 6 karakter.");
    setBusy(true);
    const { data, error } = reg
      ? await supabase.auth.signUp({ email: f.email, password: f.password, options: { data: { name: f.name, phone: f.phone } } })
      : await supabase.auth.signInWithPassword({ email: f.email, password: f.password });
    setBusy(false);
    if (error) return setMsg(error.message);
    if (reg && !data.session) return setMsg("Akun dibuat. Cek email kamu untuk konfirmasi, lalu masuk.");
    router.push("/akun");
  }
  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-head text-2xl font-bold">{reg ? "Buat akun LootPay" : "Masuk ke LootPay"}</h1>
      <p className="mt-1 text-mute">Akun bersifat opsional. Kamu tetap bisa top-up tanpa masuk.</p>
      {!supabase && <p className="panel mt-4 border-warn p-3 text-warn">Supabase belum dikonfigurasi. Isi .env.local dulu (lihat README).</p>}
      <form onSubmit={submit} className="panel mt-5 space-y-3 p-5">
        {reg && <input className="input" placeholder="Nama" value={f.name} onChange={set("name")} required aria-label="Nama" />}
        <input className="input" type="email" placeholder="Email" value={f.email} onChange={set("email")} required aria-label="Email" />
        {reg && <input className="input" type="tel" placeholder="No. WhatsApp (mis. 0812xxxxxxx)" value={f.phone} onChange={set("phone")} required aria-label="No. WhatsApp" />}
        <div className="flex gap-2">
          <input className="input" type={show ? "text" : "password"} placeholder="Sandi" value={f.password} onChange={set("password")} required aria-label="Sandi" />
          <button type="button" className="btn" onClick={() => setShow(!show)}>{show ? "Sembunyikan" : "Lihat"}</button>
        </div>
        {reg && f.password && (
          <div aria-live="polite">
            <div className="flex gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className={`h-2 flex-1 rounded ${i < lv ? BAR[lv - 1] : "bg-line"}`} />)}</div>
            <p className="mt-1 text-sm text-mute">Kekuatan sandi: <b className="text-ink">{LEVELS[lv - 1]}</b>. Pakai 8+ karakter, huruf besar-kecil, angka, dan simbol.</p>
          </div>
        )}
        {reg && (
          <label className="flex items-start gap-2">
            <input type="checkbox" className="mt-1.5 h-4 w-4 accent-red" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>Saya menyetujui Ketentuan Layanan dan Kebijakan Privasi LootPay.</span>
          </label>
        )}
        {msg && <p className="text-warn" role="alert">{msg}</p>}
        <button className="btn btn-red w-full" disabled={busy || !supabase || (reg && !agree)}>{busy ? "Memproses..." : reg ? "Daftar" : "Masuk"}</button>
      </form>
      <button type="button" className="btn mt-3 w-full" onClick={google}>Lanjut dengan Google</button>
      {reg && (
        <div className="panel mt-5 p-4">
          <p className="text-mute">Pratinjau akunmu</p>
          <p className="mt-1 text-lg font-bold">{f.name || "Nama kamu"}</p>
          <p className="mt-1 flex flex-wrap gap-2"><span className="badge bg-line text-ink">ID: dibuat otomatis</span><span className="badge bg-warn/15 text-warn">TIER: BRONZE</span><span className="badge bg-line text-ink">0 POIN</span><span className="badge bg-line text-ink">LOOTCASH Rp0</span></p>
        </div>
      )}
      {reg && (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {BENEFITS.map(([t, d]) => (
            <div key={t} className="panel p-3"><p className="font-semibold">{t}</p><p className="mt-1 text-sm text-mute">{d}</p></div>
          ))}
        </div>
      )}
      <p className="mt-4 text-center text-mute">
        {reg ? "Sudah punya akun? " : "Belum punya akun? "}
        <Link className="text-ink underline" href={reg ? "/masuk" : "/daftar"}>{reg ? "Masuk" : "Daftar"}</Link>
      </p>
    </div>
  );
}
