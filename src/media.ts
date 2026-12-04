import { staticFile } from "remotion";
import { TEAM } from "./data/team";
import { VO } from "./vo";

/** Which optional assets exist in public/. Detected in calculateMetadata. */
export type MediaInfo = {
  /** One flag per section: public/audio/vo-sN.mp3 present. */
  hasVo: boolean[];
  hasBgm: boolean;
  teamPhotos: boolean[];
};

export const NO_MEDIA: MediaInfo = {
  hasVo: VO.map(() => false),
  hasBgm: false,
  teamPhotos: TEAM.map(() => false),
};

export const BGM_FILE = "audio/bgm.mp3";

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
  const [hasBgm, ...rest] = await Promise.all([
    exists(BGM_FILE, "audio"),
    ...VO.map((v) => exists(v.file, "audio")),
    ...TEAM.map((m) => exists(`team/${m.photo}`, "image")),
  ]);
  return {
    hasBgm,
    hasVo: rest.slice(0, VO.length),
    teamPhotos: rest.slice(VO.length),
  };
};
