import { Camera, Wine, Gift } from "lucide-react";
import scenePalaceCorridor from "@/assets/scene-palace-corridor.jpg";
import Reveal from "@/components/Reveal";
import SceneBackground from "@/components/SceneBackground";
import CinematicLayer from "@/components/CinematicLayer";
import Tilt3D from "@/components/Tilt3D";

const items = [
  { icon: Camera, title: "PHOTOS", text: "We're aiming for an unplugged ceremony — please be present in the moment." },
  { icon: Wine, title: "STAFF", text: "Our wedding staff will be on hand to assist you throughout the celebrations." },
  { icon: Gift, title: "GIFTS", text: "Your presence is the greatest gift — but a blessing card is most welcome." },
];

const ThingsToKnow = () => (
  <section data-scene="details" className="relative py-24 px-6 text-ivory overflow-hidden">
    <SceneBackground
      src={scenePalaceCorridor}
      alt="Palace corridor with brass lanterns at golden hour"
      overlayClass="bg-gradient-to-b from-[hsl(28_70%_22%/0.78)] via-[hsl(35_60%_20%/0.75)] to-night/85"
      speed={0.24}
      zoom={0.12}
      tilt={3}
    />
    <CinematicLayer lightBeam="bottom" motes={1} bokeh />

    <div className="relative z-10 max-w-5xl mx-auto">
      <Reveal>
        <p className="text-center font-cinzel text-xs text-gold-soft tracking-[0.4em] mb-3">
          ✦  THE  DETAILS  ✦
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-center text-ivory text-shadow-strong">
          THINGS TO
        </h2>
        <h2 className="font-display text-5xl md:text-7xl text-center text-ivory mb-6 text-shadow-strong">
          KNOW
        </h2>
        <p className="text-center font-serif-body italic text-ivory/95 max-w-2xl mx-auto mb-16 text-lg text-shadow-strong">
          To help you feel at ease and celebrate with us, here are a few thoughtful details
          we'd love for you to know before the big day.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 80}>
            <Tilt3D max={7}>
              <div className="text-center">
                <Icon className="h-9 w-9 mx-auto text-gold-soft mb-4" strokeWidth={1.2} />
                <h4 className="font-cinzel text-sm tracking-[0.3em] text-ivory mb-3 text-shadow-strong">{title}</h4>
                <p className="font-serif-body italic text-base text-ivory/95 leading-relaxed text-shadow-strong">{text}</p>
              </div>
            </Tilt3D>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ThingsToKnow;
