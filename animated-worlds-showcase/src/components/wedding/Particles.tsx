import { memo } from "react";

type Kind = "petal" | "heather" | "ember" | "rose" | "snow" | "spark" | "steam";

const COLORS: Record<Kind, string> = {
  petal: "hsl(var(--rose))",
  heather: "hsl(290 45% 60%)",
  ember: "hsl(var(--candle))",
  rose: "hsl(348 65% 65%)",
  snow: "hsl(var(--mist))",
  spark: "hsl(var(--gold-bright))",
  steam: "hsl(220 15% 90%)",
};

interface Props { kind?: Kind; count?: number; }

const Particles = memo(({ kind = "petal", count = 28 }: Props) => {
  const color = COLORS[kind];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const left = Math.random() * 100;
        const size = 4 + Math.random() * 8;
        const duration = 12 + Math.random() * 14;
        const delay = -Math.random() * duration;
        const opacity = 0.4 + Math.random() * 0.5;
        const isCircle = kind === "ember" || kind === "spark" || kind === "steam";
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: `${left}%`,
              bottom: `-10vh`,
              width: size,
              height: size * (isCircle ? 1 : 1.4),
              background: color,
              borderRadius: isCircle ? "50%" : "50% 0 50% 0",
              opacity,
              filter: kind === "spark" || kind === "ember" ? `blur(0.5px) drop-shadow(0 0 6px ${color})` : "blur(0.3px)",
              animation: `float-up ${duration}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
});

export default Particles;
