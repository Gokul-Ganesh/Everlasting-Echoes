import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import eiffelImg from "@/assets/scene-8-eiffel.jpg";
import Particles from "./Particles";
import Countdown from "./Countdown";

const FinaleScene = () => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.2, 1.0]);
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-6%", "4%"]);

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale, y }}>
        <img src={eiffelImg} alt="Eiffel Tower at midnight with the bride throwing a bouquet of rose petals" className="h-full w-full object-cover" loading="lazy" width={1920} height={1080} />
      </motion.div>

      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, hsl(230 60% 6% / 0.55) 0%, hsl(230 60% 6% / 0.25) 40%, hsl(230 60% 4% / 0.85) 100%)" }} />
      <div className="grain" />

      {/* Twinkling stars */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              width: 2 + Math.random() * 2,
              height: 2 + Math.random() * 2,
              borderRadius: "50%",
              background: "hsl(var(--gold-bright))",
              boxShadow: "0 0 8px hsl(var(--gold-bright))",
              animation: `twinkle ${2 + Math.random() * 4}s ease-in-out ${-Math.random() * 4}s infinite`,
            }}
          />
        ))}
      </div>

      <Particles kind="rose" count={26} />

      <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 py-20 text-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          viewport={{ once: true, margin: "-30%" }}
          transition={{ duration: 1.6 }}
          className="font-sans-elegant text-xs text-foreground/75 mb-4"
        >
          The Countdown Begins
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30%" }}
          transition={{ duration: 1.4 }}
          className="font-display gold-shimmer text-5xl sm:text-7xl md:text-8xl mb-12"
        >
          Save the Date
        </motion.h2>

        <Countdown />

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: "min(420px, 60vw)" }}
          viewport={{ once: true, margin: "-30%" }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className="h-px bg-gradient-to-r from-transparent via-primary to-transparent my-12"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-30%" }}
          transition={{ duration: 1.4, delay: 0.8 }}
          className="font-script text-4xl sm:text-5xl text-primary mb-3"
        >
          Eilidh &amp; Étienne
        </motion.p>

        <p className="font-sans-elegant text-[10px] sm:text-xs text-foreground/70 tracking-[0.4em]">
          19 September 2026 · Château de Glenfinnan · Reception in Paris
        </p>

        <p className="font-display italic text-foreground/60 text-sm mt-12 max-w-md">
          "Two hearts, two countries, one forever."
        </p>
      </div>
    </section>
  );
};

export default FinaleScene;
