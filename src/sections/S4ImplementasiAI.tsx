import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, fadeIn, lerp, pop, prog, riseStyle } from "../anim";
import { ArrowFlow, pointAt } from "../components/ArrowFlow";
import {
  CameraIcon,
  ClockIcon,
  DocIcon,
  LockIcon,
  OfflineIcon,
  PersonIcon,
  PhoneIcon,
  QrGlyph,
  ServerIcon,
  Sparkle,
  StatusBadge,
} from "../components/Icons";
import { GNode, NetworkGraph } from "../components/NetworkGraph";
import { PhoneFrame } from "../components/PhoneFrame";
import { At, Beat, Chip, Text } from "../components/ui";
import { formatID } from "../format";
import { cue, sectionFrames } from "../vo";
import { C, EASE, FONT, MONO, SPRING } from "../theme";

/** Beat starts, each anchored to the word that introduces it in the VO. */
const B = {
  agent1: 0,
  agent2: cue(3, "Domain", 1), // "Domain terindikasi…" (#0 is "Setiap domain")
  report: cue(3, "Gemini"),
  end: sectionFrames(3),
};
/** Frame (local to the beat starting at `beat`) just before `word` is spoken. */
const rel = (beat: number, word: string, nth = 0) => cue(3, word, nth) - beat;

export const S4ImplementasiAI: React.FC = () => (
  <AbsoluteFill>
    <Beat name="2:06 Agent 1 · on-device" from={B.agent1} to={B.agent2}>
      <Agent1 />
    </Beat>
    <Beat name="2:28 Agent 2 · sandbox" from={B.agent2} to={B.report}>
      <Agent2 />
    </Beat>
    <Beat name="2:46 Laporan → otoritas" from={B.report} to={B.end}>
      <ReportFlow />
    </Beat>
  </AbsoluteFill>
);

/* ───────────────────────── 2:06–2:28 ───────────────────────── */

const DOMAIN = "gacor88slot.xyz";
const MATCH = new Set([0, 1, 2, 3, 4, 7, 8, 9, 10]); // gacor, slot
const DIGITS = new Set([5, 6]);
const WIN = 3;
// "Setiap domain dicek ke daftar blokir, daftar aman, lalu model NLP character n-gram…
// Penilaian selesai dalam milidetik, tanpa internet, dan riwayat penjelajahan…"
const PILL_AT = rel(B.agent1, "Setiap");
const SCAN_START = rel(B.agent1, "character");
const SCORE_AT = rel(B.agent1, "Penilaian");
const SCAN_STEP = 12;
const CHAR_W = 44;

// Hugs the three layers; the domain pill (y=215) enters from above it.
const PANEL = { x: 620, y: 270, w: 1180, h: 590 };
const CX = PANEL.x + PANEL.w / 2;
const LAYERS = [
  { name: "Daftar blokir", y: 300, h: 100, checkAt: rel(B.agent1, "daftar", 0) },
  { name: "Daftar aman", y: 420, h: 100, checkAt: rel(B.agent1, "daftar", 1) },
  { name: "Model AI", y: 540, h: 300, checkAt: rel(B.agent1, "model") },
];

const PATTERNS = [
  { label: "slot", foundAtPos: 8 },
  { label: "gacor", foundAtPos: 2 },
  { label: "toto", foundAtPos: Infinity },
  { label: "angka", foundAtPos: 4 },
];

