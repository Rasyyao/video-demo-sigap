import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLAMP, fadeIn, fadeOut, pop, prog, riseStyle } from "../anim";
import { BarChart } from "../components/BarChart";
import { CountUp } from "../components/CountUp";
import { TapIndicator } from "../components/Highlight";
import {
  BrowserGlyph,
  CameraIcon,
  ChatIcon,
  ClockIcon,
  DocIcon,
  GameIcon,
  GlobeIcon,
  PersonIcon,
  PhoneIcon,
  StatusBadge,
} from "../components/Icons";
import { PhoneFrame } from "../components/PhoneFrame";
import { SourceTag } from "../components/SourceTag";
import { At, Beat, Text } from "../components/ui";
import { localTo } from "../timing";
import { C, EASE, FONT, MONO } from "../theme";

const at = localTo(0);

export const S1LatarBelakang: React.FC = () => (
  <AbsoluteFill>
    <Beat name="0:00 Anak membuka situs judol di browser" from={at(0, 0)} to={at(0, 12)} fadeIn={0}>
      <ChildOpensJudol />
    </Beat>
    <Beat name="0:12 103.100 identitas anak" from={at(0, 12)} to={at(0, 27)}>
      <ChildIdentities />
    </Beat>
    <Beat name="0:27 Blokir selalu tertinggal" from={at(0, 27)} to={at(0, 42)}>
      <BlocklistLags />
    </Beat>
    <Beat name="0:42 Jawa Barat" from={at(0, 42)} to={at(0, 52)}>
      <JawaBarat />
    </Beat>
  </AbsoluteFill>
);

/* ───────────────────────── 0:00–0:12 ───────────────────────── */
// The child opens the browser, types a judol address and opens the site.
// All coordinates are Figma phone units (360×800).

const URL_TEXT = "gacor88slot.xyz";
const T = {
  tapBrowser: 36,
  openBrowser: 40,
  keyboardUp: 54,
  typeStart: 66,
  typeStep: 3,
  tapGo: 120,
  pageLoad: 124,
  siteIn: 146,
  bannerPop: 156,
  tapPlay: 228,
};
const typeEnd = T.typeStart + URL_TEXT.length * T.typeStep;

const APPS = [
  { label: "Browser", Icon: GlobeIcon, bg: "#2563EB" },
  { label: "Game", Icon: GameIcon, bg: "#7C3AED" },
  { label: "Chat", Icon: ChatIcon, bg: "#16A34A" },
  { label: "Kamera", Icon: CameraIcon, bg: "#475569" },
  { label: "Telepon", Icon: PhoneIcon, bg: "#0891B2" },
  { label: "Kontak", Icon: PersonIcon, bg: "#EA580C" },
  { label: "Catatan", Icon: DocIcon, bg: "#CA8A04" },
  { label: "Jam", Icon: ClockIcon, bg: "#334155" },
];
const appPos = (i: number) => ({ x: 30 + (i % 4) * 82, y: 300 + Math.floor(i / 4) * 104 });
const BROWSER_ICON = { x: appPos(0).x + 30, y: appPos(0).y + 30 };

const StatusRow: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div style={{ position: "absolute", top: 12, left: 20, right: 20, display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700, color: dark ? "#0F172A" : "#fff", opacity: 0.85 }}>
    <span>9:41</span>
    <span>100%</span>
  </div>
);

const HomeScreen: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #1E3A8A 0%, #155E75 100%)", fontFamily: FONT }}>
    <StatusRow />
    <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center", color: "#fff" }}>
      <div style={{ fontSize: 64, fontWeight: 300, letterSpacing: -2 }}>9:41</div>
      <div style={{ fontSize: 15, fontWeight: 600, opacity: 0.8 }}>Kamis, 26 November</div>
    </div>
    {APPS.map(({ label, Icon, bg }, i) => {
      const p = appPos(i);
      return (
        <div key={label} style={{ position: "absolute", left: p.x - 6, top: p.y, width: 72, textAlign: "center" }}>
          <div style={{ width: 60, height: 60, margin: "0 auto", borderRadius: 16, background: bg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.25)" }}>
            <Icon size={34} color="#fff" stroke={2} />
          </div>
          <div style={{ marginTop: 6, fontSize: 12, fontWeight: 600, color: "#fff" }}>{label}</div>
        </div>
      );
    })}
  </div>
);

