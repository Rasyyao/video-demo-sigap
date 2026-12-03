import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, fadeIn, pop, riseStyle } from "../anim";
import { CountUp } from "../components/CountUp";
import { HomeHeartIcon } from "../components/Icons";
import { GrowingNetwork } from "../components/NetworkGraph";
import { At, Beat, Chip, Text } from "../components/ui";
import { localTo } from "../timing";
import { C, EASE, FONT } from "../theme";

const at = localTo(5370);

/**
 * Easy to shorten: the calculation lives in its own <Sequence name="Kalkulasi
 * harga">. To drop it from the VO but keep it on screen, leave it as is; to
 * remove it entirely, delete that Sequence.
 */
export const S5Proyeksi: React.FC = () => (
  <AbsoluteFill>
    <Beat name="2:59 Timeline 4 fase" from={at(2, 59)} to={at(3, 15)}>
      <Timeline />
    </Beat>
    <Beat name="3:15 Model bisnis" from={at(3, 15)} to={at(3, 30)}>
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
const DRAW_START = 10;
const DRAW_END = 330;

const Timeline: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const x0 = 160;
  const x1 = 1800;
  const head = interpolate(f, [DRAW_START, DRAW_END], [x0, x1], { ...CLAMP, easing: EASE.inOut });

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
        // Frame at which the drawing head reaches this node:
        const reachFrame = DRAW_START + ((x - x0) / (x1 - x0)) * (DRAW_END - DRAW_START);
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
                  color: "#081018",
                  fontSize: 28,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${0.6 + 0.4 * s})`,
                  boxShadow: reach > 0 ? `0 0 30px ${C.teal}88` : "none",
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
  const badge = pop(f, fps, 12);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <GrowingNetwork count={170} width={1920} height={1080} start={0} duration={430} color={C.teal} opacity={0.55} seed="users" />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(7,13,26,0.8) 0%, rgba(7,13,26,0.1) 50%)" }} />
      <At x={960} y={330}>
        <div style={{ transform: `scale(${badge})` }}>
          <Chip color={C.teal} filled fontSize={46} icon={<HomeHeartIcon size={52} color="#081018" stroke={2.4} />}>
            Gratis untuk keluarga
          </Chip>
        </div>
      </At>
      <Sequence from={70} name="Kalkulasi harga (opsional di VO)" layout="none">
        <PriceCalc />
      </Sequence>
    </AbsoluteFill>
  );
};

const PriceCalc: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const term = (i: number) => pop(f, fps, i * 22);
  const terms: React.ReactNode[] = [
    <span key="a">Rp8.000</span>,
    <span key="x" style={{ color: C.muted }}>×</span>,
    <span key="b">25.000 anak</span>,
    <span key="eq" style={{ color: C.muted }}>≈</span>,
    <span key="c" style={{ color: C.teal }}>
      Rp
      <CountUp to={200} start={88} duration={35} />
      {" juta / tahun"}
    </span>,
  ];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 28, fontSize: 76, fontWeight: 800, color: C.text, letterSpacing: -1.5 }}>
      {terms.map((t, i) => {
        const s = term(i);
        return (
          <div key={i} style={{ ...riseStyle(s, 40), opacity: Math.min(1, s * 1.5) * fadeIn(f, i * 22, 6) }}>
            {t}
          </div>
        );
      })}
    </div>
  );
};
