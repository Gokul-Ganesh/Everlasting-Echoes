import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import luminaBg from "@/assets/tpl-lumina.jpg";

export const Route = createFileRoute("/templates/lumina-love")({
  component: LuminaLoveDemo,
  head: () => ({
    meta: [
      { title: "LuminaLove — Cinematic Royal Wedding Invitation Template" },
      {
        name: "description",
        content:
          "LuminaLove: a golden-hour palace wedding invitation template with cinematic parallax, countdown and floating petals.",
      },
    ],
  }),
});

function FloatingPetals() {
  const petals = Array.from({ length: 18 });
  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {petals.map((_, i) => {
        const left = (i * 53) % 100;
        const delay = (i * 0.7) % 8;
        const duration = 12 + ((i * 3) % 10);
        const size = 8 + ((i * 5) % 14);
        return (
          <span
            key={i}
            className="absolute block rounded-full"
            style={{
              left: `${left}%`,
              top: "-10%",
              width: size,
              height: size,
              background:
                "radial-gradient(circle at 30% 30%, oklch(0.9 0.12 70 / 0.95), oklch(0.65 0.15 50 / 0.4) 60%, transparent 70%)",
              filter: "blur(0.4px)",
              animation: `petalFall ${duration}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

function useCountdown(target: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
}

function LuminaLoveDemo() {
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
          const t = Math.min(1, y / 600);
          titleRef.current.style.transform = `perspective(1200px) translateY(${-y * 0.15}px) rotateX(${t * 8}deg)`;
          titleRef.current.style.opacity = String(1 - t * 0.55);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const target = new Date(Date.now() + 1000 * 60 * 60 * 24 * 87);
  const { d, h, m, s } = useCountdown(target);

  return (
    <main
      className="relative min-h-screen overflow-x-hidden text-[oklch(0.96_0.02_85)]"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.18 0.04 35) 0%, oklch(0.22 0.06 40) 40%, oklch(0.16 0.04 30) 100%)",
      }}
    >
      <style>{`
        @keyframes petalFall {
          0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(110vh) translateX(40px) rotate(360deg); opacity: 0; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .lumina-gold {
          background: linear-gradient(135deg, oklch(0.92 0.13 85), oklch(0.78 0.15 65), oklch(0.92 0.13 85));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 2px 30px oklch(0.6 0.18 60 / 0.45);
        }
      `}</style>

      <FloatingPetals />

      {/* Watermark */}
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 select-none">
        <div className="rounded-full bg-black/35 px-4 py-1.5 backdrop-blur-md ring-1 ring-[oklch(0.85_0.12_75/0.5)]">
          <span className="font-serif text-sm tracking-[0.25em] lumina-gold">LuminaLove</span>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[2] flex items-center justify-center"
        style={{ transform: "rotate(-25deg)" }}
      >
        <span className="font-serif text-[14vw] font-bold uppercase tracking-widest text-white/[0.04]">
          LuminaLove
        </span>
      </div>

      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-black/20">
        <span className="font-serif text-lg lumina-gold tracking-widest">LuminaLove</span>
        <Link
          to="/"
          className="rounded-full border border-[oklch(0.85_0.12_75/0.5)] px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[oklch(0.92_0.05_80)] hover:bg-[oklch(0.85_0.12_75/0.15)] transition"
        >
          ← Back to Templates
        </Link>
      </header>

      {/* Hero */}
      <section
        className="relative min-h-screen overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        <div ref={bgRef} className="absolute inset-0 will-change-transform">
          <img
            src={luminaBg}
            alt="Palace at golden hour"
            className="h-full w-full object-cover"
            width={1280}
            height={832}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0.4)_0%,_rgba(0,0,0,0.15)_45%,_transparent_75%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[oklch(0.16_0.04_30)]" />
        </div>

        <div
          ref={titleRef}
          className="relative z-10 flex min-h-screen flex-col items-center justify-end pb-32 px-6 text-center will-change-transform"
        >
          <p
            className="font-serif text-xs md:text-sm mb-6 tracking-[0.35em] uppercase"
            style={{ animation: "twinkle 3s ease-in-out infinite" }}
          >
            ✦ Together with their families ✦
          </p>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-none uppercase lumina-gold">
            Arjun
          </h1>
          <p className="font-serif text-sm md:text-base my-3 tracking-[0.5em] opacity-90">
            W E D S
          </p>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-none uppercase lumina-gold">
            Meera
          </h1>
          <p
            className="mt-8 text-2xl md:text-3xl italic"
            style={{ animation: "floatSlow 4s ease-in-out infinite", fontFamily: "'Brush Script MT', cursive" }}
          >
            A royal love story
          </p>
        </div>
      </section>

      {/* Invite */}
      <section className="relative px-6 py-32 text-center">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[oklch(0.85_0.12_75/0.3)] bg-black/30 p-12 backdrop-blur-md">
          <p className="font-serif text-xs tracking-[0.3em] uppercase opacity-80">The Invitation</p>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl lumina-gold">
            Join us under the golden sky
          </h2>
          <p className="mt-6 leading-relaxed opacity-90">
            On a warm evening, as the palace glows with sunset's last light, two souls
            promise forever. Your presence will make this story complete.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm tracking-widest">
            <span>📅 14 · OCT · 2026</span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span>📍 ROYAL PALACE, JAIPUR</span>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <section className="relative px-6 py-24 text-center">
        <p className="font-serif text-xs tracking-[0.35em] uppercase opacity-80">Counting the moments</p>
        <h2 className="mt-3 font-serif text-4xl md:text-5xl lumina-gold">Until forever begins</h2>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-4 gap-4">
          {[
            { v: d, l: "Days" },
            { v: h, l: "Hours" },
            { v: m, l: "Minutes" },
            { v: s, l: "Seconds" },
          ].map((it) => (
            <div
              key={it.l}
              className="rounded-2xl border border-[oklch(0.85_0.12_75/0.3)] bg-black/30 p-6 backdrop-blur"
            >
              <div className="font-serif text-4xl md:text-5xl lumina-gold tabular-nums">
                {String(it.v).padStart(2, "0")}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.25em] opacity-80">{it.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section className="relative px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-serif text-4xl md:text-5xl lumina-gold">The Celebrations</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { t: "Sangeet", d: "Oct 12 · 7:00 PM", p: "Palace Ballroom" },
              { t: "Wedding", d: "Oct 14 · 5:30 PM", p: "Sunset Terrace" },
              { t: "Reception", d: "Oct 14 · 9:00 PM", p: "Garden Pavilion" },
            ].map((e) => (
              <div
                key={e.t}
                className="rounded-2xl border border-[oklch(0.85_0.12_75/0.3)] bg-black/30 p-8 text-center backdrop-blur"
              >
                <h3 className="font-serif text-2xl lumina-gold">{e.t}</h3>
                <p className="mt-3 text-sm tracking-wider opacity-90">{e.d}</p>
                <p className="mt-1 text-sm opacity-75">{e.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 py-20 text-center">
        <p className="font-serif text-2xl italic lumina-gold" style={{ fontFamily: "'Brush Script MT', cursive" }}>
          With love, Arjun &amp; Meera
        </p>
        <p className="mt-4 text-xs tracking-[0.3em] uppercase opacity-70">
          Template · LuminaLove · ₹2000
        </p>
      </footer>
    </main>
  );
}
