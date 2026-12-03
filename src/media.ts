import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { staticFile } from "remotion";
import { TEAM } from "./data/team";

/** Which optional assets exist in public/. Detected in calculateMetadata. */
export type MediaInfo = {
  hasVo: boolean;
  voSeconds: number | null;
  hasBgm: boolean;
  teamPhotos: boolean[];
};

export const NO_MEDIA: MediaInfo = {
  hasVo: false,
  voSeconds: null,
  hasBgm: false,
  teamPhotos: TEAM.map(() => false),
};

export const VO_FILE = "audio/vo.mp3";
export const BGM_FILE = "audio/bgm.mp3";
export const MAX_SECONDS = 237; // 3:57

/** HEAD-check a file in public/. The dev server may answer unknown paths with HTML, so check the type too. */
const exists = async (path: string, kind: "audio" | "image") => {
  try {
    const res = await fetch(staticFile(path), { method: "HEAD" });
    if (!res.ok) return false;
    const type = res.headers.get("content-type") ?? "";
    return kind === "audio" ? !type.includes("text/html") : type.startsWith("image/");
  } catch {
    return false;
  }
};

export const detectMedia = async (): Promise<MediaInfo> => {
  const [hasVo, hasBgm, ...teamPhotos] = await Promise.all([
    exists(VO_FILE, "audio"),
    exists(BGM_FILE, "audio"),
    ...TEAM.map((m) => exists(`team/${m.photo}`, "image")),
  ]);

  let voSeconds: number | null = null;
  if (hasVo) {
    try {
      voSeconds = await getAudioDurationInSeconds(staticFile(VO_FILE));
      if (voSeconds > MAX_SECONDS) {
        console.warn(
          `[SIGAP] vo.mp3 is ${voSeconds.toFixed(1)}s, ${(voSeconds - MAX_SECONDS).toFixed(1)}s over the ${MAX_SECONDS}s limit. ` +
            `Suggested cuts (script "Catatan produksi"): the Jawa Barat sentence and the price calculation.`,
        );
      }
    } catch {
      voSeconds = null;
    }
  }
  return { hasVo, voSeconds, hasBgm, teamPhotos };
};
