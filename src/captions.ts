import type { Caption } from "@remotion/captions";
import { FPS } from "./theme";
import { SECTIONS } from "./timing";
import { VO } from "./vo";

/**
 * Captions come straight from the VO word timings (ElevenLabs), converted to
 * Remotion's `Caption` format on the absolute timeline, then paged into short
 * lines that break at punctuation.
 */
export const CAPTIONS_ENABLED = true;

/**
 * Words not captioned because the same text is already typeset on screen
 * (the closing tagline in S6). Section index → first word left out.
 */
const UNCAPTIONED_FROM: Record<number, string> = { 5: "SIGAP." };

/** All spoken words as `Caption` tokens, absolute ms. */
export const WORD_CAPTIONS: Caption[] = SECTIONS.flatMap((s, i) => {
  const offsetMs = ((s.from + Math.round(VO[i].lead * FPS)) / FPS) * 1000;
  const stop = VO[i].words.findIndex((w) => w.text === UNCAPTIONED_FROM[i]);
  const words = stop >= 0 ? VO[i].words.slice(0, stop) : VO[i].words;
  return words.map((w, j) => ({
    text: (j === 0 ? "" : " ") + w.text,
    startMs: Math.round(offsetMs + w.start * 1000),
    endMs: Math.round(offsetMs + w.end * 1000),
    timestampMs: Math.round(offsetMs + ((w.start + w.end) / 2) * 1000),
    confidence: 1,
  }));
});

export type CaptionLine = { from: number; to: number; text: string };

const MAX_CHARS = 46;
const HARD_STOP = /[.!?:]$/;
const SOFT_STOP = /[,;]$/;

/** Never break right after these: numbers ("103 | ribu") and the first half of fixed pairs. */
const GLUE = new Set(["jawa", "orang", "kota", "dinas", "dki", "agent", "sekitar"]);
const glued = (w: string) => /^\d[\d.,]*$/.test(w) || GLUE.has(w.toLowerCase());

/** A clause longer than this is a sentence part, not a list item. */
const MAX_LIST_ITEM_WORDS = 4;

/**
 * On-screen text for a line, written like a subtitle rather than the script:
 * no punctuation at the end of a line, no ":" / ";" / "." mid-line, and list
 * commas kept except right before "dan"/"atau". Question marks stay.
 */
const display = (line: Caption[]) => {
  const words = line.map((c) => c.text.trim());
  return words
    .map((w, k) => {
      const last = k === words.length - 1;
      const next = words[k + 1]?.toLowerCase();
      if (last) return w.replace(/[.,:;!]+$/, "");
      if (/[.:;!]$/.test(w)) return w.replace(/[.:;!]+$/, "");
      if (w.endsWith(",") && (next === "dan" || next === "atau")) return w.slice(0, -1);
      return w;
    })
    .join(" ");
};

const text = (t: Caption[]) => t.map((c) => c.text).join("").trim();

/** Split a run of tokens into the fewest lines ≤ MAX_CHARS, balanced in length (no one-word orphans). */
const balance = (run: Caption[]): Caption[][] => {
  const n = Math.ceil(text(run).length / MAX_CHARS);
  if (n <= 1) return [run];
  const target = text(run).length / n;
  const lines: Caption[][] = [];
  let cur: Caption[] = [];
  run.forEach((t, k) => {
    const left = run.length - k;
    if (cur.length && lines.length < n - 1 && left > 1 && !glued(cur[cur.length - 1].text.trim())) {
      const before = Math.abs(text(cur).length - target);
      const after = Math.abs(text([...cur, t]).length - target);
      if (after > before) {
        lines.push(cur);
        cur = [];
      }
    }
    cur.push(t);
  });
  lines.push(cur);
  return lines;
};

/**
 * Clauses end at punctuation (and at section boundaries). Clauses joined by a
 * comma are merged while they fit on one line; a sentence end always breaks.
 */
const page = (tokens: Caption[]): Caption[][] => {
  const clauses: { run: Caption[]; hard: boolean }[] = [];
  let cur: Caption[] = [];
  tokens.forEach((t, k) => {
    cur.push(t);
    const next = tokens[k + 1];
    const w = t.text.trim();
    const sectionEnds = !next || next.text[0] !== " ";
    if (sectionEnds || HARD_STOP.test(w) || SOFT_STOP.test(w)) {
      clauses.push({ run: cur, hard: sectionEnds || HARD_STOP.test(w) });
      cur = [];
    }
  });
  if (cur.length) clauses.push({ run: cur, hard: true });

  const merged: Caption[][] = [];
  let acc: Caption[] = [];
  let accHard = true;
  let lastLen = 0;
  for (const c of clauses) {
    // Only short clauses chain up (list items: "peran, masuk akun"); a long clause
    // keeps its own line so its comma never has to show mid-line.
    if (acc.length && !accHard && lastLen <= MAX_LIST_ITEM_WORDS && text([...acc, ...c.run]).length <= MAX_CHARS) {
      acc = [...acc, ...c.run];
    } else {
      if (acc.length) merged.push(acc);
      acc = c.run;
    }
    accHard = c.hard;
    lastLen = c.run.length;
  }
  if (acc.length) merged.push(acc);
  return merged.flatMap(balance);
};

const LEAD_MS = 80;
const HOLD_MS = 450;
const MIN_MS = 900;

export const CAPTIONS: CaptionLine[] = page(WORD_CAPTIONS).map((p, k, all) => {
  const start = p[0].startMs - LEAD_MS;
  const nextStart = all[k + 1] ? all[k + 1][0].startMs - LEAD_MS : Infinity;
  const end = Math.min(nextStart, Math.max(p[p.length - 1].endMs + HOLD_MS, start + MIN_MS));
  return {
    from: Math.round((start / 1000) * FPS),
    to: Math.round((end / 1000) * FPS),
    text: display(p),
  };
});
