import { useEffect, useState } from "react";
import floral from "@/assets/tpl-floral.jpg";
import royal from "@/assets/tpl-royal.jpg";
import minimal from "@/assets/tpl-minimal.jpg";
import rustic from "@/assets/tpl-rustic.jpg";
import garden from "@/assets/tpl-garden.jpg";
import vintage from "@/assets/tpl-vintage.jpg";
import peony from "@/assets/tpl-peony.jpg";
import indian from "@/assets/tpl-indian.jpg";

const TILES = [
  floral, royal, minimal, rustic, garden, vintage, peony, indian,
  floral, royal, minimal, rustic, garden, vintage, peony, indian,
  floral, royal, minimal, rustic,
];

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[oklch(0.12_0.02_25)]">
      {/* 3D zooming template grid background */}
      <div
        className="absolute inset-0 perspective-1000"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <div
          className="grid h-full w-full grid-cols-4 gap-2 p-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7"
          style={{ transform: "rotateX(8deg) scale(1.05)" }}
        >
          {TILES.map((src, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-md shadow-card"
              style={{ aspectRatio: "3/4" }}
            >
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover animate-zoom-cinematic"
                style={{
                  animationDelay: `${(i % 6) * -1.3}s`,
                  animationDuration: `${7 + (i % 4)}s`,
                }}
                loading={i < 4 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dark dramatic veil */}
      <div className="absolute inset-0 bg-veil" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, oklch(0.08 0.02 25 / 0.85) 80%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {/* Floating ring */}
        <div className="mb-8 animate-pulse-ring">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="38" r="14" stroke="oklch(0.82 0.11 80)" strokeWidth="2" />
            <path d="M32 24 L28 14 L32 18 L36 14 Z" fill="oklch(0.82 0.11 80)" />
          </svg>
        </div>

        <p
          className="animate-word mb-6 font-script text-3xl text-[oklch(0.82_0.11_80)] sm:text-4xl"
          style={{ animationDelay: "0.1s" }}
        >
          ~ A timeless invitation studio ~
        </p>

        <h1 className="flex flex-col items-center gap-2 font-serif text-5xl leading-tight text-[oklch(0.985_0.012_80)] sm:text-7xl md:flex-row md:gap-8 md:text-8xl">
          <span className="flex flex-col md:flex-row md:gap-4">
            {"Your Love Story".split(" ").map((w, i) => (
              <span
                key={w}
                className="animate-word italic"
                style={{ animationDelay: `${0.3 + i * 0.15}s` }}
              >
                {w}
              </span>
            ))}
          </span>
          <span className="hidden md:inline text-gradient-gold">·</span>
          <span className="flex flex-wrap justify-center gap-3">
            {"Deserves a Beautiful Invitation".split(" ").map((w, i) => (
              <span
                key={w}
                className="animate-word text-gradient-gold"
                style={{ animationDelay: `${0.9 + i * 0.12}s` }}
              >
                {w}
              </span>
            ))}
          </span>
        </h1>

        <div
          className="animate-word mt-10 flex flex-col items-center gap-4 sm:flex-row"
          style={{ animationDelay: "1.8s" }}
        >
          <a
            href="#templates"
            className="rounded-full bg-gradient-to-r from-[oklch(0.78_0.13_22)] to-[oklch(0.82_0.11_80)] px-8 py-3 font-medium text-[oklch(0.985_0.012_80)] shadow-glow transition-transform hover:scale-105"
          >
            Browse Templates
          </a>
          <a
            href="#features"
            className="rounded-full border border-[oklch(0.82_0.11_80_/_0.5)] px-8 py-3 font-medium text-[oklch(0.985_0.012_80)] backdrop-blur-sm transition-colors hover:bg-[oklch(0.82_0.11_80_/_0.1)]"
          >
            How it Works
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[oklch(0.985_0.012_80_/_0.7)]">
        <div className="flex flex-col items-center gap-2 animate-chevron">
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
