import { useState } from "react";
import { CircularGallery, type GalleryItem } from "@/components/ui/circular-gallery-2";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import royal from "@/assets/tpl-royal.jpg";
import minimal from "@/assets/tpl-minimal.jpg";
import rustic from "@/assets/tpl-rustic.jpg";
import garden from "@/assets/tpl-garden.jpg";
import vintage from "@/assets/tpl-vintage.jpg";
import peony from "@/assets/tpl-peony.jpg";
import lumina from "@/assets/tpl-lumina.jpg";
import beach from "@/assets/tpl-beach.jpg";
import travel from "@/assets/tpl-travel.jpg";
import videoRemix from "@/assets/tpl-video-remix.jpg";
import animatedWorlds from "@/assets/tpl-animated-worlds.jpg";
import cinematicCreator from "@/assets/tpl-cinematic-creator.jpg";

declare global {
  interface Window { Razorpay: new (o: RazorpayOptions) => { open(): void }; }
}
interface RazorpayOptions {
  key: string; amount: number; currency: string; name: string; description: string;
  handler(r: { razorpay_payment_id: string }): void;
  prefill?: { name?: string; email?: string };
  theme?: { color?: string };
  modal?: { ondismiss?(): void };
}
function loadRazorpay(): Promise<boolean> {
  return new Promise(resolve => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true); s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

const PAID_KEY = "ee_paid_templates";
function getPaid(): string[] { try { return JSON.parse(localStorage.getItem(PAID_KEY) || "[]"); } catch { return []; } }
function markPaid(id: string) { const l = getPaid(); if (!l.includes(id)) localStorage.setItem(PAID_KEY, JSON.stringify([...l, id])); }

type Template = GalleryItem & { id: string; description: string; demoPath?: string; editPath?: string; price: number; };

const templates: Template[] = [
  { id: "lumina", image: lumina, text: "LuminaLove", price: 2000, description: "A cinematic golden-hour palace invitation with parallax, countdown and floating petals." },
  { id: "animated-worlds", image: animatedWorlds, text: "Animated Worlds", price: 2000, description: "A cinematic story-driven invitation — from Highland vows to a Parisian garden, chapter by chapter.", demoPath: "/demos/animated-worlds/index.html", editPath: "/edit/animated-worlds" },
  { id: "cinematic-creator", image: cinematicCreator, text: "Cinematic Creator", price: 2000, description: "Rich Indian wedding scenes — temple courtyards, elephant blessings, and mandap arrival.", demoPath: "/demos/cinematic-creator/index.html", editPath: "/edit/cinematic-creator" },
  { id: "video-remix", image: videoRemix, text: "Video Remix", price: 2000, description: "A royal palace night invitation with fireworks, floating petals and a grand ballroom reveal.", demoPath: "/demos/video-remix/index.html", editPath: "/edit/video-remix" },
  { id: "animated-worlds-studio", image: beach, text: "Beach Bliss", price: 2000, description: "A breezy Goa beach wedding invitation with sailboats, lighthouses and coastal charm.", demoPath: "/demos/animated-worlds-studio/index.html", editPath: "/edit/animated-worlds-studio" },
  { id: "cinematic-scenes-studio", image: travel, text: "Around the World", price: 2000, description: "A travel-themed wedding invitation with world landmarks, stamps and a compass rose.", demoPath: "/demos/cinematic-scenes-studio/index.html", editPath: "/edit/cinematic-scenes-studio" },
  { id: "minimal", image: minimal, text: "Modern Minimalist", price: 2000, description: "Clean serif typography on quiet ivory — understated elegance." },
  { id: "rustic", image: rustic, text: "Rustic Boho", price: 2000, description: "Earthy tones, dried florals and warm hand-lettered charm." },
  { id: "garden", image: garden, text: "Garden Fairy", price: 2000, description: "Whimsical greenery and fairy lights for an enchanted outdoor day." },
  { id: "vintage", image: vintage, text: "Classic Vintage", price: 2000, description: "Sepia portraits, lace borders and timeless old-world romance." },
  { id: "peony", image: peony, text: "Peony Blush", price: 2000, description: "Lush peonies and blush pinks for a soft, feminine reveal." },
];

const frameMap: Record<string, React.ReactNode> = {
  lumina: <svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute inset-0 h-full w-full z-10" style={{filter:"drop-shadow(0 0 12px rgba(251,191,36,0.6))"}}>
    <defs><linearGradient id="lumGold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#fde68a"/><stop offset="50%" stopColor="#f59e0b"/><stop offset="100%" stopColor="#d97706"/></linearGradient></defs>
    <rect x="6" y="6" width="388" height="548" rx="10" fill="none" stroke="url(#lumGold)" strokeWidth="3"/>
    <rect x="13" y="13" width="374" height="534" rx="8" fill="none" stroke="#fde68a" strokeWidth="0.8" opacity="0.5"/>
  </svg>,
  "animated-worlds": <svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute inset-0 h-full w-full z-10" style={{filter:"drop-shadow(0 0 8px rgba(220,38,38,0.5))"}}>
    <rect x="4" y="4" width="392" height="552" rx="2" fill="none" stroke="#dc2626" strokeWidth="4"/>
    <rect x="10" y="10" width="380" height="540" rx="1" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
  </svg>,
  "cinematic-creator": <svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute inset-0 h-full w-full z-10" style={{filter:"drop-shadow(0 0 10px rgba(212,175,55,0.7))"}}>
    <defs><linearGradient id="gold1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#fde68a"/><stop offset="40%" stopColor="#d4af37"/><stop offset="100%" stopColor="#92600a"/></linearGradient></defs>
    <rect x="4" y="4" width="392" height="552" rx="8" fill="none" stroke="url(#gold1)" strokeWidth="4"/>
    <g transform="translate(168,0)"><rect x="0" y="32" width="64" height="8" rx="3" fill="#d4af37"/><polygon points="8,32 8,16 18,26 32,8 46,26 56,16 56,32" fill="#d4af37"/><circle cx="32" cy="6" r="5" fill="#dc2626"/></g>
  </svg>,
  "video-remix": <svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute inset-0 h-full w-full z-10" style={{filter:"drop-shadow(0 0 8px rgba(220,38,38,0.5))"}}>
    <rect x="4" y="4" width="392" height="552" rx="2" fill="none" stroke="#dc2626" strokeWidth="4"/>
    <rect x="10" y="10" width="380" height="540" rx="1" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
  </svg>,
  "animated-worlds-studio": <svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute inset-0 h-full w-full z-10" style={{filter:"drop-shadow(0 0 8px rgba(56,189,248,0.5))"}}>
    <defs><linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4"/><stop offset="100%" stopColor="#0369a1" stopOpacity="0.6"/></linearGradient></defs>
    <rect x="6" y="6" width="388" height="548" rx="4" fill="none" stroke="#d97706" strokeWidth="3" strokeDasharray="12 4" opacity="0.7"/>
    <path d="M0,518 Q40,506 80,518 Q120,530 160,518 Q200,506 240,518 Q280,530 320,518 Q360,506 400,518 L400,560 L0,560 Z" fill="url(#oceanGrad)"/>
  </svg>,
  "cinematic-scenes-studio": <svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute inset-0 h-full w-full z-10" style={{filter:"drop-shadow(0 0 8px rgba(180,120,60,0.5))"}}>
    <rect x="5" y="5" width="390" height="550" rx="3" fill="none" stroke="#92400e" strokeWidth="3" opacity="0.8"/>
    <rect x="10" y="10" width="380" height="540" rx="2" fill="none" stroke="#d97706" strokeWidth="1" opacity="0.5"/>
  </svg>,
};

function PaymentDisclaimer({ name, onConfirm, onCancel }: { name: string; onConfirm(): void; onCancel(): void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-sm px-4">
      <div className="w-full max-w-md rounded-2xl border border-[oklch(0.85_0.12_75/0.4)] bg-[oklch(0.99_0.005_80)] p-6 shadow-2xl">
        <div className="mb-4 text-center text-4xl">💍</div>
        <h3 className="mb-3 text-center font-serif text-xl text-[oklch(0.22_0.05_30)]">Before You Purchase</h3>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <p className="font-semibold">⚠️ Licence Terms</p>
          <p className="mt-1">The <strong>{name}</strong> template licence is <strong>valid only until your wedding day</strong>. After your ceremony, editing access expires.</p>
          <p className="mt-2 text-xs opacity-75">You keep all downloaded/shared versions. This covers the online editing period only.</p>
        </div>
        <div className="mt-5 flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onCancel}>Cancel</Button>
          <Button className="flex-1 bg-[oklch(0.32_0.09_18)] text-white hover:bg-[oklch(0.4_0.1_25)]" onClick={onConfirm}>I understand — Pay ₹2000</Button>
        </div>
      </div>
    </div>
  );
}

export function AlbumCarousel() {
  const [active, setActive] = useState<Template | null>(null);
  const [paidList, setPaidList] = useState<string[]>(() => getPaid());
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [paying, setPaying] = useState(false);

  const hasPaid = (id: string) => paidList.includes(id);

  const openDemo = (tpl: Template) => {
    // Opens demo with NO ?paid=1 → watermark + locked music shown
    if (tpl.demoPath) window.open(tpl.demoPath, "_blank");
  };

  const handleDisclaimerConfirm = async () => {
    setShowDisclaimer(false);
    if (!active) return;
    setPaying(true);
    const loaded = await loadRazorpay();
    if (!loaded) { alert("Payment gateway failed to load."); setPaying(false); return; }
    new window.Razorpay({
      key: "YOUR_RAZORPAY_KEY_ID", // ← replace with your key
      amount: active.price * 100,
      currency: "INR",
      name: "Everlasting Echoes",
      description: `${active.text} — valid till your wedding day`,
      theme: { color: "#92400e" },
      handler(r) {
        markPaid(active.id);
        setPaidList(getPaid());
        setPaying(false);
        if (active.editPath) setTimeout(() => { window.location.href = active.editPath!; }, 300);
      },
      modal: { ondismiss: () => setPaying(false) },
    }).open();
  };

  return (
    <section id="templates" className="relative overflow-hidden bg-gradient-to-b from-[oklch(0.985_0.012_80)] to-[oklch(0.95_0.03_60)] py-24">

      

      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="font-script text-3xl text-[oklch(0.65_0.13_75)]">Our Collection</p>
        <h2 className="mt-2 font-serif text-5xl text-[oklch(0.22_0.03_25)] sm:text-6xl">
          The <em className="text-gradient-gold">Wedding Templates</em> Album
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[oklch(0.45_0.03_30)]">
          Drift through our designs — they glide gently in 3D, just like turning the pages of a love letter.
        </p>
      </div>

      <div className="relative mx-auto mt-12 h-[70vh] min-h-[420px] w-full max-w-7xl px-2 sm:h-[600px]" style={{ color: "oklch(0.32 0.09 18)" }}>
        <CircularGallery items={templates} bend={3} borderRadius={0.06} scrollSpeed={2} scrollEase={0.05} autoRotateSpeed={0.015} fontClassName="font-serif" onItemClick={(i) => setActive(templates[i])} />
        <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-center text-[10px] uppercase tracking-[0.3em] text-[oklch(0.5_0.05_40)] sm:text-xs">Tap any template to preview · Drag to rotate</p>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-2xl overflow-hidden border-[oklch(0.85_0.12_75/0.4)] bg-[oklch(0.99_0.005_80)] p-0">
          {active && (
            <>
              {showDisclaimer && (
                <div className="absolute inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm rounded-[inherit] px-4">
                  <div className="w-full max-w-sm rounded-2xl border border-amber-200 bg-[oklch(0.99_0.005_80)] p-5 shadow-2xl">
                    <div className="mb-3 text-center text-3xl">💍</div>
                    <h3 className="mb-3 text-center font-serif text-lg text-[oklch(0.22_0.05_30)]">Before You Purchase</h3>
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                      <p className="font-semibold">⚠️ Licence Terms</p>
                      <p className="mt-1">The <strong>{active.text}</strong> licence is <strong>valid only until your wedding day</strong>. Editing access expires after your ceremony.</p>
                      <p className="mt-1 text-xs opacity-75">You keep all shared/downloaded versions.</p>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <Button variant="outline" className="flex-1" onClick={() => setShowDisclaimer(false)}>Cancel</Button>
                      <Button className="flex-1 bg-[oklch(0.32_0.09_18)] text-white hover:bg-[oklch(0.4_0.1_25)]" onClick={handleDisclaimerConfirm}>I understand — Pay ₹2000</Button>
                    </div>
                  </div>
                </div>
              )}
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img src={active.image} alt={active.text} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                

                {/* Watermark on thumbnail preview */}
                {!hasPaid(active.id) && (
                  <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none" aria-hidden>
                    {[...Array(5)].map((_,r) => [...Array(3)].map((_,c) => (
                      <span key={`${r}-${c}`} style={{position:"absolute",top:`${r*20-2}%`,left:`${c*34-5}%`,transform:"rotate(-35deg)",color:"rgba(255,255,255,0.38)",fontSize:"0.85rem",fontFamily:"Georgia,serif",fontStyle:"italic",letterSpacing:"0.12em",whiteSpace:"nowrap",textShadow:"0 1px 4px rgba(0,0,0,0.4)"}}>
                        Everlasting Echoes
                      </span>
                    )))}
                  </div>
                )}

                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between z-30">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[oklch(0.92_0.1_80)]">Template</p>
                    <h3 className="font-serif text-3xl text-white">{active.text}</h3>
                  </div>
                  {!hasPaid(active.id)
                    ? <span className="rounded-full bg-[oklch(0.85_0.12_75)] px-4 py-1.5 font-serif text-lg text-[oklch(0.2_0.05_30)]">₹{active.price.toLocaleString("en-IN")}</span>
                    : <span className="rounded-full bg-green-100 border border-green-300 px-4 py-1.5 font-serif text-sm text-green-800">✓ Purchased</span>
                  }
                </div>
              </div>

              <div className="p-6">
                <DialogHeader>
                  <DialogTitle className="sr-only">{active.text}</DialogTitle>
                  <DialogDescription className="text-base text-[oklch(0.35_0.03_30)]">{active.description}</DialogDescription>
                </DialogHeader>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {/* VIEW DEMO — always works, opens with watermark + locked 🎵 */}
                  {active.demoPath ? (
                    <Button className="flex-1 bg-[oklch(0.32_0.09_18)] text-[oklch(0.96_0.02_85)] hover:bg-[oklch(0.4_0.1_25)]" onClick={() => openDemo(active)}>
                      ▶ View Demo
                    </Button>
                  ) : (
                    <Button disabled className="flex-1">Demo coming soon</Button>
                  )}

                  {/* BUY (before payment) or EDIT (after payment) */}
                  {hasPaid(active.id) ? (
                    <Button asChild className="flex-1 bg-green-700 text-white hover:bg-green-800">
                      <a href={active.editPath || "#"}>✏️ Edit Template</a>
                    </Button>
                  ) : (
                    <Button variant="outline" disabled={paying} onClick={() => { if (active?.editPath) window.location.href = active.editPath; }} className="flex-1 border-[oklch(0.65_0.13_75)] text-[oklch(0.32_0.09_18)] hover:bg-[oklch(0.95_0.05_75)]">
                      ✏️ Edit Template
                    </Button>
                  )}
                </div>

                {!hasPaid(active.id) ? (
                  <p className="mt-3 text-center text-xs text-[oklch(0.55_0.05_40)]">
                    🔒 Watermark removed &nbsp;·&nbsp; ✏️ Edit names, date & venue &nbsp;·&nbsp; 🎵 Add your own music &nbsp;·&nbsp; 🔗 Shareable invite link
                  </p>
                ) : (
                  <p className="mt-3 text-center text-xs text-green-700">
                    ✅ Full access — watermark removed · edit & music enabled · share link available
                  </p>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}