import { useSectionProgress, ParallaxLayer } from "@/lib/parallax";
import bgMap from "@/assets/bg-map.jpg";
import plane from "@/assets/plane.png";
import cloud from "@/assets/cloud.png";
import compass from "@/assets/compass.png";
import mountains from "@/assets/mountains.png";
import corner from "@/assets/corner.png";

export const SceneHero = () => {
  const { ref, p } = useSectionProgress();
  return (
    <section ref={ref} className="relative h-screen overflow-hidden vignette">
      {/* Layer 1 — far background map (slow drift) */}
      <ParallaxLayer progress={p} speed={-80} scale={[1.1, 1.25]} className="absolute inset-0">
        <img src={bgMap} alt="" className="w-full h-full object-cover opacity-90" />
      </ParallaxLayer>

      {/* Layer 2 — vignette wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-paper/40 via-transparent to-paper/70" />

      {/* Layer 3 — distant mountains */}
      <ParallaxLayer progress={p} speed={120} className="absolute bottom-0 inset-x-0 opacity-70">
        <img src={mountains} alt="" className="w-full" />
      </ParallaxLayer>

      {/* Layer 4 — back clouds (slow) */}
      <ParallaxLayer progress={p} speed={200} xRange={[0, -80]} className="absolute top-[15%] left-[5%] w-64 opacity-60">
        <img src={cloud} alt="" />
      </ParallaxLayer>
      <ParallaxLayer progress={p} speed={260} xRange={[0, 100]} className="absolute top-[25%] right-[8%] w-80 opacity-70">
        <img src={cloud} alt="" />
      </ParallaxLayer>

      {/* Layer 5 — mid clouds */}
      <ParallaxLayer progress={p} speed={400} xRange={[0, -150]} className="absolute top-[45%] left-[20%] w-56 opacity-90">
        <img src={cloud} alt="" />
      </ParallaxLayer>

      {/* Layer 6 — spinning compass behind text */}
      <ParallaxLayer progress={p} speed={300} rotate={180} scale={[0.8, 1.2]} opacity={[0.25, 0.05]}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px]">
        <img src={compass} alt="" />
      </ParallaxLayer>

      {/* Layer 7 — gold corners */}
      <img src={corner} alt="" className="absolute top-0 left-0 w-40 md:w-60 pointer-events-none animate-float-y" />
      <img src={corner} alt="" className="absolute top-0 right-0 w-40 md:w-60 pointer-events-none scale-x-[-1] animate-float-y" style={{ animationDelay: '1s' }} />
      <img src={corner} alt="" className="absolute bottom-0 left-0 w-40 md:w-60 pointer-events-none scale-y-[-1] animate-float-y" style={{ animationDelay: '2s' }} />
      <img src={corner} alt="" className="absolute bottom-0 right-0 w-40 md:w-60 pointer-events-none scale-x-[-1] scale-y-[-1] animate-float-y" style={{ animationDelay: '0.5s' }} />

      {/* Layer 8 — flying plane (foreground) */}
      <ParallaxLayer progress={p} speed={-50} xRange={[-100, 400]} rotate={-8}
        className="absolute top-[30%] right-[10%] w-48 md:w-72">
        <img src={plane} alt="" className="animate-float-y drop-shadow-[0_20px_30px_hsl(20_40%_20%/0.4)]" />
      </ParallaxLayer>

      {/* Center text */}
      <ParallaxLayer progress={p} speed={150} opacity={[1, 0]} scale={[1, 0.85]}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <p className="font-typewriter text-xs md:text-sm text-postal-red tracking-[0.4em] uppercase mb-4 animate-flutter">
          ✈ A Journey of Two Hearts ✈
        </p>
        <h1 className="font-display text-6xl md:text-9xl text-ink leading-none">
          <span className="block italic">Our</span>
          <span className="text-gold-gradient">Journey</span>
        </h1>
        <p className="font-script text-2xl md:text-4xl text-postal-red mt-6">begins here</p>
        <div className="mt-12 flex items-center gap-3 text-ink-soft animate-bounce">
          <div className="w-px h-8 bg-ink-soft/40" />
          <p className="font-deco text-xs uppercase">scroll to travel</p>
          <div className="w-px h-8 bg-ink-soft/40" />
        </div>
      </ParallaxLayer>
    </section>
  );
};
