import { useSectionProgress, ParallaxLayer } from "@/lib/parallax";
import paper from "@/assets/paper.jpg";
import stamp from "@/assets/stamp.png";
import cloud from "@/assets/cloud.png";
import compass from "@/assets/compass.png";

const events = [
  { name: "Mehendi", date: "Feb 12, 2026", time: "4:00 PM", venue: "The Garden Lawns", icon: "🌿" },
  { name: "Sangeet", date: "Feb 13, 2026", time: "7:00 PM", venue: "Crystal Ballroom", icon: "🎶" },
  { name: "Wedding", date: "Feb 14, 2026", time: "5:30 PM", venue: "Taj Heritage, Agra", icon: "💍" },
  { name: "Reception", date: "Feb 15, 2026", time: "8:00 PM", venue: "Skyline Terrace", icon: "🥂" },
];

export const SceneEvents = () => {
  const { ref, p } = useSectionProgress();
  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden py-24">
      <div className="absolute inset-0">
        <img src={paper} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/40 via-paper/10 to-paper/40" />
      </div>

      {/* L1 distant compass */}
      <ParallaxLayer progress={p} speed={-200} rotate={90} className="absolute top-10 right-10 w-96 opacity-10">
        <img src={compass} alt="" />
      </ParallaxLayer>

      {/* L2 clouds */}
      <ParallaxLayer progress={p} speed={250} xRange={[0, -180]} className="absolute top-[20%] left-[-5%] w-64 opacity-50">
        <img src={cloud} alt="" />
      </ParallaxLayer>
      <ParallaxLayer progress={p} speed={400} xRange={[0, 220]} className="absolute bottom-[10%] right-[-5%] w-72 opacity-60">
        <img src={cloud} alt="" />
      </ParallaxLayer>

      {/* L3 floating stamp */}
      <ParallaxLayer progress={p} speed={150} rotate={-45} className="absolute top-[8%] right-[12%] w-28 md:w-36 opacity-80">
        <div className="relative animate-pulse-stamp">
          <img src={stamp} alt="" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="font-deco text-[7px] md:text-[10px] text-postal-red">SAVE</p>
            <p className="font-deco text-[7px] md:text-[10px] text-postal-red">THE DATE</p>
          </div>
        </div>
      </ParallaxLayer>

      {/* L4 title */}
      <ParallaxLayer progress={p} speed={-80} className="relative z-10 text-center mb-16 px-6">
        <p className="font-typewriter text-xs tracking-[0.4em] text-postal-red uppercase">Chapter III</p>
        <h3 className="font-display italic text-5xl md:text-7xl text-ink mt-2">The Itinerary</h3>
        <p className="font-serif-elegant text-ink-soft mt-2 max-w-md mx-auto">
          Pack your bags — four days, one celebration of love.
        </p>
      </ParallaxLayer>

      {/* L5 event tickets grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-5xl mx-auto px-6">
        {events.map((e, i) => (
          <EventTicket key={e.name} {...e} index={i} />
        ))}
      </div>
    </section>
  );
};

const EventTicket = ({ name, date, time, venue, icon, index }: any) => {
  const { ref, p } = useSectionProgress();
  return (
    <div ref={ref}>
      <ParallaxLayer
        progress={p}
        speed={-60}
        opacity={[0, 1]}
        xRange={index % 2 === 0 ? [-80, 0] : [80, 0]}
        rotate={index % 2 === 0 ? -2 : 2}
      >
        <div className="relative bg-paper border-2 border-dashed border-gold/60 p-6 md:p-8 shadow-[var(--shadow-paper)] hover:shadow-[var(--shadow-floating)] transition-shadow">
          {/* perforation */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background -ml-2" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background -mr-2" />

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-typewriter text-[10px] text-postal-red tracking-widest uppercase">Boarding Pass</p>
              <h4 className="font-display italic text-4xl md:text-5xl text-ink mt-1">{name}</h4>
            </div>
            <div className="text-5xl">{icon}</div>
          </div>

          <div className="border-t border-dashed border-gold/40 my-4" />

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-typewriter text-[10px] text-ink-soft uppercase tracking-widest">Date</p>
              <p className="font-serif-elegant text-lg text-ink">{date}</p>
            </div>
            <div>
              <p className="font-typewriter text-[10px] text-ink-soft uppercase tracking-widest">Time</p>
              <p className="font-serif-elegant text-lg text-ink">{time}</p>
            </div>
            <div className="col-span-2">
              <p className="font-typewriter text-[10px] text-ink-soft uppercase tracking-widest">Venue</p>
              <p className="font-serif-elegant text-lg text-ink">{venue}</p>
            </div>
          </div>
        </div>
      </ParallaxLayer>
    </div>
  );
};
