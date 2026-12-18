import type { ReactNode, SVGProps } from "react";
import type { BuildingIds } from "./building";
import {
  BRASS,
  BRASS_LIGHT,
  BRICK,
  BRICK_DARK,
  BROWN,
  COPPER,
  CORAL,
  CREAM,
  CREAM_LIGHT,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  GRIME,
  LAWN,
  MAPLE,
  MAPLE_DARK,
  NEON_PINK,
  NEON_PINK_SOFT,
  PA,
  PA_DARK,
  PUMPKIN,
  SAGE,
  SAGE_DARK,
  SAGE_LIGHT,
  SHADOW,
  WATER,
  WATER_SOFT,
  AQUA,
  weathered,
} from "./palette";

/**
 * Shared pieces for the Maple Falls building art. Every building is a `0 0 320 280` SVG: a
 * run-down base with job overlays `overlay-1`…`overlay-8` stacked on top in paint order.
 */

/** The svg shell: glow defs plus the shared lawn and soft elliptical ground shadow. */
export function BuildingSvg({
  name,
  ids,
  svg,
  children,
}: {
  name: string;
  ids: BuildingIds;
  svg: Omit<SVGProps<SVGSVGElement>, "children">;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      textRendering="geometricPrecision"
      aria-label={`${name}, ${ids.jobs} of 8 jobs done`}
      {...svg}
    >
      <defs>
        <radialGradient id={ids.glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <filter id={ids.neon} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <ellipse cx="160" cy="259" rx="156" ry="13" fill={SHADOW} />
      <ellipse cx="160" cy="252" rx="154" ry="24" fill={LAWN} />
      <path
        d="M30 236c40-8 220-8 262 0"
        stroke={SAGE_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      {children}
    </svg>
  );
}

export function Siding({
  x,
  y,
  w,
  h,
  color,
  step = 8,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  step?: number;
}) {
  let d = "";
  for (let row = y + step; row < y + h; row += step) d += `M${x} ${row}h${w}`;
  return <path d={d} stroke={color} strokeWidth="1.2" />;
}

/** Running-bond brick courses: mortar lines over a solid brick fill. */
export function BrickCourses({
  x,
  y,
  w,
  h,
  color,
  course = 6,
  brick = 14,
  opacity = 0.45,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  course?: number;
  brick?: number;
  opacity?: number;
}) {
  let d = "";
  let row = 0;
  for (let cy = y + course; cy < y + h; cy += course, row++) {
    d += `M${x} ${cy}h${w}`;
    for (let bx = x + (row % 2 ? brick / 2 : brick); bx < x + w; bx += brick) {
      d += `M${bx} ${cy - course}v${course}`;
    }
  }
  return <path d={d} stroke={color} strokeWidth="0.9" opacity={opacity} />;
}

export function Weed({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0c-1-6-4-10-8-12 3 4 4 8 4 12z" fill="#a59f84" />
      <path d="M0 0c1-8 4-13 8-15-2 5-3 10-4 15z" fill="#8f8a6e" />
      <path d="M-1 0c0-7 1-12 3-16 1 5 0 11-1 16z" fill="#b2ab8e" />
      <path d="M3 -1c2-4 5-6 8-6-2 3-4 5-8 6z" fill="#a59f84" />
      <circle cx="2" cy="-16" r="1.8" fill="#d8c88a" />
    </g>
  );
}

export function Weeds({ spots }: { spots: [number, number, number][] }) {
  return (
    <g>
      {spots.map(([x, y, s]) => (
        <Weed key={`${x}-${y}`} x={x} y={y} s={s} />
      ))}
    </g>
  );
}

export function Shrub({
  x,
  y,
  r,
  flowers,
}: {
  x: number;
  y: number;
  r: number;
  flowers?: string[];
}) {
  return (
    <g>
      <ellipse cx={x} cy={y + 1} rx={r * 1.1} ry={r * 0.3} fill={SHADOW} />
      <path d={`M${x - r} ${y}a${r} ${r * 0.9} 0 0 1 ${r * 2} 0z`} fill={SAGE} />
      <path
        d={`M${x + r * 0.2} ${y - r * 0.86}a${r} ${r * 0.9} 0 0 1 ${r * 0.8} ${r * 0.86}h-${r * 0.5}z`}
        fill={SAGE_DARK}
        opacity="0.5"
      />
      <path
        d={`M${x - r * 0.62} ${y - r * 0.42}q${r * 0.3} -${r * 0.4} ${r * 0.7} -${r * 0.46}`}
        stroke={SAGE_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      {flowers?.map((color, i) => {
        const a = ((i + 0.5) / flowers.length) * Math.PI;
        const cx = x - Math.cos(a) * r * 0.62;
        const cy = y - Math.sin(a) * r * 0.58;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r * 0.2} fill={color} />
            <circle cx={cx} cy={cy} r={r * 0.07} fill={CREAM_LIGHT} opacity="0.8" />
          </g>
        );
      })}
    </g>
  );
}

/** A dry, leggy shrub for the run-down yards. */
export function DeadShrub({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 1} rx={r * 1.1} ry={r * 0.3} fill={SHADOW} />
      <path d={`M${x - r} ${y}a${r} ${r * 0.8} 0 0 1 ${r * 2} 0z`} fill="#a8a38a" />
      <path
        d={`M${x - r * 0.4} ${y}l-${r * 0.3} -${r}M${x + r * 0.2} ${y}l${r * 0.2} -${r * 1.1}M${x} ${y - r * 0.5}l${r * 0.5} -${r * 0.3}`}
        stroke="#8f8a6e"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </g>
  );
}

