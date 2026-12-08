"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Navbar() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-6xl items-center gap-5 px-4 py-3">
        <Link href="/" className="font-head text-xl font-bold">Loot<span className="text-red">Pay</span></Link>
        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <Link href="/akun" className="btn">Akun</Link>
          ) : (
            <>
              <Link href="/masuk" className="btn">Masuk</Link>
              <Link href="/daftar" className="btn btn-red">Daftar</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
