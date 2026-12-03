import {
  evolvePath,
  getLength,
  getPointAtLength,
  getTangentAtLength,
} from "@remotion/paths";
import React, { useId, useMemo } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP } from "../anim";
import { C, EASE, FONT, HEIGHT, WIDTH } from "../theme";

/** Point on an SVG path at progress p (0..1). */
const ORIGIN = { x: 0, y: 0 };

export const pointAt = (d: string, p: number) =>
  getPointAtLength(d, getLength(d) * Math.max(0, Math.min(1, p))) ?? ORIGIN;

/**
 * Animated dashed arrow drawn along an SVG path (canvas coordinates by default).
 * The dashes march while the reveal mask draws the path on.
 */
export const ArrowFlow: React.FC<{
  d: string;
  start?: number;
  duration?: number;
  color?: string;
  label?: string;
  labelAt?: number;
  labelOffset?: [number, number];
  labelColor?: string;
  strokeWidth?: number;
  dashed?: boolean;
  head?: boolean;
  width?: number;
  height?: number;
  opacity?: number;
  fontSize?: number;
}> = ({
  d,
  start = 0,
  duration = 30,
  color = C.teal,
  label,
  labelAt = 0.5,
  labelOffset = [0, -34],
  labelColor,
  strokeWidth = 5,
  dashed = true,
  head = true,
  width = WIDTH,
  height = HEIGHT,
  opacity = 1,
  fontSize = 24,
}) => {
  const f = useCurrentFrame();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const len = useMemo(() => getLength(d), [d]);
  if (f < start) return null;

  const p = interpolate(f, [start, start + duration], [0, 1], {
    ...CLAMP,
    easing: EASE.inOut,
  });
  const reveal = evolvePath(p, d);
  const tip = getPointAtLength(d, len * p) ?? ORIGIN;
  const tan = getTangentAtLength(d, Math.max(0.01, len * p - 0.5)) ?? { x: 1, y: 0 };
  const angle = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
  const lp = getPointAtLength(d, len * labelAt) ?? ORIGIN;
  const labelO = interpolate(f, [start + duration * 0.5, start + duration * 0.9], [0, 1], CLAMP);
  const hs = strokeWidth * 3.2;

  return (
    <div style={{ position: "absolute", left: 0, top: 0, width, height, opacity, pointerEvents: "none" }}>
      <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <mask id={`m${id}`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={width + 400} height={height + 400}>
            <path
              d={d}
              fill="none"
              stroke="#fff"
              strokeWidth={strokeWidth + 8}
              strokeLinecap="round"
              strokeDasharray={reveal.strokeDasharray}
              strokeDashoffset={reveal.strokeDashoffset}
            />
          </mask>
        </defs>
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={dashed ? `${strokeWidth * 3} ${strokeWidth * 2.4}` : undefined}
          strokeDashoffset={dashed ? -(f - start) * 1.6 : undefined}
          mask={`url(#m${id})`}
        />
        {head && p > 0.02 ? (
          <path
            d={`M ${-hs} ${-hs * 0.62} L 0 0 L ${-hs} ${hs * 0.62}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            transform={`translate(${tip.x} ${tip.y}) rotate(${angle})`}
          />
        ) : null}
      </svg>
      {label ? (
        <div
          style={{
            position: "absolute",
            left: lp.x + labelOffset[0],
            top: lp.y + labelOffset[1],
            transform: "translate(-50%, -50%)",
            padding: "8px 18px",
            borderRadius: 999,
            background: "rgba(7,13,26,0.92)",
            border: `2px solid ${color}`,
            color: labelColor ?? C.text,
            fontFamily: FONT,
            fontSize,
            fontWeight: 700,
            whiteSpace: "nowrap",
            opacity: labelO,
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
