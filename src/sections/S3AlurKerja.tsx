import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, fadeIn, pop, prog, riseStyle } from "../anim";
import { ArrowFlow } from "../components/ArrowFlow";
import { BrowserFrame, WEB_H, WEB_W } from "../components/BrowserFrame";
import { Highlight, TapIndicator } from "../components/Highlight";
import { BellIcon, GlobeIcon, LockIcon, ShieldIcon, StatusBadge } from "../components/Icons";
import { PhoneFrame, Screen } from "../components/PhoneFrame";
import { At, Beat, Chip, Text } from "../components/ui";
import { cue, sectionFrames } from "../vo";
import { C, EASE, FONT, MONO, SPRING } from "../theme";

/** Beat starts, each anchored to the word that introduces it in the VO. */
const B = {
  pairing: 0,
  block: cue(2, "Saat"),
  alerts: cue(2, "Jika"),
  dash: cue(2, "sisi", 0, 0.4),
  end: sectionFrames(2),
};
/** Frame (local to the beat starting at `beat`) just before `word` is spoken. */
const rel = (beat: number, word: string, nth = 0) => cue(2, word, nth) - beat;

export const S3AlurKerja: React.FC = () => (
  <AbsoluteFill>
    <Beat name="1:17 Pemasangan (Orang Tua → Anak)" from={B.pairing} to={B.block}>
      <Pairing />
    </Beat>
    <Beat name="1:30 Domain diblokir + edukasi" from={B.block} to={B.alerts}>
      <BlockFlow />
    </Beat>
    <Beat name="1:42 Notifikasi orang tua" from={B.alerts} to={B.dash}>
      <ParentAlerts />
    </Beat>
    <Beat name="1:57 Web Dashboard Peninjau" from={B.dash} to={B.end}>
      <Dashboard />
    </Beat>
  </AbsoluteFill>
);

/* Shared: a sequence of wireframes in one phone, each with an optional highlight. */
type Step = {
  src: string;
  at: number;
  label: string;
  hl?: { x: number; y: number; w: number; h: number; color?: string };
};

const activeIndex = (steps: Step[], f: number) => {
  let idx = 0;
  steps.forEach((s, i) => {
    if (f >= s.at) idx = i;
  });
  return idx;
};

const ScreenStack: React.FC<{ steps: Step[] }> = ({ steps }) => {
  const f = useCurrentFrame();
  // Consecutive steps on the same screen keep one image (only the highlight moves).
  const imgSteps = steps.filter((s, i) => i === 0 || s.src !== steps[i - 1].src);
  const idx = activeIndex(imgSteps, f);
  return (
    <>
      {imgSteps.map((s, i) => {
        if (i < idx - 1 || i > idx) return null;
        const o = i === 0 ? 1 : interpolate(f, [s.at, s.at + 8], [0, 1], CLAMP);
        const x = i === 0 ? 0 : interpolate(f, [s.at, s.at + 10], [24, 0], { ...CLAMP, easing: EASE.out });
        return <Screen key={s.src} src={s.src} opacity={o} x={x} />;
      })}
      {steps.map((s, i) =>
        s.hl ? (
          <Highlight
            key={`hl-${i}`}
            {...s.hl}
            start={s.at + 12}
            end={steps[i + 1]?.at ?? Infinity}
          />
        ) : null,
      )}
    </>
  );
};

const StepLabel: React.FC<{ steps: Step[]; x: number; y: number; color?: string }> = ({ steps, x, y, color = C.teal }) => {
  const f = useCurrentFrame();
  const idx = activeIndex(steps, f);
  const s = steps[idx];
  const k = interpolate(f, [s.at, s.at + 8], [0, 1], CLAMP);
  return (
    <At x={x} y={y}>
      <div style={{ opacity: k, transform: `translateY(${(1 - k) * 10}px)` }}>
        <Chip color={color} fontSize={26}>
          {s.label}
        </Chip>
      </div>
    </At>
  );
};