const KEY_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

const Keyboard: React.FC<{ active?: string; goPressed: number }> = ({ active, goPressed }) => {
  const key = (ch: string) => {
    const on = active === ch;
    return (
      <div key={ch} style={{ width: 29, height: 42, borderRadius: 6, background: on ? "#94A3B8" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 600, color: "#0F172A", boxShadow: "0 1px 0 rgba(0,0,0,0.2)", transform: on ? "translateY(-3px) scale(1.12)" : undefined }}>
        {ch}
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 250, background: "#D1D5DB", padding: "12px 6px", display: "flex", flexDirection: "column", gap: 9, alignItems: "center" }}>
      {KEY_ROWS.map((row) => (
        <div key={row} style={{ display: "flex", gap: 5 }}>
          {row.split("").map(key)}
        </div>
      ))}
      <div style={{ display: "flex", gap: 5, width: 338 }}>
        <div style={{ width: 70, height: 42, borderRadius: 6, background: "#AEB4BD", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>123</div>
        <div style={{ flex: 1, height: 42, borderRadius: 6, background: active === "." ? "#94A3B8" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, color: "#475569" }}>. &nbsp; spasi</div>
        <div style={{ width: 84, height: 42, borderRadius: 6, background: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: "#fff", transform: `scale(${goPressed})` }}>Buka</div>
      </div>
    </div>
  );
};
// Centre of the "Buka" key: keyboard top = 800-250; 4th row starts 12 + 3*(42+9).
const GO_KEY = { x: 6 + 338 - 42, y: 800 - 250 + 12 + 3 * 51 + 21 };

const JudolSite: React.FC<{ pressPlay: number }> = ({ pressPlay }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(f, fps, T.bannerPop);
  const glow = (Math.sin((f - T.bannerPop) / 5) + 1) / 2;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 96, bottom: 0, background: "linear-gradient(180deg, #2A0B3D 0%, #450A0A 100%)", fontFamily: FONT, overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px" }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#FBBF24", letterSpacing: -0.5 }}>GACOR88</div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ padding: "6px 12px", borderRadius: 8, border: "1.5px solid #FBBF24", color: "#FBBF24", fontSize: 13, fontWeight: 700 }}>Masuk</div>
          <div style={{ padding: "6px 12px", borderRadius: 8, background: "#FBBF24", color: "#450A0A", fontSize: 13, fontWeight: 800 }}>Daftar</div>
        </div>
      </div>
      {/* Banner (absolute so the button centre is known: y = 96 + 300 + 25) */}
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 70,
          width: 320,
          height: 300,
          borderRadius: 22,
          background: "linear-gradient(160deg, #FDE047 0%, #F59E0B 45%, #DC2626 100%)",
          boxShadow: `0 0 ${24 + glow * 26}px rgba(251,191,36,${0.45 + glow * 0.4})`,
          transform: `scale(${s})`,
          textAlign: "center",
        }}
      >
        <div style={{ position: "absolute", top: 24, left: 0, right: 0, fontSize: 40, fontWeight: 800, color: "#7F1D1D", letterSpacing: -1, lineHeight: 1 }}>SLOT GACOR</div>
        <div style={{ position: "absolute", top: 82, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 10 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 66, height: 76, borderRadius: 12, background: "#FFFBEB", border: "3px solid #7F1D1D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 800, color: "#B91C1C" }}>7</div>
          ))}
        </div>
        <div style={{ position: "absolute", top: 176, left: 0, right: 0, fontSize: 24, fontWeight: 800, color: "#fff", textShadow: "0 2px 0 rgba(0,0,0,0.25)" }}>deposit 5rb</div>
        <div style={{ position: "absolute", top: 222, left: 24, right: 24, height: 50, borderRadius: 14, background: "#16A34A", color: "#fff", fontSize: 20, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 -4px 0 rgba(0,0,0,0.2)", transform: `scale(${pressPlay})` }}>
          Main sekarang
        </div>
      </div>
      <div style={{ position: "absolute", top: 395, left: 20, right: 20, display: "flex", gap: 12 }}>
        {[0, 1].map((i) => (
          <div key={i} style={{ flex: 1, height: 110, borderRadius: 16, background: "rgba(251,191,36,0.16)", border: "1.5px solid rgba(251,191,36,0.4)" }} />
        ))}
      </div>
      <div style={{ position: "absolute", top: 525, left: 20, right: 20, height: 60, borderRadius: 14, background: "rgba(255,255,255,0.08)" }} />
    </div>
  );
};
const PLAY_BTN = { x: 180, y: 96 + 70 + 222 + 25 };