const LEAF =
  "M0 -10l2 4 3-1-1 5 4-2 1 3 3 0-3 4 1 2-5 0 0 4h-2v-4l-5 0 1-2-3-4 3 0 1-3 4 2-1-5 3 1z";

export function MapleLeaf({
  x,
  y,
  s,
  color,
  rotate = 0,
}: {
  x: number;
  y: number;
  s: number;
  color: string;
  rotate?: number;
}) {
  return (
    <path transform={`translate(${x} ${y}) scale(${s}) rotate(${rotate})`} d={LEAF} fill={color} />
  );
}

export function WindowBox({ x, w, y }: { x: number; w: number; y: number }) {
  const blooms = Math.round(w / 5.4);
  return (
    <g>
      {Array.from({ length: blooms }, (_, i) => (
        <circle
          key={i}
          cx={x + 3 + (i * (w - 6)) / (blooms - 1)}
          cy={y - 1.4 - (i % 2) * 1.6}
          r="2.5"
          fill={i % 3 === 0 ? MAPLE : i % 3 === 1 ? GOLD : CORAL}
        />
      ))}
      <rect x={x} y={y} width={w} height="6" rx="1.5" fill={MAPLE} />
      <rect x={x} y={y + 4} width={w} height="2" fill={MAPLE_DARK} opacity="0.6" />
      <path
        d={`M${x + 2} ${y + 1.6}h${w - 4}`}
        stroke={CORAL}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

export function Pumpkin({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r * 1.25} ry={r} fill={PUMPKIN} />
      <path
        d={`M${x - r * 0.4} ${y - r * 0.9}c-${r * 0.3} ${r * 0.6} -${r * 0.3} ${r * 1.2} 0 ${r * 1.8}M${x + r * 0.4} ${y - r * 0.9}c${r * 0.3} ${r * 0.6} ${r * 0.3} ${r * 1.2} 0 ${r * 1.8}`}
        stroke="#b85f2c"
        strokeWidth="0.9"
        fill="none"
      />
      <rect x={x - 0.8} y={y - r - 2.4} width="1.6" height="3" rx="0.6" fill={SAGE_DARK} />
      <path
        d={`M${x - r * 0.8} ${y - r * 0.3}q${r * 0.2} -${r * 0.4} ${r * 0.5} -${r * 0.5}`}
        stroke="white"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
    </g>
  );
}

export function PottedMums({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="7" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 5.5} ${y - 9}h11l-1.6 9h-7.8z`} fill={COPPER} />
      <rect x={x - 6.5} y={y - 10.5} width="13" height="3" rx="1.2" fill="#d48f58" />
      {(
        [
          [-3.6, -13, GOLD],
          [0.4, -15.6, MAPLE],
          [3.8, -12.6, GOLD],
          [-0.6, -11.6, PUMPKIN],
        ] as const
      ).map(([dx, dy, color]) => (
        <circle key={dx} cx={x + dx} cy={y + dy} r="3.4" fill={color} />
      ))}
      <circle cx={x - 1} cy={y - 15.4} r="1" fill={CREAM_LIGHT} opacity="0.6" />
    </g>
  );
}

/** Stepping-stone path from the door to the lawn edge. */
export function SteppingStones({
  stones,
  worn,
}: {
  stones: [number, number, number, number][];
  worn?: boolean;
}) {
  return (
    <g>
      {stones.map(([cx, cy, rx, ry]) => (
        <g key={`${cx}-${cy}`}>
          <ellipse cx={cx} cy={cy + 1} rx={rx} ry={ry} fill={worn ? "#bdb5a6" : "#d9c9ad"} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={worn ? "#cfc6b6" : CREAM} />
          {worn ? (
            <path d={`M${cx - 4} ${cy - 1}l3 1 2-1`} stroke={GRAY} strokeWidth="0.8" fill="none" />
          ) : (
            <path
              d={`M${cx - rx * 0.6} ${cy - 1}h${rx * 0.7}`}
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.6"
            />
          )}
        </g>
      ))}
    </g>
  );
}

export type GlassState = "grime" | "clean" | "lit";

/**
 * A framed window. `children` paint between the glass and the muntins, so room details read as
 * seen through the pane.
 */
export function Sash({
  x,
  y,
  w,
  h,
  frame,
  state,
  muntins = "cross",
  clear = "#d3e8e3",
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  frame: string;
  state: GlassState;
  muntins?: "cross" | "vertical" | "horizontal" | "none" | "grid";
  clear?: string;
  children?: ReactNode;
}) {
  const fill = state === "grime" ? GRIME : state === "lit" ? GLOW_SOFT : clear;
  let bars = "";
  if (muntins === "cross" || muntins === "vertical") bars += `M${x + w / 2} ${y}v${h}`;
  if (muntins === "cross" || muntins === "horizontal") bars += `M${x} ${y + h / 2}h${w}`;
  if (muntins === "grid") {
    bars += `M${x + w / 3} ${y}v${h}M${x + (2 * w) / 3} ${y}v${h}M${x} ${y + h / 2}h${w}`;
  }
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx="2" fill={frame} />
      <rect x={x} y={y} width={w} height={h} rx="1" fill={fill} />
      {state === "lit" && (
        <rect x={x} y={y + h * 0.6} width={w} height={h * 0.4} fill={GLOW_DEEP} opacity="0.35" />
      )}
      {children}
      {state === "grime" ? (
        <>
          <rect x={x} y={y} width={w} height={h * 0.4} fill={GRAY} opacity="0.45" />
          <path
            d={`M${x + w * 0.2} ${y + h * 0.15}l${w * 0.15} ${h * 0.2}-${w * 0.06} ${h * 0.14} ${w * 0.16} ${h * 0.22}`}
            stroke={GRAY_LIGHT}
            strokeWidth="1"
            fill="none"
            opacity="0.8"
          />
        </>
      ) : (
        <path
          d={`M${x + 3} ${y + h - 3}l${Math.min(w, h) * 0.45} -${Math.min(w, h) * 0.7}M${x + 9} ${y + h - 3}l${Math.min(w, h) * 0.3} -${Math.min(w, h) * 0.46}`}
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.4"
        />
      )}
      {bars && <path d={bars} stroke={frame} strokeWidth="2" />}
    </g>
  );
}

/** Two crossed planks nailed over a window or door. */
export function Boards({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const cx = x + w / 2;
  return (
    <g>
      <rect
        x={x - 4}
        y={y + h * 0.22}
        width={w + 8}
        height="6"
        rx="1"
        fill="#b5a892"
        transform={`rotate(-13 ${cx} ${y + h * 0.3})`}
      />
      <rect
        x={x - 4}
        y={y + h * 0.6}
        width={w + 8}
        height="6"
        rx="1"
        fill="#a99c86"
        transform={`rotate(10 ${cx} ${y + h * 0.66})`}
      />
      {[
        [x + 1, y + h * 0.34],
        [x + w - 1, y + h * 0.2],
        [x + 1, y + h * 0.6],
        [x + w - 1, y + h * 0.75],
      ].map(([nx, ny]) => (
        <circle key={`${nx}-${ny}`} cx={nx} cy={ny} r="1.1" fill={BROWN} opacity="0.5" />
      ))}
    </g>
  );
}

/** Rain streaks and peeling flecks for run-down walls. */
export function Grime({ streaks, flecks = [] }: { streaks: string; flecks?: [number, number][] }) {
  return (
    <g>
      <path d={streaks} stroke={GRAY} strokeWidth="2" strokeLinecap="round" opacity="0.26" />
      {flecks.map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y}c3 1 5 4 4 7-3 0-5-3-4-7z`}
          fill={GRAY_LIGHT}
          opacity="0.8"
        />
      ))}
    </g>
  );
}

