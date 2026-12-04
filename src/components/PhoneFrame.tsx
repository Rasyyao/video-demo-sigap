import React from "react";
import { Img, staticFile } from "remotion";

/** Figma mobile frames are 360×800. Children are laid out in these units. */
export const SCREEN_W = 360;
export const SCREEN_H = 800;

type PhoneFrameProps = {
  /** Wireframe file in public/wireframes/ (e.g. "K4-Beranda-Anak.png"). */
  src?: string;
  /** Rendered screen width in px. Height follows the 360:800 ratio. */
  width?: number;
  /** Children are positioned in Figma units (360×800). */
  children?: React.ReactNode;
  /** 0..1 black overlay over the screen. */
  dim?: number;
  /** Glow colour around the bezel. */
  glow?: string;
  glowStrength?: number;
  screenBackground?: string;
  style?: React.CSSProperties;
};

export const phoneOuterSize = (width: number) => {
  const bezel = Math.round(width * 0.035);
  return {
    bezel,
    w: width + bezel * 2,
    h: (SCREEN_H * width) / SCREEN_W + bezel * 2,
  };
};

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  src,
  width = 380,
  children,
  dim = 0,
  glow,
  glowStrength = 1,
  screenBackground = "#FFFFFF",
  style,
}) => {
  const scale = width / SCREEN_W;
  const { bezel, w, h } = phoneOuterSize(width);
  const radius = 40 * scale;

  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: radius + bezel,
        background: "#05080F",
        border: "2px solid rgba(255,255,255,0.16)",
        padding: bezel - 2,
        position: "relative",
        boxShadow: [
          "0 24px 48px -18px rgba(22,33,62,0.28)",
          glow ? `0 0 0 2px ${glow}` : null,
          glow && glowStrength > 1.05 ? `0 0 0 ${Math.round((glowStrength - 1) * 6)}px ${glow}33` : null,
        ]
          .filter(Boolean)
          .join(", "),
        ...style,
      }}
    >
      <div
        style={{
          width,
          height: SCREEN_H * scale,
          borderRadius: radius,
          overflow: "hidden",
          position: "relative",
          background: screenBackground,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: SCREEN_W,
            height: SCREEN_H,
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
          }}
        >
          {src ? <Screen src={src} /> : null}
          {children}
        </div>
        {dim > 0 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#000",
              opacity: dim,
            }}
          />
        ) : null}
      </div>
    </div>
  );
};

/** One wireframe screen inside a PhoneFrame (Figma units), for cross-fades. */
export const Screen: React.FC<{
  src: string;
  opacity?: number;
  x?: number;
  scale?: number;
}> = ({ src, opacity = 1, x = 0, scale = 1 }) => {
  if (opacity <= 0) return null;
  return (
    <Img
      src={staticFile(`wireframes/${src}`)}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: SCREEN_W,
        height: SCREEN_H,
        opacity,
        transform: `translateX(${x}px) scale(${scale})`,
      }}
    />
  );
};