const Agent1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = pop(f, fps, 0, { damping: 20, stiffness: 100 });
  const panelS = pop(f, fps, 10, { damping: 22, stiffness: 100 });

  // Domain pill path: top → L1 → L2 → into L3
  const pillY = interpolate(
    f,
    [PILL_AT, LAYERS[0].checkAt - 25, LAYERS[0].checkAt, LAYERS[1].checkAt - 25, LAYERS[1].checkAt, LAYERS[2].checkAt - 25, LAYERS[2].checkAt],
    [215, 215, 350, 350, 470, 470, 600],
    { ...CLAMP, easing: EASE.inOut },
  );
  const pillS = pop(f, fps, PILL_AT);
  const pillO = interpolate(f, [LAYERS[2].checkAt - 10, LAYERS[2].checkAt + 5], [1, 0], CLAMP);
  const charsO = interpolate(f, [LAYERS[2].checkAt - 5, LAYERS[2].checkAt + 9], [0, 1], CLAMP);

  const pos = Math.max(-1, Math.min(DOMAIN.length - WIN, Math.floor((f - SCAN_START) / SCAN_STEP)));
  const scanning = f >= SCAN_START && f < SCAN_START + (DOMAIN.length - WIN + 1) * SCAN_STEP + 10;
  const winX = interpolate(f, [SCAN_START, SCAN_START + (DOMAIN.length - WIN) * SCAN_STEP], [0, DOMAIN.length - WIN], CLAMP);
  const rowX = CX - (DOMAIN.length * CHAR_W) / 2;

  const score = interpolate(f, [SCORE_AT, SCORE_AT + 30], [0, 0.97], { ...CLAMP, easing: EASE.out });
  const verdict = pop(f, fps, SCORE_AT + 34, SPRING.impact);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* Phone + label */}
      <At x={330} y={150}>
        <div style={{ opacity: fadeIn(f, 0, 12) }}>
          <Chip color={C.teal} fontSize={30} filled>
            Agent 1 · on-device
          </Chip>
        </div>
      </At>
      <At x={330} y={560}>
        <div style={riseStyle(enter, 60)}>
          <PhoneFrame src="K4-Beranda-Anak.png" width={270} glow={C.teal} glowStrength={0.7} />
        </div>
      </At>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path
          d={`M 485 360 L ${PANEL.x} ${PANEL.y + 40} M 485 760 L ${PANEL.x} ${PANEL.y + PANEL.h - 40}`}
          stroke={C.teal}
          strokeOpacity={0.5 * panelS}
          strokeWidth={2}
          strokeDasharray="8 8"
        />
      </svg>

      {/* Exploded on-device pipeline */}
      <div
        style={{
          position: "absolute",
          left: PANEL.x,
          top: PANEL.y,
          width: PANEL.w,
          height: PANEL.h,
          borderRadius: 28,
          border: `2px solid ${C.teal}88`,
          background: C.surface,
          opacity: Math.min(1, panelS * 1.3),
          transform: `scale(${0.96 + 0.04 * panelS})`,
        }}
      />
      {LAYERS.map((L, i) => {
        const s = pop(f, fps, 14 + i * 6);
        const scan = interpolate(f, [L.checkAt - 10, L.checkAt + 20], [0, 1], CLAMP);
        const active = f >= L.checkAt - 10 && f < L.checkAt + 30;
        const resultO = i < 2 ? fadeIn(f, L.checkAt + 12, 10) : 0;
        return (
          <div
            key={L.name}
            style={{
              position: "absolute",
              left: PANEL.x + 50,
              top: L.y,
              width: PANEL.w - 100,
              height: L.h,
              borderRadius: 18,
              background: C.surfaceHi,
              border: `2px solid ${active ? C.teal : C.line}`,
              boxShadow: "none",
              overflow: "hidden",
              ...riseStyle(s, 30),
            }}
          >
            {scan > 0 && scan < 1 ? (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${scan * 100}%`,
                  width: 120,
                  background: `linear-gradient(90deg, transparent, ${C.teal}55, transparent)`,
                }}
              />
            ) : null}
            <div style={{ position: "absolute", left: 30, top: 28, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: `${C.teal}22`, color: C.teal, fontWeight: 800, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
              <Text size={32} weight={700}>
                {L.name}
              </Text>
            </div>
            {i < 2 ? (
              <div style={{ position: "absolute", right: 30, top: 34, opacity: resultO }}>
                <Text size={24} color={C.muted} weight={600}>
                  tidak ditemukan → lanjut
                </Text>
              </div>
            ) : null}
          </div>
        );
      })}

      {/* Score + verdict in the model layer header */}
      <div style={{ position: "absolute", right: 1920 - (PANEL.x + PANEL.w - 80), top: 568, display: "flex", alignItems: "center", gap: 16, opacity: fadeIn(f, SCORE_AT - 5, 10) }}>
        <Text size={22} color={C.muted}>
          skor
        </Text>
        <div style={{ width: 200, height: 14, borderRadius: 7, background: C.line, overflow: "hidden" }}>
          <div style={{ width: `${score * 100}%`, height: "100%", background: C.red }} />
        </div>
        <Text size={26} weight={800} color={C.red} style={{ fontVariantNumeric: "tabular-nums", width: 64 }}>
          {formatID(score, 2)}
        </Text>
        <div style={{ transform: `scale(${verdict})` }}>
          <Chip color={C.red} filled fontSize={24}>
            Diblokir
          </Chip>
        </div>
      </div>

      {/* Domain pill travelling through the layers */}
      <At x={CX} y={pillY}>
        <div
          style={{
            transform: `scale(${pillS})`,
            opacity: pillO,
            padding: "12px 26px",
            borderRadius: 14,
            background: C.surface,
            border: `2px solid ${C.text}`,
            fontFamily: MONO,
            fontSize: 32,
            fontWeight: 700,
            color: C.text,
            boxShadow: "0 24px 48px -18px rgba(22,33,62,0.28)",
          }}
        >
          {DOMAIN}
        </div>
      </At>

      {/* Character row with sliding n-gram window */}
      <div style={{ position: "absolute", left: rowX, top: 625, opacity: charsO, display: "flex" }}>
        {DOMAIN.split("").map((ch, i) => {
          const passed = pos >= 0 && i <= pos + WIN - 1;
          const lit = passed && (MATCH.has(i) || DIGITS.has(i));
          const color = lit ? (DIGITS.has(i) ? C.brandYellow : C.red) : C.text;
          return (
            <div
              key={i}
              style={{
                width: CHAR_W,
                textAlign: "center",
                fontFamily: MONO,
                fontSize: 62,
                fontWeight: 700,
                color,
                textShadow: "none",
              }}
            >
              {ch}
            </div>
          );
        })}
        {scanning ? (
          <div
            style={{
              position: "absolute",
              left: winX * CHAR_W - 4,
              top: -6,
              width: WIN * CHAR_W + 8,
              height: 86,
              borderRadius: 12,
              border: `3px solid ${C.teal}`,
              background: `${C.teal}1A`,
            }}
          />
        ) : null}
      </div>
      <At x={CX} y={738}>
        <div style={{ opacity: fadeIn(f, SCAN_START - 6, 12), fontFamily: MONO, fontSize: 26, color: C.teal, fontWeight: 600 }}>
          character n-gram + logistic regression
        </div>
      </At>
      <div style={{ position: "absolute", left: PANEL.x, width: PANEL.w, top: 778, display: "flex", justifyContent: "center", gap: 16, opacity: fadeIn(f, SCAN_START - 16, 12) }}>
        {PATTERNS.map((p) => {
          const on = pos >= p.foundAtPos;
          return (
            <div
              key={p.label}
              style={{
                padding: "6px 20px",
                borderRadius: 999,
                border: `2px solid ${on ? C.red : C.faint}`,
                background: on ? `${C.red}22` : "transparent",
                color: on ? C.text : C.faint,
                fontFamily: MONO,
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {p.label}
            </div>
          );
        })}
      </div>

      {/* Badges: top strip, clear of the caption band (the domain pill has left it by now) */}
      <div style={{ position: "absolute", left: PANEL.x, width: PANEL.w, top: 120, display: "flex", justifyContent: "center", gap: 28 }}>
        {[
          { label: "milidetik", Icon: ClockIcon, word: "milidetik" },
          { label: "offline", Icon: OfflineIcon, word: "tanpa" },
          { label: "riwayat tetap di HP", Icon: LockIcon, word: "riwayat" },
        ].map(({ label, Icon, word }) => {
          const s = pop(f, fps, rel(B.agent1, word));
          return (
            <div key={label} style={{ transform: `scale(${s})`, opacity: Math.min(1, s * 1.5) }}>
              <Chip color={C.teal} fontSize={30} icon={<Icon size={34} color={C.teal} />}>
                {label}
              </Chip>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 2:28–2:46 ───────────────────────── */

const BOX = { x: 200, y: 330, w: 1520, h: 690 };

const GRAPH_W = 1400;
const GRAPH_H = 380;
const Q = { x: 700, y: 160 };
const SITES: [number, number][] = [
  [110, 70], [380, 300], [610, 40], [920, 320], [1160, 80], [1310, 270], [240, 210], [1030, 190],
];
const GRAPH_NODES: GNode[] = [
  { id: "q", x: Q.x, y: Q.y, kind: "qris", label: "QRIS", delay: 40 },
  ...SITES.map(([x, y], i) => {
    const a = (i / SITES.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id: `s${i}`,
      x,
      y,
      cx: Q.x + Math.cos(a) * 105,
      cy: Q.y + Math.sin(a) * 105,
      kind: "site" as const,
      delay: i * 5,
    };
  }),
];
const GRAPH_EDGES: [string, string][] = SITES.map((_, i) => [`s${i}`, "q"]);

const Agent2: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tileS = pop(f, fps, 0);
  // "…secara anonim ke server. Agent 2 membuka halaman publiknya di sandbox, menyimpan
  // tangkapan layar, membaca QRIS dan alamat IP, lalu mengelompokkan situs yang memakai
  // QRIS yang sama menjadi satu jaringan bandar."
  const boxS = pop(f, fps, rel(B.agent2, "anonim"), SPRING.soft);
  const shrinkAt = rel(B.agent2, "mengelompokkan") - 20;
  const shrink = prog(f, shrinkAt, 30, EASE.inOut);
  const shotAt = rel(B.agent2, "tangkapan") - 30;
  const qrisAt = rel(B.agent2, "membaca");
  const ipAt = rel(B.agent2, "alamat");
  const cardsY = lerp(BOX.y + 250, BOX.y + 165, shrink);
  const cardsScale = lerp(1, 0.68, shrink);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <At x={960} y={115}>
        <div style={{ ...riseStyle(tileS, 30), display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 90, height: 90, borderRadius: 24, background: `${C.teal}1F`, border: `3px solid ${C.teal}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PhoneIcon size={54} color={C.teal} />
          </div>
        </div>
      </At>
      <ArrowFlow d={`M 960 170 L 960 ${BOX.y - 8}`} start={10} duration={25} color={C.orange} label="domain judol (anonim)" labelOffset={[200, 0]} />

      <div
        style={{
          position: "absolute",
          left: BOX.x,
          top: BOX.y,
          width: BOX.w,
          height: BOX.h,
          borderRadius: 30,
          border: `3px solid ${C.orange}`,
          background: "rgba(249,115,22,0.06)",
          boxShadow: "none",
          opacity: Math.min(1, boxS * 1.3),
          transform: `scale(${0.96 + 0.04 * boxS})`,
        }}
      >
        <div style={{ position: "absolute", left: 30, top: 24, display: "flex", alignItems: "center", gap: 14 }}>
          <ServerIcon size={42} color={C.orange} />
          <Text size={34} weight={800} color={C.orange}>
            Agent 2 (sandbox)
          </Text>
        </div>
      </div>

      {/* Three extraction steps */}
      <div
        style={{
          position: "absolute",
          left: BOX.x,
          width: BOX.w,
          top: cardsY,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          transform: `translateY(-50%) scale(${cardsScale})`,
        }}
      >
        <StepCard start={shotAt} title="Tangkapan layar halaman publik">
          <PageShot start={shotAt} />
        </StepCard>
        <StepCard start={qrisAt} title="QRIS">
          <QrisScan start={qrisAt} />
        </StepCard>
        <StepCard start={ipAt} title="Alamat IP">
          <IpReveal start={ipAt} />
        </StepCard>
      </div>

      {f >= shrinkAt + 15 ? (
        <div style={{ position: "absolute", left: BOX.x + (BOX.w - GRAPH_W) / 2, top: BOX.y + 275 }}>
          <NetworkGraph
            nodes={GRAPH_NODES}
            edges={GRAPH_EDGES}
            width={GRAPH_W}
            height={GRAPH_H}
            start={shrinkAt + 20}
            clusterAt={rel(B.agent2, "sama")}
            clusterDuration={50}
            color={C.orange}
            accent={C.text}
            cluster={{ x: Q.x, y: Q.y, r: 140, label: "jaringan bandar" }}
          />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const StepCard: React.FC<{ start: number; title: string; children: React.ReactNode }> = ({ start, title, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(f, fps, start);
  return (
    <div
      style={{
        width: 440,
        height: 300,
        borderRadius: 22,
        background: C.surface,
        border: `2px solid ${C.orange}66`,
        padding: 22,
        position: "relative",
        ...riseStyle(s, 40),
      }}
    >
      <Text size={26} weight={700} style={{ marginBottom: 16 }}>
        {title}
      </Text>
      {children}
    </div>
  );
};

const PageShot: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const flash = interpolate(f, [start + 30, start + 34, start + 50], [0, 1, 0], CLAMP);
  return (
    <div style={{ position: "relative", height: 190, borderRadius: 12, background: "#E5E7EB", overflow: "hidden" }}>
      <div style={{ height: 22, background: "#CBD5E1" }} />
      <div style={{ margin: 12, height: 60, borderRadius: 8, background: "#94A3B8" }} />
      <div style={{ margin: "0 12px", display: "flex", gap: 10 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ flex: 1, height: 50, borderRadius: 8, background: "#CBD5E1" }} />
        ))}
      </div>
      <div style={{ position: "absolute", right: 10, bottom: 10, width: 56, height: 56, borderRadius: 8, background: "#fff", padding: 4 }}>
        <QrGlyph size={48} />
      </div>
      <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: flash }} />
      <div style={{ position: "absolute", left: 10, bottom: 10, opacity: fadeIn(f, start + 30, 6) }}>
        <CameraIcon size={36} color={C.orange} stroke={2.6} />
      </div>
    </div>
  );
};

const Typed: React.FC<{ text: string; start: number; cps?: number; style?: React.CSSProperties }> = ({ text, start, cps = 1.2, style }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - start) * cps)));
  return <span style={style}>{text.slice(0, n)}</span>;
};

