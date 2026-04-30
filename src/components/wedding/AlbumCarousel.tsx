import { CircularGallery, type GalleryItem } from "@/components/ui/circular-gallery-2";
import floral from "@/assets/tpl-floral.jpg";
import royal from "@/assets/tpl-royal.jpg";
import minimal from "@/assets/tpl-minimal.jpg";
import rustic from "@/assets/tpl-rustic.jpg";
import garden from "@/assets/tpl-garden.jpg";
import vintage from "@/assets/tpl-vintage.jpg";
import peony from "@/assets/tpl-peony.jpg";
import indian from "@/assets/tpl-indian.jpg";

const items: GalleryItem[] = [
  { image: floral, text: "Floral Romance" },
  { image: royal, text: "Royal Gold" },
  { image: minimal, text: "Modern Minimalist" },
  { image: rustic, text: "Rustic Boho" },
  { image: garden, text: "Garden Fairy" },
  { image: vintage, text: "Classic Vintage" },
  { image: peony, text: "Peony Blush" },
  { image: indian, text: "Indian Heritage" },
];

export function AlbumCarousel() {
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
          items={items}
          bend={3}
          borderRadius={0.06}
          scrollSpeed={2}
          scrollEase={0.05}
          autoRotateSpeed={0.015}
          fontClassName="font-serif"
        />
      </div>
    </section>
  );
}
