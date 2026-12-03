import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP } from "../anim";
import { C, SPRING } from "../theme";

/**
 * Pulsing ring over a UI element. x/y/w/h are in the parent's coordinate space
 * (Figma units when used inside PhoneFrame / BrowserFrame).
 */
export const Highlight: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  start?: number;
  end?: number;
  color?: string;
  radius?: number;
  pad?: number;
  thickness?: number;
}> = ({
  x,
  y,
  w,
  h,
  start = 0,
  end = Infinity,
  color = C.teal,
  radius = 12,
  pad = 5,
  thickness = 3,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < start) return null;

  const s = spring({ frame: f - start, fps, config: SPRING.pop });
  const out = Number.isFinite(end)
    ? interpolate(f, [end - 8, end], [1, 0], CLAMP)
    : 1;
  const t = ((f - start) / fps) * 1.2;
  const pulse = t - Math.floor(t); // 0..1 sawtooth for the outward ripple

  const box: React.CSSProperties = {
    position: "absolute",
    left: x - pad,
    top: y - pad,
    width: w + pad * 2,
    height: h + pad * 2,
    borderRadius: radius,
  };

  return (
    <div style={{ opacity: out }}>
      <div
        style={{
          ...box,
          background: `${color}22`,
          border: `${thickness}px solid ${color}`,
          opacity: s,
          transform: `scale(${interpolate(s, [0, 1], [1.25, 1])})`,
          boxShadow: `0 0 24px ${color}88`,
        }}
      />
      <div
        style={{
          ...box,
          border: `${thickness}px solid ${color}`,
          opacity: (1 - pulse) * 0.6 * s,
          transform: `scale(${1 + pulse * 0.08})`,
        }}
      />
    </div>
  );
};

/** Finger-tap indicator: moves in, presses at `pressAt`, then ripples. */
export const TapIndicator: React.FC<{
  x: number;
  y: number;
  start: number;
  pressAt: number;
  size?: number;
  from?: [number, number];
}> = ({ x, y, start, pressAt, size = 56, from = [80, 160] }) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const move = interpolate(f, [start, pressAt - 4], [0, 1], {
    ...CLAMP,
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const cx = x + from[0] * (1 - move);
  const cy = y + from[1] * (1 - move);
  const press = interpolate(
    f,
    [pressAt - 4, pressAt, pressAt + 6],
    [1, 0.72, 1],
    CLAMP,
  );
  const ripple = interpolate(f, [pressAt, pressAt + 22], [0, 1], CLAMP);
  const appear = interpolate(f, [start, start + 8], [0, 1], CLAMP);

  return (
    <>
      {f >= pressAt ? (
        <div
          style={{
            position: "absolute",
            left: x - size,
            top: y - size,
            width: size * 2,
            height: size * 2,
            borderRadius: size,
            border: "3px solid rgba(255,255,255,0.9)",
            transform: `scale(${0.4 + ripple * 0.9})`,
            opacity: 1 - ripple,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          left: cx - size / 2,
          top: cy - size / 2,
          width: size,
          height: size,
          borderRadius: size / 2,
          background: "rgba(255,255,255,0.85)",
          border: "3px solid rgba(0,0,0,0.25)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
          transform: `scale(${press})`,
          opacity: appear,
        }}
      />
    </>
  );
};