const BrowserApp: React.FC = () => {
  const f = useCurrentFrame();
  const typed = Math.max(0, Math.min(URL_TEXT.length, Math.floor((f - T.typeStart) / T.typeStep) + 1));
  const typing = f >= T.typeStart && f < typeEnd;
  const activeKey = typing ? URL_TEXT[typed - 1] : undefined;
  const kbUp = interpolate(f, [T.keyboardUp, T.keyboardUp + 10, T.tapGo + 2, T.tapGo + 12], [0, 1, 1, 0], { ...CLAMP, easing: EASE.out });
  const goPressed = interpolate(f, [T.tapGo - 2, T.tapGo + 2, T.tapGo + 6], [1, 0.9, 1], CLAMP);
  const loading = interpolate(f, [T.pageLoad, T.siteIn + 6], [0, 1], { ...CLAMP, easing: EASE.out });
  const loadingO = interpolate(f, [T.siteIn + 6, T.siteIn + 14], [1, 0], CLAMP);
  const siteO = interpolate(f, [T.siteIn, T.siteIn + 10], [0, 1], CLAMP);
  const caret = f < T.tapGo && Math.floor(f / 8) % 2 === 0;
  const pressPlay = interpolate(f, [T.tapPlay - 2, T.tapPlay + 2, T.tapPlay + 8], [1, 0.94, 1], CLAMP);

  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: FONT }}>
      <StatusRow dark />
      <div style={{ position: "absolute", top: 40, left: 12, right: 12, height: 44, borderRadius: 22, background: "#F1F5F9", border: f >= T.keyboardUp && f < T.tapGo ? "2px solid #2563EB" : "2px solid transparent", display: "flex", alignItems: "center", gap: 8, padding: "0 14px" }}>
        <GlobeIcon size={18} color="#64748B" />
        {f < T.typeStart ? (
          <span style={{ fontSize: 15, color: "#94A3B8" }}>Cari atau ketik alamat web</span>
        ) : (
          <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 600, color: "#0F172A" }}>
            {URL_TEXT.slice(0, typed)}
            {caret ? <span style={{ color: "#2563EB" }}>|</span> : null}
          </span>
        )}
      </div>
      {f >= T.pageLoad ? <div style={{ position: "absolute", top: 90, left: 0, height: 3, width: `${loading * 100}%`, background: "#2563EB", opacity: loadingO }} /> : null}

      {/* New-tab content */}
      <div style={{ position: "absolute", top: 160, left: 0, right: 0, textAlign: "center", opacity: 1 - siteO }}>
        <GlobeIcon size={72} color="#CBD5E1" stroke={1.6} />
      </div>

      {siteO > 0 ? (
        <div style={{ opacity: siteO }}>
          <JudolSite pressPlay={pressPlay} />
        </div>
      ) : null}

      {kbUp > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 250, transform: `translateY(${(1 - kbUp) * 260}px)` }}>
          <Keyboard active={activeKey} goPressed={goPressed} />
        </div>
      ) : null}
    </div>
  );
};

/** A tap indicator that fades out shortly after pressing. */
const Tap: React.FC<{ x: number; y: number; start: number; pressAt: number; from?: [number, number] }> = ({ x, y, start, pressAt, from }) => {
  const f = useCurrentFrame();
  if (f < start || f > pressAt + 26) return null;
  return (
    <div style={{ opacity: interpolate(f, [pressAt + 12, pressAt + 24], [1, 0], CLAMP) }}>
      <TapIndicator x={x} y={y} start={start} pressAt={pressAt} size={46} from={from} />
    </div>
  );
};

