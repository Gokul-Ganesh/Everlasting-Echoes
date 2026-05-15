import { useEffect, useMemo, useRef, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

/**
 * Adaptive floating particle layer.
 * Particles morph (color + shape) based on which story section is in view,
 * so the same drifting layer feels like part of each scene instead of a fixed overlay.
 *
 * Mobile: ~half the particles, smaller sizes, to keep scrolling smooth.
 * Reduced-motion: layer is hidden entirely.
 */

type Theme = "hero" | "invite" | "events" | "couple" | "details" | "countdown" | "footer";

const THEME_TO_INDEX: Record<Theme, number> = {
  hero: 0,
  invite: 1,
  events: 2,
  couple: 3,
  details: 4,
  countdown: 5,
  footer: 6,
};

// PARTICLES are generated per-mount inside the component, sized to device.


const renderParticle = (theme: Theme, idx: number) => {
  switch (theme) {
    case "hero":
    case "footer":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full animate-twinkle drop-shadow-[0_0_6px_rgba(255,200,80,0.6)]">
          <path d="M12 1l1.8 8.2L22 12l-8.2 1.8L12 22l-1.8-8.2L2 12l8.2-1.8z" fill="hsl(48 95% 78%)" />
        </svg>
      );
    case "invite":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full opacity-90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]">
          <path d="M12 2c4 4 7 8 7 12a7 7 0 1 1-14 0c0-4 3-8 7-12z" fill="hsl(345 70% 72%)" stroke="hsl(345 50% 48%)" strokeWidth="0.5" />
        </svg>
      );
    case "events":
      // diya ember — warm orange dot with glow
      return (
        <span
          className="block h-full w-full rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(35 95% 70%) 0%, hsl(20 85% 50%) 60%, transparent 75%)",
            filter: "drop-shadow(0 0 8px hsl(30 90% 55% / 0.7))",
          }}
        />
      );
    case "couple":
      // jasmine blossom — small white 5-petal
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full opacity-90 drop-shadow-[0_2px_3px_rgba(0,0,0,0.2)]">
          {Array.from({ length: 5 }).map((_, j) => (
            <ellipse key={j} cx="12" cy="7" rx="2.2" ry="3.6" fill="hsl(40 60% 96%)" transform={`rotate(${j * 72} 12 12)`} />
          ))}
          <circle cx="12" cy="12" r="1.6" fill="hsl(48 90% 65%)" />
        </svg>
      );
    case "details":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full opacity-90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]">
          {Array.from({ length: 8 }).map((_, j) => (
            <ellipse key={j} cx="12" cy="6" rx="2.5" ry="4.5" fill="hsl(38 88% 60%)" transform={`rotate(${j * 45} 12 12)`} />
          ))}
          <circle cx="12" cy="12" r="2.5" fill="hsl(28 75% 45%)" />
        </svg>
      );
    case "countdown":
      // firefly — soft warm glow with pulse
      return (
        <span
          className="block h-full w-full rounded-full animate-twinkle"
          style={{
            background: "radial-gradient(circle, hsl(48 100% 80%) 0%, hsl(38 90% 60% / 0.6) 50%, transparent 75%)",
            filter: "drop-shadow(0 0 10px hsl(45 100% 70% / 0.9))",
          }}
        />
      );
  }
};

const FloatingPetals = () => {
  const [theme, setTheme] = useState<Theme>("hero");
  const yRef = useRef(0);
  const layerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // Generate particle field once, sized to device
  const particles = useMemo(() => {
    const count = isMobile ? 10 : 22;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 14,
      duration: 16 + Math.random() * 18,
      size: (isMobile ? 8 : 10) + Math.random() * (isMobile ? 12 : 18),
      drift: (Math.random() - 0.5) * 100,
      rotate: Math.random() * 360,
    }));
  }, [isMobile]);

  // parallax
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      yRef.current = window.scrollY;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (layerRef.current) {
          layerRef.current.style.transform = `translateY(${yRef.current * -0.05}px)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // observe sections to decide which theme to use
  useEffect(() => {
    const map: { selector: string; theme: Theme }[] = [
      { selector: "[data-scene='hero']", theme: "hero" },
      { selector: "[data-scene='invite']", theme: "invite" },
      { selector: "[data-scene='events']", theme: "events" },
      { selector: "[data-scene='couple']", theme: "couple" },
      { selector: "[data-scene='details']", theme: "details" },
      { selector: "[data-scene='countdown']", theme: "countdown" },
      { selector: "[data-scene='footer']", theme: "footer" },
    ];
    const elements = map
      .map((m) => ({ el: document.querySelector(m.selector) as HTMLElement | null, theme: m.theme }))
      .filter((x): x is { el: HTMLElement; theme: Theme } => !!x.el);

    if (elements.length === 0) return;

    const visibility = new Map<HTMLElement, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visibility.set(e.target as HTMLElement, e.intersectionRatio));
        // pick the section with the largest visible ratio
        let best: { el: HTMLElement; ratio: number } | null = null;
        visibility.forEach((ratio, el) => {
          if (!best || ratio > best.ratio) best = { el, ratio };
        });
        if (best) {
          const found = elements.find((e) => e.el === best!.el);
          if (found) setTheme(found.theme);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    elements.forEach((e) => obs.observe(e.el));
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden transition-opacity duration-700"
    >
      {!reducedMotion && particles.map((p) => {
        // stagger which theme each particle picks up using its id, so transitions feel organic
        const t = theme;
        // tweak size slightly per theme for character
        const sizeMul = t === "events" ? 0.7 : t === "countdown" ? 0.8 : t === "couple" ? 0.9 : 1;
        const sz = p.size * sizeMul;
        return (
          <span
            key={`${t}-${p.id}`}
            className="absolute top-[-10%] block transition-all duration-700"
            style={{
              left: `${p.left}%`,
              width: sz,
              height: sz,
              animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
              ["--drift" as never]: `${p.drift}px`,
              ["--rot" as never]: `${p.rotate}deg`,
            }}
          >
            {renderParticle(t, p.id)}
          </span>
        );
      })}
    </div>
  );
};

export default FloatingPetals;
