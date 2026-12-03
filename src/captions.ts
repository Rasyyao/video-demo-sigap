/**
 * Caption track (absolute frames, 30fps).
 *
 * TODO: fill this from docs/Script_Video_Arkavidia.md. The narration file was
 * not in the project when the video was built, so no lines are invented here.
 * At ~130 wpm one 8–10 word line lasts ~4 s (≈120 frames). Keep each line inside
 * its section window:
 *   S1    0–1560   S2 1560–2310   S3 2310–3780
 *   S4 3780–5370   S5 5370–6300   S6 6300–7110
 *
 * Example:
 *   { from: 0, to: 120, text: "Judi online kini sudah menjangkau anak-anak." },
 */
export type CaptionLine = { from: number; to: number; text: string };

export const CAPTIONS_ENABLED = true;

export const CAPTIONS: CaptionLine[] = [];
