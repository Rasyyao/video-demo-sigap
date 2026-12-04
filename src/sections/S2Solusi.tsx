import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, fadeIn, pop, prog, riseStyle } from "../anim";
import { ArrowFlow, pointAt } from "../components/ArrowFlow";
import { BellIcon, NetworkIcon, QrGlyph, ShieldIcon } from "../components/Icons";
import { PhoneFrame } from "../components/PhoneFrame";
import { At, Beat, Chip, SigapLogo, Text } from "../components/ui";
import { cue, sectionFrames } from "../vo";
import { C, EASE, FONT, SPRING } from "../theme";

const B = { logo: 0, funcs: cue(1, "SIGAP", 1), end: sectionFrames(1) };

export const S2Solusi: React.FC = () => (
  <AbsoluteFill>
    <Beat name="0:52 Logo + dua aplikasi" from={B.logo} to={B.funcs}>
      <LogoAndApps />
    </Beat>
    <Beat name="1:05 Tiga fungsi utama" from={B.funcs} to={B.end}>
      <ThreeFunctions />
    </Beat>
  </AbsoluteFill>
);

const LogoAndApps: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Kami menghadirkan SIGAP, Sistem Intelijen… Dua aplikasi Android… lewat kode QR."
  const logoAt = cue(1, "SIGAP") - 12;
  const logoS = pop(f, fps, logoAt, SPRING.soft);
  const reveal = prog(f, logoAt, 30, EASE.out);
  const titleS = pop(f, fps, cue(1, "Sistem"));
  const lift = prog(f, cue(1, "Dua") - 14, 30, EASE.inOut);

  const appsStart = cue(1, "Dua") + 2;
  const qrAt = cue(1, "dipasangkan");
  const leftS = pop(f, fps, appsStart);
  const rightS = pop(f, fps, appsStart + 8);
  const line = "M 770 600 C 880 540, 1040 540, 1150 600";
  // QR travels from the parent phone (right) to the child phone (left).
  const qrP = interpolate(f, [qrAt, qrAt + 60], [1, 0], { ...CLAMP, easing: EASE.inOut });
  const qrPt = pointAt(line, qrP);
  const qrO = interpolate(f, [qrAt - 6, qrAt + 2, qrAt + 60, qrAt + 72], [0, 1, 1, 0], CLAMP);
  const childPing = interpolate(f, [qrAt + 60, qrAt + 90], [0, 1], CLAMP);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: interpolate(lift, [0, 1], [200, 46]),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            transform: `scale(${0.8 + 0.2 * logoS})`,
            opacity: Math.min(1, logoS * 1.3),
            clipPath: `inset(${(1 - reveal) * 100}% 0 0 0)`,
          }}
        >
          <SigapLogo variant="stacked" height={interpolate(lift, [0, 1], [440, 170])} />
        </div>
        <div style={{ marginTop: interpolate(lift, [0, 1], [34, 14]), ...riseStyle(titleS, 24) }}>
          <Text size={interpolate(lift, [0, 1], [46, 32])} weight={600} color={C.text} style={{ letterSpacing: 0.5 }}>
            Sistem Intelijen Garda Anak Pencegah Judi Online
          </Text>
        </div>
      </div>

      {f >= appsStart ? (
        <>
          <At x={620} y={640}>
            <div style={{ ...riseStyle(leftS, 60), display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
              <div style={{ position: "relative" }}>
                <PhoneFrame src="K1-Pindai-QR.png" width={220} glow={C.teal} glowStrength={0.6 + childPing * 0.6} />
              </div>
              <Chip color={C.teal}>Aplikasi Anak</Chip>
            </div>
          </At>
          <At x={1300} y={640}>
            <div style={{ ...riseStyle(rightS, 60), display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
              <PhoneFrame src="P4-Tampilkan-QR.png" width={220} glow={C.teal} glowStrength={0.6} />
              <Chip color={C.teal}>Aplikasi Orang Tua</Chip>
            </div>
          </At>
          <ArrowFlow d={line} start={appsStart + 30} duration={40} head={false} label="dipasangkan lewat kode QR" labelOffset={[0, -60]} />
          <div
            style={{
              position: "absolute",
              left: qrPt.x - 32,
              top: qrPt.y - 32,
              opacity: qrO,
              boxShadow: "none",
              borderRadius: 8,
            }}
          >
            <QrGlyph size={64} />
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const FUNCS = [
  { label: "Perlindungan di HP anak", color: C.teal, Icon: ShieldIcon, word: "melindungi" },
  { label: "Peringatan dini orang tua", color: C.teal, Icon: BellIcon, word: "memberi" },
  { label: "Penelusuran jaringan judol", color: C.orange, Icon: NetworkIcon, word: "menelusuri" },
];

const ThreeFunctions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <At x={960} y={150}>
        <div style={{ opacity: fadeIn(f, 0, 15) }}>
          <SigapLogo variant="horizontal" height={80} />
        </div>
      </At>
      {FUNCS.map(({ label, color, Icon, word }, i) => {
        // Each function arrives as the VO names it.
        const s = pop(f, fps, cue(1, word) - B.funcs);
        const float = Math.sin((f + i * 20) / 22) * 6;
        return (
          <At key={label} x={420 + i * 540} y={560}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40, ...riseStyle(s, 70) }}>
              <div
                style={{
                  width: 260,
                  height: 260,
                  borderRadius: 64,
                  background: `${color}1A`,
                  border: `3px solid ${color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "none",
                  transform: `translateY(${float}px)`,
                }}
              >
                <Icon size={150} color={color} stroke={1.8} />
              </div>
              <Text size={38} weight={700} style={{ textAlign: "center", width: 520 }}>
                {label}
              </Text>
            </div>
          </At>
        );
      })}
    </AbsoluteFill>
  );
};
