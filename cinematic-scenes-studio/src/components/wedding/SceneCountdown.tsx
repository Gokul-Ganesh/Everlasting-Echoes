import { useSectionProgress, ParallaxLayer } from "@/lib/parallax";
import { Countdown } from "./Countdown";
import paper from "@/assets/paper.jpg";
import cloud from "@/assets/cloud.png";
import plane from "@/assets/plane.png";
import compass from "@/assets/compass.png";
import stamp from "@/assets/stamp.png";

export const SceneCountdown = () => {
  const { ref, p } = useSectionProgress();
  const target = new Date("2026-02-14T17:30:00");
  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden flex items-center justify-center py-24">
      <div className="absolute inset-0">
        <img src={paper} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--gold)/0.15)_0%,transparent_70%)]" />
      </div>

      {/* L1 huge spinning compass */}
      <ParallaxLayer progress={p} speed={-100} rotate={180} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] opacity-20">
        <img src={compass} alt="" />
      </ParallaxLayer>

      {/* L2 clouds depth */}
      <ParallaxLayer progress={p} speed={200} xRange={[0, -150]} className="absolute top-[5%] left-[5%] w-56 opacity-50">
        <img src={cloud} alt="" />
      </ParallaxLayer>
      <ParallaxLayer progress={p} speed={350} xRange={[0, 180]} className="absolute bottom-[15%] right-[8%] w-72 opacity-70">
        <img src={cloud} alt="" />
      </ParallaxLayer>
      <ParallaxLayer progress={p} speed={500} xRange={[0, -100]} className="absolute top-[40%] right-[15%] w-40 opacity-80">
        <img src={cloud} alt="" />
      </ParallaxLayer>

      {/* L3 plane circling */}
      <ParallaxLayer progress={p} speed={-100} xRange={[-200, 800]} rotate={20} className="absolute top-[20%] left-0 w-32 md:w-44">
        <img src={plane} alt="" className="drop-shadow-xl" />
      </ParallaxLayer>

      {/* L4 stamp accents */}
      <ParallaxLayer progress={p} speed={120} rotate={20} className="absolute bottom-[12%] left-[10%] w-28 md:w-36 opacity-80">
        <div className="relative animate-pulse-stamp">
          <img src={stamp} alt="" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-deco text-[8px] md:text-xs text-postal-red text-center leading-tight">02 · 14<br/>2026</p>
          </div>
        </div>
      </ParallaxLayer>

      {/* L5 main content */}
      <ParallaxLayer progress={p} speed={-80} className="relative z-10 text-center px-6 max-w-3xl">
        <p className="font-typewriter text-xs tracking-[0.5em] text-postal-red uppercase">Final Destination</p>
        <h3 className="font-display italic text-5xl md:text-7xl text-ink mt-3">
          The countdown
          <span className="block text-gold-gradient">begins</span>
        </h3>
        <div className="mt-12">
          <Countdown targetDate={target} />
        </div>
        <p className="font-serif-elegant text-lg md:text-xl text-ink-soft mt-12 max-w-xl mx-auto italic">
          Until we say "I do" beneath the marble of Agra — every second is one closer to forever.
        </p>
      </ParallaxLayer>
    </section>
  );
};