const QrisScan: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const scanY = interpolate(f, [start + 10, start + 40], [0, 1], { ...CLAMP, easing: EASE.inOut });
  const fields = [
    { k: "Merchant", v: "TOKO ••••" },
    { k: "NMID", v: "ID10XXXX" },
    { k: "PJP", v: "••••" },
  ];
  return (
    <div style={{ display: "flex", gap: 22 }}>
      <div style={{ position: "relative" }}>
        <QrGlyph size={150} />
        {f > start + 8 && f < start + 44 ? (
          <div style={{ position: "absolute", left: -6, right: -6, top: scanY * 150 - 2, height: 4, background: C.orange }} />
        ) : null}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 6 }}>
        {fields.map((fl, i) => (
          <div key={fl.k} style={{ opacity: fadeIn(f, start + 40 + i * 8, 6) }}>
            <Text size={18} color={C.muted} weight={600}>
              {fl.k}
            </Text>
            <Typed text={fl.v} start={start + 42 + i * 8} style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text }} />
          </div>
        ))}
      </div>
    </div>
  );
};

const IpReveal: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ height: 190, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
      <Typed text="203.0.113.24" start={start + 12} cps={0.8} style={{ fontFamily: MONO, fontSize: 46, fontWeight: 700, color: C.orange }} />
      <div style={{ display: "flex", gap: 10, opacity: fadeIn(f, start + 35, 10) }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ height: 10, flex: 1, borderRadius: 5, background: C.line }} />
        ))}
      </div>
    </div>
  );
};

