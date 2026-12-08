import "./globals.css";
import { Chakra_Petch, DM_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
const head = Chakra_Petch({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-head" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
export const metadata = { title: "LootPay - Top-up game instan", description: "Top-up item dan mata uang game, langsung masuk ke akunmu." };
export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${head.variable} ${body.variable}`}>
      <body className="font-body">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="border-t border-line py-8 text-center text-sm text-mute">
          <p className="font-head text-base font-bold text-ink">LootPay</p>
          <p className="mt-1">Operasional 24/7 · Proses otomatis setelah pembayaran · Bantuan 24 jam</p>
          <p className="mt-1">Proyek PBL TRPL Polmed · data dummy</p>
        </footer>
      </body>
    </html>
  );
}