export function GlowSpot({ cx, cy, r, glow }: { cx: number; cy: number; r: number; glow: string }) {
  return <circle cx={cx} cy={cy} r={r} fill={`url(#${glow})`} />;
}

/** A brass wall lantern hung from a bracket at (`x`, `y`). */
export function Lantern({
  x,
  y,
  lit,
  glow,
  s = 1,
}: {
  x: number;
  y: number;
  lit: boolean;
  glow?: string;
  s?: number;
}) {
  const metal = lit ? BRASS : GRAY;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit && glow && <circle cx="0" cy="8" r="24" fill={`url(#${glow})`} />}
      <path d="M-5 0h5v-3" stroke={metal} strokeWidth="1.6" fill="none" />
      <path d="M-5 1h10l-2-4h-6z" fill={metal} />
      <rect x="-4" y="1" width="8" height="11" rx="1" fill={lit ? GLOW_SOFT : "#7d786e"} />
      {lit && <ellipse cx="0" cy="6.6" rx="2.2" ry="3" fill={GLOW_DEEP} />}
      <path d="M0 1v11" stroke={metal} strokeWidth="0.9" opacity="0.8" />
      <rect x="-5" y="12" width="10" height="2.4" rx="1.2" fill={metal} />
      {lit && (
        <path d="M-2.5 3v6" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      )}
    </g>
  );
}

