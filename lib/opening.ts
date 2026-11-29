// Colours of the opening envelope (dashboard → Opening → Envelope colors). The SVG artwork in components/IntroScene.tsx
// is drawn from the palette built here; light and dark tones are derived from the chosen colours.

export const OPENING_COLORS: { key: string; label: string; hint: string; def: string }[] = [
  { key: "envelope", label: "Envelope", hint: "The paper of the envelope and its flap", def: "#97a45b" },
  { key: "stripe1", label: "Liner stripe 1", hint: "Dark stripe inside the envelope", def: "#651527" },
  { key: "stripe2", label: "Liner stripe 2", hint: "Light stripe inside the envelope", def: "#c25a6b" },
  { key: "petal", label: "Liner flowers", hint: "Peonies and leaves printed on the liner", def: "#f2aaa7" },
  { key: "ink", label: "Flower outlines", hint: "Line drawing of the liner flowers", def: "#8a2a3b" },
  { key: "seal", label: "Wax seal", hint: "The seal that cracks open", def: "#6f1f28" },
];

const HEX = /^#[0-9a-f]{6}$/i;

// Bouquets included with the site (public/decoration). Tall ones hang down the envelope's side automatically.
export const BOUQUETS: [src: string, name: string, tall: boolean][] = [
  ["/decoration/orchid-calla.webp", "Orchids & calla lilies", true],
  ["/decoration/peony-bouquet.webp", "Burgundy peonies", false],
];
/** The envelope's bouquet. "/decoration/peony-corner.webp" was the old default that earlier dashboard saves stored without
 *  anyone choosing it, so it now means "the default" (the orchids); the peonies are chosen as /decoration/peony-bouquet.webp. */
export const bouquetSrc = (v: string | undefined, def: string) => (v === "/decoration/peony-corner.webp" ? def : v ?? def);

/** Blend a #rrggbb colour toward white (t > 0) or black (t < 0). */
export function tint(hex: string, t: number): string {
  const n = parseInt(hex.slice(1), 16);
  const to = t > 0 ? 255 : 0, k = Math.abs(t);
  const ch = (v: number) => Math.round(v + (to - v) * k).toString(16).padStart(2, "0");
  return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
}

/** Multiply a #rrggbb colour's channels (keeps a red a red when lightening it, unlike blending with white). */
const scale = (hex: string, f: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.min(255, Math.round(v * f)).toString(16).padStart(2, "0");
  return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
};

export type OpeningPalette = ReturnType<typeof openingPalette>;

/** Colours for the envelope artwork. Unchanged colours keep the original hand-picked tones exactly. */
export function openingPalette(colors: Record<string, string> | undefined) {
  const set = (k: string) => { const v = colors?.[k]; return v && HEX.test(v) ? v.toLowerCase() : null; };
  const def = (k: string) => OPENING_COLORS.find((c) => c.key === k)!.def;
  const env = set("envelope"), petal = set("petal"), seal = set("seal");
  return {
    env: env ?? def("envelope"),
    envLight: env ? tint(env, 0.05) : "#9eab62",
    envLighter: env ? tint(env, 0.08) : "#a2ae66",
    envShade: env ? tint(env, -0.07) : "#8c994f",
    envDeep: env ? tint(env, -0.11) : "#879449",
    edge: env ? tint(env, 0.45) : "#cfd99c",
    stripe1: set("stripe1") ?? def("stripe1"),
    stripe2: set("stripe2") ?? def("stripe2"),
    petal: petal ?? def("petal"),
    petalLight: petal ? tint(petal, 0.2) : "#f7bdb9",
    ink: set("ink") ?? def("ink"),
    waxHi: seal ? scale(seal, 1.48) : "#a5413f",
    wax: seal ?? def("seal"),
    waxDark: seal ? scale(seal, 0.52) : "#3a0c13",
    waxIn1: seal ? scale(seal, 0.74) : "#521620",
    waxIn2: seal ? scale(seal, 1.05) : "#74242d",
  };
}