const StepList: React.FC<{ title: string; steps: Step[]; x: number; y: number; start: number; active: boolean }> = ({
  title,
  steps,
  x,
  y,
  start,
  active,
}) => {
  const f = useCurrentFrame();
  const idx = activeIndex(steps, f);
  return (
    <div style={{ position: "absolute", left: x, top: y, fontFamily: FONT, opacity: fadeIn(f, start, 12) * (active ? 1 : 0.35) }}>
      <Text size={52} weight={800} style={{ marginBottom: 28 }}>
        {title}
      </Text>
      {steps.map((s, i) => {
        const on = active && i === idx && f >= s.at;
        const done = active && (i < idx || (i === idx && f >= s.at));
        return (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 18 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                border: `3px solid ${done ? C.teal : C.faint}`,
                background: on ? C.teal : "transparent",
                color: on ? C.onFill : done ? C.teal : C.faint,
                fontSize: 20,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {i + 1}
            </div>
            <Text size={30} weight={on ? 700 : 500} color={on ? C.text : C.muted}>
              {s.label}
            </Text>
          </div>
        );
      })}
    </div>
  );
};

/* ───────────────────────── 1:17–1:30 ───────────────────────── */

// "Orang tua memilih peran, masuk akun, lalu menampilkan kode QR. Anak memindainya,
// menunggu konfirmasi, dan mengaktifkan VPN lokal. Sejak itu, perlindungan berjalan…"
const PARENT_STEPS: Step[] = [
  { src: "S2-Pilih-Peran.png", at: rel(B.pairing, "memilih"), label: "Pilih peran", hl: { x: 16, y: 176, w: 328, h: 100 } },
  { src: "P1-Login-Orang-Tua.png", at: rel(B.pairing, "masuk"), label: "Masuk akun", hl: { x: 16, y: 335, w: 328, h: 46 } },
  { src: "P4-Tampilkan-QR.png", at: rel(B.pairing, "menampilkan"), label: "Tampilkan QR", hl: { x: 60, y: 135, w: 240, h: 240 } },
];
const CHILD_STEPS: Step[] = [
  { src: "K1-Pindai-QR.png", at: rel(B.pairing, "memindainya"), label: "Pindai QR", hl: { x: 16, y: 100, w: 328, h: 400 } },
  { src: "K2-Konfirmasi-Orang-Tua.png", at: rel(B.pairing, "menunggu"), label: "Menunggu konfirmasi", hl: { x: 16, y: 676, w: 328, h: 46 } },
  { src: "K3-Setup-Izin.png", at: rel(B.pairing, "mengaktifkan"), label: "Izin VPN lokal", hl: { x: 16, y: 734, w: 328, h: 46 } },
  { src: "K4-Beranda-Anak.png", at: rel(B.pairing, "Sejak"), label: "Beranda “Terlindungi”", hl: { x: 90, y: 104, w: 180, h: 196 } },
];

const Pairing: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = pop(f, fps, 0, { damping: 20, stiffness: 100 });
  const slideAt = rel(B.pairing, "Anak") - 14;
  const slide = prog(f, slideAt, 28, EASE.whip);
  const phoneX = 1240;
  const phoneW = 330;
  const childMode = f >= slideAt + 10;

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <StepList title="Mode Orang Tua" steps={PARENT_STEPS} x={150} y={interpolate(slide, [0, 1], [330, 170])} start={0} active={!childMode} />
      <div style={{ opacity: slide }}>
        <StepList title="Mode Anak" steps={CHILD_STEPS} x={150} y={interpolate(slide, [0, 1], [700, 520])} start={slideAt} active={childMode} />
      </div>

      <At x={phoneX - slide * 1500} y={590}>
        <div style={riseStyle(enter, 80)}>
          <PhoneFrame width={phoneW} glow={C.teal} glowStrength={0.5}>
            <ScreenStack steps={PARENT_STEPS} />
          </PhoneFrame>
        </div>
      </At>
      <At x={phoneX + (1 - slide) * 1500} y={590}>
        <PhoneFrame width={phoneW} glow={C.teal} glowStrength={0.5}>
          <ScreenStack steps={CHILD_STEPS} />
        </PhoneFrame>
      </At>

      <div style={{ opacity: 1 - slide }}>
        <StepLabel steps={PARENT_STEPS} x={phoneX} y={110} />
      </div>
      <div style={{ opacity: slide }}>
        <StepLabel steps={CHILD_STEPS} x={phoneX} y={110} />
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 1:30–1:42 ───────────────────────── */

