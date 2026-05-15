import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ReactNode, useRef } from "react";
import Particles from "./Particles";

type ParticleKind = "petal" | "heather" | "ember" | "rose" | "snow" | "spark" | "steam";

interface Props {
  image: string;
  alt: string;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  body?: ReactNode;
  align?: "left" | "center" | "right";
  particles?: ParticleKind;
  particleCount?: number;
  overlayOpacity?: number;
  index: number;
  children?: ReactNode;
}

const CinematicScene = ({
  image, alt, eyebrow, title, subtitle, body,
  align = "center", particles, particleCount = 28,
  overlayOpacity = 0.45, index, children,
}: Props) => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.18, 1.04]);
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-8%", "8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0.15, 1, 1, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [0, 0, 0] : [80, 0, -60]);

  const alignClass =
    align === "left" ? "items-start text-left pl-6 sm:pl-16 md:pl-28"
    : align === "right" ? "items-end text-right pr-6 sm:pr-16 md:pr-28"
    : "items-center text-center px-6";

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
      aria-label={typeof title === "string" ? title : alt}
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ scale, y }}
      >
        <img
          src={image}
          alt={alt}
          className="h-full w-full object-cover"
          loading={index === 0 ? "eager" : "lazy"}
          width={1920}
          height={1080}
        />
      </motion.div>

      {/* Painterly color wash + vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `linear-gradient(180deg, hsl(30 25% 4% / ${overlayOpacity * 0.6}) 0%, hsl(30 25% 4% / ${overlayOpacity * 0.2}) 35%, hsl(30 25% 4% / ${overlayOpacity}) 100%)` }}
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-vignette)" }} />
      <div className="grain" />

      {particles && <Particles kind={particles} count={particleCount} />}

      <motion.div
        style={{ opacity, y: contentY }}
        className={`relative z-10 flex h-full w-full flex-col justify-center ${alignClass}`}
      >
        <div className="max-w-3xl">
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-sans-elegant text-xs sm:text-sm text-foreground/70 mb-4"
            >
              {eyebrow}
            </motion.p>
          )}
          {title && (
            <motion.h2
              initial={{ opacity: 0, y: 24, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, y: 0, letterSpacing: "0.02em" }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-display gold-shimmer text-5xl sm:text-7xl md:text-8xl leading-[0.95] mb-4"
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="font-script text-3xl sm:text-4xl text-primary mb-6"
            >
              {subtitle}
            </motion.p>
          )}
          {body && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 1, delay: 0.6 }}
              className="font-display text-base sm:text-lg text-foreground/85 max-w-xl leading-relaxed"
            >
              {body}
            </motion.div>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-8"
            >
              {children}
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default CinematicScene;
