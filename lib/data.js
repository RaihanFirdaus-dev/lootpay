export const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const P = (...pairs) => pairs;
export const GAMES = [
  { slug: "mobile-legends", name: "Mobile Legends", dev: "Moonton", platform: "MOBILE", currency: "Diamonds", server: true, hot: 98, packs: P([86, 20000], [172, 40000], [257, 60000], [706, 160000]) },
  { slug: "free-fire", name: "Free Fire", dev: "Garena", platform: "MOBILE", currency: "Diamonds", hot: 95, packs: P([70, 10000], [140, 20000], [355, 50000], [720, 100000]) },
  { slug: "pubg-mobile", name: "PUBG Mobile", dev: "Krafton", platform: "MOBILE", currency: "UC", hot: 90, packs: P([60, 15000], [325, 75000], [660, 150000], [1800, 400000]) },
  { slug: "genshin-impact", name: "Genshin Impact", dev: "HoYoverse", platform: "PC", currency: "Genesis Crystals", server: true, hot: 88, packs: P([60, 16000], [330, 79000], [1090, 249000], [2240, 479000]) },
  { slug: "valorant", name: "Valorant", dev: "Riot Games", platform: "PC", currency: "VP", hot: 85, packs: P([475, 59000], [1000, 119000], [2050, 239000], [3650, 419000]) },
  { slug: "honkai-star-rail", name: "Honkai: Star Rail", dev: "HoYoverse", platform: "PC", currency: "Oneiric Shards", server: true, hot: 80, packs: P([60, 16000], [330, 79000], [1090, 249000]) },
  { slug: "call-of-duty-mobile", name: "Call of Duty Mobile", dev: "Activision", platform: "MOBILE", currency: "CP", hot: 76, packs: P([80, 15000], [400, 75000], [800, 150000]) },
  { slug: "roblox", name: "Roblox", dev: "Roblox Corp", platform: "PC", currency: "Robux", hot: 74, packs: P([80, 15000], [400, 75000], [800, 150000]) },
  { slug: "steam-wallet", name: "Steam Wallet", dev: "Valve", platform: "PC", currency: "IDR", hot: 70, packs: P([12000, 14000], [45000, 50000], [120000, 130000]) },
  { slug: "clash-of-clans", name: "Clash of Clans", dev: "Supercell", platform: "MOBILE", currency: "Gems", hot: 65, packs: P([500, 79000], [1200, 189000], [2500, 379000]) },
  { slug: "ragnarok-m", name: "Ragnarok M", dev: "Gravity", platform: "MOBILE", currency: "Gold", server: true, hot: 60, packs: P([300, 50000], [680, 100000], [1500, 200000]) },
  { slug: "point-blank", name: "Point Blank", dev: "Zepetto", platform: "PC", currency: "Cash", hot: 55, packs: P([1200, 10000], [6000, 50000], [12000, 100000]) },
];
export const getGame = (slug) => GAMES.find((g) => g.slug === slug);
