import s1 from "../public/audio/vo-s1.words.json";
import s2 from "../public/audio/vo-s2.words.json";
import s3 from "../public/audio/vo-s3.words.json";
import s4 from "../public/audio/vo-s4.words.json";
import s5 from "../public/audio/vo-s5.words.json";
import s6 from "../public/audio/vo-s6.words.json";
import { FPS } from "./theme";

/**
 * Voice-over per section (ElevenLabs eleven_v4, voice "Ezan"), with the word
 * timings ElevenLabs returned for each take (seconds from the start of the file).
 *
 * Every section's length comes from its VO: lead + spoken length + tail. To
 * swap a take, replace public/audio/vo-sN.mp3 and its .words.json; the
 * timeline, captions and word cues all follow.
 */
export type Word = { text: string; start: number; end: number };

type VoTrack = {
  file: string;
  words: Word[];
  /** Silence before the VO starts, from the section's first frame (s). */
  lead: number;
  /** Hold after the last word before the section ends (s). */
  tail: number;
};

export const VO: VoTrack[] = [
  { file: "audio/vo-s1.mp3", words: s1, lead: 1.0, tail: 1.2 },
  { file: "audio/vo-s2.mp3", words: s2, lead: 0.7, tail: 1.1 },
  { file: "audio/vo-s3.mp3", words: s3, lead: 0.7, tail: 1.1 },
  { file: "audio/vo-s4.mp3", words: s4, lead: 0.7, tail: 1.1 },
  { file: "audio/vo-s5.mp3", words: s5, lead: 0.7, tail: 1.1 },
  // Long tail: the closing logo + tagline hold before the end.
  { file: "audio/vo-s6.mp3", words: s6, lead: 0.7, tail: 3.6 },
];

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, "");

/**
 * Start time (s, file-relative) of the nth occurrence of `text` in section
 * `i`'s VO. Matching ignores case and punctuation, so check `nth` when a word
 * repeats ("domain", "dikirim", "daftar").
 */
export const wordStart = (i: number, text: string, nth = 0): number => {
  const hits = VO[i].words.filter((w) => norm(w.text) === norm(text));
  const w = hits[nth];
  if (!w) throw new Error(`VO S${i + 1}: word "${text}" #${nth} not found`);
  return w.start;
};

/** Section-local frame for a time `t` (s) in section `i`'s VO file. */
export const voFrame = (i: number, t: number) => Math.round((VO[i].lead + t) * FPS);

/**
 * Section-local frame a little before a word is spoken, so a visual lands
 * with the word rather than after it.
 */
export const cue = (i: number, text: string, nth = 0, early = 0.25) =>
  voFrame(i, wordStart(i, text, nth) - early);

/** Section length in frames: lead + spoken length + tail. */
export const sectionFrames = (i: number) => {
  const v = VO[i];
  const last = v.words[v.words.length - 1];
  return Math.round((v.lead + last.end + v.tail) * FPS);
};
