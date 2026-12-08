import Link from "next/link";
import Logo from "./Logo";
const TAG = { MOBILE: "MOB", PC: "PC", ALL: "ALL" };
export default function GameGrid({ games }) {
  if (!games.length) return <p className="panel p-6 text-mute">Game tidak ditemukan. Coba kata kunci lain atau pilih Semua.</p>;
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {games.map((g) => (
        <Link key={g.slug} href={`/game/${g.slug}`} className="panel block p-3 hover:border-red focus-visible:ring-2 focus-visible:ring-red/40">
          <div className="tag flex justify-between"><span>ID: {g.id}</span><span>›</span></div>
          <Logo slug={g.slug} name={g.name} className="mt-2 aspect-[4/3] rounded" />
          <div className="mt-3 flex items-start justify-between gap-2"><p className="font-bold leading-tight">{g.name}</p><span className="badge bg-line text-mute">{TAG[g.plat]}</span></div>
          <p className="text-sm text-mute">{g.dev} • {g.genre}</p>
          <div className="mt-3 flex justify-between text-sm"><span className="text-mute">Proses Cepat</span><span className="font-bold text-red">Pilih / Top Up →</span></div>
        </Link>
      ))}
    </div>
  );
}
