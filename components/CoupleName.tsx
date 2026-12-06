"use client";
import { useWedding } from "./WeddingProvider";

// The couple's names as lettering (wedding.nameImage). "ink" shows the artwork's own colours (light backgrounds);
// "light" paints it in the surrounding text colour through a CSS mask (dark photos). No image = typed names.
export default function CoupleName({ tone = "ink", className = "", amp = "&" }: { tone?: "ink" | "light"; className?: string; amp?: string }) {
  const w = useWedding();
  const src = w.nameImage;
  if (!src) return <>{w.groom} <span className="amp">{amp}</span> {w.bride}</>;
  const label = `${w.groom} and ${w.bride}`; // as the lettering reads
  if (tone === "ink") return <img className={`couple-name ${className}`} src={src} alt={label} decoding="async" />;
  const mask = `url("${src}")`;
  return <span className={`couple-name couple-name-mask ${className}`} role="img" aria-label={label} style={{ WebkitMaskImage: mask, maskImage: mask }} />;
}
