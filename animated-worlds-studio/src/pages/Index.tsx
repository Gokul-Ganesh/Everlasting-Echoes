import { useEffect, useMemo, useState } from "react";
import { useScrollY, useReveal } from "@/hooks/useScrollY";
import { FloatingDecor } from "@/components/wedding/FloatingDecor";
import { Star } from "@/components/wedding/Star";
import heroScene from "@/assets/scene-hero.jpg";
import sailboat from "@/assets/sailboat.png";
import palmTree from "@/assets/palm-tree.png";
import medallion from "@/assets/medallion.png";
import floralBorder from "@/assets/floral-border.png";
import seagull from "@/assets/seagull.png";
import lighthouse from "@/assets/lighthouse.png";

// ---- COUPLE / EVENT DATA ----
const COUPLE = { groom: "Rohan", bride: "Priya" };
const WEDDING_DATE = new Date("2026-12-12T18:00:00+05:30");
const VENUE = { name: "The Leela Palace", city: "Udaipur, India" };

// ---- COUNTDOWN ----
function useCountdown(target: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s };
}

// ---- SECTION WRAPPER ----
const Section = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`relative w-full overflow-hidden ${className}`}>{children}</section>
);

// ============ HERO ============
const Hero = () => {
  const y = useScrollY();
  // parallax: layers move at different speeds
  const skyY = y * 0.35;
  const palmY = y * 0.08;
  const titleY = y * 0.5;
  const titleOpacity = Math.max(0, 1 - y / 500);

  return (
    <Section className="h-screen min-h-[700px]" id="hero">
      {/* Sky/scene background */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translateY(${skyY}px) scale(1.08)` }}
      >
        <img src={heroScene} alt="Goa beach sunset" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[hsl(var(--teal-deep)/0.65)]" />
      </div>

      {/* Lighthouse on the horizon (right side) */}
      <div
        className="absolute pointer-events-none"
        style={{ right: "8vw", bottom: "22vh", height: "38vh" }}
      >
        {/* glow beam */}
        <span
          className="absolute beam"
          aria-hidden
          style={{
            top: "8%",
            right: "60%",
            width: "40vw",
            height: "10vh",
            background:
              "radial-gradient(ellipse at right, hsl(var(--gold-light) / 0.55), transparent 70%)",
            filter: "blur(6px)",
          }}
        />
        <img
          src={lighthouse}
          alt=""
          aria-hidden
          className="h-full w-auto drop-shadow-[0_20px_30px_hsl(200_70%_10%/0.55)]"
          style={{ transform: `translateY(${palmY * 0.4}px)` }}
        />
      </div>

      {/* Floating sailboat — sailing across the water toward the lighthouse */}
      <div
        className="absolute will-change-transform sail-to-lighthouse"
        style={{ top: "58%", left: "0", width: "18vw", minWidth: 170, maxWidth: 300 }}
        aria-hidden
      >
        <img src={sailboat} alt="" className="w-full bob" />
        {/* boat wake */}
        <span
          className="absolute left-[-30%] top-[78%] h-[6px] w-[120%] rounded-full opacity-70"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(var(--cream) / 0.7), transparent)",
            filter: "blur(2px)",
          }}
        />
      </div>

      {/* Palm front-left */}
      <img
        src={palmTree}
        alt=""
        aria-hidden
        className="absolute sway will-change-transform pointer-events-none"
        style={{
          height: "75vh",
          bottom: "-8vh",
          left: "-6vw",
          transform: `translateY(${palmY}px)`,
          filter: "drop-shadow(0 20px 40px hsl(200 60% 10% / 0.5))",
        }}
      />
      {/* Palm right */}
      <img
        src={palmTree}
        alt=""
        aria-hidden
        className="absolute sway will-change-transform pointer-events-none"
        style={{
          height: "60vh",
          bottom: "-6vh",
          right: "-8vw",
          transform: `translateY(${palmY * 0.7}px) scaleX(-1)`,
          animationDelay: "1.2s",
          filter: "drop-shadow(0 20px 40px hsl(200 60% 10% / 0.5))",
        }}
      />

      {/* Seagulls flying */}
      <img src={seagull} alt="" aria-hidden className="absolute fly-across" style={{ top: "18%", width: 80 }} />
      <img
        src={seagull}
        alt=""
        aria-hidden
        className="absolute fly-across"
        style={{ top: "28%", width: 60, animationDelay: "-9s", animationDuration: "26s" }}
      />

      {/* Bright sun glow */}
      <div
        className="absolute pointer-events-none"
        aria-hidden
        style={{
          top: "18%",
          right: "22%",
          width: "28vh",
          height: "28vh",
          background:
            "radial-gradient(circle, hsl(45 100% 92% / 0.95) 0%, hsl(40 100% 75% / 0.8) 25%, hsl(28 90% 65% / 0.45) 50%, transparent 75%)",
          filter: "blur(2px)",
          mixBlendMode: "screen",
        }}
      />

      {/* Title */}
      <div
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        style={{ transform: `translateY(${titleY}px)`, opacity: titleOpacity }}
      >
        <p className="font-caps text-[hsl(var(--gold-light))] text-xs sm:text-sm mb-4 drop-shadow-[0_2px_8px_hsl(200_70%_10%/0.8)] tracking-[0.4em]">
          ★ &nbsp; TOGETHER WITH OUR FAMILIES &nbsp; ★
        </p>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95]">
          <span className="block text-gold drop-shadow-[0_4px_18px_hsl(200_70%_10%/0.6)]">{COUPLE.groom}</span>
          <span className="block font-script text-[hsl(var(--coral))] text-4xl sm:text-6xl my-3 italic drop-shadow-[0_2px_10px_hsl(200_70%_10%/0.7)]">
            &amp;
          </span>
          <span className="block text-gold drop-shadow-[0_4px_18px_hsl(200_70%_10%/0.6)]">{COUPLE.bride}</span>
        </h1>
        <div className="mt-8 flex items-center gap-4 text-[hsl(var(--cream))]">
          <span className="h-px w-12 bg-gradient-to-r from-transparent via-[hsl(var(--gold-light))] to-[hsl(var(--gold))]" />
          <span className="font-caps text-xs sm:text-sm tracking-[0.45em] text-[hsl(var(--gold-light))]">12 · DEC · 2026</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent via-[hsl(var(--gold-light))] to-[hsl(var(--gold))]" />
        </div>
        <p className="mt-4 font-script italic text-[hsl(var(--coral))] text-lg sm:text-xl drop-shadow-[0_2px_8px_hsl(200_70%_10%/0.7)]">
          {VENUE.city}
        </p>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[hsl(var(--gold-light))]">
          <span className="font-caps text-[10px] tracking-[0.4em]">SCROLL</span>
        </div>
      </div>
    </Section>
  );
};

// ============ NAMES (teal damask) ============
const Names = () => {
  useReveal();
  const y = useScrollY();
  return (
    <Section className="paper-teal py-28 md:py-40">
      <div className="absolute inset-0 bg-[hsl(var(--teal-deep))]/40" />
      {/* Top torn paper edge with floral */}
      <img src={floralBorder} alt="" aria-hidden className="absolute -top-6 left-0 w-full opacity-90 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="reveal font-caps text-[hsl(var(--gold-light))] text-xs mb-6">— THE WEDDING OF —</p>
        <h2 className="reveal-scale font-display text-gold text-6xl md:text-8xl leading-tight">
          {COUPLE.groom}
        </h2>
        <p className="reveal font-script text-[hsl(var(--gold-light))] text-5xl md:text-6xl my-4 italic">&amp;</p>
        <h2 className="reveal-scale font-display text-gold text-6xl md:text-8xl leading-tight">
          {COUPLE.bride}
        </h2>

        <div className="reveal mt-14 grid gap-8 md:grid-cols-2 text-[hsl(var(--cream))]/90">
          <div>
            <p className="font-caps text-xs text-[hsl(var(--gold-light))] mb-2">SON OF</p>
            <p className="font-display text-xl">Mr. Vikram &amp; Mrs. Anjali Mehra</p>
          </div>
          <div>
            <p className="font-caps text-xs text-[hsl(var(--gold-light))] mb-2">DAUGHTER OF</p>
            <p className="font-display text-xl">Mr. Aakash &amp; Mrs. Shalini Iyer</p>
          </div>
        </div>
      </div>

      {/* Drifting tiny sailboat in background */}
      <img
        src={sailboat}
        alt=""
        aria-hidden
        className="absolute drift-med opacity-30 pointer-events-none"
        style={{ width: 140, top: "30%", right: "5%", transform: `translateY(${(y - 600) * 0.05}px)` }}
      />
    </Section>
  );
};

// ============ MEET THE BRIDE & GROOM ============
const Meet = () => {
  useReveal();
  return (
    <Section className="paper-cream py-28 md:py-36">
      <img src={floralBorder} alt="" aria-hidden className="absolute -bottom-6 left-0 w-full rotate-180 opacity-80 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <img src={medallion} alt="" aria-hidden className="reveal-scale mx-auto w-28 md:w-36 mb-6 drift-slow" />
        <p className="reveal font-caps text-[hsl(var(--teal-deep))] text-xs mb-4">MEET THE</p>
        <h2 className="reveal-scale font-display text-[hsl(var(--teal-deep))] text-5xl md:text-7xl mb-4">
          Bride <span className="font-script italic">&amp;</span> Groom
        </h2>
        <p className="reveal mx-auto max-w-2xl font-script italic text-[hsl(var(--muted-foreground))] text-lg md:text-xl leading-relaxed">
          We are both so delighted that you are able to join us in celebrating what we hope will be one of
          the happiest days of our lives. The affection shown to us by so many people since our roka has
          been incredibly moving, and has touched us both deeply.
        </p>

        <div className="reveal mt-16 grid gap-10 md:grid-cols-2">
          {[
            { name: COUPLE.groom, role: "The Groom", quote: "An architect by trade, a beach‑bum at heart. Loves long drives, longer playlists, and the way Priya laughs at his bad jokes." },
            { name: COUPLE.bride, role: "The Bride", quote: "Marine biologist with a gold‑foil camera, chai philosopher, and the calm in every storm. The girl who turned the tide for Rohan." },
          ].map((p) => (
            <article key={p.name} className="relative rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--cream))]/70 p-8 shadow-[var(--shadow-paper)]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[hsl(var(--teal-deep))] px-4 py-1 font-caps text-[10px] text-[hsl(var(--gold-light))]">
                {p.role}
              </div>
              <h3 className="font-display text-3xl md:text-4xl text-[hsl(var(--teal-deep))]">{p.name}</h3>
              <div className="my-3 mx-auto h-px w-16 bg-[hsl(var(--gold))]" />
              <p className="font-script italic text-[hsl(var(--muted-foreground))]">{p.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};

// ============ WEDDING EVENTS ============
const events = [
  { day: "Thu", date: "10 Dec", name: "Mehendi", time: "4:00 PM onwards", venue: "Jal Mahal Lawns", note: "Henna, dhol & a sea of marigolds." },
  { day: "Fri", date: "11 Dec", name: "Sangeet", time: "7:30 PM onwards", venue: "Sheesh Mahal Hall", note: "Dance floor open till the lighthouse fades." },
  { day: "Sat", date: "12 Dec", name: "The Wedding", time: "6:00 PM", venue: "Lake Pichola Pavilion", note: "Vows beneath a thousand gold stars." },
  { day: "Sun", date: "13 Dec", name: "Reception", time: "8:00 PM", venue: "Royal Courtyard", note: "Dinner, drinks & a final toast." },
];

const Events = () => {
  useReveal();
  const y = useScrollY();
  return (
    <Section className="py-28 md:py-36" id="events">
      <div className="absolute inset-0" style={{ background: "var(--gradient-sky)" }} />
      <div className="absolute inset-0 bg-[hsl(var(--teal-deep))]/45" />

      {/* Drifting palms */}
      <img src={palmTree} alt="" aria-hidden className="absolute -left-10 top-10 h-[40vh] sway opacity-40" />
      <img src={palmTree} alt="" aria-hidden className="absolute -right-10 bottom-10 h-[40vh] sway opacity-40" style={{ transform: "scaleX(-1)" }} />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="text-center mb-16">
          <p className="reveal font-caps text-[hsl(var(--gold-light))] text-xs mb-3">CELEBRATE WITH US</p>
          <h2 className="reveal-scale font-display text-gold text-5xl md:text-7xl">Wedding Events</h2>
          <p className="reveal mt-4 font-script italic text-[hsl(var(--cream))]/85 text-lg">Four days. One story. By the sea & the city of lakes.</p>
        </div>

        <div className="space-y-8">
          {events.map((e, i) => (
            <article
              key={e.name}
              className={`reveal relative grid items-center gap-6 rounded-2xl border border-[hsl(var(--gold))]/30 bg-[hsl(var(--cream))]/95 p-6 md:p-8 shadow-[var(--shadow-deep)] md:grid-cols-[140px_1fr_auto] ${i % 2 ? "md:ml-12" : "md:mr-12"}`}
              style={{ transform: `translateY(${Math.sin((y + i * 200) / 400) * 6}px)` }}
            >
              <div className="text-center md:border-r md:border-[hsl(var(--gold))]/30 md:pr-6">
                <p className="font-caps text-xs text-[hsl(var(--gold-deep))]">{e.day}</p>
                <p className="font-display text-3xl text-[hsl(var(--teal-deep))]">{e.date}</p>
              </div>
              <div>
                <h3 className="font-display text-3xl text-[hsl(var(--teal-deep))]">{e.name}</h3>
                <p className="font-script italic text-[hsl(var(--muted-foreground))] mt-1">{e.note}</p>
                <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
                  <span className="font-caps text-[10px] text-[hsl(var(--gold-deep))] mr-2">VENUE</span>{e.venue}
                </p>
              </div>
              <div className="text-right">
                <Star className="text-[hsl(var(--gold))] inline-block mb-1" size={14} />
                <p className="font-display text-lg text-[hsl(var(--teal-deep))]">{e.time}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};

// ============ VENUE ============
const Venue = () => {
  useReveal();
  return (
    <Section className="paper-cream py-28 md:py-36">
      <img src={floralBorder} alt="" aria-hidden className="absolute -top-6 left-0 w-full opacity-80 pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="reveal font-caps text-[hsl(var(--teal-deep))] text-xs mb-4">THE VENUE</p>
        <h2 className="reveal-scale font-display text-[hsl(var(--teal-deep))] text-5xl md:text-7xl mb-6">{VENUE.name}</h2>
        <p className="reveal font-script italic text-xl text-[hsl(var(--muted-foreground))]">{VENUE.city}</p>

        <div className="reveal mt-12 overflow-hidden rounded-2xl border-4 border-[hsl(var(--gold))]/40 shadow-[var(--shadow-deep)]">
          <iframe
            title="Venue map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.65%2C24.55%2C73.74%2C24.62&layer=mapnik&marker=24.5854%2C73.6857"
            className="h-72 w-full md:h-96"
            loading="lazy"
          />
        </div>

        <a
          href="https://maps.google.com/?q=The+Leela+Palace+Udaipur"
          target="_blank" rel="noreferrer"
          className="reveal mt-8 inline-flex items-center gap-3 rounded-full bg-[hsl(var(--teal-deep))] px-8 py-3 font-caps text-xs text-[hsl(var(--gold-light))] shadow-[var(--shadow-paper)] transition-transform hover:scale-105"
        >
          OPEN IN MAPS <span>→</span>
        </a>
      </div>
    </Section>
  );
};

// ============ COUNTDOWN ============
const Countdown = () => {
  useReveal();
  const { d, h, m, s } = useCountdown(WEDDING_DATE);
  const items = useMemo(() => ([
    { label: "DAYS", value: d }, { label: "HOURS", value: h }, { label: "MINS", value: m }, { label: "SECS", value: s },
  ]), [d, h, m, s]);

  return (
    <Section className="py-28 md:py-36 paper-teal">
      <div className="absolute inset-0 bg-[hsl(var(--teal-deep))]/55" />
      <img src={medallion} alt="" aria-hidden className="absolute left-1/2 -translate-x-1/2 -top-20 w-48 drift-slow opacity-95" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="reveal font-caps text-[hsl(var(--gold-light))] text-xs mb-4">THE COUNTDOWN BEGINS</p>
        <h2 className="reveal-scale font-display text-gold text-5xl md:text-7xl mb-12">Until We Say "I Do"</h2>

        <div className="reveal grid grid-cols-4 gap-3 md:gap-6">
          {items.map((it) => (
            <div key={it.label} className="rounded-2xl border border-[hsl(var(--gold))]/40 bg-[hsl(var(--teal-deep))]/60 p-4 md:p-8 backdrop-blur-sm shadow-[var(--shadow-deep)]">
              <p className="font-display text-4xl md:text-6xl text-gold tabular-nums">{String(it.value).padStart(2, "0")}</p>
              <p className="mt-2 font-caps text-[10px] md:text-xs text-[hsl(var(--cream))]/80">{it.label}</p>
            </div>
          ))}
        </div>

        <p className="reveal mt-10 font-script italic text-[hsl(var(--cream))]/85 text-lg">
          The Mehra &amp; Iyer families are excited to welcome you to celebrate what we hope will be one of the happiest days of our lives.
        </p>
      </div>
    </Section>
  );
};

// ============ RSVP / FOOTER ============
const Rsvp = () => {
  useReveal();
  return (
    <Section className="paper-cream py-28">
      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <img src={medallion} alt="" aria-hidden className="reveal-scale mx-auto w-24 mb-6" />
        <p className="reveal font-caps text-[hsl(var(--teal-deep))] text-xs mb-3">FOLLOW THE ACTION</p>
        <h2 className="reveal-scale font-display text-[hsl(var(--teal-deep))] text-4xl md:text-6xl mb-6">
          With love, <span className="font-script italic text-[hsl(var(--coral-deep))]">R &amp; P</span>
        </h2>
        <p className="reveal font-script italic text-[hsl(var(--muted-foreground))] mb-8">
          Kindly RSVP by 30th October 2026
        </p>
        <div className="reveal flex flex-wrap justify-center gap-3">
          <a href="mailto:rsvp@rohan-priya.in" className="rounded-full bg-[hsl(var(--teal-deep))] px-6 py-3 font-caps text-xs text-[hsl(var(--gold-light))] shadow-[var(--shadow-paper)] transition-transform hover:scale-105">
            RSVP BY EMAIL
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-full border border-[hsl(var(--teal-deep))] px-6 py-3 font-caps text-xs text-[hsl(var(--teal-deep))] transition-transform hover:scale-105">
            #ROHANFOUNDHISPRIYA
          </a>
        </div>
        <p className="reveal mt-12 font-script italic text-sm text-[hsl(var(--muted-foreground))]/80">
          © Rohan &amp; Priya · December 2026
        </p>
      </div>
    </Section>
  );
};

// ============ ROOT ============
const Index = () => {
  useEffect(() => {
    document.title = "Rohan & Priya · 12 Dec 2026 · Udaipur";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Rohan weds Priya — a beach-themed cinematic wedding invitation. 12 December 2026, Udaipur.");
  }, []);

  return (
    <main className="relative">
      <FloatingDecor />
      <Hero />
      <Names />
      <Meet />
      <Events />
      <Venue />
      <Countdown />
      <Rsvp />
    </main>
  );
};

export default Index;
