import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

import floral from "@/assets/tpl-floral.jpg";
import royal from "@/assets/tpl-royal.jpg";
import garden from "@/assets/tpl-garden.jpg";
import heroBg from "@/assets/hero-bg.jpg";

export function ParallaxComponent() {
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElement = parallaxRef.current?.querySelector(
      "[data-parallax-layers]",
    ) as HTMLElement | null;

    let tl: gsap.core.Timeline | null = null;

    if (triggerElement) {
      tl = gsap.timeline({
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
        tl!.to(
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
      className="relative w-full bg-[oklch(0.12_0.02_25)] text-[oklch(0.985_0.012_80)]"
    >
      <div
        data-parallax-layers
        className="relative h-[200vh] w-full overflow-hidden"
      >
        {/* Layer 1 — sky / hero backdrop (slowest) */}
        <div
          data-parallax-layer="1"
          className="absolute inset-0 h-screen w-full"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-[oklch(0.1_0.02_25_/_0.55)]" />
        </div>

        {/* Layer 2 — distant floral */}
        <div
          data-parallax-layer="2"
          className="absolute inset-0 h-screen w-full opacity-60 mix-blend-screen"
          style={{
            backgroundImage: `url(${garden})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Layer 3 — Title */}
        <div
          data-parallax-layer="3"
          className="absolute inset-0 z-10 flex h-screen w-full flex-col items-center justify-center px-6 text-center"
        >
          <p className="mb-4 font-script text-3xl text-[oklch(0.82_0.11_80)] sm:text-5xl">
            ~ Where every detail tells a story ~
          </p>
          <h2 className="font-serif text-6xl italic leading-none sm:text-8xl md:text-[10rem]">
            <span className="text-gradient-gold">Forever</span> Begins Here
          </h2>
          <p className="mt-6 max-w-2xl font-serif text-lg text-[oklch(0.985_0.012_80_/_0.85)] sm:text-2xl">
            Hand-crafted invitation templates that move with you — petal by petal,
            page by page.
          </p>
        </div>

        {/* Layer 4 — foreground florals (fastest) */}
        <div
          data-parallax-layer="4"
          className="absolute inset-0 z-20 h-screen w-full pointer-events-none"
        >
          <img
            src={floral}
            alt=""
            className="absolute -bottom-20 -left-10 h-[60vh] w-auto rounded-2xl object-cover opacity-80 shadow-card rotate-[-8deg]"
          />
          <img
            src={royal}
            alt=""
            className="absolute -bottom-24 -right-10 h-[55vh] w-auto rounded-2xl object-cover opacity-80 shadow-card rotate-[6deg]"
          />
        </div>
      </div>
    </section>
  );
}
