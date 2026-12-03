import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, fadeIn, pop, riseStyle } from "../anim";
import { At, Beat, SigapLogo, Text } from "../components/ui";
import { TEAM, TEAM_NAME } from "../data/team";
import { localTo } from "../timing";
import { C, EASE, FONT } from "../theme";

const at = localTo(6300);

export const S6TimPenutup: React.FC<{ teamPhotos: boolean[] }> = ({ teamPhotos }) => (
  <AbsoluteFill>
    <Beat name="3:30 Tim" from={at(3, 30)} to={at(3, 45)}>
      <Team teamPhotos={teamPhotos} />
    </Beat>
    <Beat name="3:45 Penutup" from={at(3, 45)} to={at(3, 57)} fadeOut={0}>
      <Closing />
    </Beat>
  </AbsoluteFill>
);

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const Team: React.FC<{ teamPhotos: boolean[] }> = ({ teamPhotos }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoS = pop(f, fps, 150);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <At x={960} y={120}>
        <div style={{ opacity: fadeIn(f, 0, 15) }}>
          <Text size={56} weight={800}>
            {TEAM_NAME}
          </Text>
        </div>
      </At>
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", gap: 36 }}>
        {TEAM.map((m, i) => {
          const s = pop(f, fps, 20 + i * 28, { damping: 16, stiffness: 120 });
          return (
            <div
              key={m.name}
              style={{
                width: 380,
                height: 470,
                borderRadius: 28,
                background: C.surface,
                border: `2px solid ${C.line}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "40px 26px",
                ...riseStyle(s, 60),
              }}
            >
              <div
                style={{
                  width: 200,
                  height: 200,
                  borderRadius: 100,
                  overflow: "hidden",
                  background: `linear-gradient(145deg, ${C.teal}, #0E7490)`,
                  border: `4px solid ${C.teal}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {teamPhotos[i] ? (
                  <Img src={staticFile(`team/${m.photo}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <span style={{ fontSize: 76, fontWeight: 800, color: "#fff", letterSpacing: -2 }}>{initials(m.name)}</span>
                )}
              </div>
              <Text size={31} weight={800} style={{ marginTop: 34, textAlign: "center", lineHeight: 1.2 }}>
                {m.name}
              </Text>
              <Text size={24} weight={600} color={C.teal} style={{ marginTop: 12, textAlign: "center" }}>
                {m.role}
              </Text>
            </div>
          );
        })}
      </div>
      <At x={960} y={860}>
        <div style={{ ...riseStyle(logoS, 30), padding: "18px 34px", borderRadius: 20, background: "#FFFFFF" }}>
          <Img src={staticFile("logos/telkom-university.png")} style={{ height: 130, display: "block" }} />
        </div>
      </At>
    </AbsoluteFill>
  );
};

const Closing: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoS = pop(f, fps, 8, { damping: 16, stiffness: 100 });
  const taglineIn = 150;
  const hold = 60; // 2 s
  const fadeStart = taglineIn + 20 + hold;
  const black = interpolate(f, [fadeStart, 350], [0, 1], { ...CLAMP, easing: EASE.inOut });

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <At x={960} y={430}>
        <div style={{ transform: `scale(${0.85 + 0.15 * logoS})`, opacity: Math.min(1, logoS * 1.4), filter: "drop-shadow(0 0 50px rgba(37,99,235,0.4))" }}>
          <SigapLogo variant="stacked" height={400} />
        </div>
      </At>
      <div style={{ position: "absolute", left: 0, right: 0, top: 730, textAlign: "center", opacity: fadeIn(f, taglineIn, 20), transform: `translateY(${(1 - fadeIn(f, taglineIn, 20)) * 16}px)` }}>
        <Text size={44} weight={600} style={{ maxWidth: 1400, margin: "0 auto" }}>
          Melindungi anak, mendampingi orang tua, dan memutus jaringan judi online.
        </Text>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: black }} />
    </AbsoluteFill>
  );
};
