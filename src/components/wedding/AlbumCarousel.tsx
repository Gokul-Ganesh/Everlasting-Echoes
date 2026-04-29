import { useState } from "react";
import floral from "@/assets/tpl-floral.jpg";
import royal from "@/assets/tpl-royal.jpg";
import minimal from "@/assets/tpl-minimal.jpg";
import rustic from "@/assets/tpl-rustic.jpg";
import garden from "@/assets/tpl-garden.jpg";
import vintage from "@/assets/tpl-vintage.jpg";

const PAGES = [
  { name: "Floral Romance", img: floral, tag: "Soft & Dreamy" },
  { name: "Royal Gold", img: royal, tag: "Regal & Opulent" },
  { name: "Modern Minimalist", img: minimal, tag: "Clean & Quiet" },
  { name: "Rustic Boho", img: rustic, tag: "Earthy & Warm" },
  { name: "Garden Fairy", img: garden, tag: "Whimsical" },
  { name: "Classic Vintage", img: vintage, tag: "Timeless" },
];

export function AlbumCarousel() {
  const [page, setPage] = useState(0);
  const total = PAGES.length;

  const next = () => setPage((p) => Math.min(p + 1, total - 1));
  const prev = () => setPage((p) => Math.max(p - 1, 0));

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
          Turn the pages and discover a design that whispers your story.
        </p>
      </div>

      {/* Album */}
      <div className="relative mx-auto mt-16 flex max-w-5xl items-center justify-center px-6">
        <button
          onClick={prev}
          disabled={page === 0}
          aria-label="Previous page"
          className="absolute left-2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[oklch(0.32_0.09_18)] text-[oklch(0.985_0.012_80)] shadow-lg transition disabled:opacity-30 hover:scale-110 sm:left-8"
        >
          ‹
        </button>

        <div className="perspective-1000 relative h-[520px] w-full max-w-3xl">
          {/* Album spine / back cover */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[oklch(0.32_0.09_18)] to-[oklch(0.22_0.05_18)] shadow-card" />
          <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[oklch(0.65_0.13_75)] opacity-40" />

          {/* Pages */}
          <div className="preserve-3d relative h-full w-full">
            {PAGES.map((p, i) => {
              const isFlipped = i < page;
              return (
                <div
                  key={p.name}
                  className="preserve-3d backface-hidden absolute inset-0 transition-transform duration-[1100ms]"
                  style={{
                    transformOrigin: "left center",
                    transform: isFlipped ? "rotateY(-170deg)" : "rotateY(0deg)",
                    zIndex: isFlipped ? i : total - i,
                    transitionTimingFunction: "cubic-bezier(0.645, 0.045, 0.355, 1)",
                  }}
                >
                  {/* Front face — only the right half (right page of album) */}
                  <div
                    className="backface-hidden absolute right-0 top-0 h-full w-1/2 overflow-hidden rounded-r-2xl border-l border-[oklch(0.88_0.025_60)] bg-[oklch(0.99_0.01_80)] shadow-card"
                  >
                    <div className="relative h-full w-full p-6">
                      <div className="relative h-[78%] w-full overflow-hidden rounded-md">
                        <img
                          src={p.img}
                          alt={p.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="mt-4 text-center">
                        <p className="font-script text-xl text-[oklch(0.65_0.13_75)]">{p.tag}</p>
                        <h3 className="font-serif text-2xl text-[oklch(0.22_0.03_25)]">
                          {p.name}
                        </h3>
                      </div>
                      <span className="absolute bottom-2 right-4 text-xs text-[oklch(0.55_0.03_30)]">
                        — {i + 1} —
                      </span>
                    </div>
                  </div>
                  {/* Back face (visible when flipped) */}
                  <div
                    className="backface-hidden absolute right-0 top-0 h-full w-1/2 rounded-r-2xl bg-[oklch(0.96_0.02_60)] shadow-card"
                    style={{ transform: "rotateY(180deg)" }}
                  >
                    <div className="flex h-full items-center justify-center p-6 text-center">
                      <p className="font-script text-3xl text-[oklch(0.65_0.13_75)]">
                        {p.name}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Static left page (current) */}
            <div className="pointer-events-none absolute left-0 top-0 z-0 h-full w-1/2 overflow-hidden rounded-l-2xl bg-[oklch(0.99_0.01_80)] p-6">
              <div className="flex h-full flex-col justify-center text-center">
                <p className="font-script text-2xl text-[oklch(0.65_0.13_75)]">Chapter {page + 1}</p>
                <h4 className="mt-3 font-serif text-3xl italic text-[oklch(0.22_0.03_25)]">
                  {PAGES[page].name}
                </h4>
                <div className="mx-auto my-4 h-px w-16 bg-[oklch(0.65_0.13_75)]" />
                <p className="px-4 text-sm leading-relaxed text-[oklch(0.45_0.03_30)]">
                  Crafted with elegant typography and hand-picked motifs, the {PAGES[page].name.toLowerCase()} collection sets the tone for an unforgettable celebration.
                </p>
                <button className="mx-auto mt-6 rounded-full bg-[oklch(0.32_0.09_18)] px-6 py-2 text-sm font-medium text-[oklch(0.985_0.012_80)] transition hover:bg-[oklch(0.78_0.13_22)]">
                  Live Preview
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={next}
          disabled={page === total - 1}
          aria-label="Next page"
          className="absolute right-2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[oklch(0.32_0.09_18)] text-[oklch(0.985_0.012_80)] shadow-lg transition disabled:opacity-30 hover:scale-110 sm:right-8"
        >
          ›
        </button>
      </div>

      {/* Page dots */}
      <div className="mt-10 flex justify-center gap-2">
        {PAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            aria-label={`Go to page ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === page ? "w-10 bg-[oklch(0.65_0.13_75)]" : "w-2 bg-[oklch(0.85_0.03_60)]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
