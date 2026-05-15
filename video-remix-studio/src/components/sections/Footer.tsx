import floral from "@/assets/floral-corner.png";

const Footer = () => (
  <footer data-scene="footer" className="emerald-paper text-ivory py-16 px-6 text-center relative overflow-hidden">
    <img src={floral} alt="" aria-hidden className="absolute top-0 left-0 w-32 opacity-30" />
    <img src={floral} alt="" aria-hidden className="absolute top-0 right-0 w-32 -scale-x-100 opacity-30" />

    <p className="font-script text-4xl md:text-5xl text-gold-soft mb-2">With love,</p>
    <h3 className="font-display text-3xl md:text-4xl text-ivory whitespace-pre-line">
      Vishnu Kumar{"\n"}&amp;{"\n"}Hari Priya
    </h3>
    <div className="divider-ornament text-gold-soft my-6 max-w-xs mx-auto">
      <span>✦</span>
    </div>
    <p className="font-cinzel text-[10px] text-ivory/70 tracking-[0.3em]">
      ADHINAM MANDAPAM  ·  MADURAI  ·  25.05.2026
    </p>
  </footer>
);

export default Footer;
