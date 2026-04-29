import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

import royal from "@/assets/tpl-royal.jpg";
import indian from "@/assets/tpl-indian.jpg";
import peony from "@/assets/tpl-peony.jpg";
import garden from "@/assets/tpl-garden.jpg";
import vintage from "@/assets/tpl-vintage.jpg";

export function Hero() {
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElement = parallaxRef.current?.querySelector(
      "[data-parallax-layers]",
    ) as HTMLElement | null;

    if (triggerElement) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 0%",
          end: "100% 0%",
          scrub: 0,
        },
      });

      const layers = [
        { layer: "1", yPercent: 70 },
        { layer: "2", yPercent: 55 },
        { layer: "3", yPercent: 40 },
        { layer: "4", yPercent: 10 },
      ];

      layers.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(
            `[data-parallax-layer="${layerObj.layer}"]`,
          ),
          { yPercent: layerObj.yPercent, ease: "none" },
          idx === 0 ? undefined : "<",
        );
      });
    }

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    const tickerCb = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      if (triggerElement) gsap.killTweensOf(triggerElement);
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, []);

  return (
    <section
      ref={parallaxRef}
      className="relative w-full bg-[oklch(0.1_0.02_25)] text-[oklch(0.985_0.012_80)]"
    >
      <div
        data-parallax-layers
        className="relative h-screen w-full overflow-hidden"
      >
        {/* Layer 1 — distant skyline of templates (slowest) */}
        <div
          data-parallax-layer="1"
          className="absolute inset-0 h-screen w-full"
          style={{
            backgroundImage: `url(${royal})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-[oklch(0.08_0.02_25_/_0.7)]" />
        </div>

        {/* Layer 2 — mid floral wash */}
        <div
          data-parallax-layer="2"
          className="absolute inset-0 h-screen w-full opacity-50 mix-blend-screen"
          style={{
            backgroundImage: `url(${peony})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Layer 3 — Headline & CTAs */}
        <div
          data-parallax-layer="3"
          className="absolute inset-0 z-10 flex h-screen w-full flex-col items-center justify-center px-6 text-center"
        >
          <div className="mb-6 animate-pulse-ring">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="38" r="14" stroke="oklch(0.82 0.11 80)" strokeWidth="2" />
              <path d="M32 24 L28 14 L32 18 L36 14 Z" fill="oklch(0.82 0.11 80)" />
            </svg>
          </div>

          <p
            className="animate-word mb-4 font-script text-3xl text-[oklch(0.82_0.11_80)] sm:text-5xl"
            style={{ animationDelay: "0.1s" }}
          >
            ~ Two hearts. One forever. ~
          </p>

          <h1 className="font-serif text-5xl italic leading-[1.05] sm:text-7xl md:text-8xl">
            <span
              className="animate-word block"
              style={{ animationDelay: "0.4s" }}
            >
              Begin Your
            </span>
            <span
              className="animate-word block text-gradient-gold"
              style={{ animationDelay: "0.8s" }}
            >
              Wedding Story
            </span>
          </h1>

          <p
            className="animate-word mt-6 max-w-2xl font-serif text-lg text-[oklch(0.985_0.012_80_/_0.85)] sm:text-2xl"
            style={{ animationDelay: "1.2s" }}
          >
            Cinematic, animated invitation templates — designed to make your
            "Save the Date" unforgettable.
          </p>

          <div
            className="animate-word mt-10 flex flex-col items-center gap-4 sm:flex-row"
            style={{ animationDelay: "1.6s" }}
          >
            <a
              href="#templates"
              className="rounded-full bg-gradient-to-r from-[oklch(0.78_0.13_22)] to-[oklch(0.82_0.11_80)] px-8 py-3 font-medium text-[oklch(0.985_0.012_80)] shadow-glow transition-transform hover:scale-105"
            >
              Explore Templates
            </a>
            <a
              href="#features"
              className="rounded-full border border-[oklch(0.82_0.11_80_/_0.5)] px-8 py-3 font-medium text-[oklch(0.985_0.012_80)] backdrop-blur-sm transition-colors hover:bg-[oklch(0.82_0.11_80_/_0.1)]"
            >
              How it Works
            </a>
          </div>
        </div>

        {/* Layer 4 — foreground florals (fastest) */}
        <div
          data-parallax-layer="4"
          className="pointer-events-none absolute inset-0 z-20 h-screen w-full"
        >
          <img
            src={garden}
            alt=""
            className="absolute -bottom-16 -left-12 h-[55vh] w-auto rotate-[-8deg] rounded-2xl object-cover opacity-85 shadow-card"
          />
          <img
            src={indian}
            alt=""
            className="absolute -bottom-20 -right-12 h-[55vh] w-auto rotate-[7deg] rounded-2xl object-cover opacity-85 shadow-card"
          />
          <img
            src={vintage}
            alt=""
            className="absolute -top-12 right-1/4 hidden h-[28vh] w-auto rotate-[12deg] rounded-xl object-cover opacity-70 shadow-card md:block"
          />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 text-[oklch(0.985_0.012_80_/_0.7)]">
          <div className="flex flex-col items-center gap-2 animate-chevron">
            <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