/** A gooseneck barn light: arm from the wall at (`x`, `y`), shade pointing down. */
export function GooseneckLight({
  x,
  y,
  lit,
  glow,
  flip,
  color = SAGE_DARK,
}: {
  x: number;
  y: number;
  lit: boolean;
  glow?: string;
  flip?: boolean;
  color?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      {lit && glow && <ellipse cx="11" cy="14" rx="16" ry="18" fill={`url(#${glow})`} />}
      <rect x="-1.5" y="-3" width="3" height="6" rx="1" fill={lit ? color : GRAY} />
      <path
        d="M0 0c6 0 10-3 11 2"
        stroke={lit ? color : GRAY}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M5 2h12l-3-3h-6z" fill={lit ? color : GRAY} />
      <path d="M5 2a6 3 0 0 0 12 0z" fill={lit ? GLOW_SOFT : "#7d786e"} />
      {lit && <ellipse cx="11" cy="3" rx="3" ry="1.2" fill={GLOW_DEEP} />}
    </g>
  );
}

/** A schoolhouse pendant on a cord dropping `len` from the ceiling at (`x`, `y`). */
export function Pendant({
  x,
  y,
  len,
  lit,
  shade = CREAM_LIGHT,
}: {
  x: number;
  y: number;
  len: number;
  lit: boolean;
  shade?: string;
}) {
  return (
    <g>
      {lit && <circle cx={x} cy={y + len + 3} r="7" fill={GLOW_DEEP} opacity="0.45" />}
      <path d={`M${x} ${y}v${len}`} stroke={BROWN} strokeWidth="0.8" opacity="0.7" />
      <path d={`M${x - 4} ${y + len + 3}h8l-1.6-4h-4.8z`} fill={lit ? shade : GRAY} />
      <circle cx={x} cy={y + len + 3.6} r="1.8" fill={lit ? GLOW_SOFT : "#7d786e"} />
    </g>
  );
}

