// Soft background for a light section, in the blush-pink palette: watercolour washes (blush, sage, champagne),
// a fine gold frame, and the blush rose & eucalyptus spray in some corners. The spray is drawn for the bottom-left
// corner; the other corners mirror it. Purely decorative: sits behind the content and ignores clicks.
type Spot = "tl" | "tr" | "bl" | "br" | "ml" | "mr";

const SRC = "/decoration/bottom-left-deco.webp";

export default function SectionDeco({ spots, frame = true }: { spots: Spot[]; frame?: boolean }) {
  return (
    <div className="sdeco" aria-hidden>
      <span className="sdeco-wash" />
      {frame && <span className="sdeco-frame" />}
      {spots.map((s) => <img key={s} className={`sdeco-flower sdeco-${s}`} src={SRC} alt="" loading="lazy" decoding="async" />)}
    </div>
  );
}
