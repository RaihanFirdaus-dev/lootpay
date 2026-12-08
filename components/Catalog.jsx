"use client";
import { useState } from "react";
import GameGrid from "./GameGrid";
import { GAMES } from "@/lib/data";
export default function Catalog() {
  const [q, setQ] = useState(""); const [plat, setPlat] = useState("SEMUA"); const [sort, setSort] = useState("populer");
  const list = GAMES.filter((g) => (plat === "SEMUA" || g.platform === plat) && g.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "populer" ? b.hot - a.hot : a.name.localeCompare(b.name)));
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <input className="input max-w-xs" placeholder="Cari game..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari game" />
        <div className="flex gap-2">
          {["SEMUA", "MOBILE", "PC"].map((p) => (
            <button key={p} onClick={() => setPlat(p)} className={`btn ${plat === p ? "btn-red" : ""}`}>{p}</button>
          ))}
        </div>
        <select className="input w-auto" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Urutkan">
          <option value="populer">Populer</option><option value="nama">Nama A-Z</option>
        </select>
        <span className="ml-auto text-base text-mute">{list.length} game</span>
      </div>
      <GameGrid games={list} />
    </>
  );
}