/** A chrome gooseneck faucet with a falling drop, over a basin of width `w`. */
export function Sink({ x, y, w = 14 }: { x: number; y: number; w?: number }) {
  return (
    <g>
      <path
        d={`M${x - 1} ${y}v-6c0-3 5-3 5 0v1.4`}
        stroke={WATER}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={x - 3} cy={y - 1} r="1.1" fill={WATER} />
      <path d={`M${x + 4} ${y - 2.6}c-0.8 1.4-0.8 2.2 0 2.8 0.8-0.6 0.8-1.4 0-2.8z`} fill={AQUA} />
      <path d={`M${x - w / 2} ${y}h${w}l-2 4h-${w - 4}z`} fill={WATER_SOFT} />
      <path d={`M${x - w / 2 + 1} ${y + 0.8}h${w - 2}`} stroke={AQUA} strokeWidth="0.9" />
    </g>
  );
}

/** Exterior teal supply pipe with a brass shutoff. `d` is the run. */
export function WaterPipe({ d, valve }: { d: string; valve?: [number, number] }) {
  return (
    <g>
      <path d={d} stroke={WATER} strokeWidth="2.6" fill="none" strokeLinejoin="round" />
      <path d={d} stroke={AQUA} strokeWidth="0.7" fill="none" opacity="0.6" />
      {valve && (
        <g>
          <circle cx={valve[0]} cy={valve[1]} r="2.6" fill={WATER_SOFT} />
          <path
            d={`M${valve[0] - 2} ${valve[1]}h4`}
            stroke={BRASS}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
}

/** A ceiling smoke detector, seen through a window: brick-red dome, brass center, tiny LED. */
export function SmokeAlarm({ x, y, r = 4 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <path d={`M${x - r} ${y}a${r} ${r * 0.7} 0 0 0 ${r * 2} 0z`} fill={BRICK} />
      <rect x={x - r - 1} y={y - 1} width={r * 2 + 2} height="1.6" rx="0.8" fill={BRICK_DARK} />
      <circle cx={x} cy={y + r * 0.32} r={r * 0.3} fill={BRASS} />
      <circle cx={x + r * 0.6} cy={y + r * 0.24} r="0.6" fill={GLOW_SOFT} />
      <path
        d={`M${x - r * 0.7} ${y + r * 0.2}a${r * 0.7} ${r * 0.4} 0 0 0 ${r * 0.4} ${r * 0.4}`}
        stroke={CREAM_LIGHT}
        strokeWidth="0.6"
        fill="none"
        opacity="0.6"
      />
    </g>
  );
}

/** A rate-of-rise heat detector: brass ring, red finned cap. */
export function HeatDetector({ x, y, r = 4 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <rect x={x - r - 1.4} y={y - 1} width={r * 2 + 2.8} height="2" rx="1" fill={BRASS} />
      <path d={`M${x - r} ${y + 1}h${r * 2}l-${r * 0.4} ${r * 0.9}h-${r * 1.2}z`} fill={BRICK} />
      <path
        d={`M${x - r * 0.5} ${y + 1.4}v${r * 0.6}M${x} ${y + 1.4}v${r * 0.7}M${x + r * 0.5} ${y + 1.4}v${r * 0.6}`}
        stroke={BRICK_DARK}
        strokeWidth="0.7"
      />
      <circle cx={x} cy={y + r + 1.2} r={r * 0.28} fill={BRASS_LIGHT} />
    </g>
  );
}

/** A wall-mounted fire alarm bell on a brass bracket. */
export function AlarmBell({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4.1" y="-11.6" width="8.2" height="4" rx="1.4" fill={BRASS} />
      <circle cx="0.5" cy="0.6" r="7.4" fill={BRICK_DARK} />
      <circle cx="0" cy="0" r="6.4" fill={BRICK} />
      <circle cx="0" cy="0" r="3.6" fill="none" stroke={CORAL} strokeWidth="0.9" opacity="0.5" />
      <path
        d="M-4.6 -3a5.4 5.4 0 0 1 3.6-3"
        stroke={CORAL}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="0" cy="0" r="1.8" fill={BRASS} />
      <path d="M0 0l4 4" stroke={BROWN} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="4.6" cy="4.6" r="1.4" fill={BROWN} />
    </g>
  );
}

/** A red pull station with a brass handle. */
export function PullStation({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 3.4} y={y - 5} width="6.8" height="9" rx="1.2" fill={BRICK} />
      <rect x={x - 3.4} y={y + 2} width="6.8" height="2" fill={BRICK_DARK} />
      <rect x={x - 2} y={y - 2.6} width="4" height="2.2" rx="0.6" fill={BRASS} />
      <path d={`M${x - 2.4} ${y - 4}h3`} stroke={CREAM_LIGHT} strokeWidth="0.6" opacity="0.6" />
    </g>
  );
}

/** Concentric sound arcs from a speaker at (`x`, `y`); `dir` is -1 (left) or 1 (right). */
export function SoundWaves({
  x,
  y,
  dir = 1,
  s = 1,
}: {
  x: number;
  y: number;
  dir?: 1 | -1;
  s?: number;
}) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}
      d="M0 -3a4 4 0 0 1 0 6M3 -5.6a7 7 0 0 1 0 11.2"
      stroke={PA_DARK}
      strokeWidth="1.1"
      strokeLinecap="round"
      fill="none"
      opacity="0.7"
    />
  );
}

