"use client";
import { useEffect, useRef, useState } from "react";
export default function Logo({ slug, name, className = "" }) {
  const [bad, setBad] = useState(false); const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (el && el.complete && el.naturalWidth === 0) setBad(true); }, []);
  return (
    <div className={`flex items-center justify-center overflow-hidden bg-bg ${className}`}>
      {bad ? <span className="font-head text-2xl font-bold text-mute">{name.slice(0, 2).toUpperCase()}</span>
        : <img ref={ref} src={`/games/${slug}.png`} alt="" onError={() => setBad(true)} className="h-full w-full object-contain p-3" />}
    </div>
  );
}