const JUDOL_URL = "gacor88slot.xyz";

// "Saat anak membuka situs judi, dari browser, game, atau chat, aksesnya langsung
// diblokir dan anak diarahkan ke halaman edukasi…"
const TAP_AT = rel(B.block, "judi");
const BLOCK_AT = rel(B.block, "diblokir");
const EDU_AT = rel(B.block, "halaman");
const SOURCES = [
  { word: "browser", label: "browser" },
  { word: "game", label: "game" },
  { word: "chat", label: "chat" },
].map((s) => ({ ...s, at: rel(B.block, s.word) }));

const BLOCK_STEPS: Step[] = [
  { src: "N1-Notif-Blokir.png", at: BLOCK_AT + 22, label: "Layar blokir", hl: { x: 12, y: 238, w: 336, h: 79, color: C.red } },
  { src: "K7-Halaman-Edukasi.png", at: EDU_AT, label: "Halaman edukasi" },
];

// Browser mock geometry (canvas px). Rows are page links; row 1 is the judol link.
const BW = { x: 90, y: 300, w: 520, h: 470 };
const ROWS = [
  { title: "Tips belajar matematika", url: "belajar.example.id" },
  { title: "Event spesial hari ini!", url: JUDOL_URL, judol: true },
  { title: "Video tutorial sains", url: "sains.example.id" },
];
const ROW_Y0 = 96;
const ROW_H = 96;

const BrowserMock: React.FC = () => {
  const f = useCurrentFrame();
  const typed = Math.max(0, Math.min(JUDOL_URL.length, Math.floor((f - TAP_AT - 4) * 1.3)));
  const loading = interpolate(f, [TAP_AT + 16, BLOCK_AT], [0, 0.62], { ...CLAMP, easing: EASE.out });
  const blocked = prog(f, BLOCK_AT, 10);
  const linkFlash = interpolate(f, [TAP_AT, TAP_AT + 4, TAP_AT + 20], [0, 1, 0.35], CLAMP);

  return (
    <div
      style={{
        position: "relative",
        width: BW.w,
        height: BW.h,
        borderRadius: 22,
        overflow: "hidden",
        background: "#F8FAFC",
        border: `3px solid ${blocked > 0.5 ? C.red : C.lineStrong}`,
        boxShadow: blocked > 0.5 ? `0 0 0 4px ${C.red}` : "0 24px 48px -18px rgba(22,33,62,0.28)",
      }}
    >
      {/* Address bar */}
      <div style={{ height: 64, background: "#E2E8F0", display: "flex", alignItems: "center", gap: 10, padding: "0 16px" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <div key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />
        ))}
        <div
          style={{
            marginLeft: 8,
            flex: 1,
            height: 38,
            borderRadius: 19,
            background: "#fff",
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
            fontFamily: MONO,
            fontSize: 20,
            fontWeight: 600,
            color: blocked > 0.5 ? C.red : "#0F172A",
          }}
        >
          {f < TAP_AT + 4 ? <span style={{ color: "#94A3B8" }}>cari.example.id</span> : JUDOL_URL.slice(0, typed)}
        </div>
      </div>
      {/* Loading bar */}
      <div style={{ height: 5, width: `${loading * 100}%`, background: blocked > 0.5 ? C.red : C.teal }} />

      {/* Page with links */}
      {ROWS.map((r, i) => (
        <div
          key={r.url}
          style={{
            position: "absolute",
            left: 22,
            right: 22,
            top: ROW_Y0 + i * ROW_H,
            height: ROW_H - 16,
            borderRadius: 14,
            padding: "12px 18px",
            background: r.judol ? `rgba(239,68,68,${0.06 + linkFlash * 0.2})` : "#EEF2F7",
            border: r.judol ? `2px solid rgba(239,68,68,${0.3 + linkFlash * 0.7})` : "2px solid transparent",
            fontFamily: FONT,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 700, color: "#1E3A8A", textDecoration: "underline" }}>{r.title}</div>
          <div style={{ fontFamily: MONO, fontSize: 17, color: r.judol ? "#B91C1C" : "#64748B", marginTop: 6 }}>{r.url}</div>
        </div>
      ))}
      <div style={{ opacity: interpolate(f, [TAP_AT + 14, TAP_AT + 24], [1, 0], CLAMP) }}>
        <TapIndicator x={200} y={ROW_Y0 + ROW_H + 40} start={14} pressAt={TAP_AT} size={50} from={[120, 140]} />
      </div>

      {/* Blocked overlay */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 69,
          bottom: 0,
          background: "rgba(15,23,42,0.72)",
          opacity: blocked,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ transform: `scale(${0.6 + 0.4 * blocked})` }}>
          <LockIcon size={110} color={C.red} stroke={2.4} />
        </div>
      </div>
    </div>
  );
};

