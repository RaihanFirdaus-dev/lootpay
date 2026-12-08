"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
const fmt = (d) => (d ? new Date(d).toLocaleString("id-ID") : "-");
export default function Security({ user }) {
  const [pw, setPw] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function change(e) {
    e.preventDefault();
    if (pw.length < 6) return setMsg("Sandi minimal 6 karakter.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false); setMsg(error ? error.message : "Sandi berhasil diganti."); if (!error) setPw("");
  }
  async function logoutAll() { await supabase.auth.signOut({ scope: "global" }); window.location.href = "/masuk"; }
  const row = (k, v) => <div className="flex justify-between gap-4"><dt className="text-mute">{k}</dt><dd className="text-right">{v}</dd></div>;
  return (
    <section className="panel mt-6 p-5">
      <h2 className="font-semibold">Keamanan akun</h2>
      <dl className="mt-3 space-y-1">
        {row("Email", user.email)}{row("WhatsApp", user.user_metadata?.phone || "-")}{row("Login terakhir", fmt(user.last_sign_in_at))}{row("Akun dibuat", fmt(user.created_at))}
      </dl>
      <form onSubmit={change} className="mt-4 flex flex-wrap gap-2">
        <input className="input max-w-xs" type="password" placeholder="Sandi baru" value={pw} onChange={(e) => setPw(e.target.value)} aria-label="Sandi baru" />
        <button className="btn" disabled={busy}>Ganti sandi</button>
        <button type="button" className="btn" onClick={logoutAll}>Keluar dari semua perangkat</button>
      </form>
      {msg && <p className="mt-2 text-mute" role="status">{msg}</p>}
    </section>
  );
}
