import elephant from '@/assets/elephant-blessing.jpg';
import { useEffect, useRef, useState } from 'react';
import { useInView } from './atmosphere';

// Realistic SVG flower (marigold or jasmine)
const FlowerSVG = ({ kind, size }: { kind: 'marigold' | 'jasmine'; size: number }) => {
  if (kind === 'marigold') {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" style={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.4))' }}>
        <defs>
          <radialGradient id={`mg-${size}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="hsl(45 100% 70%)" />
            <stop offset="55%" stopColor="hsl(28 95% 52%)" />
            <stop offset="100%" stopColor="hsl(15 85% 38%)" />
          </radialGradient>
        </defs>
        {/* layered petals */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const cx = 20 + Math.cos(a) * 11;
          const cy = 20 + Math.sin(a) * 11;
          return <ellipse key={i} cx={cx} cy={cy} rx="6" ry="4" fill={`url(#mg-${size})`} transform={`rotate(${i * 30} ${cx} ${cy})`} opacity="0.95" />;
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * 45 * Math.PI) / 180 + 0.3;
          const cx = 20 + Math.cos(a) * 6;
          const cy = 20 + Math.sin(a) * 6;
          return <ellipse key={`b${i}`} cx={cx} cy={cy} rx="5" ry="3.5" fill={`url(#mg-${size})`} transform={`rotate(${i * 45} ${cx} ${cy})`} />;
        })}
        <circle cx="20" cy="20" r="4" fill="hsl(20 90% 38%)" />
        <circle cx="20" cy="20" r="2" fill="hsl(35 95% 60%)" />
      </svg>
    );
  }
  // jasmine — 5 white petals
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{ filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.3))' }}>
      <defs>
        <radialGradient id={`js-${size}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="hsl(50 50% 100%)" />
          <stop offset="70%" stopColor="hsl(45 30% 94%)" />
          <stop offset="100%" stopColor="hsl(38 25% 78%)" />
        </radialGradient>
      </defs>
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i * 72 * Math.PI) / 180;
        const cx = 20 + Math.cos(a - Math.PI / 2) * 9;
        const cy = 20 + Math.sin(a - Math.PI / 2) * 9;
        return (
          <ellipse key={i} cx={cx} cy={cy} rx="7" ry="4.5" fill={`url(#js-${size})`}
            transform={`rotate(${i * 72} ${cx} ${cy})`} />
        );
      })}
      <circle cx="20" cy="20" r="2.5" fill="hsl(48 90% 68%)" />
      <circle cx="20" cy="20" r="1" fill="hsl(28 80% 45%)" />
    </svg>
  );
};

const FlowerShower = ({ progress }: { progress: number }) => {
  const [flowers] = useState(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      startX: 48 + (Math.random() - 0.5) * 18,
      threshold: i / 50,
      driftX: (Math.random() - 0.5) * 22,
      fallDistance: 55 + Math.random() * 35,
      size: 16 + Math.random() * 18,
      rotate: Math.random() * 720,
      kind: (Math.random() > 0.55 ? 'marigold' : 'jasmine') as 'marigold' | 'jasmine',
      delay: Math.random() * 0.3,
      sway: 4 + Math.random() * 6,
    })),
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {flowers.map((f) => {
        const local = Math.max(0, Math.min(1, (progress - f.threshold) / 0.35));
        const eased = local * local * (3 - 2 * local);
        const y = eased * f.fallDistance;
        const x = eased * f.driftX + Math.sin(eased * Math.PI * 2) * f.sway * 0.3;
        const rot = eased * f.rotate;
        const opacity = local <= 0 ? 0 : local < 0.85 ? 1 : 1 - (local - 0.85) / 0.15;

        return (
          <div
            key={f.id}
            className="absolute"
            style={{
              left: `${f.startX}vw`,
              top: '18vh',
              transform: `translate3d(${x}vw, ${y}vh, 0) rotate(${rot}deg)`,
              opacity,
              transition: `transform 0.15s linear, opacity 0.3s linear`,
              transitionDelay: `${f.delay}s`,
            }}
          >
            <FlowerSVG kind={f.kind} size={f.size} />
          </div>
        );
      })}
    </div>
  );
};

export const SaveTheDateScene = () => {
  const [ref, inView] = useInView(0.2);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const scrolled = vh - rect.top;
      const p = Math.max(0, Math.min(1, scrolled / total));
      setProgress(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={(el) => {
        ref(el);
        sectionRef.current = el;
      }}
      className="relative h-[100vh] w-full overflow-hidden bg-[hsl(var(--maroon-deep))]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={elephant}
          alt="Temple elephant blessing the bride and groom with a shower of flowers"
          className={`h-full w-full object-cover ${inView ? 'animate-ken-burns' : 'opacity-0'}`}
          style={{ transform: `scale(${1.05 + progress * 0.06})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--maroon-deep)/0.85)] via-transparent to-[hsl(var(--maroon-deep)/0.35)]" />
        <div className="absolute inset-0 painterly-overlay" />
      </div>

      <div className={`absolute top-[8%] left-1/2 -translate-x-1/2 z-30 text-center ${inView ? 'animate-reveal-up' : 'opacity-0'}`}>
        <p className="font-display text-xs sm:text-sm tracking-[0.5em] text-[hsl(var(--gold-light))]">
          ─  A SACRED BLESSING  ─
        </p>
        <p className="mt-3 font-serif italic text-[hsl(var(--jasmine))]/90 text-base sm:text-lg">
          The temple gajah showers petals upon their union
        </p>
      </div>

      <div
        className="absolute bottom-[10%] left-1/2 -translate-x-1/2 z-30"
        style={{
          opacity: Math.min(1, progress * 2),
          transform: `translate(-50%, ${(1 - Math.min(1, progress * 2)) * 30}px) scale(${0.85 + Math.min(1, progress * 2) * 0.15})`,
          transition: 'opacity 0.3s linear',
        }}
      >
        <div className="relative bg-[hsl(var(--jasmine))] px-10 py-4 ornate-border shadow-[var(--shadow-deep)]">
          <p className="font-display text-[hsl(var(--maroon-deep))] text-2xl sm:text-4xl tracking-[0.25em]">
            SAVE THE DATE
          </p>
          <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[hsl(var(--gold))] border-2 border-[hsl(var(--maroon-deep))]" />
          <span className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[hsl(var(--gold))] border-2 border-[hsl(var(--maroon-deep))]" />
        </div>
        <p className="mt-4 text-center font-display text-[hsl(var(--gold-light))] tracking-[0.4em] text-sm">
          18 · DEC · 2026
        </p>
      </div>
    </section>
  );
};
