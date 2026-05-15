import { useEffect, useRef } from "react";

interface SceneBackgroundProps {
  src: string;
  alt?: string;
  /** Tailwind classes for the overlay tint, e.g. "bg-gradient-to-b from-emerald-deep/80 to-night/85" */
  overlayClass?: string;
  /** Parallax strength in px per scroll-px. Default 0.25 */
  speed?: number;
  /** Maximum extra zoom as you scroll past the section (e.g. 0.15 = up to 1.15x) */
  zoom?: number;
  /** Subtle 3D rotate amount in degrees applied via scroll progress */
  tilt?: number;
  children?: React.ReactNode;
}

/**
 * Cinematic scroll-driven background:
 * - parallax translateY
 * - subtle zoom-in based on section scroll progress
 * - optional 3D tilt (rotateX) for depth
 * Each section uses its own scene image to tell a story without repetition.
 */
const SceneBackground = ({
  src,
  alt = "",
  overlayClass = "bg-gradient-to-b from-night/60 via-night/40 to-night/70",
  speed = 0.25,
  zoom = 0.12,
  tilt = 4,
  children,
}: SceneBackgroundProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const sec = sectionRef.current;
      const img = imgRef.current;
      if (!sec || !img) return;

      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when section enters from below, 1 when it leaves above
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));

      const translate = (progress - 0.5) * speed * rect.height;
      const scale = 1 + zoom * progress;
      const rotate = (progress - 0.5) * tilt; // degrees

      img.style.transform = `translate3d(0, ${translate.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateX(${rotate.toFixed(2)}deg)`;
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
  }, [speed, zoom, tilt]);

  return (
    <div ref={sectionRef} className="absolute inset-0 overflow-hidden pointer-events-none" style={{ perspective: "1200px" }}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        aria-hidden={!alt}
        className="absolute inset-0 h-[120%] w-full object-cover will-change-transform -top-[10%]"
        loading="lazy"
        width={1920}
        height={1080}
      />
      <div className={`absolute inset-0 ${overlayClass}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.45)_100%)]" />
      {children}
    </div>
  );
};

export default SceneBackground;
