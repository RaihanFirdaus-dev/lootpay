"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function AuthForm({ mode }) {
  const reg = mode === "daftar";
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [show, setShow] = useState(false); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setMsg("");
    if (f.password.length < 6) return setMsg("Sandi minimal 6 karakter.");
    setBusy(true);
    const { data, error } = reg
      ? await supabase.auth.signUp({ email: f.email, password: f.password, options: { data: { name: f.name } } })
      : await supabase.auth.signInWithPassword({ email: f.email, password: f.password });
    setBusy(false);
    if (error) return setMsg(error.message);
    if (reg && !data.session) return setMsg("Akun dibuat. Cek email kamu untuk konfirmasi, lalu masuk.");
    router.push("/akun");
  }
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="font-head text-2xl font-bold">{reg ? "Buat akun LootPay" : "Masuk ke LootPay"}</h1>
      <p className="mt-1 text-base text-mute">Akun bersifat opsional. Kamu tetap bisa top-up tanpa masuk.</p>
      {!supabase && <p className="panel mt-4 border-warn p-3 text-base text-warn">Supabase belum dikonfigurasi. Isi .env.local dulu (lihat README).</p>}
      <form onSubmit={submit} className="panel mt-5 space-y-3 p-5">
        {reg && <input className="input" placeholder="Nama" value={f.name} onChange={set("name")} required aria-label="Nama" />}
        <input className="input" type="email" placeholder="Email" value={f.email} onChange={set("email")} required aria-label="Email" />
        <div className="flex gap-2">
          <input className="input" type={show ? "text" : "password"} placeholder="Sandi" value={f.password} onChange={set("password")} required aria-label="Sandi" />
          <button type="button" className="btn" onClick={() => setShow(!show)}>{show ? "Sembunyikan" : "Lihat"}</button>
        </div>
        {msg && <p className="text-base text-warn" role="alert">{msg}</p>}
        <button className="btn btn-red w-full" disabled={busy || !supabase}>{busy ? "Memproses..." : reg ? "Daftar" : "Masuk"}</button>
      </form>
      <p className="mt-4 text-center text-base text-mute">
        {reg ? "Sudah punya akun? " : "Belum punya akun? "}
        <Link className="text-ink underline" href={reg ? "/masuk" : "/daftar"}>{reg ? "Masuk" : "Daftar"}</Link>
      </p>
    </div>
  );
}
