import { useEffect, useState } from "react";

interface Props {
  targetDate: Date;
}

export const Countdown = ({ targetDate }: Props) => {
  const calc = () => {
    const diff = targetDate.getTime() - Date.now();
    const safe = Math.max(0, diff);
    return {
      d: Math.floor(safe / 86400000),
      h: Math.floor((safe / 3600000) % 24),
      m: Math.floor((safe / 60000) % 60),
      s: Math.floor((safe / 1000) % 60),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const i = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(i);
  }, []);

  const items = [
    { v: t.d, l: "Days" },
    { v: t.h, l: "Hours" },
    { v: t.m, l: "Minutes" },
    { v: t.s, l: "Seconds" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-8">
      {items.map((it) => (
        <div key={it.l} className="text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gold/20 blur-xl rounded-full" />
            <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full border-2 border-gold flex items-center justify-center bg-paper/80 backdrop-blur-sm shadow-[var(--shadow-paper)]">
              <span className="font-display text-3xl md:text-5xl text-gold-gradient font-bold">
                {String(it.v).padStart(2, "0")}
              </span>
            </div>
          </div>
          <p className="mt-2 font-deco text-xs md:text-sm text-ink-soft uppercase">{it.l}</p>
        </div>
      ))}
    </div>
  );
};
