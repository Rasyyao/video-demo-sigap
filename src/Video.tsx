import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, interpolate, staticFile, useVideoConfig, useCurrentFrame } from "remotion";
import { CLAMP } from "./anim";
import { CaptionTrack } from "./components/Caption";
import { Backdrop } from "./components/ui";
import { BGM_FILE, MediaInfo, VO_FILE } from "./media";
import { S1LatarBelakang } from "./sections/S1LatarBelakang";
import { S2Solusi } from "./sections/S2Solusi";
import { S3AlurKerja } from "./sections/S3AlurKerja";
import { S4ImplementasiAI } from "./sections/S4ImplementasiAI";
import { S5Proyeksi } from "./sections/S5Proyeksi";
import { S6TimPenutup } from "./sections/S6TimPenutup";
import { C, FONT, FPS, TOTAL_FRAMES } from "./theme";
import { SECTIONS } from "./timing";

export type SigapProps = { media: MediaInfo };

const TRANSITION_FRAMES = 12;

/**
 * Dip-to-background at each section cut. Overlays sit on top of the cut and do
 * not shorten the timeline, so every section keeps its exact start frame.
 */
const DipOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const o = interpolate(f, [0, durationInFrames / 2, durationInFrames], [0, 1, 0], CLAMP);
  return <AbsoluteFill style={{ background: C.bg, opacity: o }} />;
};

export const SigapVideo: React.FC<SigapProps> = ({ media }) => {
  const parts: React.ReactNode[] = [
    <S1LatarBelakang key="s1" />,
    <S2Solusi key="s2" />,
    <S3AlurKerja key="s3" />,
    <S4ImplementasiAI key="s4" />,
    <S5Proyeksi key="s5" />,
    <S6TimPenutup key="s6" teamPhotos={media.teamPhotos} />,
  ];
  const voFrames = media.voSeconds ? Math.round(media.voSeconds * FPS) : 0;

  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.text }}>
      <Backdrop />
      <TransitionSeries>
        {SECTIONS.flatMap((s, i) => {
          const seq = (
            <TransitionSeries.Sequence key={s.id} name={s.name} durationInFrames={s.to - s.from}>
              {parts[i]}
            </TransitionSeries.Sequence>
          );
          if (i === SECTIONS.length - 1) return [seq];
          return [
            seq,
            <TransitionSeries.Overlay key={`${s.id}-dip`} durationInFrames={TRANSITION_FRAMES}>
              <DipOverlay />
            </TransitionSeries.Overlay>,
          ];
        })}
      </TransitionSeries>

      <CaptionTrack />

      {media.hasVo ? <Audio src={staticFile(VO_FILE)} name="VO" /> : null /* TODO: add public/audio/vo.mp3 */}
      {media.hasBgm ? (
        <Audio
          src={staticFile(BGM_FILE)}
          name="BGM"
          loop
          volume={(f) => {
            const base = media.hasVo && f < voFrames ? 0.045 : 0.08; // ducked under VO
            const out = interpolate(f, [TOTAL_FRAMES - 90, TOTAL_FRAMES - 10], [1, 0], CLAMP);
            const fadeInV = interpolate(f, [0, 30], [0, 1], CLAMP);
            return base * out * fadeInV;
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
