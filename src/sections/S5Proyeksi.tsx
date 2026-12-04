import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, fadeIn, pop, riseStyle } from "../anim";
import { CountUp } from "../components/CountUp";
import { HomeHeartIcon } from "../components/Icons";
import { GrowingNetwork } from "../components/NetworkGraph";
import { At, Beat, Chip, Text } from "../components/ui";
import { cue, sectionFrames } from "../vo";
import { C, EASE, FONT } from "../theme";

const B = { timeline: 0, model: cue(4, "Layanan"), end: sectionFrames(4) };
/** Frame (local to the beat starting at `beat`) just before `word` is spoken. */
const rel = (beat: number, word: string, nth = 0) => cue(4, word, nth) - beat;
export const S5Proyeksi: React.FC = () => (
  <AbsoluteFill>
    <Beat name="2:59 Timeline 4 fase" from={B.timeline} to={B.model}>
      <Timeline />
    </Beat>
    <Beat name="3:15 Model bisnis" from={B.model} to={B.end}>
      <BusinessModel />
    </Beat>
  </AbsoluteFill>
);

const PHASES = [
  { title: "MVP", lines: ["pra-pilot"] },
  { title: "Pilot gratis", lines: ["3–5 SMP Kota Bandung", "bulan 1–3"] },
  { title: "B2G", lines: ["Dinas Pendidikan & DP3A", "bulan 4–12"] },
  { title: "Ekspansi", lines: ["Jawa Barat, SMA/SMK, provinsi lain", "tahun ke-2"] },
];
const NODE_X = [300, 760, 1220, 1680];
const LINE_Y = 520;
// The line travels node to node and rests on each one as the VO names the phase:
// "…pilot gratis di 3 sampai 5 SMP… lalu bermitra… sebelum meluas ke seluruh Jawa Barat…"
const REACH = [12, rel(B.timeline, "pilot"), rel(B.timeline, "bermitra"), rel(B.timeline, "meluas")];

const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const x0 = 160;
  const x1 = 1800;
  const head = interpolate(f, [0, ...REACH, REACH[3] + 40], [x0, ...NODE_X, x1], { ...CLAMP, easing: EASE.inOut });

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={x0} y1={LINE_Y} x2={x1} y2={LINE_Y} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
        <line x1={x0} y1={LINE_Y} x2={head} y2={LINE_Y} stroke={C.teal} strokeWidth={6} strokeLinecap="round" />
        {head > x0 + 4 ? <circle cx={head} cy={LINE_Y} r={9} fill={C.teal} /> : null}
      </svg>
      {PHASES.map((p, i) => {
        const x = NODE_X[i];
        const reach = interpolate(head, [x - 1, x], [0, 1], CLAMP);
        const reachFrame = REACH[i];
        const s = pop(f, fps, reachFrame - 6);
        return (
          <React.Fragment key={p.title}>
            <At x={x} y={LINE_Y}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  background: reach > 0 ? C.teal : C.bg,
                  border: `5px solid ${reach > 0 ? C.teal : C.faint}`,
                  color: C.onFill,
                  fontSize: 28,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${0.6 + 0.4 * s})`,
                  boxShadow: "none",
                }}
              >
                {i + 1}
              </div>
            </At>
            <div style={{ position: "absolute", left: x - 200, width: 400, top: LINE_Y - 150, textAlign: "center", ...riseStyle(s, -24) }}>
              <Text size={44} weight={800}>
                {p.title}
              </Text>
            </div>
            <div style={{ position: "absolute", left: x - 210, width: 420, top: LINE_Y + 70, textAlign: "center", ...riseStyle(pop(f, fps, reachFrame + 4), 24) }}>
              {p.lines.map((l, j) => (
                <Text key={l} size={j === 0 ? 30 : 26} weight={j === 0 ? 600 : 500} color={j === 0 ? C.text : C.teal} style={{ marginBottom: 10 }}>
                  {l}
                </Text>
              ))}
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

const BusinessModel: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badge = pop(f, fps, rel(B.model, "gratis", 1) - 6);
  // Each term lands on the spoken number: "delapan ribu rupiah … 25 ribu anak bernilai sekitar 200 juta".
  const terms = [rel(B.model, "delapan"), rel(B.model, "per") + 6, rel(B.model, "25"), rel(B.model, "bernilai"), rel(B.model, "200")];
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <GrowingNetwork count={170} width={1920} height={1080} start={0} duration={430} color={C.teal} opacity={0.55} seed="users" />
      <At x={960} y={330}>
        <div style={{ transform: `scale(${badge})` }}>
          <Chip color={C.teal} filled fontSize={46} icon={<HomeHeartIcon size={52} color={C.onFill} stroke={2.4} />}>
            Gratis untuk keluarga
          </Chip>
        </div>
      </At>
      <Sequence name="Kalkulasi harga" layout="none">
        <PriceCalc at={terms} />
      </Sequence>
    </AbsoluteFill>
  );
};

const PriceCalc: React.FC<{ at: number[] }> = ({ at }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const term = (i: number) => pop(f, fps, at[i]);
  const terms: React.ReactNode[] = [
    <span key="a">Rp8.000</span>,
    <span key="x" style={{ color: C.muted }}>×</span>,
    <span key="b">25.000 anak</span>,
    <span key="eq" style={{ color: C.muted }}>≈</span>,
    <span key="c" style={{ color: C.teal }}>
      Rp
      <CountUp to={200} start={at[4]} duration={24} />
      {" juta / tahun"}
    </span>,
  ];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 28, fontSize: 76, fontWeight: 800, color: C.text, letterSpacing: -1.5 }}>
      {terms.map((t, i) => {
        const s = term(i);
        return (
          <div key={i} style={{ ...riseStyle(s, 40), opacity: Math.min(1, s * 1.5) * fadeIn(f, at[i], 6) }}>
            {t}
          </div>
        );
      })}
    </div>
  );
};
