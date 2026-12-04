import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CLAMP } from "../anim";
import { C, FONT } from "../theme";

/**
 * One visual beat: a named <Sequence> whose content fades in and out at its
 * edges, so beats can be cut back-to-back.
 */
export const Beat: React.FC<{
  from: number;
  to: number;
  name: string;
  children: React.ReactNode;
  fadeIn?: number;
  fadeOut?: number;
}> = ({ from, to, name, children, fadeIn = 10, fadeOut = 10 }) => (
  <Sequence from={from} durationInFrames={to - from} name={name} premountFor={30}>
    <BeatFade dur={to - from} fadeIn={fadeIn} fadeOut={fadeOut}>
      {children}
    </BeatFade>
  </Sequence>
);

/** Slow push-in across a beat, like a locked-off camera creeping forward. */
const DRIFT = 0.014;

const BeatFade: React.FC<{
  dur: number;
  fadeIn: number;
  fadeOut: number;
  children: React.ReactNode;
}> = ({ dur, fadeIn, fadeOut, children }) => {
  const f = useCurrentFrame();
  const o =
    (fadeIn > 0 ? interpolate(f, [0, fadeIn], [0, 1], CLAMP) : 1) *
    (fadeOut > 0 ? interpolate(f, [dur - fadeOut, dur], [1, 0], CLAMP) : 1);
  const scale = 1 + DRIFT * interpolate(f, [0, dur], [0, 1], CLAMP);
  return <AbsoluteFill style={{ opacity: o, scale: String(scale) }}>{children}</AbsoluteFill>;
};

export const Chip: React.FC<{
  children: React.ReactNode;
  color?: string;
  filled?: boolean;
  fontSize?: number;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, color = C.teal, filled = false, fontSize = 24, icon, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: `${fontSize * 0.42}px ${fontSize * 0.9}px`,
      borderRadius: 999,
      background: filled ? color : `${color}1F`,
      border: `2px solid ${color}`,
      color: filled ? C.onFill : C.text,
      fontFamily: FONT,
      fontSize,
      fontWeight: 700,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {icon}
    {children}
  </div>
);

/** Absolutely positioned box centred on (x, y). */
export const At: React.FC<{
  x: number;
  y: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ x, y, children, style }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translate(-50%, -50%)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Text: React.FC<{
  children: React.ReactNode;
  size?: number;
  weight?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, size = 32, weight = 600, color = C.text, style }) => (
  <div
    style={{
      fontFamily: FONT,
      fontSize: size,
      fontWeight: weight,
      color,
      lineHeight: 1.2,
      ...style,
    }}
  >
    {children}
  </div>
);

type LogoVariant = "stacked" | "symbol" | "horizontal";
const LOGO_FILES: Record<LogoVariant, { file: string; ratio: number }> = {
  stacked: { file: "logos/sigap-stacked-color.svg", ratio: 382 / 400 },
  symbol: { file: "logos/sigap-symbol-color.svg", ratio: 1 },
  horizontal: { file: "logos/sigap-horizontal-color.svg", ratio: 3.4 },
};

/** SIGAP logo from public/logos (official colour variants for light grounds). */
export const SigapLogo: React.FC<{
  variant?: LogoVariant;
  height: number;
  style?: React.CSSProperties;
}> = ({ variant = "stacked", height, style }) => {
  const { file } = LOGO_FILES[variant];
  return (
    <Img
      src={staticFile(file)}
      style={{ height, width: "auto", display: "block", ...style }}
    />
  );
};

/** Flat paper-white ground. */
export const Backdrop: React.FC = () => <AbsoluteFill style={{ background: C.bg }} />;
