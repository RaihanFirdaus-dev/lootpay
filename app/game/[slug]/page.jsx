import { notFound } from "next/navigation";
import Logo from "@/components/Logo";
import TopupForm from "@/components/TopupForm";
import { GAMES, getGame } from "@/lib/data";
export const generateStaticParams = () => GAMES.map((g) => ({ slug: g.slug }));
export default function GamePage({ params }) {
  const game = getGame(params.slug);
  if (!game) notFound();
  return (
    <div className="mx-auto max-w-3xl">
      <div className="bar mb-3"><span><b className="text-red">●</b> MODUL: DETAIL_PRODUK // ITEM_ID: {game.id}</span><span><b className="text-ok">●</b> STATUS: READY</span></div>
      <section className="panel mb-4 flex items-center gap-5 p-4">
        <Logo slug={game.slug} name={game.name} className="h-28 w-28 shrink-0 rounded" />
        <div>
          <div className="flex flex-wrap gap-2"><span className="badge bg-red text-white">Produk Resmi</span><span className="badge bg-line text-mute">INSTANT_DELIVERY // {game.plat}</span></div>
          <h1 className="mt-2 font-head text-3xl font-bold uppercase">{game.full || game.name}</h1>
          <p className="text-mute">Developer: <b className="text-ink">{game.dev}</b></p>
        </div>
      </section>
      <TopupForm game={game} />
    </div>
  );
}
