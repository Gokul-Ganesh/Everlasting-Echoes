import { useInView } from "@/hooks/use-in-view";

const FEATURES = [
  {
    title: "Animated Scrolling",
    desc: "Cinematic reveals, parallax sections and silky transitions guide your guests page by page.",
    path: "M4 18 C 8 8, 16 8, 20 18 M8 14 L8 22 M16 14 L16 22",
  },
  {
    title: "Custom Themes",
    desc: "Six romantic palettes — or fully bespoke colors, fonts and motifs that match your vision.",
    path: "M12 3 L14 9 L20 9 L15 13 L17 19 L12 15 L7 19 L9 13 L4 9 L10 9 Z",
  },
  {
    title: "Share Anywhere",
    desc: "One link works on phones, tablets, desktops — WhatsApp, Instagram, email, everywhere.",
    path: "M5 12 L19 12 M13 6 L19 12 L13 18",
  },
];

function Petals() {
  const petals = Array.from({ length: 22 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((_, i) => (
        <span
          key={i}
          className="absolute block h-3 w-3 rounded-[60%_40%_60%_40%] bg-[oklch(0.88_0.06_18)]"
          style={{
            left: `${(i * 4.7) % 100}%`,
            top: `-5vh`,
            animation: `petal-fall ${10 + (i % 6) * 2}s linear ${i * -1.2}s infinite`,
            opacity: 0.7,
            transform: `rotate(${i * 30}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function FeatureCard({ f, i }: { f: (typeof FEATURES)[0]; i: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`in-view-reveal ${inView ? "is-visible" : ""} relative rounded-2xl border border-[oklch(0.88_0.025_60)] bg-[oklch(0.99_0.01_80_/_0.7)] p-8 backdrop-blur-sm shadow-soft`}
      style={{ transitionDelay: `${i * 150}ms` }}
    >
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" className="mb-6">
        <path
          d={f.path}
          stroke="oklch(0.65 0.13 75)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          style={{
            strokeDasharray: 100,
            strokeDashoffset: inView ? 0 : 100,
            transition: "stroke-dashoffset 1.6s ease-out",
            transitionDelay: `${i * 200 + 200}ms`,
          }}
        />
      </svg>
      <h3 className="font-serif text-2xl text-[oklch(0.22_0.03_25)]">{f.title}</h3>
      <p className="mt-3 text-[oklch(0.45_0.03_30)]">{f.desc}</p>
    </div>
  );
}

export function Features() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-gradient-to-b from-[oklch(0.95_0.03_60)] to-[oklch(0.98_0.02_70)] py-24"
    >
      <Petals />
      <div ref={ref} className="relative z-10 mx-auto max-w-6xl px-6">
        <div className={`text-center ${inView ? "in-view-clip" : "opacity-0"}`}>
          <p className="font-script text-3xl text-[oklch(0.65_0.13_75)]">Why couples love us</p>
          <h2 className="mt-2 font-serif text-5xl text-[oklch(0.22_0.03_25)] sm:text-6xl">
            Built for <em className="text-gradient-gold">unforgettable</em> moments
          </h2>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
