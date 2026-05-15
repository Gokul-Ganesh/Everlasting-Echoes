import { useEffect, useRef } from "react";
import palaceSunset from "@/assets/palace-sunset.jpg";

const Hero = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (bgRef.current) {
          bgRef.current.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(${1 + y * 0.0004})`;
        }
        if (titleRef.current) {
          // gentle 3D recede as you scroll
          const t = Math.min(1, y / 600);
          titleRef.current.style.transform = `perspective(1200px) translateY(${-y * 0.15}px) rotateX(${t * 8}deg)`;
          titleRef.current.style.opacity = String(1 - t * 0.6);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section data-scene="hero" className="relative min-h-screen overflow-hidden" style={{ perspective: "1200px" }}>
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <img
          src={palaceSunset}
          alt="Palace at sunset"
          className="h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0.45)_0%,_rgba(0,0,0,0.15)_45%,_transparent_75%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background/85" />
      </div>

      <div ref={titleRef} className="relative z-10 flex min-h-screen flex-col items-center justify-end pb-32 px-6 text-center will-change-transform">
        <p className="font-cinzel text-xs md:text-sm text-ivory mb-6 tracking-[0.3em] animate-twinkle text-shadow-strong">
          ✦  TOGETHER  WITH  THEIR  FAMILIES  ✦
        </p>
        <h1 className="font-display text-5xl md:text-8xl lg:text-9xl text-gold-bright leading-none uppercase">
          Vishnu Kumar
        </h1>
        <p className="font-cinzel text-sm md:text-base text-ivory my-3 tracking-[0.4em] text-shadow-strong">
          W E D S
        </p>
        <h1 className="font-display text-5xl md:text-8xl lg:text-9xl text-gold-bright leading-none uppercase">
          Hari Priya
        </h1>
        <p className="font-script text-2xl md:text-3xl text-ivory mt-8 animate-float-slow text-shadow-strong">
          A royal love story
        </p>
      </div>
    </section>
  );
};

export default Hero;
