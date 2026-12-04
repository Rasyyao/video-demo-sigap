import React from "react";
import { CalculateMetadataFunction, Composition } from "remotion";
import { detectMedia, NO_MEDIA } from "./media";
import { FPS, HEIGHT, WIDTH } from "./theme";
import { TOTAL_FRAMES } from "./timing";
import { SigapProps, SigapVideo } from "./Video";

const calculateMetadata: CalculateMetadataFunction<SigapProps> = async () => ({
  props: { media: await detectMedia() },
});

export const RemotionRoot: React.FC = () => (
  <Composition
    id="SIGAP"
    component={SigapVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    defaultProps={{ media: NO_MEDIA }}
    calculateMetadata={calculateMetadata}
  />
);