const ChildOpensJudol: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = pop(f, fps, 0, { damping: 20, stiffness: 90 });
  const open = interpolate(f, [T.openBrowser, T.openBrowser + 14], [0, 1], { ...CLAMP, easing: EASE.out });
  const dim = interpolate(f, [T.tapPlay + 25, T.tapPlay + 100], [0, 0.92], { ...CLAMP, easing: EASE.inOut });
  const push = interpolate(f, [T.tapPlay, 360], [1, 1.12], { ...CLAMP, easing: EASE.inOut });
  const vignette = interpolate(f, [T.tapPlay + 20, 360], [0, 1], CLAMP);

  return (
    <AbsoluteFill>
      <At x={960} y={540}>
        <div style={{ ...riseStyle(enter, 80), transform: `${riseStyle(enter, 80).transform} scale(${push})` }}>
          <PhoneFrame width={400} dim={dim} screenBackground="#1E3A8A">
            <HomeScreen />
            {open > 0 ? (
              <div style={{ position: "absolute", inset: 0, transformOrigin: `${BROWSER_ICON.x}px ${BROWSER_ICON.y}px`, transform: `scale(${0.12 + 0.88 * open})`, opacity: Math.min(1, open * 2), borderRadius: 40 * (1 - open), overflow: "hidden" }}>
                <BrowserApp />
              </div>
            ) : null}
            <Tap x={BROWSER_ICON.x} y={BROWSER_ICON.y} start={12} pressAt={T.tapBrowser} from={[110, 180]} />
            <Tap x={GO_KEY.x} y={GO_KEY.y} start={typeEnd - 10} pressAt={T.tapGo} from={[-60, -80]} />
            <Tap x={PLAY_BTN.x} y={PLAY_BTN.y} start={T.tapPlay - 26} pressAt={T.tapPlay} from={[70, 150]} />
          </PhoneFrame>
        </div>
      </At>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, transparent 30%, rgba(0,0,0,0.85) 80%)", opacity: vignette }} />
    </AbsoluteFill>
  );
};

/* ───────────────────────── 0:12–0:27 ───────────────────────── */

const ChildIdentities: React.FC = () => {
  const f = useCurrentFrame();
  const total = 103100;
  const a = 36400;
  const b = 66700;
  const splitStart = 170;

  // Headline number shrinks up when the bars arrive.
  const up = prog(f, splitStart - 20, 30, EASE.inOut);
  const numScale = interpolate(up, [0, 1], [1, 0.5]);
  const numY = interpolate(up, [0, 1], [470, 230]);

  // Bar geometry
  const barX = 360;
  const fullW = 1200;
  const wA = (a / total) * fullW;
  const wB = (b / total) * fullW;
  const grow = prog(f, splitStart, 30, EASE.out);
  const split = prog(f, splitStart + 45, 40, EASE.inOut);
  const rowY0 = 560;
  const rowA = 520;
  const rowB = 680;
  const labelsO = fadeIn(f, splitStart + 70, 14);
  const barH = 84;

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: numY,
          transform: `translateY(-50%) scale(${numScale})`,
          textAlign: "center",
          opacity: fadeIn(f, 0, 10),
        }}
      >
        <CountUp to={total} start={6} duration={80} style={{ fontSize: 240, fontWeight: 800, color: C.text, letterSpacing: -8 }} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: interpolate(up, [0, 1], [640, 330]),
          textAlign: "center",
          color: C.muted,
          fontSize: interpolate(up, [0, 1], [40, 32]),
          fontWeight: 600,
          opacity: fadeIn(f, 40, 15),
        }}
      >
        identitas anak terhubung transaksi judi online
      </div>

      {/* Segment A: < 11 tahun */}
      <div
        style={{
          position: "absolute",
          left: barX,
          top: interpolate(split, [0, 1], [rowY0, rowA]),
          width: wA * grow,
          height: barH,
          borderRadius: "14px 0 0 14px",
          background: C.red,
          borderTopRightRadius: split * 14,
          borderBottomRightRadius: split * 14,
          boxShadow: `0 0 40px ${C.red}55`,
        }}
      />
      {/* Segment B: 11–16 tahun */}
      <div
        style={{
          position: "absolute",
          left: interpolate(split, [0, 1], [barX + wA * grow, barX]),
          top: interpolate(split, [0, 1], [rowY0, rowB]),
          width: wB * grow,
          height: barH,
          borderRadius: "0 14px 14px 0",
          background: C.rose,
          borderTopLeftRadius: split * 14,
          borderBottomLeftRadius: split * 14,
          boxShadow: `0 0 40px ${C.rose}44`,
        }}
      />
      <SegmentLabel x={barX + wA + 30} y={rowA + barH / 2} value={a} label="di bawah 11 tahun" color={C.red} o={labelsO} start={splitStart + 70} />
      <SegmentLabel x={barX + wB + 30} y={rowB + barH / 2} value={b} label="11–16 tahun" color={C.rose} o={labelsO} start={splitStart + 70} />

      <SourceTag start={20}>PPATK, data 2025 (via CNN Indonesia 2026)</SourceTag>
    </AbsoluteFill>
  );
};

