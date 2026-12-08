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
        <footer className="border-t border-line py-6 text-center text-sm text-mute">LootPay · proyek PBL TRPL Polmed · data dummy</footer>
      </body>
    </html>
  );
}
