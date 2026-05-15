interface SceneBlendProps {
  /** Tailwind color stop for the top edge (the section above) */
  from: string;
  /** Tailwind color stop for the bottom edge (the section below) */
  to: string;
  /** Height of the blend strip */
  height?: string;
}

/**
 * A soft cross-fade strip placed between two scenic sections so the story
 * flows continuously instead of cutting between frames.
 *
 * Renders sticky-style overlapping gradient bands using arbitrary Tailwind colors.
 * Use HSL values directly, e.g. from="hsl(20_60%_25%/0.9)" to="hsl(162_38%_28%/0.9)"
 */
const SceneBlend = ({ from, to, height = "h-24 md:h-32" }: SceneBlendProps) => (
  <div
    aria-hidden
    className={`relative ${height} -mt-12 -mb-12 z-[5] pointer-events-none`}
    style={{
      background: `linear-gradient(180deg, ${from} 0%, ${to} 100%)`,
      maskImage:
        "linear-gradient(180deg, transparent 0%, black 25%, black 75%, transparent 100%)",
      WebkitMaskImage:
        "linear-gradient(180deg, transparent 0%, black 25%, black 75%, transparent 100%)",
    }}
  />
);

export default SceneBlend;
