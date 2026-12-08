// Dummy: pesanan disimpan di browser. Ganti ke tabel Supabase `orders` di tahap berikutnya.
const KEY = "lootpay_orders";
export function getOrders() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
export function saveOrder(o) {
  const order = { id: "LP" + Date.now().toString(36).toUpperCase(), status: "SUKSES", date: new Date().toISOString(), ...o };
  localStorage.setItem(KEY, JSON.stringify([order, ...getOrders()]));
  return order;
}
