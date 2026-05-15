import { useEffect, useRef } from "react";

interface Tilt3DProps {
  children: React.ReactNode;
  /** Max rotation in degrees, scaled by viewport scroll position */
  max?: number;
  className?: string;
}

/**
 * Wraps content with a subtle scroll-driven 3D rotation + lift.
 * Creates a sense of cards floating forward as they enter the viewport.
 */
const Tilt3D = ({ children, max = 8, className = "" }: Tilt3DProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = wrapRef.current;
      const node = inner.current;
      if (!el || !node) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2;
      // -1 (above) -> 0 (centered) -> 1 (below)
      const offset = Math.max(-1, Math.min(1, (center - vh / 2) / (vh / 2)));
      const rotateX = -offset * max;
      const translateY = offset * 18;
      const scale = 1 - Math.abs(offset) * 0.04;
      node.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(3)})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [max]);

  return (
    <div ref={wrapRef} className={className} style={{ perspective: "1000px" }}>
      <div ref={inner} className="will-change-transform transition-transform duration-75">
        {children}
      </div>
    </div>
  );
};

export default Tilt3D;
