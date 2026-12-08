"use client";
import { useEffect, useState } from "react";
import GameGrid from "./GameGrid";
import { GAMES } from "@/lib/data";
export default function Catalog() {
  const [q, setQ] = useState(""); const [plat, setPlat] = useState("SEMUA"); const [sort, setSort] = useState("populer");
  useEffect(() => { const v = new URLSearchParams(window.location.search).get("q"); if (v) setQ(v); }, []);
  const list = GAMES.filter((g) => (plat === "SEMUA" || g.plat === plat || g.plat === "ALL") && g.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "populer" ? b.hot - a.hot : a.name.localeCompare(b.name)));
  return (
    <>
      <div className="bar mb-3"><span><b className="text-red">■</b> [ KATALOG GAME ] / SEMUA TITEL</span><span>TOTAL: {GAMES.length} GAME | STATUS: <b className="text-red">READY</b></span></div>
      <div className="panel mb-4 flex flex-wrap items-center gap-3 p-4">
        <input className="input max-w-sm flex-1" placeholder="SRC: Cari game di katalog..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari game" />
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <select className="input w-auto font-mono text-sm font-semibold uppercase" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Urutkan">
            <option value="populer">Urutkan: Populer</option><option value="nama">Urutkan: Nama A-Z</option>
          </select>
          <div className="flex overflow-hidden rounded border border-line" role="group" aria-label="Platform">
            {["SEMUA", "MOBILE", "PC"].map((p) => <button key={p} onClick={() => setPlat(p)} className={`px-4 py-2.5 font-mono text-sm font-bold ${plat === p ? "bg-red text-white" : "bg-panel hover:bg-bg"}`}>{p}</button>)}
          </div>
        </div>
      </div>
      <GameGrid games={list} />
      <div className="bar mt-4"><span>[ TEKAN GAME UNTUK MENUJU HALAMAN TRANSAKSI ]</span><span>[ TOTAL ENTRI: {list.length} AKTIF ]</span></div>
    </>
  );
}
