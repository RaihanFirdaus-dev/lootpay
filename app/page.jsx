import Link from "next/link";
import GameGrid from "@/components/GameGrid";
import PromoCarousel from "@/components/PromoCarousel";
import { GAMES } from "@/lib/data";
export default function Home() {
  const top = GAMES.slice(0, 8);
  return (
    <>
      <PromoCarousel />
      <div className="bar mb-3"><span><b className="text-red">■</b> [ PILIH GAME ] / KATALOG UTAMA</span><span>ITEMS: 0{top.length} | <b className="text-ok">●</b> TERMINAL: READY</span></div>
      <div className="panel mb-4 flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <p className="font-mono text-xs font-bold uppercase">Katalog terpopuler <span className="text-mute">|</span> <span className="text-red">Grid 4×2</span></p>
        <Link href="/katalog" className="font-mono text-xs font-semibold uppercase text-mute hover:text-ink">Klik game untuk top-up instan · Lihat semua →</Link>
      </div>
      <GameGrid games={top} />
      <div className="bar mt-4"><span>[ TEKAN GAME UNTUK MENUJU HALAMAN TRANSAKSI ]</span><span><b className="text-red">●</b> TOTAL ENTRI: {top.length} AKTIF</span></div>
    </>
  );
}
