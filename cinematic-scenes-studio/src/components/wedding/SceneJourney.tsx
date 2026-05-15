import { useSectionProgress, ParallaxLayer } from "@/lib/parallax";
import bgMap from "@/assets/bg-map.jpg";
import plane from "@/assets/plane.png";
import cloud from "@/assets/cloud.png";
import eiffel from "@/assets/eiffel.png";
import bigben from "@/assets/bigben.png";
import santorini from "@/assets/santorini.png";
import taj from "@/assets/taj.png";

const stops = [
  { city: "London", year: "2017", note: "We met in the rain", img: bigben, w: "w-32 md:w-44" },
  { city: "Paris", year: "2019", note: "First 'I love you'", img: eiffel, w: "w-36 md:w-52" },
  { city: "Santorini", year: "2022", note: "She said yes", img: santorini, w: "w-44 md:w-64" },
  { city: "Agra", year: "2026", note: "Forever begins", img: taj, w: "w-48 md:w-72" },
];

export const SceneJourney = () => {
  const { ref, p } = useSectionProgress();
  return (
    <section ref={ref} className="relative min-h-[200vh] overflow-hidden">
      {/* L1 sticky background map */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <ParallaxLayer progress={p} speed={-150} scale={[1, 1.4]} className="absolute inset-0">
          <img src={bgMap} alt="" className="w-full h-full object-cover" />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-b from-paper/50 via-transparent to-paper/60" />

        {/* L2 drifting clouds at multiple depths */}
        <ParallaxLayer progress={p} speed={300} xRange={[0, -200]} className="absolute top-[10%] left-[5%] w-72 opacity-60">
          <img src={cloud} alt="" />
        </ParallaxLayer>
        <ParallaxLayer progress={p} speed={500} xRange={[0, 250]} className="absolute top-[30%] right-[5%] w-56 opacity-80">
          <img src={cloud} alt="" />
        </ParallaxLayer>
        <ParallaxLayer progress={p} speed={700} xRange={[0, -300]} className="absolute bottom-[15%] left-[15%] w-48 opacity-90">
          <img src={cloud} alt="" />
        </ParallaxLayer>

        {/* L3 plane flying along the route */}
        <ParallaxLayer progress={p} speed={0} xRange={[-200, 1400]} rotate={15}
          className="absolute top-[40%] left-0 w-40 md:w-56">
          <img src={plane} alt="" className="drop-shadow-[0_20px_30px_hsl(20_40%_20%/0.4)]" />
        </ParallaxLayer>

        {/* L4 SVG dotted route */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" fill="none" preserveAspectRatio="none">
          <path
            d="M 100 600 Q 300 200, 500 400 T 900 300 Q 1050 200, 1100 500"
            stroke="hsl(var(--postal-red))"
            strokeWidth="3"
            strokeDasharray="2 12"
            strokeLinecap="round"
            opacity="0.7"
            style={{
              strokeDasharray: 1500,
              strokeDashoffset: 1500 - p * 1500,
            }}
          />
        </svg>

        {/* L5 title */}
        <ParallaxLayer progress={p} speed={100} opacity={[1, 0.3]} className="absolute top-10 inset-x-0 text-center">
          <p className="font-typewriter text-xs tracking-[0.4em] text-postal-red uppercase">Chapter II</p>
          <h3 className="font-display italic text-5xl md:text-7xl text-ink mt-2">Our Journey</h3>
          <p className="font-serif-elegant text-ink-soft mt-2">Where it all began...</p>
        </ParallaxLayer>
      </div>

      {/* L6 destination cards stacking vertically with parallax entry */}
      <div className="relative -mt-[100vh] pt-[60vh] pb-32 space-y-32 md:space-y-48 px-6 md:px-20">
        {stops.map((s, i) => (
          <DestinationCard key={s.city} {...s} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
};

const DestinationCard = ({
  city, year, note, img, w, flip,
}: { city: string; year: string; note: string; img: string; w: string; flip: boolean }) => {
  const { ref, p } = useSectionProgress();
  return (
    <div ref={ref} className={`relative flex ${flip ? 'justify-end' : 'justify-start'}`}>
      <ParallaxLayer
        progress={p}
        speed={-120}
        xRange={flip ? [200, 0] : [-200, 0]}
        opacity={[0, 1]}
        className="max-w-md"
      >
        <div className="relative bg-paper/95 backdrop-blur-sm border-2 border-gold/40 p-6 md:p-8 shadow-[var(--shadow-floating)] rotate-[-1deg]">
          {/* tape effect */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-postal-red/30 rotate-[-3deg]" />
          <p className="font-typewriter text-xs text-postal-red tracking-widest">{year}</p>
          <h4 className="font-display text-4xl md:text-5xl text-ink mt-1">{city}</h4>
          <img src={img} alt={city} loading="lazy" className={`${w} mx-auto my-4 drop-shadow-lg`} />
          <p className="font-script text-2xl text-ink-soft text-center">{note}</p>
        </div>
      </ParallaxLayer>
    </div>
  );
};