const SegmentLabel: React.FC<{ x: number; y: number; value: number; label: string; color: string; o: number; start: number }> = ({
  x,
  y,
  value,
  label,
  color,
  o,
  start,
}) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translateY(-50%) translateX(${(1 - o) * -20}px)`, opacity: o, display: "flex", alignItems: "baseline", gap: 18 }}>
    <CountUp to={value} start={start} duration={35} style={{ fontSize: 64, fontWeight: 800, color, letterSpacing: -2 }} />
    <span style={{ fontSize: 32, fontWeight: 600, color: C.text }}>{label}</span>
  </div>
);

/* ───────────────────────── 0:27–0:42 ───────────────────────── */

const SiteCard: React.FC<{ domain: string; blocked?: number; scale?: number; tone?: string }> = ({
  domain,
  blocked = 0,
  scale = 1,
  tone = C.orange,
}) => (
  <div
    style={{
      width: 380,
      height: 250,
      borderRadius: 20,
      background: C.surface,
      border: `2px solid ${blocked > 0.5 ? C.red : C.lineStrong}`,
      overflow: "hidden",
      transform: `scale(${scale})`,
      filter: `grayscale(${blocked})`,
      opacity: 1 - blocked * 0.35,
      boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
    }}
  >
    <div style={{ height: 44, display: "flex", alignItems: "center", padding: "0 14px", gap: 8, background: C.surfaceHi }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 10, height: 10, borderRadius: 5, background: C.faint }} />
      ))}
      <div style={{ marginLeft: 10, fontFamily: MONO, fontSize: 18, color: C.text, fontWeight: 600 }}>{domain}</div>
    </div>
    <div style={{ padding: 18 }}>
      <div style={{ height: 70, borderRadius: 12, background: `linear-gradient(90deg, ${tone}, #FBBF24)`, opacity: 0.85 }} />
      <div style={{ marginTop: 14, height: 14, width: "80%", borderRadius: 7, background: C.faint }} />
      <div style={{ marginTop: 10, height: 14, width: "60%", borderRadius: 7, background: C.faint }} />
      <div style={{ marginTop: 14, height: 34, width: 140, borderRadius: 10, background: "#16A34A", opacity: 0.8 }} />
    </div>
  </div>
);

