import { MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";

const Rsvp = () => (
  <section className="rose-paper py-24 px-6">
    <div className="max-w-xl mx-auto text-center">
      <Reveal>
        <p className="font-cinzel text-xs text-rose-deep tracking-[0.4em] mb-3">
          ✦  KINDLY  RESPOND  ✦
        </p>
        <h2 className="font-display text-6xl md:text-8xl text-ivory leading-none">
          PLEASE
        </h2>
        <h2 className="font-display text-6xl md:text-8xl text-ivory leading-none">
          RSVP
        </h2>
        <p className="font-serif-body italic text-ivory/85 mt-6">
          Click to message us on WhatsApp
        </p>

        <button className="mt-10 group inline-flex items-center gap-3 bg-ivory text-rose-deep font-cinzel text-xs tracking-[0.3em] px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-transform duration-500">
          <MessageCircle className="h-4 w-4" />
          MESSAGE US
        </button>
      </Reveal>
    </div>
  </section>
);

export default Rsvp;
