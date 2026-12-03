import { interpolate, spring } from "remotion";
import { EASE, SPRING } from "./theme";

export const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** 0→1 over [start, start+dur], eased out. */
export const fadeIn = (f: number, start: number, dur = 12) =>
  interpolate(f, [start, start + dur], [0, 1], { ...CLAMP, easing: EASE.out });

/** 1→0 ending at `end`. */
export const fadeOut = (f: number, end: number, dur = 12) =>
  interpolate(f, [end - dur, end], [1, 0], { ...CLAMP, easing: EASE.in });

/** Generic eased progress 0→1. */
export const prog = (
  f: number,
  start: number,
  dur: number,
  easing: (t: number) => number = EASE.inOut,
) => interpolate(f, [start, start + dur], [0, 1], { ...CLAMP, easing });

export const pop = (
  f: number,
  fps: number,
  start: number,
  config: Partial<typeof SPRING.pop> = SPRING.pop,
) => spring({ frame: f - start, fps, config });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Rise-in style: opacity + translateY from a spring. */
export const riseStyle = (s: number, distance = 40) => ({
  opacity: Math.min(1, s * 1.4),
  transform: `translateY(${(1 - s) * distance}px)`,
});
