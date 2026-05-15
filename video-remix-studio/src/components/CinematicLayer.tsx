import { useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import drape from "@/assets/drape-gold.png";

interface CinematicLayerProps {
  /** Show a hanging silk drape at the top — adds theatrical framing */
  drapeTop?: boolean;
  /** Sun/window light beam from a corner */
  lightBeam?: "top-left" | "top-right" | "bottom" | "none";
  /** Floating warm dust motes count multiplier (1 = default) */
  motes?: number;
  /** Shows soft amber bokeh orbs that drift slowly */
  bokeh?: boolean;
}

/**
 * Reusable cinematic foreground layer for any section.
 * - Parallax drape sways gently with scroll
 * - Light beam mimics golden-hour sun shaft
 * - Warm dust motes float (count auto-reduced on mobile)
 * - Honors prefers-reduced-motion
 */
const CinematicLayer = ({
  drapeTop = false,
  lightBeam = "top-left",
  motes = 1,
  bokeh = false,
}: CinematicLayerProps) => {
  const isMobile = useIsMobile();
  const drapeRef = useRef<HTMLImageElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const moteCount = Math.round((isMobile ? 8 : 18) * motes);
  const bokehCount = isMobile ? 3 : 6;

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const sway = Math.sin(progress * Math.PI * 2) * 6;
      if (drapeRef.current) {
        drapeRef.current.style.transform = `translate3d(${sway}px, ${progress * -10}px, 0) rotate(${sway * 0.15}deg)`;
      }
      if (beamRef.current) {
        beamRef.current.style.opacity = String(0.35 + progress * 0.35);
        beamRef.current.style.transform = `translate3d(0, ${progress * -20}px, 0)`;
      }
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
  }, [reduced]);

  const beamGradient = (() => {
    switch (lightBeam) {
      case "top-right":
        return "radial-gradient(ellipse at 85% 0%, hsl(38 95% 70% / 0.55) 0%, hsl(28 90% 55% / 0.18) 30%, transparent 65%)";
      case "bottom":
        return "radial-gradient(ellipse at 50% 100%, hsl(35 90% 60% / 0.4) 0%, transparent 60%)";
      case "none":
        return "none";
      default:
        return "radial-gradient(ellipse at 15% 0%, hsl(38 95% 72% / 0.55) 0%, hsl(28 90% 55% / 0.18) 30%, transparent 65%)";
    }
  })();

  return (
    <div ref={sectionRef} aria-hidden className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
      {/* Sun/window light beam */}
      {lightBeam !== "none" && (
        <div
          ref={beamRef}
          className="absolute inset-0 mix-blend-screen will-change-transform"
          style={{ background: beamGradient }}
        />
      )}

      {/* Hanging silk drape — top theatrical frame */}
      {drapeTop && (
        <img
          ref={drapeRef}
          src={drape}
          alt=""
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-[140%] max-w-none opacity-80 will-change-transform select-none"
          style={{ height: isMobile ? 140 : 220, objectFit: "cover", objectPosition: "top" }}
          loading="lazy"
        />
      )}

      {/* Warm bokeh orbs */}
      {bokeh && !reduced && Array.from({ length: bokehCount }).map((_, i) => (
        <span
          key={`bk-${i}`}
          className="absolute rounded-full animate-float-slow"
          style={{
            top: `${15 + Math.random() * 65}%`,
            left: `${Math.random() * 100}%`,
            width: `${(isMobile ? 90 : 140) + Math.random() * 100}px`,
            height: `${(isMobile ? 90 : 140) + Math.random() * 100}px`,
            background: `radial-gradient(circle, hsl(${i % 2 ? 38 : 28} 90% 65% / 0.35) 0%, transparent 65%)`,
            filter: `blur(${isMobile ? 20 : 32}px)`,
            animationDelay: `${i * 0.8}s`,
            animationDuration: `${7 + Math.random() * 4}s`,
            mixBlendMode: "screen",
          }}
        />
      ))}

      {/* Floating warm dust motes */}
      {!reduced && Array.from({ length: moteCount }).map((_, i) => {
        const size = 2 + Math.random() * (isMobile ? 3 : 5);
        const dur = 12 + Math.random() * 16;
        return (
          <span
            key={`mote-${i}`}
            className="absolute rounded-full"
            style={{
              top: `-5%`,
              left: `${Math.random() * 100}%`,
              width: size,
              height: size,
              background: `hsl(${40 + Math.random() * 10} 100% ${75 + Math.random() * 15}% / 0.85)`,
              boxShadow: `0 0 ${4 + size * 2}px hsl(40 100% 70% / 0.7)`,
              animation: `mote-drift ${dur}s linear ${Math.random() * dur}s infinite`,
              ["--drift" as never]: `${(Math.random() - 0.5) * 80}px`,
            }}
          />
        );
      })}
    </div>
  );
};

export default CinematicLayer;
