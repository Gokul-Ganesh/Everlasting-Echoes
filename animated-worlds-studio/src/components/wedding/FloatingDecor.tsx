import { Star } from "./Star";
export const FloatingDecor = () => (
  <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
    {/* gold stars */}
    {Array.from({ length: 18 }).map((_, i) => {
      const top = (i * 53) % 100;
      const left = (i * 37) % 100;
      const size = 10 + (i % 4) * 5;
      const delay = (i * 0.4) % 3;
      return (
        <span
          key={i}
          className="absolute text-gold glimmer"
          style={{ top: `${top}%`, left: `${left}%`, animationDelay: `${delay}s` }}
        >
          <Star size={size} className="text-[hsl(var(--gold))]" />
        </span>
      );
    })}
  </div>
);
