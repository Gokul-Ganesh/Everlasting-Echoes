import hero from '@/assets/hero-temple.jpg';
import jasmine from '@/assets/jasmine-strand.png';
import { FloatingPetals, useScrollY } from './atmosphere';

export const HeroScene = () => {
  const y = useScrollY();
  const parallax = Math.min(y * 0.4, 300);
  const opacity = Math.max(0, 1 - y / 600);
  const titleY = y * 0.2;

  return (
    <section className="relative h-[100vh] w-full overflow-hidden bg-[hsl(var(--maroon-deep))]">
      {/* Background painterly */}
      <div
        className="absolute inset-0 animate-ken-burns"
        style={{
          transform: `translate3d(0, ${parallax}px, 0)`,
          willChange: 'transform',
        }}
      >
        <img
          src={hero}
          alt="Painterly Meenakshi temple at sunset"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[hsl(var(--maroon-deep)/0.1)] to-[hsl(var(--maroon-deep)/0.85)]" />
        <div className="absolute inset-0 painterly-overlay" />
      </div>

      {/* Hanging jasmine strands */}
      <img
        src={jasmine}
        alt=""
        className="absolute -top-10 left-[8%] h-[55vh] w-auto opacity-90 animate-sway origin-top z-10"
        style={{ filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.4))' }}
      />
      <img
        src={jasmine}
        alt=""
        className="absolute -top-16 right-[10%] h-[65vh] w-auto opacity-95 animate-sway origin-top z-10"
        style={{ animationDelay: '1.5s', filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.4))' }}
      />

      <FloatingPetals count={22} />

      {/* Title */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-30"
        style={{ transform: `translate3d(0, ${titleY}px, 0)`, opacity }}
      >
        <p
          className="font-display text-xs sm:text-sm tracking-[0.5em] text-[hsl(var(--gold-light))] mb-6 animate-reveal-up"
          style={{ animationDelay: '0.3s' }}
        >
          ✦   WITH THE BLESSINGS OF THE DIVINE   ✦
        </p>

        <div className="flex flex-col items-center gap-3 sm:gap-5">
          <h1 className="font-serif italic text-gold-leaf animate-shimmer text-[clamp(3.5rem,12vw,9rem)] leading-[0.9] font-light animate-reveal-up" style={{ animationDelay: '0.6s' }}>
            Aarav
          </h1>

          <div className="flex items-center gap-4 animate-reveal-up" style={{ animationDelay: '1.0s' }}>
            <span className="h-px w-12 sm:w-20 bg-[hsl(var(--gold)/0.7)]" />
            <span className="font-display text-[hsl(var(--gold-light))] text-[clamp(0.7rem,1.4vw,1rem)] tracking-[0.55em]">
              W E D S
            </span>
            <span className="h-px w-12 sm:w-20 bg-[hsl(var(--gold)/0.7)]" />
          </div>

          <h1 className="font-serif italic text-gold-leaf animate-shimmer text-[clamp(3.5rem,12vw,9rem)] leading-[0.9] font-light animate-reveal-up" style={{ animationDelay: '1.4s' }}>
            Meera
          </h1>
        </div>

        <p
          className="font-tamil italic text-[hsl(var(--gold-light))] mt-10 text-base sm:text-lg tracking-wider animate-reveal-up"
          style={{ animationDelay: '2s' }}
        >
          ஆரவ் வெட்ஸ் மீரா
        </p>

        <div
          className="mt-12 flex items-center gap-4 animate-reveal-up"
          style={{ animationDelay: '2.4s' }}
        >
          <span className="h-px w-16 bg-[hsl(var(--gold)/0.6)]" />
          <span className="font-display text-xs tracking-[0.3em] text-[hsl(var(--gold-light))]">
            18 · DECEMBER · 2026
          </span>
          <span className="h-px w-16 bg-[hsl(var(--gold)/0.6)]" />
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 text-[hsl(var(--gold-light))] text-xs tracking-[0.4em] font-display animate-reveal-up" style={{ animationDelay: '3s' }}>
        <div className="flex flex-col items-center gap-3">
          <span>SCROLL</span>
          <span className="block h-12 w-px bg-gradient-to-b from-[hsl(var(--gold))] to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};