const BlockFlow: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const browserS = pop(f, fps, 0, { damping: 20, stiffness: 110 });
  const cardAt = rel(B.block, "chat") - 6;
  const cardS = pop(f, fps, cardAt);
  const blocked = prog(f, BLOCK_AT - 4, 10);
  const badge = pop(f, fps, BLOCK_AT - 2, SPRING.impact);
  const phoneS = pop(f, fps, BLOCK_AT + 12);
  // The chip names where the link came from, in step with the VO.
  const source = SOURCES.reduce((acc, s) => (f >= s.at ? s : acc), SOURCES[0]);
  const swap = SOURCES.slice(1).reduce((acc, s) => Math.min(acc, interpolate(f, [s.at - 4, s.at, s.at + 6], [1, 0.0, 1], CLAMP)), 1);
  const cardX = 1020;

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* Trigger: the child opens a judol link in the browser */}
      <At x={BW.x + BW.w / 2} y={BW.y - 60}>
        <div style={riseStyle(browserS, 30)}>
          <Chip color={C.teal} fontSize={30} icon={<GlobeIcon size={36} color={C.teal} />}>
            Anak membuka tautan dari <span style={{ display: "inline-block", minWidth: 120, opacity: swap }}>{source.label}</span>
          </Chip>
        </div>
      </At>
      <div style={{ position: "absolute", left: BW.x, top: BW.y, ...riseStyle(browserS, 50) }}>
        <BrowserMock />
      </div>

      {/* The page request is checked by SIGAP on the phone */}
      <ArrowFlow
        d={`M ${BW.x + BW.w + 16} 535 L ${cardX - 200} 535`}
        start={cardAt - 22}
        duration={22}
        strokeWidth={4}
        label="permintaan situs"
        labelOffset={[0, -52]}
        fontSize={22}
      />

      <At x={cardX} y={535}>
        <div
          style={{
            transform: `scale(${cardS})`,
            opacity: Math.min(1, cardS * 1.4),
            position: "relative",
            padding: "22px 30px",
            borderRadius: 20,
            background: C.surface,
            border: `3px solid ${blocked > 0.5 ? C.red : C.teal}`,
            boxShadow: "none",
          }}
        >
          <Text size={20} color={C.muted} weight={600} style={{ marginBottom: 6 }}>
            domain
          </Text>
          <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 700, color: blocked > 0.5 ? C.red : C.text }}>{JUDOL_URL}</div>
          <div style={{ position: "absolute", right: -26, top: -26 }}>
            <StatusBadge ok={false} size={60} scale={badge} />
          </div>
        </div>
      </At>

      <ArrowFlow d={`M ${cardX + 200} 535 L 1385 535`} start={BLOCK_AT + 4} duration={16} color={C.red} strokeWidth={4} />

      <At x={1580} y={575}>
        <div style={riseStyle(phoneS, 60)}>
          <PhoneFrame width={330} glow={C.teal} glowStrength={0.5}>
            <ScreenStack steps={BLOCK_STEPS} />
          </PhoneFrame>
        </div>
      </At>
      {f >= BLOCK_STEPS[0].at ? <StepLabel steps={BLOCK_STEPS} x={1580} y={100} color={f >= EDU_AT ? C.teal : C.red} /> : null}
    </AbsoluteFill>
  );
};

