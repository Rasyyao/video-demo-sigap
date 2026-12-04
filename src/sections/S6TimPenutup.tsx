import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, fadeIn, pop, riseStyle } from "../anim";
import { At, Beat, SigapLogo, Text } from "../components/ui";
import { TEAM, TEAM_NAME } from "../data/team";
import { cue, sectionFrames } from "../vo";
import { C, EASE, FONT, SPRING } from "../theme";

const B = { team: 0, closing: cue(5, "SIGAP"), end: sectionFrames(5) };
/** Frame (local to the beat starting at `beat`) just before `word` is spoken. */
const rel = (beat: number, word: string, nth = 0) => cue(5, word, nth) - beat;
// Each card arrives as its name is spoken.
const NAME_AT = ["Muhammad", "Naufal", "Alfaridza", "Shofi"].map((w) => rel(B.team, w));

export const S6TimPenutup: React.FC<{ teamPhotos: boolean[] }> = ({ teamPhotos }) => (
  <AbsoluteFill>
    <Beat name="3:30 Tim" from={B.team} to={B.closing}>
      <Team teamPhotos={teamPhotos} />
    </Beat>
    <Beat name="3:45 Penutup" from={B.closing} to={B.end} fadeOut={0}>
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
  const logoS = pop(f, fps, rel(B.team, "Universitas"));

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
          const s = pop(f, fps, NAME_AT[i] - 6, SPRING.soft);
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
                  background: C.teal,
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
        <div style={{ ...riseStyle(logoS, 30), padding: "18px 34px", borderRadius: 20, background: "#FFFFFF", border: `1.5px solid ${C.line}` }}>
          <Img src={staticFile("logos/telkom-university.png")} style={{ height: 130, display: "block" }} />
        </div>
      </At>
    </AbsoluteFill>
  );
};

const Closing: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const len = B.end - B.closing;
  const logoS = pop(f, fps, 0, SPRING.soft);
  // Tagline phrases appear as they are spoken; the frame then fades to paper.
  const phrases = [
    { text: "Melindungi anak,", at: rel(B.closing, "Melindungi") },
    { text: "mendampingi orang tua,", at: rel(B.closing, "mendampingi") },
    { text: "dan memutus jaringan judi online.", at: rel(B.closing, "memutus") - 6 },
  ];
  const black = interpolate(f, [len - 36, len - 4], [0, 1], { ...CLAMP, easing: EASE.inOut });

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <At x={960} y={430}>
        <div style={{ transform: `scale(${0.85 + 0.15 * logoS})`, opacity: Math.min(1, logoS * 1.4) }}>
          <SigapLogo variant="stacked" height={400} />
        </div>
      </At>
      <div style={{ position: "absolute", left: 0, right: 0, top: 730, textAlign: "center" }}>
        <Text size={44} weight={600} style={{ maxWidth: 1500, margin: "0 auto" }}>
          {phrases.map((p, i) => {
            const k = fadeIn(f, p.at, 14);
            return (
              <span key={p.text} style={{ display: "inline-block", opacity: k, transform: `translateY(${(1 - k) * 10}px)`, marginLeft: i ? 12 : 0 }}>
                {p.text}
              </span>
            );
          })}
        </Text>
      </div>
      <AbsoluteFill style={{ background: C.bg, opacity: black }} />
    </AbsoluteFill>
  );
};
