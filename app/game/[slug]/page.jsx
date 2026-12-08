import { notFound } from "next/navigation";
import TopupForm from "@/components/TopupForm";
import { GAMES, getGame } from "@/lib/data";
export const generateStaticParams = () => GAMES.map((g) => ({ slug: g.slug }));
export default function GamePage({ params }) {
  const game = getGame(params.slug);
  if (!game) notFound();
  return (
    <>
      <h1 className="font-head text-3xl font-bold">{game.name}</h1>
      <p className="mb-6 mt-1 text-base text-mute">{game.dev} · {game.platform} · Proses instan 24 jam</p>
      <TopupForm game={game} />
    </>
  );
}
