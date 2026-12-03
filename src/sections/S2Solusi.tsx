import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, fadeIn, pop, prog, riseStyle } from "../anim";
import { ArrowFlow, pointAt } from "../components/ArrowFlow";
import { BellIcon, NetworkIcon, QrGlyph, ShieldIcon } from "../components/Icons";
import { PhoneFrame } from "../components/PhoneFrame";
import { At, Beat, Chip, SigapLogo, Text } from "../components/ui";
import { localTo } from "../timing";
import { C, EASE, FONT } from "../theme";

const at = localTo(1560);

export const S2Solusi: React.FC = () => (
  <AbsoluteFill>
    <Beat name="0:52 Logo + dua aplikasi" from={at(0, 52)} to={at(1, 5)}>
      <LogoAndApps />
    </Beat>
    <Beat name="1:05 Tiga fungsi utama" from={at(1, 5)} to={at(1, 17)}>
      <ThreeFunctions />
    </Beat>
  </AbsoluteFill>
);

const LogoAndApps: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoS = pop(f, fps, 4, { damping: 16, stiffness: 110 });
  const reveal = prog(f, 4, 30, EASE.out);
  const titleS = pop(f, fps, 34);
  const lift = prog(f, 140, 30, EASE.inOut);

  const appsStart = 160;
  const leftS = pop(f, fps, appsStart);
  const rightS = pop(f, fps, appsStart + 8);
  const line = "M 770 600 C 880 540, 1040 540, 1150 600";
  // QR travels from the parent phone (right) to the child phone (left).
  const qrP = interpolate(f, [appsStart + 80, appsStart + 140], [1, 0], { ...CLAMP, easing: EASE.inOut });
  const qrPt = pointAt(line, qrP);
  const qrO = interpolate(f, [appsStart + 74, appsStart + 82, appsStart + 140, appsStart + 152], [0, 1, 1, 0], CLAMP);
  const childPing = interpolate(f, [appsStart + 140, appsStart + 170], [0, 1], CLAMP);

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
            filter: `drop-shadow(0 0 ${40 * (1 - lift)}px rgba(37,99,235,0.45))`,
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
              boxShadow: `0 0 30px ${C.teal}`,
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
  { label: "Perlindungan di HP anak", color: C.teal, Icon: ShieldIcon },
  { label: "Peringatan dini orang tua", color: C.teal, Icon: BellIcon },
  { label: "Penelusuran jaringan judol", color: C.orange, Icon: NetworkIcon },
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
      {FUNCS.map(({ label, color, Icon }, i) => {
        const s = pop(f, fps, 18 + i * 22);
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
                  boxShadow: `0 0 60px ${color}33`,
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
