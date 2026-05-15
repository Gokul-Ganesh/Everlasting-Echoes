import blessingScene from '@/assets/divine-blessing-scene.jpg';
import { useInView } from './atmosphere';
import { useState } from 'react';

// Single composed cinematic shot — the couple are part of the scene itself
// (kneeling before Shiva & Parvathi). No overlay portrait. Movie-style camera
// with depth-of-field and rich atmospheric layers (incense smoke, embers,
// drifting marigold petals, lamp flicker, dust motes).
export const PortraitScene = () => {
  const [ref, inView] = useInView(0.25);

  const [petals] = useState(() =>
    Array.from({ length: 26 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * -14,
      duration: 14 + Math.random() * 12,
      size: 4 + Math.random() * 8,
      hue: [28, 350, 45, 15][Math.floor(Math.random() * 4)],
    })),
  );

  const [embers] = useState(() =>
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      bottom: Math.random() * 60,
      delay: Math.random() * -8,
      duration: 4 + Math.random() * 6,
      size: 2 + Math.random() * 3,
    })),
  );

  const [smokeColumns] = useState(() =>
    Array.from({ length: 4 }, (_, i) => ({
      id: i,
      left: 20 + i * 20 + (Math.random() * 8 - 4),
      delay: i * -3,
      duration: 14 + Math.random() * 6,
    })),
  );

  const [dust] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * -6,
      duration: 3 + Math.random() * 5,
      size: 1 + Math.random() * 2,
    })),
  );

  return (
    <section
      ref={ref}
      className="relative min-h-[100vh] w-full overflow-hidden flex items-end justify-center bg-black"
    >
      {/* === CINEMATIC CAMERA RIG === */}
      <div className="absolute inset-0 animate-cam-tilt will-change-transform">
        <div className="absolute inset-0 animate-cam-push will-change-transform">
          {/* Out-of-focus background plate */}
          <img
            src={blessingScene}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 h-[110%] w-[110%] -top-[5%] -left-[5%] object-cover"
            style={{ filter: 'blur(14px) brightness(0.85) saturate(1.05)' }}
          />

          {/* Sharp plate revealed only through DoF mask (deities + couple in focus) */}
          <img
            src={blessingScene}
            alt="Lord Shiva and Goddess Parvathi blessing the kneeling bride and groom inside Madurai Meenakshi temple sanctum"
            loading="lazy"
            width={1920}
            height={1088}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 58% 70% at 50% 55%, #000 40%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 85%)',
              maskImage:
                'radial-gradient(ellipse 58% 70% at 50% 55%, #000 40%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 85%)',
            }}
          />
        </div>
      </div>

      {/* Warm temple lamp glow + vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, hsl(38 100% 60% / 0.18) 0%, transparent 45%), radial-gradient(ellipse at 18% 70%, hsl(35 100% 55% / 0.22) 0%, transparent 30%), radial-gradient(ellipse at 82% 70%, hsl(35 100% 55% / 0.22) 0%, transparent 30%), radial-gradient(ellipse at center, transparent 45%, hsl(0 65% 8% / 0.78) 100%), linear-gradient(180deg, hsl(0 60% 10% / 0.35) 0%, transparent 30%, transparent 60%, hsl(0 65% 8% / 0.7) 100%)',
        }}
      />

      {/* Lamp flicker overlay — pulses warm light on the deities */}
      <div
        className="absolute inset-0 pointer-events-none animate-flicker mix-blend-overlay"
        style={{
          background:
            'radial-gradient(ellipse 25% 35% at 50% 45%, hsl(45 100% 70% / 0.35) 0%, transparent 70%)',
        }}
      />

      {/* Rising incense smoke columns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {smokeColumns.map((s) => (
          <div
            key={s.id}
            className="absolute bottom-0 animate-petal-fall"
            style={{
              left: `${s.left}%`,
              width: '120px',
              height: '60vh',
              background:
                'radial-gradient(ellipse at center bottom, hsl(40 30% 85% / 0.35) 0%, hsl(40 20% 80% / 0.15) 40%, transparent 75%)',
              filter: 'blur(14px)',
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              animationDirection: 'reverse',
              transform: 'translateY(40vh)',
            }}
          />
        ))}
      </div>

      {/* Floating embers from oil lamps */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {embers.map((e) => (
          <div
            key={e.id}
            className="absolute rounded-full animate-sparkle"
            style={{
              left: `${e.left}%`,
              bottom: `${e.bottom}%`,
              width: e.size,
              height: e.size,
              background: 'radial-gradient(circle, hsl(45 100% 75%) 0%, hsl(35 100% 55% / 0.6) 60%, transparent 100%)',
              boxShadow: '0 0 8px hsl(38 100% 60% / 0.9)',
              animationDelay: `${e.delay}s`,
              animationDuration: `${e.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Drifting marigold & rose petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {petals.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full animate-petal-fall"
            style={{
              left: `${p.left}%`,
              top: '-5%',
              width: p.size,
              height: p.size * 0.6,
              background: `radial-gradient(ellipse at center, hsl(${p.hue} 90% 65%), hsl(${p.hue} 80% 45%))`,
              boxShadow: `0 0 4px hsl(${p.hue} 90% 50% / 0.5)`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Atmospheric dust motes catching the light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {dust.map((d) => (
          <div
            key={d.id}
            className="absolute rounded-full animate-sparkle"
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size,
              height: d.size,
              background: 'hsl(45 100% 85% / 0.6)',
              animationDelay: `${d.delay}s`,
              animationDuration: `${d.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Letterbox bars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[6vh] bg-black/95 z-20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[6vh] bg-black/95 z-20" />

      {/* Title overlay — bottom aligned, doesn't cover deities or couple */}
      <div className="relative z-30 w-full pb-[10vh] px-6 flex flex-col items-center text-center">
        <p
          className={`font-display text-[10px] sm:text-xs tracking-[0.5em] text-[hsl(var(--gold-light))] mb-4 ${inView ? 'animate-reveal-up' : 'opacity-0'}`}
        >
          ─  THIRUKALYANAM · DIVINE BLESSING  ─
        </p>
        <h2
          className={`font-serif italic text-gold-leaf text-4xl sm:text-5xl ${inView ? 'animate-reveal-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.4s' }}
        >
          "<span className="text-[hsl(var(--jasmine))]">Anbe Sivam</span>"
        </h2>
        <p
          className={`mt-3 font-serif text-[hsl(var(--jasmine))]/90 text-base sm:text-lg max-w-md italic ${inView ? 'animate-reveal-up' : 'opacity-0'}`}
          style={{ animationDelay: '0.7s' }}
        >
          As Meenakshi & Sundareswarar were united at Madurai,<br />
          may the divine hands bless our journey.
        </p>
      </div>
    </section>
  );
};
