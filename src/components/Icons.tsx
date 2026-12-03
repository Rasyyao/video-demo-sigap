import React from "react";
import { C } from "../theme";

type IconProps = { size?: number; color?: string; stroke?: number; style?: React.CSSProperties };

const Svg: React.FC<IconProps & { children: React.ReactNode; vb?: number }> = ({
  size = 64,
  color = C.text,
  stroke = 2.2,
  style,
  children,
  vb = 24,
}) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${vb} ${vb}`}
    fill="none"
    stroke={color}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    {children}
  </svg>
);

export const ShieldIcon: React.FC<IconProps & { check?: boolean }> = ({ check = true, ...p }) => (
  <Svg {...p}>
    <path d="M12 2.5 20 5.5V11c0 5-3.4 8.6-8 10.5C7.4 19.6 4 16 4 11V5.5z" />
    {check ? <path d="m8.5 11.8 2.4 2.4 4.8-5" /> : null}
  </Svg>
);

export const BellIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M6 16V11a6 6 0 1 1 12 0v5l1.6 2H4.4z" />
    <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
  </Svg>
);

export const NetworkIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="2.6" />
    <circle cx="4.5" cy="5.5" r="2" />
    <circle cx="19.5" cy="5.5" r="2" />
    <circle cx="4.5" cy="18.5" r="2" />
    <circle cx="19.5" cy="18.5" r="2" />
    <path d="m6 7 4.1 3.3M18 7l-4.1 3.3M6 17l4.1-3.3M18 17l-4.1-3.3" />
  </Svg>
);

export const GlobeIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z" />
  </Svg>
);

export const GameIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M7 8h10a4.5 4.5 0 0 1 4.3 5.8l-1 3.3a2.4 2.4 0 0 1-4.1.9L14.5 16h-5l-1.7 2a2.4 2.4 0 0 1-4.1-.9l-1-3.3A4.5 4.5 0 0 1 7 8z" />
    <path d="M8 11v3M6.5 12.5h3" />
    <circle cx="15.5" cy="12" r=".6" fill="currentColor" />
    <circle cx="17.3" cy="13.6" r=".6" fill="currentColor" />
  </Svg>
);

export const ChatIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M4 5h16v11H9l-5 4z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </Svg>
);

export const ServerIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="7" rx="1.6" />
    <rect x="3.5" y="13.5" width="17" height="7" rx="1.6" />
    <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
  </Svg>
);

export const DocIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M6 2.8h8.5L19 7.3v13.9H6z" />
    <path d="M14 3v4.6h4.6M9 11h7M9 14h7M9 17h4.5" />
  </Svg>
);

export const PersonIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M4.5 20.5c.8-3.9 3.9-6.2 7.5-6.2s6.7 2.3 7.5 6.2" />
  </Svg>
);

export const ClockIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.6 1.6M9.5 2.8h5" />
  </Svg>
);

export const OfflineIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M2.5 8.8a14 14 0 0 1 5-3M21.5 8.8A14 14 0 0 0 11 5.1M5.5 12.2a9 9 0 0 1 3.3-2M18.5 12.2a9 9 0 0 0-4.2-2.3M9 15.6a4.6 4.6 0 0 1 6 0" />
    <circle cx="12" cy="19" r=".8" fill="currentColor" />
    <path d="m3 3 18 18" />
  </Svg>
);

export const LockIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <rect x="4.5" y="10.5" width="15" height="10.5" rx="2" />
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
  </Svg>
);

export const HomeHeartIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5" />
    <path d="M12 17.5s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8z" />
  </Svg>
);

export const CameraIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M4 7.5h3.5L9 5h6l1.5 2.5H20V19H4z" />
    <circle cx="12" cy="13" r="3.6" />
  </Svg>
);

/** Phone silhouette. */
export const PhoneIcon: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.4" />
    <path d="M10.5 18.5h3" />
  </Svg>
);

/** Generic browser window glyph (no brand marks). `variant` varies the inner shape. */
export const BrowserGlyph: React.FC<IconProps & { variant?: number }> = ({ variant = 0, ...p }) => (
  <Svg {...p}>
    <rect x="2.5" y="4" width="19" height="16" rx="2.6" />
    <path d="M2.5 8.5h19" />
    {variant === 0 ? <circle cx="12" cy="14.2" r="3" /> : null}
    {variant === 1 ? <path d="m12 11 3 3.2-3 3.2-3-3.2z" /> : null}
    {variant === 2 ? <rect x="9" y="11.4" width="6" height="5.6" rx="1" /> : null}
    {variant === 3 ? <path d="M8.5 17 12 11l3.5 6z" /> : null}
  </Svg>
);

/** Filled Gemini-style four-point sparkle. */
export const Sparkle: React.FC<{ size?: number; rotate?: number; style?: React.CSSProperties }> = ({
  size = 120,
  rotate = 0,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${rotate}deg)`, ...style }}>
    <defs>
      <linearGradient id="sparkleGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7AA7FF" />
        <stop offset="0.55" stopColor="#9B7BFF" />
        <stop offset="1" stopColor="#F28BB4" />
      </linearGradient>
    </defs>
    <path
      d="M50 0 C53 28 72 47 100 50 C72 53 53 72 50 100 C47 72 28 53 0 50 C28 47 47 28 50 0 Z"
      fill="url(#sparkleGrad)"
    />
  </svg>
);

/** Deterministic QR-like glyph. */
export const QrGlyph: React.FC<{ size?: number; color?: string; bg?: string }> = ({
  size = 80,
  color = "#0B0F19",
  bg = "#FFFFFF",
}) => {
  const n = 11;
  const cells: React.ReactNode[] = [];
  const finder = (x: number, y: number) =>
    x >= 0 && x < 3 && y >= 0 && y < 3;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const inFinder =
        finder(x, y) || finder(x - (n - 3), y) || finder(x, y - (n - 3));
      if (inFinder) continue;
      if ((x * 7 + y * 13 + x * y) % 3 === 0) {
        cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />);
      }
    }
  }
  const F = ({ x, y }: { x: number; y: number }) => (
    <g>
      <rect x={x} y={y} width={3} height={3} fill={color} />
      <rect x={x + 0.6} y={y + 0.6} width={1.8} height={1.8} fill={bg} />
      <rect x={x + 1.1} y={y + 1.1} width={0.8} height={0.8} fill={color} />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`-1 -1 ${n + 2} ${n + 2}`} style={{ background: bg, borderRadius: size * 0.08 }}>
      {cells}
      <F x={0} y={0} />
      <F x={n - 3} y={0} />
      <F x={0} y={n - 3} />
    </svg>
  );
};

/** Round status badge with a check or an X. */
export const StatusBadge: React.FC<{ ok: boolean; size?: number; scale?: number }> = ({
  ok,
  size = 56,
  scale = 1,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: ok ? C.teal : C.red,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transform: `scale(${scale})`,
      boxShadow: `0 0 24px ${ok ? C.teal : C.red}88`,
      border: `3px solid ${C.bg}`,
    }}
  >
    <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
      {ok ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6 6 18" />}
    </svg>
  </div>
);
