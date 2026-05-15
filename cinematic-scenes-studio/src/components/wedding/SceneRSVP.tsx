import { useSectionProgress, ParallaxLayer } from "@/lib/parallax";
import { Button } from "@/components/ui/button";
import paper from "@/assets/paper.jpg";
import suitcase from "@/assets/suitcase.png";
import cloud from "@/assets/cloud.png";
import corner from "@/assets/corner.png";
import stamp from "@/assets/stamp.png";

export const SceneRSVP = () => {
  const { ref, p } = useSectionProgress();
  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden flex items-center justify-center py-24">
      <div className="absolute inset-0">
        <img src={paper} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/30 via-transparent to-ink/20" />
      </div>

      {/* L1 clouds */}
      <ParallaxLayer progress={p} speed={300} xRange={[0, -200]} className="absolute top-[5%] left-[-5%] w-80 opacity-50">
        <img src={cloud} alt="" />
      </ParallaxLayer>
      <ParallaxLayer progress={p} speed={450} xRange={[0, 250]} className="absolute top-[20%] right-[-3%] w-72 opacity-60">
        <img src={cloud} alt="" />
      </ParallaxLayer>

      {/* L2 stamps */}
      <ParallaxLayer progress={p} speed={150} rotate={15} className="absolute top-[15%] left-[8%] w-24 md:w-32 opacity-80">
        <div className="relative animate-pulse-stamp">
          <img src={stamp} alt="" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-deco text-[7px] md:text-[10px] text-postal-red">RSVP</p>
          </div>
        </div>
      </ParallaxLayer>

      {/* L3 corners */}
      <img src={corner} alt="" className="absolute top-0 left-0 w-32 md:w-44 opacity-80" />
      <img src={corner} alt="" className="absolute top-0 right-0 w-32 md:w-44 opacity-80 scale-x-[-1]" />

      {/* L4 floating suitcase */}
      <ParallaxLayer progress={p} speed={-150} scale={[0.7, 1]} className="absolute top-10 right-4 md:right-20 w-48 md:w-72 opacity-90">
        <img src={suitcase} alt="" className="animate-float-y drop-shadow-[0_30px_40px_hsl(20_40%_20%/0.4)]" />
      </ParallaxLayer>

      {/* L5 main content */}
      <ParallaxLayer progress={p} speed={-50} className="relative z-10 text-center px-6 max-w-2xl">
        <p className="font-typewriter text-xs tracking-[0.5em] text-postal-red uppercase">Will You Travel With Us?</p>
        <h3 className="font-display italic text-5xl md:text-7xl text-ink mt-3">
          Your seat is
          <span className="text-gold-gradient"> reserved</span>
        </h3>
        <p className="font-serif-elegant text-lg md:text-xl text-ink-soft mt-6 italic">
          The Sharma & Kapoor families request the honour of your presence.
          Pack light — bring only love.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Button size="lg" className="bg-postal-red hover:bg-postal-red/90 text-paper font-deco tracking-widest text-xs px-8 py-6 rounded-none border-2 border-ink shadow-[var(--shadow-stamp)]">
            ✈ RSVP — I'll Be There
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-ink bg-transparent hover:bg-ink hover:text-paper text-ink font-deco tracking-widest text-xs px-8 py-6 rounded-none">
            View Itinerary
          </Button>
        </div>

        <div className="mt-16 pt-8 border-t border-dashed border-gold/40">
          <p className="font-script text-3xl md:text-4xl text-postal-red">With love,</p>
          <p className="font-display italic text-2xl md:text-3xl text-ink mt-2">Aarav & Meera</p>
          <p className="font-typewriter text-[10px] text-ink-soft mt-4 tracking-widest">— FOREVER, BEGINS HERE —</p>
        </div>
      </ParallaxLayer>
    </section>
  );
};