/** A 1950s paging horn on a wall bracket, its bell facing `dir`. */
export function SpeakerHorn({
  x,
  y,
  dir = 1,
  s = 1,
}: {
  x: number;
  y: number;
  dir?: 1 | -1;
  s?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      <path d="M-4 -6v10" stroke={PA_DARK} strokeWidth="1.6" />
      <path d="M-4 0h3" stroke={PA_DARK} strokeWidth="1.6" />
      <rect x="-1.4" y="-2.6" width="4" height="5.2" rx="1" fill={PA_DARK} />
      <path d="M2.6 -1.6L11 -6v12L2.6 1.6z" fill={PA} />
      <ellipse cx="11" cy="0" rx="1.8" ry="6" fill={PA_DARK} />
      <ellipse cx="11" cy="0" rx="0.8" ry="3.6" fill={PA} opacity="0.6" />
      <path d="M4 -1.8L10 -4.6" stroke="white" strokeWidth="0.8" opacity="0.5" />
      <SoundWaves x={14} y={0} />
    </g>
  );
}

/** A wall intercom station: grille, a brass talk button and a call lamp. */
export function Intercom({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="-7" width="10" height="14" rx="2" fill={PA} />
      <rect x="-5" y="4" width="10" height="3" rx="1" fill={PA_DARK} opacity="0.5" />
      <rect x="-3.4" y="-5.4" width="6.8" height="5" rx="1" fill={PA_DARK} />
      <path d="M-2.4 -4.2h4.8M-2.4 -2.8h4.8M-2.4 -1.4h4.8" stroke={PA} strokeWidth="0.5" />
      <circle cx="-1.4" cy="2" r="1.3" fill={BRASS} />
      <circle cx="2" cy="2" r="0.9" fill={GOLD} />
      <path d="M-4 -6.2h5" stroke="white" strokeWidth="0.6" opacity="0.6" />
    </g>
  );
}

