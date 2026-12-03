import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CLAMP } from "../anim";
import { CAPTIONS, CAPTIONS_ENABLED, CaptionLine } from "../captions";
import { C, FONT } from "../theme";

/** Single subtitle line, centred in the lower band (bottom 80–150px). */
export const Caption: React.FC<{ line: CaptionLine; frame: number }> = ({
  line,
  frame,
}) => {
  const o = interpolate(
    frame,
    [line.from, line.from + 6, line.to - 6, line.to],
    [0, 1, 1, 0],
    CLAMP,
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 84,
        display: "flex",
        justifyContent: "center",
        opacity: o,
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          padding: "10px 26px",
          borderRadius: 12,
          background: "rgba(5,9,18,0.78)",
          color: C.text,
          fontFamily: FONT,
          fontSize: 34,
          fontWeight: 600,
          lineHeight: 1.3,
          textAlign: "center",
        }}
      >
        {line.text}
      </div>
    </div>
  );
};

/** Renders whichever caption line is active at the current (absolute) frame. */
export const CaptionTrack: React.FC = () => {
  const f = useCurrentFrame();
  if (!CAPTIONS_ENABLED || CAPTIONS.length === 0) return null;
  const line = CAPTIONS.find((l) => f >= l.from && f < l.to);
  if (!line) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Caption line={line} frame={f} />
    </AbsoluteFill>
  );
};
