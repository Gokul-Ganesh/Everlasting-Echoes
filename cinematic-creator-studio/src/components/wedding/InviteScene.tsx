import { useEffect, useRef, useState } from 'react';
import { useInView } from './atmosphere';
import courtyard from '@/assets/temple-courtyard.jpg';

// Painterly temple courtyard backdrop + drifting palanquin (themed equivalent of the moving car)
const TempleBackdrop = ({ progress }: { progress: number }) => (
  <div className="absolute inset-0 overflow-hidden">
    {/* 4K painterly temple courtyard, slow ken-burns to match scenes 1 & 2 */}
    <img
      src={courtyard}
      alt="Painterly South Indian temple courtyard at golden hour"
      loading="lazy"
      width={1920}
      height={1280}
      className="absolute inset-0 h-full w-full object-cover animate-ken-burns"
      style={{ transform: `scale(${1.05 + progress * 0.06})`, willChange: 'transform' }}
    />

    {/* warm cinematic wash + vignette to blend with maroon/gold theme */}
    <div className="absolute inset-0" style={{
      background:
        'radial-gradient(ellipse at 50% 35%, hsl(15 80% 45% / 0.25) 0%, hsl(0 65% 18% / 0.55) 60%, hsl(0 70% 10% / 0.85) 100%)',
    }} />
    <div className="absolute inset-0 painterly-overlay" />

    {/* drifting incense smoke layers */}
    <div className="absolute inset-0 animate-drift opacity-70" style={{
      background:
        'radial-gradient(ellipse at 20% 80%, hsl(38 60% 50% / 0.18), transparent 50%), radial-gradient(ellipse at 80% 70%, hsl(0 60% 40% / 0.22), transparent 55%)',
    }} />

    {/* slow floating embers */}
    {Array.from({ length: 16 }).map((_, i) => (
      <div
        key={i}
        className="absolute rounded-full animate-sparkle"
        style={{
          left: `${(i * 7 + 5) % 100}%`,
          top: `${20 + ((i * 13) % 60)}%`,
          width: 3 + (i % 3),
          height: 3 + (i % 3),
          background: 'hsl(38 100% 70%)',
          boxShadow: '0 0 10px hsl(38 100% 60% / 0.9)',
          animationDelay: `${i * -0.7}s`,
          animationDuration: `${3 + (i % 4)}s`,
        }}
      />
    ))}
  </div>
);

const PalanquinSVG = () => (
  <svg width="180" height="120" viewBox="0 0 180 120" className="animate-sway" style={{ filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.6))' }}>
    <defs>
      <linearGradient id="palGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="hsl(45 90% 75%)" />
        <stop offset="100%" stopColor="hsl(38 70% 42%)" />
      </linearGradient>
      <linearGradient id="palMaroon" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="hsl(0 70% 35%)" />
        <stop offset="100%" stopColor="hsl(0 70% 18%)" />
      </linearGradient>
    </defs>
    {/* carrying poles */}
    <rect x="5" y="55" width="170" height="4" rx="2" fill="url(#palGold)" />
    {/* canopy */}
    <path d="M 30 55 Q 90 20 150 55 L 150 60 L 30 60 Z" fill="url(#palMaroon)" stroke="url(#palGold)" strokeWidth="1.5" />
    <path d="M 90 22 L 90 10" stroke="url(#palGold)" strokeWidth="1.5" />
    <circle cx="90" cy="8" r="3" fill="url(#palGold)" />
    {/* curtained body */}
    <rect x="40" y="60" width="100" height="40" fill="url(#palMaroon)" stroke="url(#palGold)" strokeWidth="1" />
    {/* gold trim */}
    <line x1="40" y1="68" x2="140" y2="68" stroke="url(#palGold)" strokeWidth="0.8" />
    <line x1="40" y1="92" x2="140" y2="92" stroke="url(#palGold)" strokeWidth="0.8" />
    {/* tassels */}
    {[50, 70, 90, 110, 130].map((x) => (
      <g key={x}>
        <line x1={x} y1="100" x2={x} y2="108" stroke="url(#palGold)" strokeWidth="0.8" />
        <circle cx={x} cy="110" r="2" fill="url(#palGold)" />
      </g>
    ))}
    {/* pole-end finials */}
    <circle cx="5" cy="57" r="4" fill="url(#palGold)" />
    <circle cx="175" cy="57" r="4" fill="url(#palGold)" />
  </svg>
);

