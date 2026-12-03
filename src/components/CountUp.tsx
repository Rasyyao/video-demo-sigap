import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP } from "../anim";
import { formatID } from "../format";
import { EASE } from "../theme";

export const useCount = (
  to: number,
  start: number,
  duration: number,
  from = 0,
) => {
  const f = useCurrentFrame();
  return interpolate(f, [start, start + duration], [from, to], {
    ...CLAMP,
    easing: EASE.out,
  });
};

export const CountUp: React.FC<{
  to: number;
  from?: number;
  start?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
}> = ({
  to,
  from = 0,
  start = 0,
  duration = 45,
  decimals = 0,
  prefix = "",
  suffix = "",
  style,
}) => {
  const v = useCount(to, start, duration, from);
  // Round to the requested precision so the last frame lands exactly on `to`.
  const p = Math.pow(10, decimals);
  const shown = Math.round(v * p) / p;
  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {prefix}
      {formatID(shown, decimals)}
      {suffix}
    </span>
  );
};