/* ───────────────────────── 2:46–2:59 ───────────────────────── */

const DOC = { x: 760, y: 380 };
const AUTH = [
  { label: "Komdigi", x: 1560, y: 230 },
  { label: "PPATK/OJK", x: 1560, y: 530 },
];
const DOC_ROWS = ["Daftar domain", "Tangkapan layar", "Alamat IP", "Informasi pembayaran"];
const PHONES = Array.from({ length: 12 }, (_, i) => 300 + i * 120);

const ReportFlow: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  // "Gemini menyusun draf laporan yang ditinjau tim sebelum dikirim ke Komdigi dan PPATK
  // dan OJK. Domain yang terverifikasi kembali ke seluruh HP anak sebagai daftar blokir baru."
  const sparkS = pop(f, fps, 0);
  const docS = pop(f, fps, 14);
  const reviewAt = rel(B.report, "ditinjau");
  const reviewS = pop(f, fps, reviewAt);
  const check = pop(f, fps, rel(B.report, "sebelum"), SPRING.impact);
  const authS = (i: number) => pop(f, fps, rel(B.report, "dikirim", 2) + i * 8);
  const sendAt = [rel(B.report, "Komdigi") - 30, rel(B.report, "PPATK") - 30];
  const backAt = rel(B.report, "terverifikasi");

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* Sparkle */}
      <At x={330} y={DOC.y}>
        <div style={{ transform: `scale(${sparkS})` }}>
          <Sparkle size={170} rotate={f * 1.5} />
        </div>
      </At>

      {/* Particles from sparkle to doc rows */}
      {DOC_ROWS.map((_, i) => {
        const t0 = 20 + i * 12;
        const p = interpolate(f, [t0, t0 + 18], [0, 1], { ...CLAMP, easing: EASE.inOut });
        if (p <= 0 || p >= 1) return null;
        const tx = DOC.x - 110;
        const ty = DOC.y - 60 + i * 62;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: lerp(380, tx, p) - 8,
              top: lerp(DOC.y, ty, p) - 8 - Math.sin(p * Math.PI) * 60,
              width: 16,
              height: 16,
              borderRadius: 8,
              background: "#9B7BFF",
              boxShadow: "none",
            }}
          />
        );
      })}

      {/* Draft document */}
      <At x={DOC.x} y={DOC.y}>
        <div
          style={{
            width: 380,
            height: 440,
            borderRadius: 22,
            background: C.surface,
            border: `2px solid ${check > 0.5 ? C.teal : C.lineStrong}`,
            padding: 28,
            position: "relative",
            transform: `scale(${docS})`,
            boxShadow: "0 24px 48px -18px rgba(22,33,62,0.28)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 26 }}>
            <DocIcon size={38} color={C.orange} />
            <Text size={30} weight={800}>
              Draf laporan
            </Text>
          </div>
          {DOC_ROWS.map((r, i) => {
            const o = fadeIn(f, 38 + i * 12, 8);
            return (
              <div key={r} style={{ display: "flex", alignItems: "center", gap: 14, height: 62, opacity: o }}>
                <div style={{ width: 14, height: 14, borderRadius: 4, background: C.orange }} />
                <div>
                  <Text size={22} weight={600}>
                    {r}
                  </Text>
                  <div style={{ marginTop: 6, height: 8, width: 160 + ((i * 53) % 80), borderRadius: 4, background: C.line }} />
                </div>
              </div>
            );
          })}
          <div style={{ position: "absolute", right: -26, top: -26 }}>
            <StatusBadge ok size={64} scale={check} />
          </div>
        </div>
      </At>

      {/* Reviewer */}
      <At x={1150} y={DOC.y - 20}>
        <div style={{ ...riseStyle(reviewS, 30), display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <div style={{ width: 130, height: 130, borderRadius: 65, background: `${C.teal}1F`, border: `3px solid ${C.teal}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PersonIcon size={76} color={C.teal} />
          </div>
          <div style={{ opacity: fadeIn(f, reviewAt + 18, 10) }}>
            <Chip color={C.teal} fontSize={26}>
              human-in-the-loop
            </Chip>
          </div>
        </div>
      </At>

      {/* Authorities */}
      {AUTH.map((a, i) => {
        const s = authS(i);
        const arrive = interpolate(f, [sendAt[i] + 38, sendAt[i] + 50], [0, 1], CLAMP);
        return (
          <At key={a.label} x={a.x} y={a.y}>
            <div
              style={{
                width: 320,
                height: 140,
                borderRadius: 22,
                background: C.navy,
                border: `3px solid ${arrive > 0 ? C.teal : C.navyEdge}`,
                boxShadow: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                ...riseStyle(s, 30),
              }}
            >
              <Text size={40} weight={800} color={C.onFill}>
                {a.label}
              </Text>
            </div>
          </At>
        );
      })}

      {/* Doc copies flying to authorities */}
      {AUTH.map((a, i) => {
        const t0 = sendAt[i];
        const p = interpolate(f, [t0, t0 + 45], [0, 1], { ...CLAMP, easing: EASE.inOut });
        if (p <= 0 || p >= 1) return null;
        const d = `M ${DOC.x + 120} ${DOC.y} C ${DOC.x + 500} ${DOC.y - 160}, ${a.x - 400} ${a.y}, ${a.x - 170} ${a.y}`;
        const pt = pointAt(d, p);
        return (
          <div key={a.label} style={{ position: "absolute", left: pt.x - 40, top: pt.y - 50, transform: `scale(${1 - p * 0.4})`, opacity: 1 - p * 0.3 }}>
            <div style={{ width: 80, height: 100, borderRadius: 10, background: C.surfaceHi, border: `2px solid ${C.teal}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <DocIcon size={48} color={C.text} />
            </div>
          </div>
        );
      })}

      {/* Return: new blocklist fans out to many child phones */}
      <ArrowFlow d={`M ${DOC.x} ${DOC.y + 240} C ${DOC.x} 700, 960 660, 960 760`} start={backAt} duration={30} color={C.teal} label="daftar blokir baru" labelOffset={[0, -10]} />
      {PHONES.map((x, i) => (
        <ArrowFlow key={`fan${i}`} d={`M 960 775 L ${x} 880`} start={backAt + 30 + Math.abs(x - 960) / 40} duration={20} color={C.teal} strokeWidth={2.5} head={false} />
      ))}
      {PHONES.map((x, i) => {
        const s = pop(f, fps, backAt + 40 + Math.abs(x - 960) / 40);
        const ping = interpolate(f, [backAt + 53 + Math.abs(x - 960) / 40, backAt + 75 + Math.abs(x - 960) / 40], [0, 1], CLAMP);
        return (
          <At key={`ph${i}`} x={x} y={930}>
            <div style={{ position: "relative", transform: `scale(${s})` }}>
              <PhoneIcon size={70} color={C.teal} stroke={2} />
              <div style={{ position: "absolute", inset: -10, borderRadius: 20, border: `2px solid ${C.teal}`, opacity: (1 - ping) * (ping > 0 ? 1 : 0), transform: `scale(${1 + ping * 0.5})` }} />
            </div>
          </At>
        );
      })}
    </AbsoluteFill>
  );
};
