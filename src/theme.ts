import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { Easing } from "remotion";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONT = fontFamily;
export const MONO =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

/** Seconds → frames. */
export const sec = (s: number) => Math.round(s * FPS);

/**
 * "Putih-biru": the SMP uniform (white shirt, biru dongker) and the proposal's
 * diagrams on white paper. Flat fills, hairline rules, no glows or gradients.
 * Role colours follow the script's production notes: teal = child + parent,
 * orange = server / Agent 2, navy = authorities. Gambling content keeps its
 * own loud colours so it reads as the intruder.
 */
export const C = {
  // Base
  bg: "#F6F7F9",
  bgRaised: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceHi: "#EDF0F4",
  line: "rgba(22,33,62,0.14)",
  lineStrong: "rgba(22,33,62,0.32)",
  text: "#16213E", // biru dongker
  muted: "#5A6377",
  faint: "#99A0AE",
  onFill: "#FFFFFF",

  // Roles
  teal: "#0B8276", // child + parent side (on-device)
  tealSoft: "rgba(11,130,118,0.10)",
  orange: "#D2570B", // server / Agent 2
  orangeSoft: "rgba(210,87,11,0.10)",
  navy: "#16213E", // authorities
  navyEdge: "#16213E",
  red: "#D42A3C", // blocked
  redSoft: "rgba(212,42,60,0.10)",
  rose: "#E05260",

  // Brand accents from the SIGAP logo kit
  brandBlue: "#2563EB",
  brandYellow: "#E0A100",
} as const;

export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  whip: Easing.bezier(0.85, 0, 0.15, 1),
};

/**
 * Springs. Default motion settles without overshoot (calm, "printed" feel);
 * `impact` keeps a little bounce and is reserved for hits: a ✕ stamp, a
 * "Diblokir" badge, a score crossing its threshold.
 */
export const SPRING = {
  smooth: { damping: 200 },
  /** Default for entrances: critically damped, no bounce. */
  pop: { damping: 26, stiffness: 160, mass: 0.9 },
  soft: { damping: 24, stiffness: 90 },
  snappy: { damping: 30, stiffness: 240 },
  /** Bounce on purpose. Only for impact moments. */
  impact: { damping: 12, stiffness: 160, mass: 0.8 },
};

export const TYPE = {
  hero: { fontSize: 200, fontWeight: 800, letterSpacing: -6 },
  h1: { fontSize: 72, fontWeight: 800, letterSpacing: -1.5 },
  h2: { fontSize: 52, fontWeight: 700, letterSpacing: -1 },
  h3: { fontSize: 36, fontWeight: 700, letterSpacing: -0.5 },
  body: { fontSize: 28, fontWeight: 500 },
  small: { fontSize: 22, fontWeight: 500 },
} as const;
