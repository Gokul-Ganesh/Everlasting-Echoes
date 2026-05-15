import { SceneHero } from "@/components/wedding/SceneHero";
import { SceneNames } from "@/components/wedding/SceneNames";
import { SceneJourney } from "@/components/wedding/SceneJourney";
import { ScenePhoto } from "@/components/wedding/ScenePhoto";
import { SceneEvents } from "@/components/wedding/SceneEvents";
import { SceneCountdown } from "@/components/wedding/SceneCountdown";
import { SceneRSVP } from "@/components/wedding/SceneRSVP";

const Index = () => {
  return (
    <main className="relative bg-background">
      {/* Floating sticky RSVP pill — like the reference */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-paper/90 backdrop-blur-md border border-ink/20 rounded-full pl-4 pr-1 py-1 shadow-[var(--shadow-paper)]">
        <span className="font-deco text-[10px] md:text-xs tracking-widest text-ink uppercase">RSVP</span>
        <span className="bg-ink text-paper font-deco text-[10px] md:text-xs tracking-widest rounded-full px-3 py-2 uppercase">
          ✈ Feb 14 '26
        </span>
      </div>

      <h1 className="sr-only">Aarav & Meera — A Vintage Travel Wedding Invitation</h1>

      <SceneHero />
      <SceneNames />
      <SceneJourney />
      <ScenePhoto />
      <SceneEvents />
      <SceneCountdown />
      <SceneRSVP />

      <footer className="bg-ink text-paper py-12 text-center font-typewriter text-xs tracking-widest">
        <p>— PASSPORT TO FOREVER · 2026 —</p>
      </footer>
    </main>
  );
};

export default Index;
