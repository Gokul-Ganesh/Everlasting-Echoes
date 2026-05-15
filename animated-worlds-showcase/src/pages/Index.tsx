import HeroScene from "@/components/wedding/HeroScene";
import CinematicScene from "@/components/wedding/CinematicScene";
import SceneDivider from "@/components/wedding/SceneDivider";
import FinaleScene from "@/components/wedding/FinaleScene";

import scene2 from "@/assets/scene-2-proposal.jpg";
import scene3 from "@/assets/scene-3-ceremony.jpg";
import scene4 from "@/assets/scene-4-reception.jpg";
import scene5 from "@/assets/scene-5-journey.jpg";
import scene6 from "@/assets/scene-6-garden.jpg";
import scene7 from "@/assets/scene-7-cafe.jpg";

const Index = () => {
  return (
    <main className="relative bg-background text-foreground">
      <h1 className="sr-only">Eilidh and Étienne — Wedding Invitation, From the Highlands to Paris</h1>

      <HeroScene />

      <CinematicScene
        index={1}
        image={scene2}
        alt="Groom proposing on a heather highland cliff at sunset"
        eyebrow="Chapter One · The Proposal"
        title="She said yes"
        subtitle="on a windswept cliff"
        body={<>Beneath an old oak, with a flock of birds rising through the gold sky, a single question changed two lives forever.</>}
        align="left"
        particles="heather"
        particleCount={32}
      />

      <CinematicScene
        index={2}
        image={scene3}
        alt="Candlelit Scottish chapel ceremony with stained glass light"
        eyebrow="Chapter Two · The Ceremony"
        title="The Vows"
        subtitle="by candlelight"
        body={<>A stone chapel. A hundred candles. Stained glass scattering rubies and sapphires across the aisle. A walk that took a lifetime to begin and a moment to remember.</>}
        align="center"
        particles="ember"
        particleCount={24}
        overlayOpacity={0.55}
      />

      <CinematicScene
        index={3}
        image={scene4}
        alt="Highland castle reception in the great hall with a roaring fireplace"
        eyebrow="Chapter Three · The Reception"
        title="A Highland Feast"
        subtitle="and our first dance"
        body={<>Tartan, fire, and the wail of a piper. Glasses raised, hearts open, and a slow turn beside the great fireplace as the castle filled with song.</>}
        align="right"
        particles="ember"
        particleCount={28}
      />

      <SceneDivider label="Intermission · The Journey" />

      <CinematicScene
        index={4}
        image={scene5}
        alt="Vintage steam train crossing the Glenfinnan viaduct, landscape transitioning to French lavender fields"
        eyebrow="Chapter Four · The Journey"
        title="From mist"
        subtitle="to lavender"
        body={<>A train rolled south through the highlands, across the channel, into a country where the sky turned violet and the fields smelled of summer.</>}
        align="left"
        particles="steam"
        particleCount={22}
        overlayOpacity={0.4}
      />

      <CinematicScene
        index={5}
        image={scene6}
        alt="Parisian Versailles-style garden reception with fairy lights and rose petals"
        eyebrow="Chapter Five · The Garden Party"
        title="Sous les étoiles"
        subtitle="dancing under the lights"
        body={<>Champagne in crystal. Fairy lights waking up the garden one by one. A waltz the world watched from behind soft-focus champagne flutes.</>}
        align="center"
        particles="rose"
        particleCount={34}
      />

      <CinematicScene
        index={6}
        image={scene7}
        alt="Top-down Parisian café table with map, polaroids, lavender, coffee cups and a pocket watch"
        eyebrow="Chapter Six · The Details"
        title="Save these"
        subtitle="petites notes"
        align="left"
        particles="steam"
        particleCount={14}
        overlayOpacity={0.3}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
          {[
            { k: "Venue", v: "Château de Glenfinnan & Jardin des Tuileries" },
            { k: "Dress Code", v: "Black tie · Tartan welcome" },
            { k: "RSVP", v: "Before 1 August 2026" },
            { k: "Hashtag", v: "#HighlandsToParis" },
          ].map((d) => (
            <div key={d.k} className="rounded-lg border border-primary/30 bg-background/40 backdrop-blur-md p-4 text-left">
              <p className="font-sans-elegant text-[10px] text-primary mb-2">{d.k}</p>
              <p className="font-display text-sm text-foreground/90 leading-snug">{d.v}</p>
            </div>
          ))}
        </div>
      </CinematicScene>

      <FinaleScene />

      <footer className="relative z-10 py-10 text-center bg-background">
        <p className="font-script text-2xl text-primary">Merci · Tapadh leat</p>
        <p className="font-sans-elegant text-[10px] text-foreground/50 tracking-[0.4em] mt-2">
          Eilidh &amp; Étienne · 2026
        </p>
      </footer>
    </main>
  );
};

export default Index;
