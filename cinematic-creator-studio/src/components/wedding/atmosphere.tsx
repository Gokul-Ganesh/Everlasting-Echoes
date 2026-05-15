import { useEffect, useState } from 'react';

// Floating temple atmosphere — drifting diyas, golden embers and marigold motes
// (matches the hero temple scene rather than abstract petals)
type FloatKind = 'diya' | 'ember' | 'marigold';

const Glyph = ({ kind, size }: { kind: FloatKind; size: number }) => {
  if (kind === 'diya') {
    return (
      <svg width={size} height={size * 1.1} viewBox="0 0 30 33">
        {/* flame glow */}
        <ellipse cx="15" cy="8" rx="6" ry="9" fill="hsl(38 100% 60% / 0.45)" style={{ filter: 'blur(3px)' }} />
        {/* flame */}
        <path d="M15 3 Q11 9 12 14 Q15 11 15 18 Q18 11 18 14 Q19 9 15 3 Z" fill="hsl(45 100% 75%)" />
        <path d="M15 6 Q13 10 14 14 Q15 12 15 16 Q16 12 16 14 Q17 10 15 6 Z" fill="hsl(50 100% 88%)" />
        {/* lamp body */}
        <path d="M5 20 Q15 30 25 20 Q23 25 15 26 Q7 25 5 20 Z" fill="hsl(38 70% 42%)" stroke="hsl(45 90% 70%)" strokeWidth="0.6" />
        <ellipse cx="15" cy="20" rx="10" ry="2" fill="hsl(28 80% 28%)" />
      </svg>
    );
  }
  if (kind === 'ember') {
    return (
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: 'radial-gradient(circle, hsl(45 100% 75%) 0%, hsl(38 100% 55% / 0.7) 50%, transparent 80%)',
        boxShadow: '0 0 12px hsl(38 100% 60% / 0.9)',
      }} />
    );
  }
  // marigold mote
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * 45 * Math.PI) / 180;
        return <ellipse key={i} cx={12 + Math.cos(a) * 6} cy={12 + Math.sin(a) * 6} rx="4" ry="2.5"
          fill="hsl(28 95% 55%)" transform={`rotate(${i * 45} ${12 + Math.cos(a) * 6} ${12 + Math.sin(a) * 6})`} />;
      })}
      <circle cx="12" cy="12" r="3" fill="hsl(15 85% 40%)" />
    </svg>
  );
};

export const FloatingPetals = ({ count = 18 }: { count?: number }) => {
  const [items] = useState(() =>
    Array.from({ length: count }, (_, i) => {
      const r = Math.random();
      const kind: FloatKind = r < 0.25 ? 'diya' : r < 0.65 ? 'ember' : 'marigold';
      return {
        id: i,
        left: Math.random() * 100,
        duration: 16 + Math.random() * 18,
        delay: Math.random() * -22,
        size: kind === 'diya' ? 18 + Math.random() * 14 : kind === 'ember' ? 4 + Math.random() * 5 : 10 + Math.random() * 10,
        opacity: 0.55 + Math.random() * 0.4,
        kind,
      };
    })
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-20">
      {items.map((p) => (
        <div
          key={p.id}
          className="absolute animate-petal"
          style={{
            left: `${p.left}%`,
            top: '-8vh',
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            filter: p.kind === 'ember' ? 'none' : 'drop-shadow(0 3px 5px rgba(0,0,0,0.45))',
          }}
        >
          <Glyph kind={p.kind} size={p.size} />
        </div>
      ))}
    </div>
  );
};

export const useScrollY = () => {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return y;
};

export const useInView = (threshold = 0.25) => {
  const [ref, setRef] = useState<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setInView(true),
      { threshold }
    );
    obs.observe(ref);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return [setRef, inView] as const;
};
