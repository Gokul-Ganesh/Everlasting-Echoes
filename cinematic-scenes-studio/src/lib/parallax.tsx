import { useEffect, useState, useRef, ReactNode } from "react";

export const useScrollY = () => {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return y;
};

/** Returns a 0..1 progress value as the element passes through the viewport */
export const useSectionProgress = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when section just enters bottom, 1 when it leaves top
        const total = r.height + vh;
        const passed = vh - r.top;
        setP(Math.max(0, Math.min(1, passed / total)));
      });
    };
    window.addEventListener("scroll", calc, { passive: true });
    window.addEventListener("resize", calc);
    calc();
    return () => {
      window.removeEventListener("scroll", calc);
      window.removeEventListener("resize", calc);
    };
  }, []);
  return { ref, p };
};

interface ParallaxLayerProps {
  speed?: number;       // px translate per scroll progress (use negative to move up faster)
  progress: number;     // 0..1 from useSectionProgress
  children: ReactNode;
  className?: string;
  rotate?: number;      // total rotation degrees across progress
  scale?: [number, number]; // [from, to]
  opacity?: [number, number];
  xRange?: [number, number]; // horizontal translate in px
  style?: React.CSSProperties;
}

export const ParallaxLayer = ({
  speed = 0,
  progress,
  children,
  className = "",
  rotate = 0,
  scale,
  opacity,
  xRange,
  style,
}: ParallaxLayerProps) => {
  const y = -speed * progress;
  const r = rotate * progress;
  const s = scale ? scale[0] + (scale[1] - scale[0]) * progress : 1;
  const o = opacity ? opacity[0] + (opacity[1] - opacity[0]) * progress : 1;
  const x = xRange ? xRange[0] + (xRange[1] - xRange[0]) * progress : 0;
  return (
    <div
      className={`will-change-transform ${className}`}
      style={{
        transform: `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${s})`,
        opacity: o,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
