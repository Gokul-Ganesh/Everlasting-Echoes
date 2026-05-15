import { useEffect, useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

interface FireworksBurstProps {
  /** Pulse signal — when this number changes, a new burst fires */
  trigger: number;
  /** Intensity 0–1, scales burst size + particle count */
  intensity?: number;
}

/**
 * Subtle rose-gold firework bursts.
 * Each call to `trigger` (changed value) spawns one burst at a random
 * position in the upper half of the parent container. Particles are
 * lightweight DOM elements that animate via CSS keyframes.
 *
 * On mobile / small screens the particle count and radius are reduced
 * so the effect stays smooth on slower phones.
 */
const FireworksBurst = ({ trigger, intensity = 0.7 }: FireworksBurstProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<number>(trigger);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (trigger === lastTrigger.current) return;
    lastTrigger.current = trigger;

    const container = containerRef.current;
    if (!container) return;

    // Respect reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Mobile: ~half the particles, smaller radius for perf
    const particleCount = isMobile
      ? Math.round(8 + intensity * 6)
      : Math.round(18 + intensity * 14);
    const radius = (isMobile ? 50 : 80) + intensity * (isMobile ? 40 : 80);
    const cx = 15 + Math.random() * 70; // % across, avoid edges
    const cy = 10 + Math.random() * 30; // % from top — upper sky

    // Rose-gold palette: rose pink, peach, warm gold
    const palette = [
      "hsl(345 80% 75%)",
      "hsl(20 90% 70%)",
      "hsl(40 90% 70%)",
      "hsl(355 70% 80%)",
      "hsl(48 95% 80%)",
    ];

    const burst = document.createElement("div");
    burst.className = "absolute pointer-events-none";
    burst.style.cssText = `left:${cx}%;top:${cy}%;width:0;height:0;`;

    // central flash
    const flash = document.createElement("div");
    flash.style.cssText = `
      position:absolute;left:0;top:0;width:${radius * 0.8}px;height:${radius * 0.8}px;
      transform:translate(-50%,-50%);
      background:radial-gradient(circle, hsl(40 95% 85% / 0.9) 0%, hsl(345 75% 70% / 0.5) 35%, transparent 70%);
      border-radius:9999px;filter:blur(6px);
      animation:fw-flash 700ms ease-out forwards;
    `;
    burst.appendChild(flash);

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.3;
      const dist = radius * (0.7 + Math.random() * 0.5);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      const color = palette[Math.floor(Math.random() * palette.length)];
      const size = 2 + Math.random() * 2.5;

      const p = document.createElement("span");
      p.style.cssText = `
        position:absolute;left:0;top:0;
        width:${size}px;height:${size}px;border-radius:9999px;
        background:${color};
        box-shadow:0 0 8px ${color},0 0 16px ${color};
        --dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;
        animation:fw-particle ${1100 + Math.random() * 500}ms cubic-bezier(0.2,0.8,0.3,1) forwards;
      `;
      burst.appendChild(p);
    }

    container.appendChild(burst);
    const cleanup = setTimeout(() => burst.remove(), 1800);
    return () => {
      clearTimeout(cleanup);
      burst.remove();
    };
  }, [trigger, intensity, isMobile]);

  return <div ref={containerRef} aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden" />;
};

export default FireworksBurst;
