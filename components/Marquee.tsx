import { services } from "@/lib/content";

function Star() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#2f64ee" aria-hidden>
      <path d="M12 0c.8 6.6 5.4 11.2 12 12-6.6.8-11.2 5.4-12 12-.8-6.6-5.4-11.2-12-12C6.6 11.2 11.2 6.6 12 0z" />
    </svg>
  );
}

export default function Marquee() {
  const items = Array.from({ length: 3 }, () => services.map((s) => s.name)).flat();
  const row = (
    <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden>
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-12 whitespace-nowrap">
          <span className="font-display text-2xl font-semibold text-[#e3e8f5]/85">{t}</span>
          <Star />
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-white/[0.06] py-6">
      <div className="animate-marquee flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
