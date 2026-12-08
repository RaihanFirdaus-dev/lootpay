"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Semua logo ditaruh di kotak berukuran sama (4:3). object-contain membuat logo
// muat utuh dan di tengah, berapa pun ukuran aslinya.
function Cover({ game, i }) {
  const [bad, setBad] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setBad(true); // gambar gagal sebelum hydration
  }, []);
  const hue = (i * 47) % 360;
  return (
    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden" style={{ background: bad ? `hsl(${hue} 70% 90%)` : "#ffffff" }}>
      {bad ? (
        <span className="font-head text-4xl font-bold" style={{ color: `hsl(${hue} 45% 30%)` }}>{game.name.slice(0, 2).toUpperCase()}</span>
      ) : (
        <img ref={ref} src={`/games/${game.slug}.png`} alt="" onError={() => setBad(true)} className="h-full w-full object-contain p-4" />
      )}
    </div>
  );
}

export default function GameGrid({ games }) {
  if (!games.length) return <p className="text-mute">Game tidak ditemukan. Coba kata kunci lain atau pilih Semua.</p>;
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {games.map((g, i) => (
        <Link key={g.slug} href={`/game/${g.slug}`} className="panel overflow-hidden hover:border-red focus-visible:ring-2 focus-visible:ring-red/40">
          <Cover game={g} i={i} />
          <div className="border-t border-line p-3">
            <p className="font-semibold leading-tight">{g.name}</p>
            <p className="mt-1 text-sm text-mute">{g.dev} · {g.platform}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
