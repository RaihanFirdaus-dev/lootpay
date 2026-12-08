export default function Tip({ text }) {
  return (
    <span className="group relative inline-flex">
      <button type="button" aria-label={text} className="flex h-6 w-6 items-center justify-center rounded-full border border-line text-sm text-mute hover:text-ink focus-visible:ring-2 focus-visible:ring-red/40">?</button>
      <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden w-60 -translate-x-1/2 rounded-none bg-ink p-2 text-sm font-normal text-white group-hover:block group-focus-within:block">{text}</span>
    </span>
  );
}
