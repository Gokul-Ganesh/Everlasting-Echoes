import floral from "@/assets/floral-corner.png";
import scenePalaceBallroom from "@/assets/scene-palace-ballroom.jpg";
import Reveal from "@/components/Reveal";
import SceneBackground from "@/components/SceneBackground";
import CinematicLayer from "@/components/CinematicLayer";
import Tilt3D from "@/components/Tilt3D";

const events = [
  { name: "ENGAGEMENT", date: "25th May, 2026", time: "6:30 PM onwards", venue: "Dharmapuram Adhinam Mahal" },
];

const EventCard = ({ name, date, time, venue }: { name: string; date: string; time: string; venue: string }) => (
  <Reveal>
    <Tilt3D max={10}>
      <div className="relative bg-ivory rounded-[50%/35%] aspect-[3/4] flex flex-col items-center justify-center text-center px-8 py-12 shadow-[var(--shadow-card)] border-2 border-gold-soft/50">
        <img src={floral} alt="" aria-hidden className="absolute -top-3 -left-3 w-20 md:w-24 -rotate-12 opacity-90" loading="lazy" />
        <img src={floral} alt="" aria-hidden className="absolute -top-3 -right-3 w-20 md:w-24 rotate-90 opacity-90" loading="lazy" />
        <h3 className="font-display text-3xl md:text-4xl text-emerald-deep tracking-wider mb-4">
          {name}
        </h3>
        <div className="divider-ornament text-gold-deep w-20 mb-4"><span>✦</span></div>
        <p className="font-cinzel text-sm text-foreground/85 mb-2">{date}</p>
        <p className="font-serif-body italic text-base text-foreground/75">{time}</p>
        <p className="font-cinzel text-xs text-gold-deep mt-3 tracking-widest">{venue}</p>
      </div>
    </Tilt3D>
  </Reveal>
);

const Events = () => (
  <section data-scene="events" className="relative py-24 px-6 text-ivory overflow-hidden">
    <SceneBackground
      src={scenePalaceBallroom}
      alt="Palace ballroom glowing with brass lamps at sunset"
      overlayClass="bg-gradient-to-b from-[hsl(25_70%_22%/0.78)] via-[hsl(32_65%_20%/0.72)] to-night/85"
      speed={0.28}
      zoom={0.14}
      tilt={4}
    />
    <CinematicLayer lightBeam="top-right" motes={1.2} bokeh />

    <div className="relative z-10 max-w-6xl mx-auto">
      <Reveal>
        <p className="font-cinzel text-center text-xs text-gold-soft tracking-[0.4em] mb-3">
          ✦  THE  CELEBRATIONS  ✦
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-center text-ivory mb-16 text-shadow-strong">
          Schedule of Events
        </h2>
      </Reveal>

      <div className="flex justify-center">
        <div className="w-full max-w-sm">
          {events.map((e) => <EventCard key={e.name} {...e} />)}
        </div>
      </div>

      <Reveal delay={200}>
        <div className="mt-24 text-center">
          <h3 className="font-display text-4xl md:text-6xl text-ivory text-shadow-strong">SEE THE</h3>
          <h3 className="font-display text-4xl md:text-6xl text-ivory text-shadow-strong">ROUTE</h3>
          <p className="font-serif-body italic text-ivory/95 mt-6 text-lg max-w-md mx-auto text-shadow-strong">
            392, Dharmapuram Adhinam Mahal,<br />
            North Masi Street,<br />
            Madurai - 1
          </p>
          <a
            href="https://maps.app.goo.gl/mfP62ZDfnD8UExgF7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 font-cinzel text-xs tracking-[0.3em] border border-ivory/70 text-ivory px-8 py-3 rounded-full hover:bg-ivory hover:text-emerald-deep transition-colors duration-500"
          >
            OPEN MAP
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Events;