export const InviteScene = () => {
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
      setProgress(Math.max(0, Math.min(1, scrolled / total)));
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
      className="relative min-h-[100vh] w-full overflow-hidden bg-kolam"
      style={{ backgroundColor: 'hsl(var(--maroon))' }}
    >
      <TempleBackdrop progress={progress} />
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--maroon-deep)/0.35)] via-[hsl(var(--maroon-deep)/0.5)] to-[hsl(var(--maroon-deep)/0.75)]" />

      {/* Ornate corners */}
      <CornerOrnament className="top-8 left-8" />
      <CornerOrnament className="top-8 right-8 rotate-90" />
      <CornerOrnament className="bottom-8 left-8 -rotate-90" />
      <CornerOrnament className="bottom-8 right-8 rotate-180" />

      <div className="relative z-20 flex flex-col items-center justify-center min-h-[100vh] px-6 py-24 text-center">
        <p className={`font-display text-xs tracking-[0.5em] text-[hsl(var(--gold-light)/0.8)] mb-6 ${inView ? 'animate-reveal-up' : 'opacity-0'}`}>
          ✦   ✦   ✦
        </p>

        <h2 className={`font-serif italic text-gold-leaf text-[clamp(4rem,11vw,8rem)] leading-none ${inView ? 'animate-shimmer animate-reveal-up' : 'opacity-0'}`}>
          Invite
        </h2>

        <p className={`mt-10 font-serif text-[hsl(var(--jasmine))] text-lg sm:text-xl tracking-wide max-w-xl ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          With hearts full of joy and the divine blessings of our families,<br/>
          we request the honour of your presence at the wedding ceremony of
        </p>

        <div className="mt-16 flex flex-col items-center gap-4">
          <h3 className={`font-serif italic text-gold-leaf text-[clamp(3rem,9vw,7rem)] leading-none ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.7s' }}>
            Aarav
          </h3>
          <span className={`font-serif italic text-gold-leaf text-5xl sm:text-7xl ${inView ? 'animate-scale-slow' : 'opacity-0'}`} style={{ animationDelay: '1s' }}>
            &
          </span>
          <h3 className={`font-serif italic text-gold-leaf text-[clamp(3rem,9vw,7rem)] leading-none ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '1.2s' }}>
            Meera
          </h3>
        </div>

        <div className={`mt-16 flex flex-col items-center gap-2 ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '1.6s' }}>
          <span className="h-px w-32 bg-[hsl(var(--gold)/0.5)]" />
          <p className="font-tamil italic text-[hsl(var(--gold-light))] text-sm tracking-widest mt-3">
            விவாஹம் · Tirumaṇam
          </p>
          <span className="h-px w-32 bg-[hsl(var(--gold)/0.5)]" />
        </div>
      </div>
    </section>
  );
};

const CornerOrnament = ({ className = '' }: { className?: string }) => (
  <svg className={`absolute w-24 h-24 text-[hsl(var(--gold)/0.7)] z-10 ${className}`} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.8">
    <path d="M5 5 L40 5 M5 5 L5 40" />
    <path d="M5 5 Q25 10 30 25 T50 35" />
    <circle cx="5" cy="5" r="2" fill="currentColor" />
    <circle cx="20" cy="20" r="1.5" fill="currentColor" />
    <path d="M10 10 Q15 15 12 22 Q20 18 25 22" />
    <path d="M30 8 Q33 12 30 16 Q35 14 38 18" />
  </svg>
);
