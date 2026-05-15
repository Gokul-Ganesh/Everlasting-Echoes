import { useEffect, useState } from "react";

const TARGET = new Date("2026-09-19T16:00:00+02:00").getTime();

const pad = (n: number) => String(n).padStart(2, "0");

const Countdown = () => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, TARGET - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  const items = [
    { label: "Days", value: days },
    { label: "Hours", value: pad(hours) },
    { label: "Minutes", value: pad(mins) },
    { label: "Seconds", value: pad(secs) },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
      {items.map((it) => (
        <div key={it.label} className="flex flex-col items-center min-w-[72px] sm:min-w-[110px]">
          <span className="font-display text-5xl sm:text-7xl gold-shimmer leading-none tabular-nums">
            {it.value}
          </span>
          <span className="font-sans-elegant text-[10px] sm:text-xs text-foreground/70 mt-2">
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Countdown;
