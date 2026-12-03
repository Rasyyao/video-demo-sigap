import React from "react";
import { useCurrentFrame } from "remotion";
import { fadeIn, fadeOut } from "../anim";
import { C, FONT } from "../theme";

/** Small citation in the bottom-right corner (kept clear of the caption band). */
export const SourceTag: React.FC<{
  children: React.ReactNode;
  start?: number;
  end?: number;
}> = ({ children, start = 0, end }) => {
  const f = useCurrentFrame();
  const o = fadeIn(f, start, 15) * (end !== undefined ? fadeOut(f, end, 10) : 1);
  return (
    <div
      style={{
        position: "absolute",
        right: 44,
        bottom: 30,
        maxWidth: 560,
        textAlign: "right",
        fontFamily: FONT,
        fontSize: 19,
        fontWeight: 500,
        color: C.muted,
        opacity: o,
        letterSpacing: 0.2,
      }}
    >
      Sumber: {children}
    </div>
  );
};
