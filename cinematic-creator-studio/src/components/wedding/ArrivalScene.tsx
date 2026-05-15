import mandap from '@/assets/mandap-arrival.jpg';
import { FloatingPetals, useInView, useScrollY } from './atmosphere';

export const ArrivalScene = () => {
  const [ref, inView] = useInView(0.2);
  const y = useScrollY();

  return (
    <section
      ref={ref}
      className="relative h-[100vh] w-full overflow-hidden bg-[hsl(var(--night-blue-deep))]"
    >
      <div className="absolute inset-0">
        <img
          src={mandap}
          alt="Wedding mandap arrival"
          className="h-full w-full object-cover animate-ken-burns"
          style={{ transform: `translate3d(0, ${(y - 4000) * 0.1}px, 0)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--maroon-deep)/0.85)] via-transparent to-[hsl(var(--night-blue-deep)/0.5)]" />
      </div>

      <FloatingPetals count={26} />

      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
        <p className={`font-display text-xs sm:text-sm tracking-[0.5em] text-[hsl(var(--gold-light))] mb-6 ${inView ? 'animate-reveal-up' : 'opacity-0'}`}>
          ✦   THE DOORS OPEN   ✦
        </p>

        <h2 className={`font-serif italic text-gold-leaf text-[clamp(3rem,10vw,7rem)] leading-[0.9] animate-shimmer ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          We await<br/>
          <span className="italic">your blessings.</span>
        </h2>

        <div className={`mt-14 flex items-center gap-5 ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.7s' }}>
          <span className="h-px w-20 bg-[hsl(var(--gold)/0.6)]" />
          <span className="font-display text-xs tracking-[0.4em] text-[hsl(var(--gold-light))]">
            R · S · V · P
          </span>
          <span className="h-px w-20 bg-[hsl(var(--gold)/0.6)]" />
        </div>

        <p className={`mt-10 font-tamil italic text-[hsl(var(--jasmine)/0.9)] text-lg ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.9s' }}>
          வாழ்க வளமுடன் · May love and prosperity bloom
        </p>

        <p className={`mt-16 font-display text-[10px] tracking-[0.5em] text-[hsl(var(--gold-light)/0.6)] ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '1.2s' }}>
          AARAV  ·  MEERA  ·  MMXXVI
        </p>
      </div>
    </section>
  );
};
