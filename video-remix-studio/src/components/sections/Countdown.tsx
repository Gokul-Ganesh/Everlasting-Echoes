import { useEffect, useRef, useState } from "react";
import scenePalaceTerrace from "@/assets/scene-palace-terrace.jpg";
import SceneBackground from "@/components/SceneBackground";
import CinematicLayer from "@/components/CinematicLayer";
import Tilt3D from "@/components/Tilt3D";
import FireworksBurst from "@/components/FireworksBurst";
import { useIsMobile } from "@/hooks/use-mobile";

const targetDate = new Date("2026-05-25T18:30:00").getTime();

const Countdown = () => {
  const isMobile = useIsMobile();
  const blushCount = isMobile ? 4 : 8;
  const starCount = isMobile ? 10 : 20;
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0, total: 0 });
  // Each increment of `burst` triggers one firework
  const [burst, setBurst] = useState(0);
  const [intensity, setIntensity] = useState(0.6);
  const lastSecond = useRef<number>(-1);
  const ambientRef = useRef<number>(0);

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, targetDate - Date.now());
      const totalSec = Math.floor(diff / 1000);
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setT({ d, h, m, s, total: totalSec });

      // Final 10 seconds — fire one rose-gold burst per tick, growing in intensity
      if (totalSec > 0 && totalSec <= 10 && totalSec !== lastSecond.current) {
        lastSecond.current = totalSec;
        setIntensity(0.6 + (10 - totalSec) * 0.04); // 0.6 → 1.0
        setBurst((b) => b + 1);
      } else {
        // Ambient bursts every ~7s while the user is just watching the page,
        // so the effect is visible long before the wedding day.
        ambientRef.current += 1;
        if (ambientRef.current >= 7) {
          ambientRef.current = 0;
          setIntensity(0.55 + Math.random() * 0.15);
          setBurst((b) => b + 1);
        }
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const finalCountdown = t.total > 0 && t.total <= 10;

  return (
    <section data-scene="countdown" className="relative min-h-[70vh] overflow-hidden">
      <SceneBackground
        src={scenePalaceTerrace}
        alt="Palace terrace at twilight golden hour"
        overlayClass="bg-gradient-to-b from-[hsl(25_70%_22%/0.55)] via-[hsl(30_55%_18%/0.5)] to-night-deep/80"
        speed={0.32}
        zoom={0.18}
        tilt={5}
      />
      <CinematicLayer lightBeam="bottom" motes={1.3} bokeh />

      {/* Blush bokeh — soft pink glows that pulse and drift (fewer + lighter blur on mobile) */}
      <div aria-hidden className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {Array.from({ length: blushCount }).map((_, i) => (
          <span
            key={`blush-${i}`}
            className="absolute rounded-full animate-float-slow"
            style={{
              top: `${10 + Math.random() * 70}%`,
              left: `${Math.random() * 100}%`,
              width: `${(isMobile ? 80 : 120) + Math.random() * (isMobile ? 100 : 180)}px`,
              height: `${(isMobile ? 80 : 120) + Math.random() * (isMobile ? 100 : 180)}px`,
              background: `radial-gradient(circle, hsl(${i % 2 ? 345 : 30} ${i % 2 ? 75 : 90}% 75% / 0.45) 0%, transparent 65%)`,
              filter: `blur(${isMobile ? 18 : 28}px)`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}
        {/* warm vignette glow at the bottom — like distant fireworks */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{
            background: "radial-gradient(ellipse at 50% 100%, hsl(345 70% 70% / 0.35) 0%, hsl(30 80% 60% / 0.18) 35%, transparent 70%)",
          }}
        />
      </div>

      {/* twinkling stars */}
      {Array.from({ length: starCount }).map((_, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute h-1 w-1 rounded-full bg-ivory animate-twinkle z-[3]"
          style={{
            top: `${Math.random() * 50}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Rose-gold firework bursts — sync to final 10s, ambient otherwise */}
      <div className="absolute inset-0 z-[4]">
        <FireworksBurst trigger={burst} intensity={intensity} />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-start min-h-[70vh] pt-20 px-6 text-center">
        <p className="font-cinzel text-xs text-gold-soft tracking-[0.4em] mb-3">
          ✦  SAVE  THE  DATE  ✦
        </p>
        <h2 className="font-display text-3xl md:text-5xl text-ivory italic mb-6">
          The countdown begins
        </h2>

        <Tilt3D max={6}>
        <div className="flex items-center gap-1.5 sm:gap-3 md:gap-6 text-ivory flex-nowrap">
          {[
            { v: t.d, l: "DAYS" },
            { v: t.h, l: "HRS" },
            { v: t.m, l: "MIN" },
            { v: t.s, l: "SEC" },
          ].map((b, i) => (
            <div key={b.l} className="flex items-center gap-1.5 sm:gap-3 md:gap-6">
              <div className="text-center">
                <div
                  className={`font-display text-3xl sm:text-4xl md:text-6xl text-gold-gradient transition-transform ${
                    finalCountdown && b.l === "SEC" ? "animate-glow-pulse scale-110" : ""
                  }`}
                >
                  {pad(b.v)}
                </div>
                <div className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] text-ivory/70 mt-1">
                  {b.l}
                </div>
              </div>
              {i < 3 && <span className="font-display text-2xl sm:text-3xl md:text-5xl text-gold-soft/60">:</span>}
            </div>
          ))}
        </div>
        </Tilt3D>

        <p className="font-script text-3xl md:text-5xl text-ivory/95 mt-12 animate-float-slow text-shadow-strong">
          25th May, 2026
        </p>
      </div>
    </section>
  );
};

export default Countdown;
