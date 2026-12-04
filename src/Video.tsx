import { Audio } from "@remotion/media";
import { linearTiming, TransitionPresentation, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile } from "remotion";
import { CLAMP } from "./anim";
import { CaptionTrack } from "./components/Caption";
import { sweep } from "./components/Sweep";
import { Backdrop } from "./components/ui";
import { BGM_FILE, MediaInfo } from "./media";
import { S1LatarBelakang } from "./sections/S1LatarBelakang";
import { S2Solusi } from "./sections/S2Solusi";
import { S3AlurKerja } from "./sections/S3AlurKerja";
import { S4ImplementasiAI } from "./sections/S4ImplementasiAI";
import { S5Proyeksi } from "./sections/S5Proyeksi";
import { S6TimPenutup } from "./sections/S6TimPenutup";
import { C, EASE, FONT } from "./theme";
import { CutKind, CUTS, SECTIONS, TOTAL_FRAMES } from "./timing";
import { VO } from "./vo";

export type SigapProps = { media: MediaInfo };

const presentation = (kind: CutKind): TransitionPresentation<Record<string, unknown>> => {
  if (kind === "sweep") return sweep();
  if (kind === "push") return slide({ direction: "from-right" }) as TransitionPresentation<Record<string, unknown>>;
  return fade() as TransitionPresentation<Record<string, unknown>>;
};

/** Frames where any section's VO is speaking (absolute), for BGM ducking. */
const VO_WINDOWS = SECTIONS.map((s, i) => {
  const v = VO[i];
  const start = s.from + Math.round(v.lead * 30);
  return [start, start + Math.round(v.words[v.words.length - 1].end * 30)] as const;
});
const duck = (f: number) =>
  VO_WINDOWS.some(([a, b]) => f >= a - 10 && f <= b + 15) ? 1 : 0;

export const SigapVideo: React.FC<SigapProps> = ({ media }) => {
  const parts: React.ReactNode[] = [
    <S1LatarBelakang key="s1" />,
    <S2Solusi key="s2" />,
    <S3AlurKerja key="s3" />,
    <S4ImplementasiAI key="s4" />,
    <S5Proyeksi key="s5" />,
    <S6TimPenutup key="s6" teamPhotos={media.teamPhotos} />,
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.text }}>
      <Backdrop />
      <TransitionSeries>
        {SECTIONS.flatMap((s, i) => {
          const v = VO[i];
          const seq = (
            <TransitionSeries.Sequence key={s.id} name={s.name} durationInFrames={s.to - s.from}>
              {parts[i]}
              {media.hasVo[i] ? (
                <Sequence from={Math.round(v.lead * 30)} name={`VO ${s.id}`} layout="none">
                  <Audio src={staticFile(v.file)} name={`VO ${s.id}`} />
                </Sequence>
              ) : null}
            </TransitionSeries.Sequence>
          );
          if (i === SECTIONS.length - 1) return [seq];
          const cut = CUTS[i];
          return [
            seq,
            <TransitionSeries.Transition
              key={`${s.id}-cut`}
              presentation={presentation(cut.kind)}
              timing={linearTiming({ durationInFrames: cut.frames, easing: EASE.inOut })}
            />,
          ];
        })}
      </TransitionSeries>

      <CaptionTrack />

      {media.hasBgm ? (
        <Audio
          src={staticFile(BGM_FILE)}
          name="BGM"
          loop
          volume={(f) => {
            const base = duck(f) ? 0.045 : 0.08; // ducked under VO
            const out = interpolate(f, [TOTAL_FRAMES - 90, TOTAL_FRAMES - 10], [1, 0], CLAMP);
            const fadeInV = interpolate(f, [0, 30], [0, 1], CLAMP);
            return base * out * fadeInV;
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