/* ───────────────────────── 1:42–1:57 ───────────────────────── */

// "Jika percobaan terjadi berulang dalam satu menit, orang tua menerima notifikasi beserta
// saran… Salah blokir bisa langsung diizinkan, dan notifikasi darurat muncul…"
const DETAIL_AT = rel(B.alerts, "saran");
const FIX_AT = rel(B.alerts, "Salah");
const SOS_AT = rel(B.alerts, "notifikasi", 1);
const ALERT_STEPS: Step[] = [
  { src: "N2-Notif-Peringatan.png", at: 0, label: "Notifikasi peringatan", hl: { x: 12, y: 238, w: 336, h: 94 } },
  { src: "P8-Detail-Peringatan.png", at: DETAIL_AT, label: "Detail peringatan", hl: { x: 16, y: 325, w: 328, h: 175 } },
  // NOTE: the brief says "Izinkan domain"; the Figma frame's control is "Tandai salah blokir".
  { src: "P8-Detail-Peringatan.png", at: FIX_AT, label: "Tandai salah blokir", hl: { x: 16, y: 734, w: 328, h: 46 } },
  { src: "N3-Notif-Darurat.png", at: SOS_AT, label: "Notifikasi darurat", hl: { x: 12, y: 238, w: 336, h: 94, color: C.red } },
];

const CALLOUTS = [
  { at: rel(B.alerts, "percobaan"), title: "Percobaan akses berulang", sub: "disertai saran untuk mengajak anak berdiskusi", color: C.teal, Icon: BellIcon },
  { at: FIX_AT + 5, title: "Tandai salah blokir", sub: "orang tua dapat mengoreksi situs aman yang terblokir", color: C.teal, Icon: ShieldIcon },
  { at: SOS_AT + 5, title: "Notifikasi darurat", sub: "perlindungan dimatikan atau aplikasi dihapus", color: C.red, Icon: BellIcon },
];

