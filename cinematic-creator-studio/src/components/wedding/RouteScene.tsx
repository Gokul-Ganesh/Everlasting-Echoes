import lamps from '@/assets/lamps-flowers.jpg';
import { useInView } from './atmosphere';

export const RouteScene = () => {
  const [ref, inView] = useInView(0.3);
  return (
    <section
      ref={ref}
      className="relative min-h-[100vh] w-full overflow-hidden flex items-center justify-center"
      style={{ background: 'hsl(var(--temple-green))' }}
    >
      <div className="absolute inset-0 opacity-30">
        <img src={lamps} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[hsl(var(--temple-green)/0.85)]" />
      </div>
      <div className="absolute inset-0 bg-kolam opacity-[0.08]" />

      <div className="relative z-10 text-center px-6 max-w-2xl">
        <p className={`font-display text-xs tracking-[0.5em] text-[hsl(var(--gold-light))] mb-6 ${inView ? 'animate-reveal-up' : 'opacity-0'}`}>
          ─  JOIN THE CELEBRATION  ─
        </p>
        <h2 className={`font-serif italic text-gold-leaf text-[clamp(3rem,9vw,6rem)] leading-none mb-4 animate-shimmer ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          See the Route
        </h2>
        <p className={`font-serif text-[hsl(var(--jasmine))] italic text-lg ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
          Sri Meenakshi Amman Temple,<br/>
          Madurai, Tamil Nadu
        </p>

        <a
          href="https://maps.google.com/?q=Meenakshi+Amman+Temple+Madurai"
          target="_blank" rel="noopener noreferrer"
          className={`group relative mt-12 inline-flex items-center justify-center w-32 h-32 ${inView ? 'animate-scale-slow' : 'opacity-0'}`}
          style={{ animationDelay: '0.8s' }}
        >
          <span className="absolute inset-0 rounded-full border border-[hsl(var(--gold))] animate-ping opacity-50" />
          <span className="absolute inset-2 rounded-full border border-[hsl(var(--gold)/0.6)]" />
          <span className="absolute inset-4 rounded-full border border-[hsl(var(--gold)/0.4)]" />
          <span className="absolute inset-0 rounded-full bg-[hsl(var(--gold)/0.1)] group-hover:bg-[hsl(var(--gold)/0.25)] transition-colors duration-500" />
          <svg className="w-8 h-8 text-[hsl(var(--gold-light))]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2 C8 2 5 5 5 9 c0 5 7 13 7 13 s7-8 7-13 c0-4-3-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
        </a>

        <p className={`mt-8 font-display text-xs tracking-[0.4em] text-[hsl(var(--gold-light)/0.8)] ${inView ? 'animate-reveal-up' : 'opacity-0'}`} style={{ animationDelay: '1.1s' }}>
          CLICK TO OPEN MAP
        </p>
      </div>
    </section>
  );
};