/** A round ceiling or wall speaker grille, as seen through a window. */
export function WallSpeaker({ x, y, r = 4.6 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 1} fill={PA_DARK} />
      <circle cx={x} cy={y} r={r} fill={PA} />
      <path
        d={`M${x - r * 0.6} ${y - r * 0.4}h${r * 1.2}M${x - r * 0.75} ${y}h${r * 1.5}M${x - r * 0.6} ${y + r * 0.4}h${r * 1.2}`}
        stroke={PA_DARK}
        strokeWidth="0.7"
      />
      <circle cx={x} cy={y} r={r * 0.25} fill={BRASS} />
    </g>
  );
}

export interface NeonProps {
  x: number;
  y: number;
  text: string;
  size: number;
  /** Extra advance after each letter; the word stays centered on `x`. */
  spacing?: number;
  lit: boolean;
  neon?: string;
  tube?: string;
  core?: string;
  font?: string;
  vertical?: boolean;
}

/**
 * Neon tube lettering. Lit: a blurred halo, the colored tube and a pale core. Dark: dusty gray
 * tubing with a couple of letters burned out.
 */
export function NeonWord({
  x,
  y,
  text,
  size,
  spacing = 0,
  lit,
  neon,
  tube = NEON_PINK,
  core = NEON_PINK_SOFT,
  font = "Fraunces, Georgia, serif",
}: NeonProps) {
  const common = {
    x: x + spacing / 2,
    y,
    textAnchor: "middle" as const,
    fontSize: size,
    fontWeight: 800,
    letterSpacing: spacing || undefined,
    fontFamily: font,
  };
  if (!lit) {
    return (
      <text {...common} fill="none" stroke={GRAY} strokeWidth="1.3" opacity="0.75">
        {text}
      </text>
    );
  }
  return (
    <g>
      {neon && (
        <text {...common} fill={tube} stroke={tube} strokeWidth="3" filter={`url(#${neon})`}>
          {text}
        </text>
      )}
      <text {...common} fill="none" stroke={tube} strokeWidth="1.8">
        {text}
      </text>
      <text {...common} fill="none" stroke={core} strokeWidth="0.7">
        {text}
      </text>
    </g>
  );
}

/**
 * A scalloped storefront awning from (`x`, `y`) across `w`, dropping `h` and leaning out by
 * `lean` at the valance. Worn: faded, a torn stripe and missing scallops.
 */
