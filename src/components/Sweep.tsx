import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { CLAMP } from "../anim";
import { C, EASE } from "../theme";

type SweepProps = Record<string, unknown>;

/**
 * Chapter cut: a navy panel sweeps across left → right. The outgoing scene is
 * visible until the panel covers it, the incoming one appears behind its
 * trailing edge. A thin teal rule rides the panel edge.
 */
const SweepPresentation: React.FC<TransitionPresentationComponentProps<SweepProps>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
}) => {
  // Outside the cut the wrapper stays mounted; render plain children so the
  // parked panel can't leak in when a later cut moves this scene.
  if (p <= 0 || p >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const covered = p >= 0.5;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill style={{ visibility: covered ? "hidden" : "visible" }}>{children}</AbsoluteFill>;
  }
  // Panel: enters from the left (0 → 0.5), leaves to the right (0.5 → 1).
  const x = interpolate(p, [0, 0.5, 1], [-100, 0, 100], { ...CLAMP, easing: EASE.inOut });
  // Incoming scene drifts in a touch so the reveal feels like movement, not a swap.
  const drift = interpolate(p, [0.5, 1], [-40, 0], { ...CLAMP, easing: EASE.out });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ visibility: covered ? "visible" : "hidden", transform: `translateX(${drift}px)` }}>
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${x}%)` }}>
        <AbsoluteFill style={{ background: C.navy }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, right: p < 0.5 ? -10 : undefined, left: p >= 0.5 ? -10 : undefined, width: 10, background: C.teal }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const sweep = (): TransitionPresentation<SweepProps> => ({ component: SweepPresentation, props: {} });
