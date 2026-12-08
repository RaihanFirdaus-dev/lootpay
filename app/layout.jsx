import "./globals.css";
import { Chakra_Petch, DM_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
const head = Chakra_Petch({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-head" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
export const metadata = { title: "LootPay - Top-up game instan", description: "Top-up item dan mata uang game, langsung masuk ke akunmu." };
export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${head.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="mt-10 border-t border-line bg-panel">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm text-mute">
            <div className="flex flex-wrap items-center gap-3"><span>© 2026 LootPay. All rights reserved.</span><span className="rounded bg-bg px-2 py-1 text-xs font-semibold text-ink"><span className="mr-1 text-ok">●</span>Semua Sistem Operasional</span></div>
            <div className="flex gap-4"><span>Syarat &amp; Ketentuan</span><span>Kebijakan Privasi</span><span>Pusat Bantuan</span></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
