import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/scene-1-arrival.jpg";
import Particles from "./Particles";

const HeroScene = () => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const bgScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.1, 1.25]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.6, 0]);
  const fogOpacity = useTransform(scrollYProgress, [0, 0.5], [0.55, 0.15]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-background">
      {/* Painterly backdrop with parallax push-in */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ scale: bgScale, y: bgY }}
        initial={{ opacity: 0, scale: 1.3 }}
        animate={{ opacity: 1, scale: 1.1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={heroImg} alt="Misty Scottish castle at dawn with bride and groom stepping from a horse-drawn carriage" className="h-full w-full object-cover" width={1920} height={1080} fetchPriority="high" />
      </motion.div>

      {/* Drifting mist overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: fogOpacity }}
        aria-hidden
      >
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at 30% 70%, hsl(220 15% 80% / 0.5) 0%, transparent 55%), radial-gradient(ellipse at 70% 60%, hsl(220 15% 75% / 0.35) 0%, transparent 50%)",
          animation: "drift 14s ease-in-out infinite",
        }} />
      </motion.div>

      {/* Cinematic gradient + vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, hsl(30 25% 4% / 0.35) 0%, transparent 35%, hsl(30 25% 4% / 0.65) 100%)" }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-vignette)" }} />
      <div className="grain" />

      <Particles kind="heather" count={36} />
      <Particles kind="spark" count={14} />

      {/* Title block */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "1em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1.6, delay: 1.2 }}
          className="font-sans-elegant text-[10px] sm:text-xs text-foreground/80 mb-6"
        >
          From the Highlands · to · Paris
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl sm:text-8xl md:text-[9rem] leading-[0.9] gold-shimmer"
          style={{ filter: "drop-shadow(0 4px 30px hsl(42 75% 55% / 0.4))" }}
        >
          Eilidh
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="font-script text-4xl sm:text-5xl md:text-6xl text-primary my-2 sm:my-3"
        >
          &amp;
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl sm:text-8xl md:text-[9rem] leading-[0.9] gold-shimmer"
          style={{ filter: "drop-shadow(0 4px 30px hsl(42 75% 55% / 0.4))" }}
        >
          Étienne
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "min(420px, 60vw)" }}
          transition={{ duration: 1.4, delay: 3 }}
          className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mt-8 mb-5"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 3.2 }}
          className="font-sans-elegant text-[10px] sm:text-sm text-foreground/85 tracking-[0.5em]"
        >
          Are getting married
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 1.2, delay: 3.6 }}
          className="font-script text-2xl sm:text-3xl text-foreground/85 mt-4"
        >
          19 · September · 2026
        </motion.p>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: [0, 0.8, 0.8, 0], y: [0, 6, 12, 18] }}
        transition={{ duration: 2.4, delay: 4, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-foreground/70"
        aria-hidden
      >
        <span className="font-sans-elegant text-[10px]">Scroll</span>
        <span className="block h-8 w-px bg-foreground/60" />
      </motion.div>
    </section>
  );
};

export default HeroScene;