const BlocklistLags: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const partOut = fadeOut(f, 245, 18);
  const xHit = pop(f, fps, 35);
  const blocked = prog(f, 35, 12);

  const clones = [
    { x: 470, y: 400, d: "slotgacor88.vip", at: 85 },
    { x: 1450, y: 330, d: "gacor-88slot.net", at: 110 },
    { x: 1430, y: 760, d: "slot88gacor.site", at: 135 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* Part 1: blocklist vs. new sites */}
      <AbsoluteFill style={{ opacity: partOut }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", opacity: fadeIn(f, 50, 15) }}>
          <CountUp to={4.03} decimals={2} start={50} duration={50} suffix=" juta" style={{ fontSize: 96, fontWeight: 800, color: C.text, letterSpacing: -3 }} />
          <Text size={34} color={C.muted} style={{ marginTop: 4 }}>
            konten ditangani Komdigi
          </Text>
        </div>
        <At x={960} y={600}>
          <div style={{ position: "relative" }}>
            <SiteCard domain="slot88gacor.com" blocked={blocked} />
            <div style={{ position: "absolute", left: 190 - 70, top: 125 - 70, transform: `scale(${xHit})` }}>
              <StatusBadge ok={false} size={140} />
            </div>
          </div>
        </At>
        {clones.map((c) => {
          const s = pop(f, fps, c.at);
          const fromX = 960;
          const fromY = 600;
          return (
            <At key={c.d} x={fromX + (c.x - fromX) * s} y={fromY + (c.y - fromY) * s} style={{ opacity: Math.min(1, s * 1.5) }}>
              <SiteCard domain={c.d} scale={0.78 * s + 0.0001} />
            </At>
          );
        })}
        <SourceTag start={50} end={245}>
          Komdigi via InfoPublik 2026
        </SourceTag>
      </AbsoluteFill>

      {/* Part 2: built-in filters only reach some browsers */}
      <BrowserCoverage start={240} />
    </AbsoluteFill>
  );
};

