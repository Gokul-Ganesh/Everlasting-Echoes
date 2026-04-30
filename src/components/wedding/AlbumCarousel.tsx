import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CircularGallery, type GalleryItem } from "@/components/ui/circular-gallery-2";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import floral from "@/assets/tpl-floral.jpg";
import royal from "@/assets/tpl-royal.jpg";
import minimal from "@/assets/tpl-minimal.jpg";
import rustic from "@/assets/tpl-rustic.jpg";
import garden from "@/assets/tpl-garden.jpg";
import vintage from "@/assets/tpl-vintage.jpg";
import peony from "@/assets/tpl-peony.jpg";
import indian from "@/assets/tpl-indian.jpg";
import lumina from "@/assets/tpl-lumina.jpg";

type Template = GalleryItem & {
  id: string;
  description: string;
  demoPath?: string;
};

const templates: Template[] = [
  { id: "lumina", image: lumina, text: "LuminaLove", description: "A cinematic golden-hour palace invitation with parallax, countdown and floating petals.", demoPath: "/templates/lumina-love" },
  { id: "floral", image: floral, text: "Floral Romance", description: "Soft blossoms and pastel hues for a dreamy garden-style invitation." },
  { id: "royal", image: royal, text: "Royal Gold", description: "Regal gold ornaments and deep burgundy for a grand celebration." },
  { id: "minimal", image: minimal, text: "Modern Minimalist", description: "Clean serif typography on quiet ivory — understated elegance." },
  { id: "rustic", image: rustic, text: "Rustic Boho", description: "Earthy tones, dried florals and warm hand-lettered charm." },
  { id: "garden", image: garden, text: "Garden Fairy", description: "Whimsical greenery and fairy lights for an enchanted outdoor day." },
  { id: "vintage", image: vintage, text: "Classic Vintage", description: "Sepia portraits, lace borders and timeless old-world romance." },
  { id: "peony", image: peony, text: "Peony Blush", description: "Lush peonies and blush pinks for a soft, feminine reveal." },
  { id: "indian", image: indian, text: "Indian Heritage", description: "Mandala motifs, marigold golds and rich ceremonial colour." },
];

export function AlbumCarousel() {
  const [active, setActive] = useState<Template | null>(null);

  return (
    <section
      id="templates"
      className="relative overflow-hidden bg-gradient-to-b from-[oklch(0.985_0.012_80)] to-[oklch(0.95_0.03_60)] py-24"
    >
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="font-script text-3xl text-[oklch(0.65_0.13_75)]">Our Collection</p>
        <h2 className="mt-2 font-serif text-5xl text-[oklch(0.22_0.03_25)] sm:text-6xl">
          The <em className="text-gradient-gold">Wedding Templates</em> Album
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[oklch(0.45_0.03_30)]">
          Drift through our designs — they glide gently in 3D, just like turning the pages of a love letter.
        </p>
      </div>

      <div
        className="relative mx-auto mt-12 h-[600px] w-full max-w-7xl px-2"
        style={{ color: "oklch(0.32 0.09 18)" }}
      >
        <CircularGallery
          items={templates}
          bend={3}
          borderRadius={0.06}
          scrollSpeed={2}
          scrollEase={0.05}
          autoRotateSpeed={0.015}
          fontClassName="font-serif"
        />
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-6">
        <p className="text-center text-sm uppercase tracking-[0.3em] text-[oklch(0.5_0.05_40)]">
          Tap a template to preview
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t)}
              className="group relative overflow-hidden rounded-xl ring-1 ring-[oklch(0.85_0.05_60)] transition hover:ring-[oklch(0.65_0.13_75)] hover:shadow-xl"
            >
              <img
                src={t.image}
                alt={t.text}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-left">
                <p className="font-serif text-sm text-white">{t.text}</p>
                <p className="text-[10px] uppercase tracking-widest text-[oklch(0.85_0.12_75)]">₹2000</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-2xl overflow-hidden border-[oklch(0.85_0.12_75/0.4)] bg-[oklch(0.99_0.005_80)] p-0">
          {active && (
            <>
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img src={active.image} alt={active.text} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[oklch(0.92_0.1_80)]">Template</p>
                    <h3 className="font-serif text-3xl text-white">{active.text}</h3>
                  </div>
                  <span className="rounded-full bg-[oklch(0.85_0.12_75)] px-4 py-1.5 font-serif text-lg text-[oklch(0.2_0.05_30)]">
                    ₹2000
                  </span>
                </div>
              </div>
              <div className="p-6">
                <DialogHeader>
                  <DialogTitle className="sr-only">{active.text}</DialogTitle>
                  <DialogDescription className="text-base text-[oklch(0.35_0.03_30)]">
                    {active.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {active.demoPath ? (
                    <Button asChild className="flex-1 bg-[oklch(0.32_0.09_18)] text-[oklch(0.96_0.02_85)] hover:bg-[oklch(0.4_0.1_25)]">
                      <Link to={active.demoPath} target="_blank">
                        ▶  View Demo
                      </Link>
                    </Button>
                  ) : (
                    <Button disabled className="flex-1">Demo coming soon</Button>
                  )}
                  <Button
                    variant="outline"
                    className="flex-1 border-[oklch(0.65_0.13_75)] text-[oklch(0.32_0.09_18)] hover:bg-[oklch(0.95_0.05_75)]"
                  >
                    Buy for ₹2000
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
