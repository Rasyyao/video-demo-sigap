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
export const TOTAL_FRAMES = 7110; // 3:57

/** Seconds → frames. */
export const sec = (s: number) => Math.round(s * FPS);

export const C = {
  // Base
  bg: "#070D1A",
  bgRaised: "#0C1529",
  surface: "#111C33",
  surfaceHi: "#192746",
  line: "rgba(255,255,255,0.12)",
  lineStrong: "rgba(255,255,255,0.24)",
  text: "#F3F5F7",
  muted: "#9AA6BD",
  faint: "#5D6A85",

  // Roles
  teal: "#14B8A6", // child + parent side (on-device)
  tealSoft: "rgba(20,184,166,0.16)",
  orange: "#F97316", // server / Agent 2
  orangeSoft: "rgba(249,115,22,0.16)",
  navy: "#0F1E3D", // authorities
  navyEdge: "#3B5BA5",
  red: "#EF4444", // blocked
  redSoft: "rgba(239,68,68,0.16)",
  rose: "#F87171",

  // Brand accents from the SIGAP logo kit
  brandBlue: "#2563EB",
  brandYellow: "#FFC53D",
} as const;

export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  whip: Easing.bezier(0.85, 0, 0.15, 1),
};

export const SPRING = {
  smooth: { damping: 200 },
  pop: { damping: 13, stiffness: 140, mass: 0.8 },
  soft: { damping: 20, stiffness: 90 },
  snappy: { damping: 18, stiffness: 220 },
};

export const TYPE = {
  hero: { fontSize: 200, fontWeight: 800, letterSpacing: -6 },
  h1: { fontSize: 72, fontWeight: 800, letterSpacing: -1.5 },
  h2: { fontSize: 52, fontWeight: 700, letterSpacing: -1 },
  h3: { fontSize: 36, fontWeight: 700, letterSpacing: -0.5 },
  body: { fontSize: 28, fontWeight: 500 },
  small: { fontSize: 22, fontWeight: 500 },
} as const;