export function StripedAwning({
  x,
  y,
  w,
  h,
  stripes,
  a,
  b,
  lean = 6,
  worn,
  frame = CREAM,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  stripes: number;
  a: string;
  b: string;
  lean?: number;
  worn?: boolean;
  frame?: string;
}) {
  const sw = (w + lean * 2) / stripes;
  const bx = x - lean;
  const colorA = worn ? weathered(a, 0.72) : a;
  const colorB = worn ? weathered(b, 0.6) : b;
  const tear = Math.floor(stripes * 0.62);
  return (
    <g>
      <path d={`M${x} ${y}h${w}l${lean} ${h}h-${w + lean * 2}z`} fill={colorB} />
      {Array.from({ length: stripes }, (_, i) => {
        if (i % 2) return null;
        const top0 = x + (i * w) / stripes;
        const top1 = x + ((i + 1) * w) / stripes;
        const bot0 = bx + i * sw;
        const bot1 = bx + (i + 1) * sw;
        return <path key={i} d={`M${top0} ${y}H${top1}L${bot1} ${y + h}H${bot0}z`} fill={colorA} />;
      })}
      <path
        d={`M${x} ${y}h${w}l${lean} ${h}h-${w + lean * 2}z`}
        fill={BROWN}
        opacity={worn ? 0.14 : 0.06}
      />
      <path
        d={`M${x + 2} ${y + 1.4}h${w - 4}`}
        stroke="white"
        strokeWidth="1"
        strokeLinecap="round"
        opacity={worn ? 0.2 : 0.45}
      />
      {Array.from({ length: stripes }, (_, i) => {
        if (worn && (i === tear || i === tear + 1 || i === 2)) return null;
        const cx = bx + (i + 0.5) * sw;
        return (
          <path
            key={`s${i}`}
            d={`M${cx - sw / 2} ${y + h}h${sw}v1.6a${sw / 2} ${sw / 2.2} 0 0 1 -${sw} 0z`}
            fill={i % 2 ? colorB : colorA}
          />
        );
      })}
      <rect x={bx} y={y + h - 1} width={w + lean * 2} height="2" fill={BROWN} opacity="0.14" />
      <rect x={x - 2} y={y - 2.4} width={w + 4} height="3.4" rx="1.4" fill={frame} />
      {worn && (
        <>
          <path
            d={`M${bx + tear * sw + 2} ${y + h * 0.3}l${sw * 0.6} ${h * 0.5}-${sw * 0.3} ${h * 0.5}-${sw * 0.7}-${h * 0.2}z`}
            fill={BROWN}
            opacity="0.4"
          />
          <path
            d={`M${bx + (tear + 1) * sw} ${y + h}l-2 9-3-2 1 5`}
            stroke={colorB}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M${x + w * 0.2} ${y + h * 0.4}c4 2 7 1 10 4M${x + w * 0.7} ${y + h * 0.2}c3 3 6 3 8 6`}
            stroke={GRAY}
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </>
      )}
    </g>
  );
}

/** A wooden produce crate with `fruit` piled on top. */
export function Crate({
  x,
  y,
  w = 22,
  fruit,
  worn,
}: {
  x: number;
  y: number;
  w?: number;
  fruit?: string[];
  worn?: boolean;
}) {
  const wood = worn ? "#b3a690" : "#c79a68";
  const dark = worn ? "#9a8e79" : "#a37848";
  return (
    <g>
      <ellipse cx={x + w / 2} cy={y + 0.6} rx={w * 0.6} ry="1.8" fill={SHADOW} />
      {fruit?.map((color, i) => {
        const per = Math.max(1, Math.round(w / 6.4));
        const row = Math.floor(i / per);
        const col = i % per;
        return (
          <g key={i}>
            <circle
              cx={x + 3.4 + col * ((w - 6.8) / Math.max(1, per - 1)) + row * 2.6}
              cy={y - 12.6 - row * 3.6}
              r="3.2"
              fill={color}
            />
            <circle
              cx={x + 2.6 + col * ((w - 6.8) / Math.max(1, per - 1)) + row * 2.6}
              cy={y - 13.6 - row * 3.6}
              r="0.9"
              fill="white"
              opacity="0.45"
            />
          </g>
        );
      })}
      <rect x={x} y={y - 11} width={w} height="11" rx="1" fill={wood} />
      <path d={`M${x} ${y - 7}h${w}M${x} ${y - 3.4}h${w}`} stroke={dark} strokeWidth="1" />
      <path
        d={`M${x + 1.6} ${y - 11}v11M${x + w - 1.6} ${y - 11}v11`}
        stroke={dark}
        strokeWidth="1.6"
      />
      {worn && (
        <path
          d={`M${x + w * 0.3} ${y - 11}l3 5-2 3 3 3`}
          stroke={BROWN}
          strokeWidth="0.9"
          fill="none"
          opacity="0.5"
        />
      )}
    </g>
  );
}
