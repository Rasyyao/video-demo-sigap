import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, fadeIn } from "../anim";
import { formatID } from "../format";
import { C, EASE, FONT } from "../theme";

export type BarItem = { label: string; value: number; color?: string };

/** Animated horizontal bar chart with counting value labels. */
export const BarChart: React.FC<{
  items: BarItem[];
  max?: number;
  start?: number;
  stagger?: number;
  grow?: number;
  width?: number;
  labelWidth?: number;
  barHeight?: number;
  gap?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({
  items,
  max,
  start = 0,
  stagger = 8,
  grow = 36,
  width = 1000,
  labelWidth = 280,
  barHeight = 60,
  gap = 30,
  fontSize = 34,
  style,
}) => {
  const f = useCurrentFrame();
  const top = max ?? Math.max(...items.map((i) => i.value));
  const track = width - labelWidth - 170;

  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        gap,
        fontFamily: FONT,
        ...style,
      }}
    >
      {items.map((item, i) => {
        const s0 = start + i * stagger;
        const p = interpolate(f, [s0, s0 + grow], [0, 1], {
          ...CLAMP,
          easing: EASE.out,
        });
        const appear = fadeIn(f, s0, 10);
        const color = item.color ?? C.teal;
        return (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              opacity: appear,
              transform: `translateX(${(1 - appear) * -30}px)`,
            }}
          >
            <div
              style={{
                width: labelWidth,
                color: C.text,
                fontSize,
                fontWeight: 600,
              }}
            >
              {item.label}
            </div>
            <div
              style={{
                height: barHeight,
                width: Math.max(4, (item.value / top) * track * p),
                background: color,
                borderRadius: 10,
                boxShadow: `0 0 30px ${color}44`,
              }}
            />
            <div
              style={{
                marginLeft: 22,
                color,
                fontSize: fontSize * 1.15,
                fontWeight: 800,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {formatID(Math.round(item.value * p))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
