import { createClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// null jika env belum diisi: katalog & top-up tetap jalan, hanya login/daftar yang nonaktif
export const supabase = url && key ? createClient(url, key) : null;
