import React from "react";
import { C, FONT } from "../theme";

/** Dashboard wireframes are 1280×800. Children are laid out in these units. */
export const WEB_W = 1280;
export const WEB_H = 800;
const BAR = 46;

export const BrowserFrame: React.FC<{
  width?: number;
  title?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width = 1360, title = "SIGAP · Dashboard Peninjau", children, style }) => {
  const scale = width / WEB_W;
  return (
    <div
      style={{
        width,
        borderRadius: 18,
        overflow: "hidden",
        background: "#FFFFFF",
        border: `2px solid ${C.lineStrong}`,
        boxShadow: "0 24px 48px -18px rgba(22,33,62,0.28)",
        ...style,
      }}
    >
      <div
        style={{
          height: BAR,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 18px",
          background: "#111A2E",
          borderBottom: `1px solid ${C.line}`,
        }}
      >
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <div
            key={c}
            style={{ width: 13, height: 13, borderRadius: 7, background: c }}
          />
        ))}
        <div
          style={{
            marginLeft: 18,
            padding: "6px 18px",
            borderRadius: 8,
            background: "#0A1120",
            color: C.muted,
            fontFamily: FONT,
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          width,
          height: WEB_H * scale,
          position: "relative",
          overflow: "hidden",
          background: "#fff",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: WEB_W,
            height: WEB_H,
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export const browserOuterHeight = (width: number) =>
  BAR + (WEB_H * width) / WEB_W + 4;
