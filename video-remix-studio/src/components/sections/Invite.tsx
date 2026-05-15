import ganesha from "@/assets/ganesha.png";
import scenePalaceHall from "@/assets/scene-palace-hall.jpg";
import Reveal from "@/components/Reveal";
import SceneBackground from "@/components/SceneBackground";
import CinematicLayer from "@/components/CinematicLayer";
import Tilt3D from "@/components/Tilt3D";

const Invite = () => (
  <section data-scene="invite" className="relative text-ivory py-24 px-6 overflow-hidden">
    <SceneBackground
      src={scenePalaceHall}
      alt="Palace marble hall at golden hour"
      overlayClass="bg-gradient-to-b from-[hsl(28_70%_22%/0.82)] via-[hsl(32_65%_20%/0.78)] to-night/85"
      speed={0.3}
      zoom={0.15}
      tilt={3}
    />
    <CinematicLayer lightBeam="top-left" motes={1.1} bokeh />

    <div className="relative z-10 max-w-2xl mx-auto text-center">
      <Reveal>
        <Tilt3D max={6}>
          <img
            src={ganesha}
            alt="Ganesha"
            className="mx-auto h-32 md:h-40 mb-8 opacity-95 animate-glow-pulse"
            width={512}
            height={512}
            loading="lazy"
          />
        </Tilt3D>
      </Reveal>

      <Reveal delay={150}>
        <p className="font-serif-body italic text-lg md:text-xl text-ivory/90 mb-2 text-shadow-strong">
          With the heavenly blessings of
        </p>
        <p className="font-serif-body text-base md:text-lg text-ivory/80 mb-6 text-shadow-strong whitespace-pre-line">
          Madhavan Chettiyar &amp; Saroja{"\n"}
          KrishnaSamy Chettiyar &amp; Gnanambal
        </p>

        <div className="divider-ornament text-gold-soft my-6 max-w-xs mx-auto">
          <span>✦</span>
        </div>

        <p className="font-serif-body text-base md:text-lg text-ivory/90 mb-10 text-shadow-strong">
          Mrs. Vanitha &amp; Mr. JayaPrakash
        </p>
      </Reveal>

      <Reveal delay={300}>
        <Tilt3D max={5}>
          <h2 className="font-display text-7xl md:text-9xl text-ivory tracking-wide my-4 text-shadow-strong">
            INVITE
          </h2>
        </Tilt3D>
        <p className="font-serif-body italic text-lg md:text-xl text-ivory/90 mt-6 text-shadow-strong">
          You to join us in the wedding celebrations of
        </p>
      </Reveal>

      <Reveal delay={500}>
        <Tilt3D max={6}>
          <div className="mt-16 mb-4">
            <h3 className="font-display text-6xl md:text-8xl text-ivory leading-tight text-shadow-strong">
              Vishnu Kumar
            </h3>
            <p className="font-script text-5xl md:text-7xl text-gold-soft my-2">&amp;</p>
            <h3 className="font-display text-6xl md:text-8xl text-ivory leading-tight text-shadow-strong">
              Hari Priya
            </h3>
          </div>
        </Tilt3D>

        <div className="grid grid-cols-2 gap-8 mt-12 text-sm md:text-base">
          <div>
            <p className="font-serif-body italic text-ivory/80 text-shadow-strong">Son of</p>
            <p className="font-serif-body text-ivory mt-1 text-shadow-strong whitespace-pre-line">
              Mr. Gopinath{"\n"}&amp;{"\n"}Mrs. Manjula Devi
            </p>
          </div>
          <div>
            <p className="font-serif-body italic text-ivory/80 text-shadow-strong">Daughter of</p>
            <p className="font-serif-body text-ivory mt-1 text-shadow-strong whitespace-pre-line">
              Mr. JayaPrakash{"\n"}&amp;{"\n"}Mrs. Vanitha
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Invite;
