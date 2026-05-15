import Hero from "@/components/sections/Hero";
import Invite from "@/components/sections/Invite";
import Events from "@/components/sections/Events";
import BrideGroom from "@/components/sections/BrideGroom";
import ThingsToKnow from "@/components/sections/ThingsToKnow";
import Countdown from "@/components/sections/Countdown";
import Footer from "@/components/sections/Footer";
import MusicToggle from "@/components/MusicToggle";
import FloatingPetals from "@/components/FloatingPetals";
import SceneBlend from "@/components/SceneBlend";

/**
 * Story flow — every scene shares a bronze / amber / mustard golden-hour palette
 * but tells a different palace moment. SceneBlends keep neighboring sections
 * visually continuous so the journey feels like one cinematic film.
 *  Hero (sunset)            → Invite (palace hall)
 *  Invite (hall)            → Events (ballroom at dusk)
 *  Events (ballroom)        → Couple (palace garden)
 *  Couple (garden)          → Details (palace corridor)
 *  Details (corridor)       → Countdown (palace terrace at twilight)
 *  Countdown (twilight)     → Footer (emerald close)
 */
const Index = () => {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <FloatingPetals />
      <MusicToggle />

      <Hero />
      <SceneBlend from="hsl(28 70% 24% / 0.95)" to="hsl(30 65% 22% / 0.95)" />
      <Invite />
      <SceneBlend from="hsl(30 65% 22% / 0.95)" to="hsl(28 65% 20% / 0.95)" />
      <Events />
      <SceneBlend from="hsl(28 65% 20% / 0.95)" to="hsl(32 60% 24% / 0.95)" />
      <BrideGroom />
      <SceneBlend from="hsl(32 60% 24% / 0.95)" to="hsl(28 60% 20% / 0.95)" />
      <ThingsToKnow />
      <SceneBlend from="hsl(28 60% 20% / 0.95)" to="hsl(25 55% 16% / 0.95)" />
      <Countdown />
      <SceneBlend from="hsl(25 55% 16% / 0.95)" to="hsl(162 38% 28% / 0.95)" />
      <Footer />
    </main>
  );
};

export default Index;
