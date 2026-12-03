import React, { useMemo } from "react";
import {
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLAMP, lerp } from "../anim";
import { C, EASE, FONT, SPRING } from "../theme";

export type GNode = {
  id: string;
  x: number;
  y: number;
  /** Clustered position (defaults to x/y). */
  cx?: number;
  cy?: number;
  kind?: "site" | "qris" | "ip" | "user";
  label?: string;
  /** Frame offset (relative to `start`) for this node's entrance. */
  delay?: number;
};

/**
 * Nodes pop in, edges grow between them, then (optionally) every node glides to
 * its clustered position and a dashed ring with a label wraps the cluster.
 */
export const NetworkGraph: React.FC<{
  nodes: GNode[];
  edges: [string, string][];
  width: number;
  height: number;
  start?: number;
  stagger?: number;
  clusterAt?: number;
  clusterDuration?: number;
  color?: string;
  accent?: string;
  cluster?: { x: number; y: number; r: number; label: string };
  nodeRadius?: number;
  style?: React.CSSProperties;
}> = ({
  nodes,
  edges,
  width,
  height,
  start = 0,
  stagger = 5,
  clusterAt,
  clusterDuration = 45,
  color = C.orange,
  accent = C.text,
  cluster,
  nodeRadius = 18,
  style,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cp =
    clusterAt === undefined
      ? 0
      : interpolate(f, [clusterAt, clusterAt + clusterDuration], [0, 1], {
          ...CLAMP,
          easing: EASE.inOut,
        });

  const state = new Map(
    nodes.map((n, i) => {
      const d = n.delay ?? i * stagger;
      const s = spring({ frame: f - start - d, fps, config: SPRING.pop });
      return [
        n.id,
        {
          n,
          s,
          d,
          x: lerp(n.x, n.cx ?? n.x, cp),
          y: lerp(n.y, n.cy ?? n.y, cp),
        },
      ];
    }),
  );

  const ringO =
    clusterAt === undefined
      ? 0
      : interpolate(
          f,
          [clusterAt + clusterDuration * 0.7, clusterAt + clusterDuration + 10],
          [0, 1],
          CLAMP,
        );

  return (
    <div style={{ position: "relative", width, height, ...style }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {cluster && ringO > 0 ? (
          <circle
            cx={cluster.x}
            cy={cluster.y}
            r={cluster.r * (0.9 + 0.1 * ringO)}
            fill={`${color}14`}
            stroke={color}
            strokeWidth={3}
            strokeDasharray="12 10"
            strokeDashoffset={-f * 0.8}
            opacity={ringO}
          />
        ) : null}
        {edges.map(([a, b]) => {
          const A = state.get(a);
          const B = state.get(b);
          if (!A || !B) return null;
          const ep = interpolate(
            f,
            [start + Math.max(A.d, B.d) + 6, start + Math.max(A.d, B.d) + 22],
            [0, 1],
            CLAMP,
          );
          if (ep <= 0) return null;
          return (
            <line
              key={`${a}-${b}`}
              x1={A.x}
              y1={A.y}
              x2={lerp(A.x, B.x, ep)}
              y2={lerp(A.y, B.y, ep)}
              stroke={color}
              strokeOpacity={0.55}
              strokeWidth={3}
            />
          );
        })}
        {[...state.values()].map(({ n, s, x, y }) => {
          if (s <= 0.001) return null;
          const r = (n.kind === "user" ? nodeRadius * 0.45 : nodeRadius) * s;
          if (n.kind === "qris") {
            const k = r * 1.35;
            return (
              <g key={n.id} transform={`translate(${x} ${y}) rotate(45)`}>
                <rect x={-k / 2 - 6} y={-k / 2 - 6} width={k + 12} height={k + 12} fill={`${accent}22`} rx={4} />
                <rect x={-k / 2} y={-k / 2} width={k} height={k} fill={accent} rx={3} />
              </g>
            );
          }
          if (n.kind === "ip") {
            return (
              <path
                key={n.id}
                d={`M ${x} ${y - r} L ${x + r} ${y + r * 0.8} L ${x - r} ${y + r * 0.8} Z`}
                fill={C.bg}
                stroke={accent}
                strokeWidth={3}
              />
            );
          }
          return (
            <circle
              key={n.id}
              cx={x}
              cy={y}
              r={r}
              fill={n.kind === "user" ? color : C.bg}
              stroke={color}
              strokeWidth={n.kind === "user" ? 0 : 4}
            />
          );
        })}
      </svg>
      {[...state.values()].map(({ n, s, x, y }) =>
        n.label && s > 0.05 ? (
          <div
            key={`l-${n.id}`}
            style={{
              position: "absolute",
              left: x,
              top: y + nodeRadius + 10,
              transform: "translateX(-50%)",
              fontFamily: FONT,
              fontSize: 18,
              fontWeight: 600,
              color: C.muted,
              whiteSpace: "nowrap",
              opacity: s,
            }}
          >
            {n.label}
          </div>
        ) : null,
      )}
      {cluster ? (
        <div
          style={{
            position: "absolute",
            left: cluster.x,
            top: cluster.y + cluster.r + 18,
            transform: `translateX(-50%) scale(${0.9 + 0.1 * ringO})`,
            padding: "8px 20px",
            borderRadius: 999,
            background: color,
            color: "#0B0F19",
            fontFamily: FONT,
            fontSize: 26,
            fontWeight: 800,
            whiteSpace: "nowrap",
            opacity: ringO,
          }}
        >
          {cluster.label}
        </div>
      ) : null}
    </div>
  );
};

/**
 * Background network that keeps adding user dots (accelerating), each linked to
 * its nearest earlier dot. Deterministic via remotion's random().
 */
export const GrowingNetwork: React.FC<{
  count: number;
  width: number;
  height: number;
  start?: number;
  duration: number;
  seed?: string;
  color?: string;
  opacity?: number;
}> = ({
  count,
  width,
  height,
  start = 0,
  duration,
  seed = "grow",
  color = C.teal,
  opacity = 0.4,
}) => {
  const f = useCurrentFrame();
  const pts = useMemo(() => {
    const arr: { x: number; y: number; link: number }[] = [];
    for (let i = 0; i < count; i++) {
      // Bias toward the centre so the graph grows outward.
      const ang = random(`${seed}-a-${i}`) * Math.PI * 2;
      const rad = Math.pow(random(`${seed}-r-${i}`), 0.8) * (0.15 + 0.85 * (i / count));
      const x = width / 2 + Math.cos(ang) * rad * width * 0.5;
      const y = height / 2 + Math.sin(ang) * rad * height * 0.5;
      let link = -1;
      let best = Infinity;
      for (let j = 0; j < i; j++) {
        const dd = (arr[j].x - x) ** 2 + (arr[j].y - y) ** 2;
        if (dd < best) {
          best = dd;
          link = j;
        }
      }
      arr.push({ x, y, link });
    }
    return arr;
  }, [count, width, height, seed]);

  const appearAt = (i: number) => start + duration * Math.pow(i / count, 0.55);

  return (
    <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, opacity }}>
      {pts.map((p, i) => {
        if (p.link < 0) return null;
        const t = interpolate(f, [appearAt(i), appearAt(i) + 10], [0, 1], CLAMP);
        if (t <= 0) return null;
        const q = pts[p.link];
        return (
          <line
            key={`e${i}`}
            x1={q.x}
            y1={q.y}
            x2={lerp(q.x, p.x, t)}
            y2={lerp(q.y, p.y, t)}
            stroke={color}
            strokeOpacity={0.45}
            strokeWidth={1.5}
          />
        );
      })}
      {pts.map((p, i) => {
        const t = interpolate(f, [appearAt(i), appearAt(i) + 8], [0, 1], CLAMP);
        if (t <= 0) return null;
        return <circle key={`n${i}`} cx={p.x} cy={p.y} r={5 * t} fill={color} />;
      })}
    </svg>
  );
};
