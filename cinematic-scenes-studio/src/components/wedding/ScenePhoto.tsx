import { useSectionProgress, ParallaxLayer } from "@/lib/parallax";
import paper from "@/assets/paper.jpg";
import frame from "@/assets/frame.png";
import cloud from "@/assets/cloud.png";
import compass from "@/assets/compass.png";
import corner from "@/assets/corner.png";

export const ScenePhoto = () => {
  const { ref, p } = useSectionProgress();
  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden flex items-center justify-center py-24">
      <div className="absolute inset-0">
        <img src={paper} alt="" className="w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-br from-postal-red/10 via-transparent to-gold/10" />
      </div>

      {/* L1 spinning compass back */}
      <ParallaxLayer progress={p} speed={-150} rotate={120} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] opacity-15">
        <img src={compass} alt="" />
      </ParallaxLayer>

      {/* L2 clouds */}
      <ParallaxLayer progress={p} speed={200} xRange={[0, -150]} className="absolute top-[10%] left-[-3%] w-72 opacity-60">
        <img src={cloud} alt="" />
      </ParallaxLayer>
      <ParallaxLayer progress={p} speed={350} xRange={[0, 200]} className="absolute bottom-[10%] right-[-3%] w-80 opacity-70">
        <img src={cloud} alt="" />
      </ParallaxLayer>

      {/* L3 corners */}
      <img src={corner} alt="" className="absolute top-0 left-0 w-40 md:w-56 opacity-80" />
      <img src={corner} alt="" className="absolute top-0 right-0 w-40 md:w-56 opacity-80 scale-x-[-1]" />
      <img src={corner} alt="" className="absolute bottom-0 left-0 w-40 md:w-56 opacity-80 scale-y-[-1]" />
      <img src={corner} alt="" className="absolute bottom-0 right-0 w-40 md:w-56 opacity-80 scale-x-[-1] scale-y-[-1]" />

      {/* L4 main frame with photo */}
      <ParallaxLayer progress={p} speed={-80} scale={[0.85, 1.05]} className="relative z-10 max-w-md md:max-w-lg">
        <div className="relative animate-float-y">
          <img src={frame} alt="" className="w-full drop-shadow-[0_30px_40px_hsl(20_40%_20%/0.5)]" />
          {/* Photo inside the oval */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[62%] h-[68%] rounded-[50%] overflow-hidden mt-[-2%]">
              <div className="w-full h-full bg-gradient-to-br from-postal-red/30 via-gold/30 to-teal/30 flex items-center justify-center">
                <div className="text-center px-4">
                  <p className="font-script text-3xl md:text-5xl text-ink">A & M</p>
                  <p className="font-typewriter text-[10px] md:text-xs text-ink-soft mt-2 tracking-widest">EST. 2017</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ParallaxLayer>

      {/* L5 caption */}
      <ParallaxLayer progress={p} speed={-180} opacity={[0, 1]} className="absolute bottom-20 inset-x-0 text-center px-6">
        <p className="font-script text-3xl md:text-5xl text-postal-red">"Of all the places, with you"</p>
      </ParallaxLayer>
    </section>
  );
};
