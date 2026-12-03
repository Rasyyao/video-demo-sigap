import { FPS } from "./theme";

/** Section boundaries in absolute frames (30fps). Sum = 7110 (3:57). */
export const SECTIONS = [
  { id: "S1", name: "S1 · Latar Belakang", from: 0, to: 1560 }, // 0:00–0:52
  { id: "S2", name: "S2 · Solusi", from: 1560, to: 2310 }, // 0:52–1:17
  { id: "S3", name: "S3 · Alur Kerja", from: 2310, to: 3780 }, // 1:17–2:06
  { id: "S4", name: "S4 · Implementasi AI", from: 3780, to: 5370 }, // 2:06–2:59
  { id: "S5", name: "S5 · Proyeksi & Target", from: 5370, to: 6300 }, // 2:59–3:30
  { id: "S6", name: "S6 · Tim & Penutup", from: 6300, to: 7110 }, // 3:30–3:57
] as const;

/** Absolute timecode (m, s) → frame. */
export const tc = (m: number, s: number) => Math.round((m * 60 + s) * FPS);

/**
 * Build a converter from absolute timecode to frames local to a section.
 * e.g. const at = localTo(1560); at(1, 5) → frame of 1:05 inside S2.
 */
export const localTo = (sectionFrom: number) => (m: number, s: number) =>
  tc(m, s) - sectionFrom;
