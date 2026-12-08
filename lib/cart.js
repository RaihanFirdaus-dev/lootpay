// Keranjang disimpan di browser. Harga di sini hanya untuk tampilan: saat checkout, server menghitung ulang.
const KEY = "lootpay_cart";
export const getCart = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
const save = (c) => { localStorage.setItem(KEY, JSON.stringify(c)); window.dispatchEvent(new Event("lootpay-cart")); };
export function addToCart(it) { save([...getCart(), { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...it }]); }
export function removeFromCart(id) { save(getCart().filter((i) => i.id !== id)); }
