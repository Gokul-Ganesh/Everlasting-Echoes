import bride from "@/assets/bride-ghibli.jpg";
import groom from "@/assets/groom-ghibli.jpg";
import floral from "@/assets/floral-corner.png";
import scenePalaceGarden from "@/assets/scene-palace-garden.jpg";
import Reveal from "@/components/Reveal";
import SceneBackground from "@/components/SceneBackground";
import CinematicLayer from "@/components/CinematicLayer";
import Tilt3D from "@/components/Tilt3D";

const PortraitFrame = ({ src, alt, name, role, bio }: { src: string; alt: string; name: string; role: string; bio: string }) => (
  <Reveal>
    <Tilt3D max={9}>
      <div className="relative max-w-sm mx-auto">
        <img src={floral} alt="" aria-hidden className="absolute -top-10 -left-6 w-28 -rotate-12 opacity-90 z-10" />
        <img src={floral} alt="" aria-hidden className="absolute -top-10 -right-6 w-28 rotate-[100deg] opacity-90 z-10" />

        <div className="relative bg-ivory p-3 rounded-t-full overflow-hidden shadow-[var(--shadow-card)] border-4 border-gold-soft/40">
          <img
            src={src}
            alt={alt}
            className="w-full aspect-[3/4] object-cover rounded-t-full"
            loading="lazy"
            width={1080}
            height={1440}
          />
        </div>

        <div className="text-center mt-6">
          <p className="font-cinzel text-[11px] text-gold-soft tracking-[0.4em] text-shadow-strong">{role}</p>
          <h3 className="font-display text-4xl md:text-5xl text-ivory mt-2 text-shadow-strong">{name}</h3>
          <p className="font-serif-body italic text-ivory/95 text-base mt-3 max-w-xs mx-auto leading-relaxed text-shadow-strong">{bio}</p>
        </div>
      </div>
    </Tilt3D>
  </Reveal>
);

const BrideGroom = () => (
  <section data-scene="couple" className="relative py-24 px-6 overflow-hidden">
    <SceneBackground
      src={scenePalaceGarden}
      alt="Palace garden courtyard at golden hour"
      overlayClass="bg-gradient-to-b from-[hsl(28_70%_28%/0.78)] via-[hsl(35_65%_25%/0.7)] to-night/82"
      speed={0.26}
      zoom={0.13}
      tilt={3}
    />
    <CinematicLayer lightBeam="top-right" motes={1} bokeh />

    <div className="relative z-10">
      <Reveal>
        <p className="text-center font-cinzel text-xs text-gold-soft tracking-[0.4em] mb-3">
          ✦  THE COUPLE  ✦
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-center text-ivory mb-3 text-shadow-strong">
          Meet the
        </h2>
        <h2 className="font-display text-5xl md:text-7xl text-center text-ivory mb-16 text-shadow-strong">
          BRIDE AND GROOM
        </h2>
        <p className="text-center font-serif-body italic text-ivory/95 max-w-xl mx-auto mb-16 text-lg text-shadow-strong">
          We are both so delighted that you are able to join us in celebrating
          what we know will be one of the most special days of our lives.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-16 max-w-4xl mx-auto">
        <PortraitFrame
          src={groom}
          alt="Vishnu Kumar the groom"
          name="Vishnu Kumar"
          role="THE GROOM"
          bio="A dreamer with a knack for adventure, Vishnu Kumar brings warmth and laughter wherever he goes."
        />
        <PortraitFrame
          src={bride}
          alt="Hari Priya the bride"
          name="Hari Priya"
          role="THE BRIDE"
          bio="Graceful and full of light, Hari Priya finds magic in every quiet moment and the people she loves."
        />
      </div>
    </div>
  </section>
);

export default BrideGroom;
