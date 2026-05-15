import { useSectionProgress, ParallaxLayer } from "@/lib/parallax";
import paper from "@/assets/paper.jpg";
import stamp from "@/assets/stamp.png";
import cloud from "@/assets/cloud.png";
import corner from "@/assets/corner.png";

export const SceneNames = () => {
  const { ref, p } = useSectionProgress();
  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden flex items-center justify-center py-24">
      {/* L1 background paper */}
      <div className="absolute inset-0">
        <img src={paper} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/30 via-paper/10 to-paper/40" />
      </div>

      {/* L2 distant ornament drift */}
      <ParallaxLayer progress={p} speed={-200} className="absolute top-10 left-1/2 -translate-x-1/2 opacity-10">
        <div className="font-display text-[18rem] md:text-[28rem] text-ink leading-none">&</div>
      </ParallaxLayer>

      {/* L3 floating clouds */}
      <ParallaxLayer progress={p} speed={150} xRange={[0, -120]} className="absolute top-[8%] left-[-5%] w-80 opacity-40">
        <img src={cloud} alt="" />
      </ParallaxLayer>
      <ParallaxLayer progress={p} speed={220} xRange={[0, 100]} className="absolute bottom-[10%] right-[-3%] w-96 opacity-50">
        <img src={cloud} alt="" />
      </ParallaxLayer>

      {/* L4 stamps fluttering */}
      <ParallaxLayer progress={p} speed={80} rotate={25} className="absolute top-[15%] right-[10%] w-32 md:w-44 opacity-90">
        <div className="relative animate-pulse-stamp">
          <img src={stamp} alt="" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="font-deco text-[8px] md:text-xs text-postal-red">PARIS</p>
            <p className="font-typewriter text-[7px] text-ink-soft">2018</p>
          </div>
        </div>
      </ParallaxLayer>
      <ParallaxLayer progress={p} speed={120} rotate={-30} className="absolute bottom-[18%] left-[8%] w-28 md:w-40 opacity-90">
        <div className="relative animate-pulse-stamp" style={{ animationDelay: '1s' }}>
          <img src={stamp} alt="" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="font-deco text-[8px] md:text-xs text-postal-red">AGRA</p>
            <p className="font-typewriter text-[7px] text-ink-soft">2026</p>
          </div>
        </div>
      </ParallaxLayer>

      {/* L5 corners */}
      <img src={corner} alt="" className="absolute top-0 left-0 w-32 md:w-48 opacity-80" />
      <img src={corner} alt="" className="absolute bottom-0 right-0 w-32 md:w-48 opacity-80 scale-x-[-1] scale-y-[-1]" />

      {/* L6 main names */}
      <ParallaxLayer progress={p} speed={-100} className="relative z-10 text-center px-6">
        <p className="font-typewriter text-xs md:text-sm tracking-[0.5em] text-postal-red mb-6 uppercase">
          ⤳ together forever ⤳
        </p>
        <h2 className="font-display italic text-7xl md:text-[9rem] text-ink leading-[0.9]">
          Aarav
        </h2>
        <div className="my-4 md:my-6 flex items-center justify-center gap-6">
          <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-gold" />
          <span className="font-script text-5xl md:text-7xl text-gold-gradient">&</span>
          <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-gold" />
        </div>
        <h2 className="font-display italic text-7xl md:text-[9rem] text-ink leading-[0.9]">
          Meera
        </h2>
        <p className="mt-10 font-serif-elegant text-lg md:text-xl text-ink-soft max-w-md mx-auto">
          Two hearts, one journey, infinite destinations.
        </p>
      </ParallaxLayer>
    </section>
  );
};
