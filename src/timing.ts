import { FPS } from "./theme";
import { sectionFrames } from "./vo";

/**
 * Cut between sections: `kind` picks the presentation, `frames` is the overlap.
 * Varied on purpose — a navy sweep for chapter turns (problem → solution,
 * product → technology), a push for the step-by-step flow, a plain crossfade
 * where the story just continues.
 */
export type CutKind = "sweep" | "push" | "fade";
export const CUTS: { kind: CutKind; frames: number }[] = [
  { kind: "sweep", frames: 26 }, // S1 → S2
  { kind: "push", frames: 22 }, // S2 → S3
  { kind: "sweep", frames: 26 }, // S3 → S4
  { kind: "fade", frames: 20 }, // S4 → S5
  { kind: "fade", frames: 20 }, // S5 → S6
];

const NAMES = [
  "S1 · Latar Belakang",
  "S2 · Solusi",
  "S3 · Alur Kerja",
  "S4 · Implementasi AI",
  "S5 · Proyeksi & Target",
  "S6 · Tim & Penutup",
];

/**
 * Section boundaries in absolute frames. Lengths come from the VO (see vo.ts);
 * consecutive sections overlap by the cut between them.
 */
export const SECTIONS = NAMES.reduce<{ id: string; name: string; from: number; to: number }[]>((acc, name, i) => {
  const from = i === 0 ? 0 : acc[i - 1].to - CUTS[i - 1].frames;
  acc.push({ id: `S${i + 1}`, name, from, to: from + sectionFrames(i) });
  return acc;
}, []);

export const TOTAL_FRAMES = SECTIONS[SECTIONS.length - 1].to;
export const TOTAL_SECONDS = TOTAL_FRAMES / FPS;
