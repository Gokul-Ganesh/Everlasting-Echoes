import { useEffect, useState } from 'react';
import night from '@/assets/night-temple.jpg';
import { useInView, useScrollY } from './atmosphere';

const TARGET = new Date('2026-12-18T07:30:00').getTime();

export const CountdownScene = () => {
  const [ref, inView] = useInView(0.2);
  const y = useScrollY();
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, TARGET - Date.now());
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-[100vh] w-full overflow-hidden bg-[hsl(var(--night-blue-deep))]"
    >
      <div className="absolute inset-0">
        <img
          src={night}
          alt="Night temple"
          className="h-full w-full object-cover animate-ken-burns"
          style={{ transform: `translate3d(0, ${y * 0.15}px, 0)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--night-blue-deep)/0.4)] via-transparent to-[hsl(var(--night-blue-deep)/0.85)]" />
      </div>

      {/* Lamp glow particles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-flicker z-10"
          style={{
            left: `${5 + i * 6.5}%`,
            bottom: `${10 + (i % 3) * 4}%`,
            width: 12, height: 12,
            background: 'radial-gradient(circle, hsl(38 100% 70%) 0%, hsl(38 100% 50% / 0.4) 50%, transparent 80%)',
            boxShadow: 'var(--glow-lamp)',
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}

      <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 text-center">
        <p className={`font-display text-xs sm:text-sm tracking-[0.5em] text-[hsl(var(--gold-light))] mb-6 ${inView ? 'animate-reveal-up' : 'opacity-0'}`}>
          ─  THE COUNTDOWN BEGINS  ─
        </p>
        <h2 className={`font-serif italic text-gold-leaf text-[clamp(2.5rem,7vw,5rem)] mb-12 animate-shimmer ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          Until We Become One
        </h2>

        <div className={`grid grid-cols-4 gap-4 sm:gap-10 ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          {[
            { v: t.d, l: 'Days' },
            { v: t.h, l: 'Hours' },
            { v: t.m, l: 'Minutes' },
            { v: t.s, l: 'Seconds' },
          ].map((b) => (
            <div key={b.l} className="flex flex-col items-center">
              <div className="relative">
                <span className="font-serif text-gold-leaf text-[clamp(2.5rem,7vw,5.5rem)] tabular-nums leading-none">
                  {String(b.v).padStart(2, '0')}
                </span>
              </div>
              <span className="font-display text-[10px] sm:text-xs tracking-[0.4em] text-[hsl(var(--gold-light)/0.8)] mt-3">
                {b.l.toUpperCase()}
              </span>
            </div>
          ))}
        </div>

        <p className={`mt-14 font-tamil italic text-[hsl(var(--jasmine)/0.85)] text-base sm:text-lg ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.9s' }}>
          18 மார்கழி · Friday, December 18, 2026 · 7:30 AM
        </p>
      </div>
    </section>
  );
};
