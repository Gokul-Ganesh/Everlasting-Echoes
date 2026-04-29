import { useState } from "react";

function Hearts() {
  const hearts = Array.from({ length: 18 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute h-5 w-5"
          style={{
            left: `${(i * 5.7) % 100}%`,
            bottom: 0,
            animation: `heart-rise ${8 + (i % 5) * 1.5}s ease-in ${i * -0.8}s infinite`,
            color: i % 2 ? "oklch(0.78 0.13 22)" : "oklch(0.82 0.11 80)",
          }}
        >
          <path
            d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}

export function FooterCTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[oklch(0.16_0.03_25)] py-28 text-[oklch(0.985_0.012_80)]">
      <Hearts />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.32 0.09 18 / 0.6) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="font-script text-4xl text-[oklch(0.82_0.11_80)]">And so it begins</p>
        <h2 className="mt-4 font-serif text-6xl italic sm:text-7xl">
          Begin Your <span className="text-gradient-gold">Forever</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-[oklch(0.85_0.02_60)]">
          Drop your email and we'll send a hand-picked sample invitation along with early access to new collections.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email) setSent(true);
          }}
          className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@forever.com"
            className="flex-1 rounded-full border border-[oklch(0.82_0.11_80_/_0.3)] bg-[oklch(0.985_0.012_80_/_0.05)] px-6 py-3 text-[oklch(0.985_0.012_80)] placeholder:text-[oklch(0.985_0.012_80_/_0.4)] outline-none transition focus:border-[oklch(0.82_0.11_80)] focus:shadow-glow focus:bg-[oklch(0.985_0.012_80_/_0.1)]"
          />
          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-[oklch(0.78_0.13_22)] to-[oklch(0.82_0.11_80)] px-8 py-3 font-medium text-[oklch(0.16_0.03_25)] shadow-glow transition-transform hover:scale-105"
          >
            {sent ? "✓ Sent" : "Send Sample"}
          </button>
        </form>

        <div className="mt-16 flex justify-center gap-6 text-sm">
          {["Instagram", "Pinterest", "TikTok", "Email"].map((s) => (
            <a
              key={s}
              href="#"
              className="relative text-[oklch(0.85_0.02_60)] transition-colors hover:text-[oklch(0.82_0.11_80)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-[oklch(0.82_0.11_80)] after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
            >
              {s}
            </a>
          ))}
        </div>

        <p className="mt-12 text-xs text-[oklch(0.7_0.02_60)]">
          © {new Date().getFullYear()} Forever Invitations · Made with love
        </p>
      </div>
    </section>
  );
}
