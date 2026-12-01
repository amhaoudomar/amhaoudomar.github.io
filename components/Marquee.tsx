/** Endless skills ticker (pure CSS animation, pauses on hover and for reduced motion). */
export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {items.map((s) => (
        <li key={s} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-extrabold italic tracking-[-0.04em]">{s}</span>
          <span className="text-[1.4rem]" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative z-10 -my-6 -rotate-2 overflow-hidden border-y-2 border-ink bg-lime py-4 text-ink" aria-label="Skills">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row()}
        {row(true)}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  );
}