const BrowserCoverage: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < start) return null;
  const xs = [600, 840, 1080, 1320];
  return (
    <AbsoluteFill>
      {xs.map((x, i) => {
        const s = pop(f, fps, start + 6 + i * 5);
        const badge = pop(f, fps, start + 45 + i * 12);
        return (
          <At key={x} x={x} y={470}>
            <div style={{ position: "relative", ...riseStyle(s, 40) }}>
              <div
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: 40,
                  background: C.surface,
                  border: `2px solid ${badge > 0.5 ? (i === 0 ? C.teal : C.red) : C.lineStrong}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <BrowserGlyph variant={i} size={110} color={i === 0 ? C.text : C.muted} stroke={1.6} />
              </div>
              <div style={{ position: "absolute", right: -18, top: -18 }}>
                <StatusBadge ok={i === 0} size={64} scale={badge} />
              </div>
            </div>
          </At>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 650, textAlign: "center", ...riseStyle(pop(f, fps, start + 30), 24) }}>
        <Text size={44} weight={700}>
          Filter bawaan hanya menjangkau peramban tertentu
        </Text>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 0:42–0:52 ───────────────────────── */

// Stylised Indonesia, map units (1600×700). Java is split into provinces.
const jTop = (x: number) => 505 + ((x - 520) * 20) / 385;
const jBot = (x: number) => 550 + ((x - 520) * 24) / 385;
const javaSeg = (x0: number, x1: number) =>
  `M ${x0} ${jTop(x0)} L ${x1} ${jTop(x1)} L ${x1} ${jBot(x1)} L ${x0} ${jBot(x0)} Z`;

const ISLANDS = [
  // Sumatra
  "M 110 110 Q 150 85 200 100 L 300 200 L 420 320 L 505 425 Q 500 480 460 482 L 395 465 L 295 375 L 195 275 L 120 185 Q 95 140 110 110 Z",
  // Kalimantan
  "M 640 210 Q 700 120 800 140 Q 900 150 910 240 Q 915 330 850 390 Q 760 430 690 390 Q 620 340 640 210 Z",
  // Papua
  "M 1270 300 Q 1330 260 1420 285 L 1520 330 Q 1570 370 1540 430 Q 1480 470 1400 440 L 1320 400 Q 1260 360 1270 300 Z",
  // Bali / Nusa Tenggara
  "M 915 560 Q 930 550 945 562 Q 932 575 915 560 Z",
  "M 965 565 Q 1000 555 1030 568 Q 1000 582 965 565 Z",
  "M 1050 572 Q 1110 560 1160 578 Q 1110 594 1050 572 Z",
];
const SULAWESI = [
  "M 1010 185 L 1085 175 L 1130 160",
  "M 1045 182 L 1035 320 L 1075 410",
  "M 1040 262 L 1115 285",
  "M 1045 330 L 1105 380",
];
const PROVINCES = [
  { id: "Banten", d: javaSeg(520, 565) },
  { id: "Jawa Barat", d: javaSeg(565, 690) },
  { id: "Jawa Tengah", d: javaSeg(690, 795) },
  { id: "Jawa Timur", d: javaSeg(795, 905) },
  { id: "DKI Jakarta", d: `M 565 ${jTop(565)} L 585 ${jTop(585)} L 585 ${jTop(585) + 14} L 565 ${jTop(565) + 14} Z` },
];

const IndonesiaMap: React.FC<{ jabarGlow: number }> = ({ jabarGlow }) => {
  const land = "#22304F";
  return (
    <svg width={1600} height={700} viewBox="0 0 1600 700" style={{ overflow: "visible" }}>
      {ISLANDS.map((d, i) => (
        <path key={i} d={d} fill={land} stroke="#3A4A70" strokeWidth={2} vectorEffect="non-scaling-stroke" />
      ))}
      {SULAWESI.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={land} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {[[1190, 260], [1215, 320], [1180, 380], [1240, 230]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={9} fill={land} />
      ))}
      {PROVINCES.map((p) => {
        const isJabar = p.id === "Jawa Barat";
        return (
          <path
            key={p.id}
            d={p.d}
            fill={isJabar ? `rgba(239,68,68,${0.25 + 0.75 * jabarGlow})` : land}
            stroke={isJabar ? C.red : "#3A4A70"}
            strokeWidth={isJabar ? 2 + jabarGlow : 1.5}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
};

const JawaBarat: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Map container: 1600×700 placed at (160, 190). Jabar centre in map units:
  const jx = 627;
  const jy = 529;
  const zoom = prog(f, 25, 70, EASE.inOut);
  const shift = prog(f, 120, 35, EASE.inOut);
  const scale = interpolate(zoom, [0, 1], [1, 4.4]) * interpolate(shift, [0, 1], [1, 0.72]);
  const targetX = interpolate(shift, [0, 1], [960, 470]);
  const tx = (targetX - (160 + jx)) * zoom;
  const ty = (540 - (190 + jy)) * zoom;
  const glow = prog(f, 70, 30);
  const labelS = pop(f, fps, 95);

  return (
    <AbsoluteFill style={{ fontFamily: FONT, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 160,
          top: 190,
          width: 1600,
          height: 700,
          transformOrigin: `${jx}px ${jy}px`,
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          opacity: fadeIn(f, 0, 15),
        }}
      >
        <IndonesiaMap jabarGlow={glow} />
      </div>
      {/* Fade the map out behind the chart once it shifts left. */}
      <div
        style={{
          position: "absolute",
          left: 700,
          top: 0,
          width: 1220,
          height: 1080,
          background: `linear-gradient(90deg, rgba(7,13,26,0) 0%, ${C.bg} 22%)`,
          opacity: shift,
        }}
      />
      <At x={targetX} y={540 - 150 * interpolate(shift, [0, 1], [1, 0.75])}>
        <div style={{ opacity: Math.min(1, labelS), transform: `scale(${labelS})` }}>
          <Text size={44} weight={800}>
            Jawa Barat
          </Text>
        </div>
      </At>
      <div style={{ position: "absolute", left: 860, top: 330, opacity: fadeIn(f, 135, 15) }}>
        <Text size={26} color={C.muted} style={{ marginBottom: 34 }}>
          identitas anak terhubung transaksi judi online, 2025
        </Text>
        <BarChart
          start={140}
          stagger={10}
          width={940}
          labelWidth={250}
          items={[
            { label: "Jawa Barat", value: 660, color: C.red },
            { label: "DKI Jakarta", value: 275, color: "#64748B" },
            { label: "Banten", value: 262, color: "#64748B" },
          ]}
        />
      </div>
      <SourceTag start={140}>PPATK, data 2025 (via CNN Indonesia 2026)</SourceTag>
    </AbsoluteFill>
  );
};