const ParentAlerts: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = pop(f, fps, 0, { damping: 20, stiffness: 100 });
  const red = prog(f, SOS_AT, 15);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <div style={{ position: "absolute", left: 150, top: 150 }}>
        <Text size={52} weight={800} style={{ marginBottom: 50, opacity: fadeIn(f, 0, 12) }}>
          Aplikasi Orang Tua
        </Text>
        {CALLOUTS.map((c, i) => {
          const s = pop(f, fps, c.at);
          const next = CALLOUTS[i + 1]?.at ?? Infinity;
          const dim = f >= next ? 0.4 : 1;
          return (
            <div key={c.title} style={{ display: "flex", gap: 24, marginBottom: 44, ...riseStyle(s, 30), opacity: Math.min(1, s * 1.4) * dim }}>
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 22,
                  flexShrink: 0,
                  background: `${c.color}1F`,
                  border: `3px solid ${c.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <c.Icon size={42} color={c.color} />
              </div>
              <div style={{ width: 600 }}>
                <Text size={38} weight={800} color={c.color === C.red ? C.red : C.text}>
                  {c.title}
                </Text>
                <Text size={27} weight={500} color={C.muted} style={{ marginTop: 8 }}>
                  {c.sub}
                </Text>
              </div>
            </div>
          );
        })}
      </div>

      <At x={1340} y={590}>
        <div style={riseStyle(enter, 80)}>
          <PhoneFrame width={330} glow={red > 0.5 ? C.red : C.teal} glowStrength={0.5 + red}>
            <ScreenStack steps={ALERT_STEPS} />
          </PhoneFrame>
        </div>
      </At>
      <StepLabel steps={ALERT_STEPS} x={1340} y={100} color={f >= SOS_AT ? C.red : C.teal} />
    </AbsoluteFill>
  );
};

/* ───────────────────────── 1:57–2:06 ───────────────────────── */

const DASH = [
  { label: "Antrean temuan", srcs: ["W3-Antrean-Temuan.png"] },
  { label: "Peta jaringan", srcs: ["W5-Peta-Jaringan.png"] },
  { label: "Draf & persetujuan laporan", srcs: ["W6-Draf-Laporan.png", "W7-Setujui-Laporan.png"] },
  { label: "Statistik wilayah", srcs: ["W9-Statistik-Wilayah.png"] },
];
// "…menampilkan antrean temuan, peta jaringan, draf laporan, dan statistik wilayah."
// Frames where the whip-pan to slot i+1 starts, each on the word that names it.
const PAN_AT = ["peta", "draf", "statistik"].map((w) => rel(B.dash, w) - 4);
const PAN_DUR = 15;

const Dashboard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = pop(f, fps, 0, { damping: 22, stiffness: 110 });

  let pos = 0;
  PAN_AT.forEach((t) => {
    pos += prog(f, t, PAN_DUR, EASE.whip);
  });
  const slot = Math.min(DASH.length - 1, Math.round(pos));
  const blur = PAN_AT.reduce((acc, t) => {
    const p = interpolate(f, [t, t + PAN_DUR / 2, t + PAN_DUR], [0, 1, 0], CLAMP);
    return Math.max(acc, p);
  }, 0);
  const modal = interpolate(f, [PAN_AT[1] + 18, PAN_AT[1] + 26], [0, 1], CLAMP);
  const labelK = PAN_AT.reduce((acc, t) => Math.min(acc, interpolate(f, [t, t + 4, t + PAN_DUR, t + PAN_DUR + 6], [1, 0, 0, 1], CLAMP)), 1);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <div style={{ position: "absolute", left: 280, top: 52, display: "flex", alignItems: "center", gap: 22, opacity: fadeIn(f, 0, 12) }}>
        <Text size={30} weight={700} color={C.muted}>
          Web Dashboard Peninjau
        </Text>
        <div style={{ opacity: labelK, transform: `translateY(${(1 - labelK) * 8}px)` }}>
          <Chip color={C.orange} fontSize={26}>
            {DASH[slot].label}
          </Chip>
        </div>
      </div>
      <At x={960} y={585}>
        <div style={riseStyle(enter, 60)}>
          <BrowserFrame width={1360}>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: WEB_W * DASH.length,
                height: WEB_H,
                display: "flex",
                transform: `translateX(${-pos * WEB_W}px)`,
                filter: blur > 0.02 ? `blur(${blur * 6}px)` : undefined,
              }}
            >
              {DASH.map((d) => (
                <div key={d.label} style={{ position: "relative", width: WEB_W, height: WEB_H, flexShrink: 0 }}>
                  <Img src={staticFile(`wireframes/${d.srcs[0]}`)} style={{ position: "absolute", inset: 0, width: WEB_W, height: WEB_H }} />
                  {d.srcs[1] ? (
                    <Img src={staticFile(`wireframes/${d.srcs[1]}`)} style={{ position: "absolute", inset: 0, width: WEB_W, height: WEB_H, opacity: modal }} />
                  ) : null}
                </div>
              ))}
            </div>
          </BrowserFrame>
        </div>
      </At>
    </AbsoluteFill>
  );
};
