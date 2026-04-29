import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/wedding/Hero";
import { AlbumCarousel } from "@/components/wedding/AlbumCarousel";
import { Features } from "@/components/wedding/Features";
import { FooterCTA } from "@/components/wedding/FooterCTA";
import { ParallaxComponent } from "@/components/ui/parallax-scrolling";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Forever Invitations — Beautiful Wedding Invitation Templates" },
      {
        name: "description",
        content:
          "Cinematic, animated wedding invitation templates. Floral, royal gold, minimalist and more — share your love story anywhere.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <AlbumCarousel />
      <ParallaxComponent />
      <Features />
      <FooterCTA />
    </main>
  );
}
