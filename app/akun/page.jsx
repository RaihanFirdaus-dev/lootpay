"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getOrders } from "@/lib/orders";
import { rp } from "@/lib/data";
export default function Akun() {
  const [user, setUser] = useState(null); const [orders, setOrders] = useState([]);
  useEffect(() => {
    setOrders(getOrders()); // riwayat tamu: tersimpan di perangkat ini
    supabase?.auth.getSession().then(async ({ data }) => {
      const u = data.session?.user ?? null;
      setUser(u);
      if (!u) return;
      const { data: rows } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      if (rows) setOrders(rows.map((r) => ({ id: r.code, game: r.game_name, item: r.item_label, accountId: r.server_id ? `${r.account_id} (${r.server_id})` : r.account_id, price: r.price, status: r.status })));
    });
  }, []);
  const points = Math.floor(orders.reduce((s, o) => s + o.price, 0) / 1000);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-head text-3xl font-bold">{user ? user.user_metadata?.name || user.email : "Riwayat transaksi"}</h1>
        {user && <button className="btn" onClick={async () => { await supabase.auth.signOut(); setUser(null); }}>Keluar</button>}
      </div>
      {user ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[["Saldo LootCash", "Rp0"], ["Poin reward", points], ["Tier", points > 500 ? "Gold Collector" : "Bronze"]].map(([k, v]) => (
            <div key={k} className="panel p-4"><p className="text-base text-mute">{k}</p><p className="mt-1 text-xl font-bold">{v}</p></div>
          ))}
        </div>
      ) : (
        <p className="panel mt-5 p-4 text-base text-mute">Kamu belum masuk, jadi riwayat ini hanya tersimpan di perangkat ini. <Link href="/daftar" className="text-ink underline">Daftar</Link> untuk mengumpulkan poin reward.</p>
      )}
      <div className="panel mt-6 overflow-x-auto">
        <table className="w-full text-left text-base">
          <thead className="text-mute"><tr><th className="p-3">ID</th><th className="p-3">Game</th><th className="p-3">Item</th><th className="p-3">Akun</th><th className="p-3">Total</th><th className="p-3">Status</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-line">
                <td className="p-3 font-mono">{o.id}</td><td className="p-3">{o.game}</td><td className="p-3">{o.item}</td><td className="p-3">{o.accountId}</td><td className="p-3">{rp(o.price)}</td>
                <td className="p-3"><span className="badge bg-ok/15 text-ok">{o.status}</span></td>
              </tr>
            ))}
            {!orders.length && <tr><td colSpan={6} className="p-6 text-center text-mute">Belum ada transaksi. <Link href="/" className="text-ink underline">Pilih game</Link> untuk top-up pertamamu.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
