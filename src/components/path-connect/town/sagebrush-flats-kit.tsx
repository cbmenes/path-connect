import type { ReactNode, SVGProps } from "react";
import type { BuildingIds } from "./building";
import {
  BROWN,
  CHROME,
  CREAM,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  mix,
  SHADOW,
  TIRE,
  WOOD,
  WOOD_DARK,
} from "./palette";
import { aged } from "./riverton";
import {
  CABIN_YELLOW,
  CACTUS,
  CACTUS_DARK,
  CACTUS_LIGHT,
  DESERT_SAND,
  DESERT_SAND_DARK,
  DESERT_SAND_LIGHT,
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  DUSK_PINK,
  DUSK_PINK_DARK,
  MESA,
  MESA_DARK,
  SAGEBRUSH,
  SAGEBRUSH_DARK,
  SAGEBRUSH_LIGHT,
  STUCCO,
  STUCCO_SHADE,
} from "./sagebrush-flats";

/**
 * Shared Sagebrush Flats pieces: the desert ground plot for building art, saguaros, prickly
 * pear, sagebrush and tumbleweeds, Googie neon stars, the giant cactus-and-arrow roadside pylon,
 * highway lamps and telephone poles, late-1950s finned cars (side, rear and front views), a
 * Trailways coach, and softer background pieces (water tower, adobe houses, a service station).
 * Every piece is placed in the caller's coordinates by its ground point.
 */

export { SANS, SERIF } from "./bluebird-lake-kit";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const DRY_CACTUS = "#a9a27a";
const DRY_CACTUS_DARK = "#8a845f";
const DRY_BRUSH = "#b5aa88";
const DRY_BRUSH_DARK = "#978d6c";
const TWIG = "#8f7a5e";
const STEEL = "#5d6670";
const RUST = "#8a5a3a";
const HOLE = "#5b4535";
const GLASS = "#bcd6d6";
const GLASS_DIM = "#8c968d";
const TAIL = "#d2483c";
const HAZE = "#efe0cf";

/** Neon tube colors for the town's signs: tube, pale core and halo. */
export const NEON_TURQUOISE = { tube: "#5fe0d6", core: "#e2fffb" } as const;
export const NEON_ROSE = { tube: "#ff7a6a", core: "#ffe3dc" } as const;
export const NEON_CACTUS = { tube: "#8fea6a", core: "#efffe0" } as const;

/** Mesa red, turquoise, dusk pink and cabin yellow: the restored town's bunting colors. */
export const SAGEBRUSH_FESTIVE = [MESA, DESERT_TURQUOISE, DUSK_PINK, CABIN_YELLOW] as const;

/**
 * The svg shell for Sagebrush Flats building art: the shared `0 0 320 280` contract (glow and
 * neon defs, soft ground shadow) on a raked desert-gravel plot instead of a lawn.
 */
export function DesertBuildingSvg({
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
      <ellipse cx="160" cy="252" rx="154" ry="24" fill={DESERT_SAND} />
      <path
        d="M30 236c40-8 220-8 262 0"
        stroke={DESERT_SAND_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M22 262h3M48 268h2M92 271h3M214 270h2M262 266h3M290 260h2M120 266h2M180 272h3"
        stroke={DESERT_SAND_DARK}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      {children}
    </svg>
  );
}

/**
 * A saguaro rooted at (`x`, `y`), about 56 tall at `s` 1: a ribbed column with upturned arms.
 * `wither` yellows it, droops an arm and pocks it with woodpecker holes; `bloom` crowns the
 * tips with cream blossoms.
 */
export function Saguaro({
  x,
  y,
  s = 1,
  arms = "both",
  wither = 0,
  bloom,
  soft,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  arms?: "both" | "left" | "right" | "none";
  wither?: number;
  bloom?: boolean;
  soft?: boolean;
  flip?: boolean;
}) {
  const w = clamp01(wither);
  const body = w ? mix(CACTUS, DRY_CACTUS, w) : CACTUS;
  const dark = w ? mix(CACTUS_DARK, DRY_CACTUS_DARK, w) : CACTUS_DARK;
  const light = w ? mix(CACTUS_LIGHT, "#c9c29c", w) : CACTUS_LIGHT;
  const droop = w > 0.5;
  const right = arms === "both" || arms === "right";
  const left = arms === "both" || arms === "left";
  const rightArm = "M3 -22h7q4.4 0 4.4 -4.4V-38";
  const leftArm = droop ? "M-3 -31h-6q-4.4 0 -4.4 4.4v8" : "M-3 -31h-6q-4.4 0 -4.4 -4.4V-44";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={soft ? 0.72 : 1}>
      <ellipse cx="0" cy="0.4" rx="10" ry="2.2" fill={SHADOW} />
      {right && (
        <g>
          <path d={rightArm} stroke={body} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path
            d="M3 -23.6h6.6q2.6 0 2.6 -2.6V-38"
            stroke={light}
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M14.4 -27v-10.6"
            stroke={dark}
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      )}
      {left && (
        <g>
          <path d={leftArm} stroke={body} strokeWidth="6.4" strokeLinecap="round" fill="none" />
          <path
            d={droop ? "M-13.4 -26v7" : "M-13.4 -36v-7.6"}
            stroke={dark}
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      )}
      <path d="M0 -5V-51" stroke={body} strokeWidth="10" strokeLinecap="round" />
      <path
        d="M-2.6 -6V-50M0 -5V-53M2.6 -6V-50"
        stroke={dark}
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M-3.4 -9V-48"
        stroke={light}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
      {w > 0.3 && (
        <g opacity={r2(w)}>
          <ellipse cx="1.6" cy="-36" rx="1.2" ry="1.6" fill={HOLE} />
          <ellipse cx="-1.4" cy="-18" rx="1" ry="1.3" fill={HOLE} />
          <path d="M-4.6 -12l2 -3M3.4 -44l1.6 3" stroke={HOLE} strokeWidth="0.6" />
        </g>
      )}
      {bloom && (
        <g>
          {[
            [0, -55.6],
            ...(right ? [[14.4, -41.6]] : []),
            ...(left && !droop ? [[-13.4, -47.6]] : []),
          ].map(([bx, by]) => (
            <g key={`${bx}`}>
              <circle cx={bx! - 1.6} cy={by} r="1.5" fill={CREAM_LIGHT} />
              <circle cx={bx! + 1.6} cy={by} r="1.5" fill={CREAM_LIGHT} />
              <circle cx={bx} cy={by! - 1} r="1.5" fill={CREAM_LIGHT} />
              <circle cx={bx} cy={by! - 0.2} r="0.8" fill={GOLD} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

/** A prickly-pear clump rooted at (`x`, `y`): paddle pads with spine dots, or shriveled and dry. */
export function PricklyPear({
  x,
  y,
  s = 1,
  dry,
  bloom,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  dry?: boolean;
  bloom?: boolean;
  flip?: boolean;
}) {
  const pad = dry ? DRY_CACTUS : CACTUS;
  const padDark = dry ? DRY_CACTUS_DARK : CACTUS_DARK;
  const pads: [cx: number, cy: number, rx: number, ry: number, rot: number][] = dry
    ? [
        [0, -5.4, 4.6, 6, 0],
        [-6, -10, 3.6, 5, -40],
        [7, -3, 3.4, 4.6, 70],
      ]
    : [
        [0, -6, 4.6, 6.4, 0],
        [-6.2, -13, 4, 5.4, -28],
        [6.4, -14, 4, 5.6, 24],
        [0.6, -20.6, 3.4, 4.6, 6],
      ];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0.4" rx="9" ry="1.8" fill={SHADOW} />
      {pads.map(([cx, cy, rx, ry, rot], i) => (
        <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={i % 2 ? padDark : pad} />
          <ellipse
            cx={cx - rx * 0.3}
            cy={cy - ry * 0.2}
            rx={rx * 0.45}
            ry={ry * 0.6}
            fill={dry ? "#bdb68e" : CACTUS_LIGHT}
            opacity="0.45"
          />
          {dry && (
            <path
              d={`M${cx - rx * 0.5} ${cy - ry * 0.3}q${rx * 0.5} ${ry * 0.3} ${rx} 0M${cx - rx * 0.4} ${cy + ry * 0.3}q${rx * 0.4} -${ry * 0.2} ${rx * 0.8} 0`}
              stroke={DRY_CACTUS_DARK}
              strokeWidth="0.5"
              fill="none"
            />
          )}
          {!dry &&
            [
              [-0.4, -0.4],
              [0.4, 0],
              [-0.1, 0.45],
            ].map(([fx, fy]) => (
              <circle
                key={`${fx}${fy}`}
                cx={r2(cx + rx * fx!)}
                cy={r2(cy + ry * fy!)}
                r="0.45"
                fill={CREAM_LIGHT}
                opacity="0.8"
              />
            ))}
        </g>
      ))}
      {bloom &&
        [
          [-8.6, -17.6],
          [9, -18.6],
          [2.4, -25],
        ].map(([bx, by], i) =>
          i === 1 ? (
            <ellipse key={i} cx={bx} cy={by} rx="1.3" ry="1.8" fill="#c2456a" />
          ) : (
            <g key={i}>
              <circle cx={bx} cy={by} r="1.9" fill="#f3d36b" />
              <circle cx={bx} cy={by} r="0.7" fill="#d98a3a" />
            </g>
          ),
        )}
    </g>
  );
}

/** A mound of big sagebrush at (`x`, `y`): silvery gray-green puffs on woody stems. */
export function Sagebrush({
  x,
  y,
  s = 1,
  dry,
  flip,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  dry?: boolean;
  flip?: boolean;
  soft?: boolean;
}) {
  const main = dry ? DRY_BRUSH : SAGEBRUSH;
  const dark = dry ? DRY_BRUSH_DARK : SAGEBRUSH_DARK;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={soft ? 0.7 : 1}>
      <ellipse cx="0" cy="0.4" rx="10" ry="2" fill={SHADOW} />
      <path d="M-3 0l-2 -5M0 0v-6M3 0l2 -5" stroke={TWIG} strokeWidth="1" strokeLinecap="round" />
      {dry ? (
        <g>
          <path
            d="M-6 -5l-3 -4M-3 -6l-1 -5M2 -6l2 -5M5 -5l4 -3M0 -6l0 -3"
            stroke={TWIG}
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          <circle cx="-6" cy="-7" r="3" fill={dark} />
          <circle cx="4" cy="-8" r="3.4" fill={main} />
          <circle cx="-1" cy="-10" r="2.4" fill={main} opacity="0.8" />
        </g>
      ) : (
        <g>
          <circle cx="-6" cy="-6.4" r="4.2" fill={dark} />
          <circle cx="5.6" cy="-6.6" r="4.4" fill={dark} />
          <circle cx="-2.4" cy="-9.6" r="4.6" fill={main} />
          <circle cx="3.6" cy="-10.4" r="4" fill={main} />
          <circle cx="0" cy="-6" r="4" fill={main} />
          <path
            d="M-5 -11.6q2-2 4-1.6M2 -12.6q2-1 3.6 0.4M-7.6 -7.6q1-1.4 2.6-1.4"
            stroke={SAGEBRUSH_LIGHT}
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />
        </g>
      )}
    </g>
  );
}

/** A dry tumbleweed resting at (`x`, `y`), about 12 across at `s` 1. */
export function Tumbleweed({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="6.4" ry="1.4" fill={SHADOW} />
      <circle cx="0" cy="-5.6" r="5.6" fill="#c9b48c" opacity="0.35" />
      <path
        d="M-5 -4c2-4 7-5 10-1M-4.6 -8c3 2 7 2 9.4-1M-3 -1c-1-4 1-8 5-9M3 -1c1-3 0-7-3-9M-5.4 -6c4 1 8 4 9 6M5.2 -7c-3 0-7 2-9 6"
        stroke="#a88d62"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/** A bunch of dry desert grass at (`x`, `y`). */
export function DesertGrass({
  x,
  y,
  s = 1,
  flip,
  green,
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  green?: boolean;
}) {
  const a = green ? "#b8b47a" : "#cdb88a";
  const b = green ? "#99985e" : "#ad9668";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-5 0c-1-4-3-7-5-8 3 1 5 4 6 8zM5 0c1-5 3-7 5-9-1 3-3 6-4 9z" fill={b} />
      <path d="M-2 0c-1-5 0-9 1-11 1 3 1 7 1 11zM1.6 0c0-4 1-7 3-10 0 3-1 7-2 10z" fill={a} />
      <path d="M-1 -10l-1.6-4M3.4 -9l1.4-4" stroke={b} strokeWidth="0.6" strokeLinecap="round" />
    </g>
  );
}

/**
 * A Googie four-point neon star centered on (`x`, `y`) with radius `r`. Lit: a halo, the tube
 * and a hot core; dark: a dusty, empty tube outline.
 */
export function NeonStar({
  x,
  y,
  r,
  lit,
  neon,
  tube = NEON_TURQUOISE.tube,
  core = NEON_TURQUOISE.core,
  broken,
}: {
  x: number;
  y: number;
  r: number;
  lit?: boolean;
  neon?: string;
  tube?: string;
  core?: string;
  broken?: boolean;
}) {
  const k = r * 0.24;
  const d = `M${x} ${r2(y - r)}L${r2(x + k)} ${r2(y - k)}L${r2(x + r)} ${y}L${r2(x + k)} ${r2(y + k)}L${x} ${r2(y + r)}L${r2(x - k)} ${r2(y + k)}L${r2(x - r)} ${y}L${r2(x - k)} ${r2(y - k)}Z`;
  if (!lit) {
    return (
      <path
        d={d}
        fill="none"
        stroke={GRAY}
        strokeWidth="0.9"
        strokeDasharray={broken ? `${r2(r * 0.7)} ${r2(r * 0.5)}` : undefined}
        opacity="0.75"
      />
    );
  }
  return (
    <g>
      {neon && <path d={d} fill={tube} stroke={tube} strokeWidth="2.4" filter={`url(#${neon})`} />}
      <path d={d} fill={core} stroke={tube} strokeWidth="1" strokeLinejoin="round" />
    </g>
  );
}

/** An atomic-age starburst: eight spokes tipped with balls, centered on (`x`, `y`). */
export function Starburst({
  x,
  y,
  r,
  color,
  lit,
}: {
  x: number;
  y: number;
  r: number;
  color: string;
  lit?: boolean;
}) {
  const spokes = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    const len = i % 2 ? r * 0.62 : r;
    return [r2(x + Math.cos(a) * len), r2(y + Math.sin(a) * len)] as const;
  });
  return (
    <g>
      <path
        d={spokes.map(([sx, sy]) => `M${x} ${y}L${sx} ${sy}`).join("")}
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {spokes.map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 2 ? 0.8 : 1.2} fill={lit ? GLOW_SOFT : color} />
      ))}
      <circle cx={x} cy={y} r={r * 0.18} fill={color} />
    </g>
  );
}

/**
 * The town landmark: a giant roadside neon pylon, ground at (`x`, `y`), about 150 tall at `s` 1.
 * A turquoise steel mast carries a sheet-metal saguaro outlined in green neon, crossed by a big
 * MOTEL arrow pointing `dir` with a chaser-bulb border, and Googie stars. `wear` rusts it, kills
 * the tubes, empties the bulb sockets and lets the arrow hang from one bracket.
 */
export function CactusPylon({
  x,
  y,
  s = 1,
  dir = 1,
  wear = 0,
  lit,
  neon,
  glow,
}: {
  x: number;
  y: number;
  s?: number;
  dir?: 1 | -1;
  wear?: number;
  lit?: boolean;
  neon?: string;
  glow?: string;
}) {
  const t = clamp01(wear);
  const on = lit && t < 0.2;
  const mast = aged(DESERT_TURQUOISE, t);
  const mastDark = aged(DESERT_TURQUOISE_DARK, t);
  const panel = aged(CACTUS, t);
  const panelDark = aged(CACTUS_DARK, t);
  const arrowFill = aged(DUSK_PINK, t);
  const arrowRim = aged(CREAM_LIGHT, t);
  const hang = t > 0.45;
  const tip = 44 * dir;
  const tail = -30 * dir;
  const arrowD = `M${tail} -94H${r2(tip - 12 * dir)}V-100L${tip} -86L${r2(tip - 12 * dir)} -72V-78H${tail}L${r2(tail + 6 * dir)} -86Z`;
  const cactusD =
    "M-6 -104V-150a6 6 0 0 1 12 0V-128h6v-10a5 5 0 0 1 10 0v12c0 5-3 8-8 8h-8v14zM-6 -124h-6c-5 0-8-3-8-8v-8a5 5 0 0 1 10 0v6h4z";
  const mid = r2((tip - 12 * dir + tail) / 2);
  const bulbs = Array.from({ length: 13 }, (_, i) => r2(tail + ((tip - 12 * dir - tail) * i) / 12));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.6" rx="16" ry="3" fill={SHADOW} />
      <path d="M-11 0l2-8h18l2 8z" fill={aged(STUCCO_SHADE, t)} />
      <path d="M-9 -8h18" stroke={aged(STUCCO, t)} strokeWidth="1.2" />
      <g transform={t > 0.6 ? "rotate(-2 0 0)" : undefined}>
        <rect x="-3.4" y="-104" width="6.8" height="96" fill={mast} />
        <rect x="-3.4" y="-104" width="2" height="96" fill={aged(DESERT_TURQUOISE_LIGHT, t)} />
        <path d="M-3.4 -30h6.8M-3.4 -56h6.8M-3.4 -82h6.8" stroke={mastDark} strokeWidth="1.2" />
        {t > 0.3 && (
          <path d="M-2 -40v14M1 -70v10" stroke={RUST} strokeWidth="1.4" opacity={r2(0.7 * t)} />
        )}
        <path d="M-12 -104h24" stroke={mastDark} strokeWidth="1.6" />

        {on && glow && <circle cx="0" cy="-128" r="34" fill={`url(#${glow})`} opacity="0.8" />}
        <path d={cactusD} fill={panel} />
        <path
          d="M-2 -106V-148M8 -126v-8M-14 -128v-6"
          stroke={panelDark}
          strokeWidth="1"
          opacity="0.6"
        />
        {t > 0.3 && (
          <path d="M-4 -140h5v5h-5zM10 -132h4v4h-4z" fill={aged(STUCCO_SHADE, t)} opacity={r2(t)} />
        )}
        {on ? (
          <g>
            {neon && (
              <path
                d={cactusD}
                fill="none"
                stroke={NEON_CACTUS.tube}
                strokeWidth="3"
                filter={`url(#${neon})`}
              />
            )}
            <path d={cactusD} fill="none" stroke={NEON_CACTUS.tube} strokeWidth="1.4" />
            <path d={cactusD} fill="none" stroke={NEON_CACTUS.core} strokeWidth="0.5" />
          </g>
        ) : (
          <path
            d={cactusD}
            fill="none"
            stroke={GRAY}
            strokeWidth="0.9"
            strokeDasharray={t > 0.3 ? "14 6 30 8" : undefined}
            opacity="0.7"
          />
        )}

        <g transform={hang ? `rotate(${r2(-24 * dir * t)} ${tail} -86)` : undefined}>
          {on && glow && (
            <ellipse cx={r2((tip + tail) / 2)} cy="-86" rx="46" ry="20" fill={`url(#${glow})`} />
          )}
          <path
            d={arrowD}
            fill={arrowFill}
            stroke={arrowRim}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d={`M${r2(tail + 4 * dir)} -90H${r2(tip - 16 * dir)}`}
            stroke={aged(DUSK_PINK_DARK, t)}
            strokeWidth="0.8"
            opacity="0.5"
          />
          {bulbs.map((bx, i) => {
            const gone = t > 0.3 && i % 3 !== 0;
            return (
              <g key={i}>
                {!gone && (
                  <>
                    <circle cx={bx} cy="-96" r="1.1" fill={on ? GLOW_SOFT : GRAY_LIGHT} />
                    <circle cx={bx} cy="-76" r="1.1" fill={on ? GLOW_SOFT : GRAY_LIGHT} />
                  </>
                )}
                {gone && <circle cx={bx} cy="-96" r="0.6" fill={HOLE} opacity="0.6" />}
              </g>
            );
          })}
          {on && neon && (
            <text
              x={mid}
              y="-82"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              letterSpacing="1.6"
              fill={NEON_ROSE.tube}
              stroke={NEON_ROSE.tube}
              strokeWidth="2.6"
              filter={`url(#${neon})`}
              fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
            >
              MOTEL
            </text>
          )}
          <text
            x={mid}
            y="-82"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            letterSpacing="1.6"
            fill={on ? NEON_ROSE.core : aged(CREAM_LIGHT, t)}
            stroke={on ? NEON_ROSE.tube : undefined}
            strokeWidth={on ? 0.6 : undefined}
            opacity={r2(1 - 0.4 * t)}
            fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
          >
            {t > 0.45 ? (
              <>
                MO<tspan fillOpacity="0.15">T</tspan>EL
              </>
            ) : (
              "MOTEL"
            )}
          </text>
        </g>
        <NeonStar x={-20 * dir} y={-152} r={6} lit={on} neon={neon} broken={t > 0.3} />
        <NeonStar
          x={22 * dir}
          y={-142}
          r={4.4}
          lit={on}
          neon={neon}
          tube={NEON_ROSE.tube}
          core={NEON_ROSE.core}
          broken={t > 0.3}
        />
        <NeonStar x={14 * dir} y={-160} r={3.4} lit={on} neon={neon} broken={t > 0.3} />
      </g>
    </g>
  );
}

/**
 * A 1950s steel highway light on a curved mast arm, ground at (`x`, `y`), about 50 tall at `s` 1,
 * the head reaching toward `dir`. `lit` adds the warm head and a pool of light; `lean` tilts a
 * neglected pole.
 */
export function HighwayLamp({
  x,
  y,
  s = 1,
  dir = 1,
  lit,
  lean = 0,
  glow,
}: {
  x: number;
  y: number;
  s?: number;
  dir?: 1 | -1;
  lit?: boolean;
  lean?: number;
  glow?: string;
}) {
  const pole = lit ? "#6f7a80" : "#8d8a84";
  const hx = 14 * dir;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
      {lit && <ellipse cx={hx} cy="0" rx="16" ry="4.4" fill={GLOW} opacity="0.4" />}
      <ellipse cx="0" cy="0.4" rx="5" ry="1.4" fill={SHADOW} />
      {lit && glow && <circle cx={hx} cy="-44" r="16" fill={`url(#${glow})`} />}
      <path d="M-2.6 0h5.2l-0.8 -5h-3.6z" fill={pole} />
      <path d="M0 -4V-44" stroke={pole} strokeWidth="2" />
      <path
        d={`M0 -44q0 -4 ${r2(5 * dir)} -4H${r2(hx - 2 * dir)}`}
        stroke={pole}
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d={`M${r2(hx - 6 * dir)} -48h${r2(12 * dir)}q0 3 -3 4h${r2(-6 * dir)}q-3 -1 -3 -4z`}
        fill={pole}
      />
      <ellipse cx={hx} cy="-44.4" rx="3.4" ry="1.2" fill={lit ? GLOW_SOFT : "#7d786e"} />
      {lit && <ellipse cx={hx} cy="-44" rx="2" ry="0.8" fill={GLOW_DEEP} />}
    </g>
  );
}

/** A creosoted telephone pole with a crossarm and glass insulators, ground at (`x`, `y`). */
export function TelephonePole({
  x,
  y,
  s = 1,
  lean = 0,
  worn,
}: {
  x: number;
  y: number;
  s?: number;
  lean?: number;
  worn?: boolean;
}) {
  const wood = worn ? "#9a8a74" : "#7a5e44";
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
      <ellipse cx="0" cy="0.4" rx="4" ry="1.2" fill={SHADOW} />
      <path d="M0 0V-48" stroke={wood} strokeWidth="2.4" />
      <path d="M-0.6 -2V-46" stroke="white" strokeWidth="0.5" opacity="0.25" />
      <g transform={worn ? "rotate(-12 0 -42)" : undefined}>
        <path d="M-9 -42h18" stroke={wood} strokeWidth="1.8" />
        {[-7.4, -3, 3, 7.4].map((ix, i) =>
          worn && i === 2 ? null : (
            <rect
              key={ix}
              x={ix - 0.8}
              y="-45.6"
              width="1.6"
              height="2.6"
              rx="0.6"
              fill={worn ? GRAY_LIGHT : "#8fc9c2"}
            />
          ),
        )}
      </g>
      <path d="M-3 -36l3 -3 3 3" stroke={wood} strokeWidth="0.8" fill="none" />
    </g>
  );
}

/**
 * A late-1950s two-tone hardtop with tailfins, chrome side spear, fender skirts and
 * whitewalls, ground point (`x`, `y`), facing right, about 68 long at `scale` 1. `wear` fades it
 * to a sun-bleached wreck with a flat tire.
 */
export function FinnedSedan({
  x,
  y,
  scale = 1,
  flip,
  body = DESERT_TURQUOISE,
  bodyDark = DESERT_TURQUOISE_DARK,
  top = CREAM_LIGHT,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  body?: string;
  bodyDark?: string;
  top?: string;
  wear?: number;
}) {
  const t = clamp01(wear);
  const paint = aged(body, t);
  const paintDark = aged(bodyDark, t);
  const roof = aged(top, t);
  const glass = t > 0.5 ? GLASS_DIM : GLASS;
  const flat = t > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0.6" rx="34" ry="3.4" fill={SHADOW} />
      {[-19, 20].map((cx, i) => (
        <g key={cx}>
          <ellipse
            cx={cx}
            cy={flat && i === 1 ? -4.4 : -5}
            rx="5.4"
            ry={flat && i === 1 ? 4.6 : 5.4}
            fill={TIRE}
          />
          <circle
            cx={cx}
            cy={flat && i === 1 ? -4.6 : -5}
            r="3.4"
            fill={t > 0.5 ? GRAY_LIGHT : CREAM_LIGHT}
          />
          <circle cx={cx} cy={flat && i === 1 ? -4.6 : -5} r="1.9" fill={t > 0.5 ? GRAY : CHROME} />
        </g>
      ))}
      <path
        d="M-35 -6V-13L-33 -19.6L-26 -16H-9L-2 -23Q-0.4 -24.6 2 -24.6H15Q17 -24.6 18.6 -23.2L25 -16H30Q34.4 -16 35 -12V-6Z"
        fill={paint}
      />
      <path d="M-33.4 -14.4L-31.6 -18.6L-12 -13.4H-33.4Z" fill={roof} />
      <path d="M-9 -16L-2 -23Q-0.4 -24.6 2 -24.6H15Q17 -24.6 18.6 -23.2L25 -16Z" fill={roof} />
      <path
        d="M-5.4 -16.6L0 -22.4Q0.8 -23.2 1.8 -23.2H7.4V-16.6ZM9.2 -16.6V-23.2H14.6Q15.8 -23.2 16.6 -22.4L22 -16.6Z"
        fill={glass}
      />
      <path d="M1 -17l3 -5" stroke="white" strokeWidth="0.9" strokeLinecap="round" opacity="0.5" />
      <path d="M-26 -9.4c3-6 11-6 14 0" fill={paintDark} />
      <path
        d="M-27 -12H27"
        stroke={t > 0.5 ? GRAY_LIGHT : CHROME}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M-30 -15.4H-14"
        stroke="white"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.4"
      />
      <rect x="-35.6" y="-16.6" width="2.2" height="3" rx="0.8" fill={t > 0.5 ? GRAY : TAIL} />
      <circle cx="33.4" cy="-12.6" r="1.7" fill={t > 0.5 ? GRAY_LIGHT : GLOW_SOFT} />
      <rect x="29" y="-8" width="7.4" height="2.6" rx="1.2" fill={t > 0.5 ? GRAY : CHROME} />
      <rect x="-37" y="-8" width="7" height="2.6" rx="1.2" fill={t > 0.5 ? GRAY : CHROME} />
      {t > 0.3 && (
        <path
          d="M-20 -9h6M6 -14l4 3M24 -10h4"
          stroke={RUST}
          strokeWidth="1.2"
          opacity={r2(0.6 * t)}
        />
      )}
    </g>
  );
}

/**
 * A finned 1950s car seen from behind, driving away up the highway, ground center (`x`, `y`),
 * about 22 wide at `s` 1, with red taillights in the fins.
 */
export function CarRear({
  x,
  y,
  s = 1,
  body = MESA,
  top = CREAM_LIGHT,
  lit,
}: {
  x: number;
  y: number;
  s?: number;
  body?: string;
  top?: string;
  lit?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.2" rx="13" ry="1.8" fill={SHADOW} />
      <rect x="-9.6" y="-3" width="4" height="3" rx="0.8" fill={TIRE} />
      <rect x="5.6" y="-3" width="4" height="3" rx="0.8" fill={TIRE} />
      <path d="M-11 -2.4V-8.6Q-11 -10.4 -9 -10.4H9Q11 -10.4 11 -8.6V-2.4Z" fill={body} />
      <path d="M-11 -9L-10.4 -13.4L-8 -10.4ZM11 -9L10.4 -13.4L8 -10.4Z" fill={body} />
      <path d="M-7 -10.4L-5.4 -15.6H5.4L7 -10.4Z" fill={top} />
      <path d="M-5.6 -10.8L-4.6 -14.6H4.6L5.6 -10.8Z" fill={GLASS} />
      <path d="M-11.6 -3.4H11.6" stroke={CHROME} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="-2.4" y="-7.4" width="4.8" height="2.4" rx="0.4" fill={CREAM_SHADE} />
      {[-9.4, 9.4].map((tx) => (
        <g key={tx}>
          {lit && <circle cx={tx} cy="-8.6" r="3.4" fill={TAIL} opacity="0.3" />}
          <circle cx={tx} cy="-8.6" r="1.3" fill={TAIL} />
        </g>
      ))}
    </g>
  );
}

/** A 1950s car seen head-on coming down the highway, ground center (`x`, `y`), 22 wide at `s` 1. */
export function CarFront({
  x,
  y,
  s = 1,
  body = DESERT_TURQUOISE,
  top = CREAM_LIGHT,
  lit,
}: {
  x: number;
  y: number;
  s?: number;
  body?: string;
  top?: string;
  lit?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.2" rx="13" ry="1.8" fill={SHADOW} />
      {lit && <path d="M-8 -6L-20 8H-2ZM8 -6L20 8H2Z" fill={GLOW_SOFT} opacity="0.25" />}
      <rect x="-9.6" y="-3" width="4" height="3" rx="0.8" fill={TIRE} />
      <rect x="5.6" y="-3" width="4" height="3" rx="0.8" fill={TIRE} />
      <path d="M-11 -2.4V-8.4Q-11 -10.4 -9 -10.4H9Q11 -10.4 11 -8.4V-2.4Z" fill={body} />
      <path d="M-7.4 -10.4L-5.6 -15.6H5.6L7.4 -10.4Z" fill={top} />
      <path d="M-6 -10.8L-4.8 -14.8H4.8L6 -10.8Z" fill={GLASS} />
      <rect x="-6" y="-7.4" width="12" height="3" rx="1" fill={CHROME} />
      <path d="M-4 -5.9h8" stroke={STEEL} strokeWidth="0.5" />
      {[-8.4, 8.4].map((hx) => (
        <g key={hx}>
          <circle cx={hx} cy="-6.4" r="1.7" fill={CHROME} />
          <circle cx={hx} cy="-6.4" r="1.1" fill={lit ? GLOW_SOFT : CREAM_LIGHT} />
        </g>
      ))}
      <path d="M-11.6 -2.6H11.6" stroke={CHROME} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/**
 * A 1950s Trailways highway coach in red and cream with a silver belt, ground point (`x`, `y`),
 * facing right, about 120 long at `s` 1. `wear` fades and flattens it; `lit` warms the windows.
 */
export function TrailwaysCoach({
  x,
  y,
  s = 1,
  wear = 0,
  lit,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  lit?: boolean;
  flip?: boolean;
}) {
  const t = clamp01(wear);
  const red = aged("#c2413a", t);
  const redDark = aged("#9a2f2a", t);
  const cream = aged(CREAM_LIGHT, t);
  const silver = aged("#cfd3d4", t);
  const pane = lit ? GLOW_SOFT : t > 0.5 ? GLASS_DIM : GLASS;
  const windows = Array.from({ length: 8 }, (_, i) => -50 + i * 11.4);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0.6" rx="62" ry="3.6" fill={SHADOW} />
      <path d="M-60 -8V-38Q-60 -45 -53 -45H48Q57 -45 60 -37L61 -8Z" fill={cream} />
      <path d="M-60 -24H61V-8H-60Z" fill={red} />
      <path d="M-60 -26H61" stroke={silver} strokeWidth="2.4" />
      <path d="M-60 -14H61" stroke={redDark} strokeWidth="0.8" opacity="0.6" />
      <path d="M-56 -45h100" stroke="white" strokeWidth="0.8" opacity="0.5" />
      {windows.map((wx) => (
        <rect key={wx} x={wx} y="-40" width="9.4" height="11" rx="1.6" fill={pane} />
      ))}
      <path d="M50 -40h6.4q2.4 0 3 2.4l0.6 8.6H50Z" fill={pane} />
      <rect x="40" y="-24" width="8" height="15" rx="0.8" fill={redDark} opacity="0.7" />
      <rect x="-58" y="-44" width="30" height="4" rx="1" fill={redDark} />
      <text
        x="-43"
        y="-41"
        textAnchor="middle"
        fontSize="3"
        fontWeight="800"
        letterSpacing="0.3"
        fill={cream}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        TRAILWAYS
      </text>
      <text
        x="-6"
        y="-15.8"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="800"
        letterSpacing="1.4"
        fill={cream}
        opacity={r2(1 - 0.4 * t)}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        TRAILWAYS
      </text>
      <circle cx="59" cy="-12" r="1.8" fill={t > 0.5 ? GRAY_LIGHT : GLOW_SOFT} />
      <rect x="56" y="-9" width="6" height="2.4" rx="1" fill={silver} />
      {[-38, 38].map((cx, i) => (
        <g key={cx}>
          <path d={`M${cx - 8} -8a8 7.6 0 0 1 16 0z`} fill={redDark} />
          <ellipse
            cx={cx}
            cy={t > 0.5 && i === 0 ? -4.4 : -5}
            rx="5.6"
            ry={t > 0.5 && i === 0 ? 4.6 : 5.6}
            fill={TIRE}
          />
          <circle cx={cx} cy="-5" r="2.8" fill={silver} />
          <circle cx={cx} cy="-5" r="1.1" fill={STEEL} />
        </g>
      ))}
      {t > 0.3 && (
        <path
          d="M-30 -20h8M10 -12h6M-50 -30h4"
          stroke={RUST}
          strokeWidth="1.4"
          opacity={r2(0.6 * t)}
        />
      )}
    </g>
  );
}

/**
 * The town water tower, ground center (`x`, `y`), about 70 tall at `s` 1: four steel legs with
 * cross bracing, a catwalk and a conical-roofed tank with the town's name. `wear` rusts it.
 */
export function WaterTower({
  x,
  y,
  s = 1,
  wear = 0,
  soft,
  label = "SAGEBRUSH FLATS",
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  soft?: boolean;
  label?: string;
}) {
  const t = clamp01(wear);
  const haze = (hex: string) => (soft ? mix(aged(hex, t), HAZE, 0.34) : aged(hex, t));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="16" ry="2.4" fill={SHADOW} />
      <path
        d="M-12 0L-8 -44M12 0L8 -44M-4 0L-3 -44M4 0L3 -44"
        stroke={haze(STEEL)}
        strokeWidth="1.4"
      />
      <path
        d="M-11 -12L9.6 -26M11 -12L-9.6 -26M-9.6 -28L8.4 -40M9.6 -28L-8.4 -40"
        stroke={haze(STEEL)}
        strokeWidth="0.6"
      />
      <path d="M-14 -44h28" stroke={haze(STEEL)} strokeWidth="1.2" />
      <path d="M-14 -46h28" stroke={haze(STEEL)} strokeWidth="0.6" />
      <rect x="-13" y="-62" width="26" height="17" rx="1.4" fill={haze(CREAM_LIGHT)} />
      <rect x="-13" y="-62" width="5" height="17" fill={haze(CREAM_SHADE)} opacity="0.6" />
      <path d="M-14.4 -62L0 -72L14.4 -62Z" fill={haze(DESERT_TURQUOISE_DARK)} />
      <circle cx="0" cy="-72.6" r="1.2" fill={haze(DESERT_TURQUOISE_DARK)} />
      <text
        x="0"
        y="-55.6"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.2"
        fill={haze(MESA)}
        opacity={r2(1 - 0.55 * t)}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        {label.split(" ")[0]}
      </text>
      <text
        x="0"
        y="-50.4"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.6"
        fill={haze(MESA)}
        opacity={r2(1 - 0.55 * t)}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        {label.split(" ").slice(1).join(" ")}
      </text>
      {t > 0.3 && (
        <path
          d="M-9 -60v12M6 -62v14M-2 -46v8"
          stroke={RUST}
          strokeWidth="1.4"
          opacity={r2(0.55 * t)}
        />
      )}
    </g>
  );
}

/**
 * A flat-roofed Pueblo Revival adobe, ground center (`x`, `y`), `w` by `h`: rounded parapet,
 * projecting viga ends, a deep-set window and a turquoise door. `label` paints a shop name on
 * the parapet. `wear` (0–1) cracks the plaster, boards the window and drops a viga.
 */
export function AdobeHouse({
  x,
  y,
  w,
  h,
  wear = 0,
  soft,
  wall = "#d9ae84",
  door = DESERT_TURQUOISE,
  label,
  flip,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  wear?: number;
  soft?: boolean;
  wall?: string;
  door?: string;
  label?: string;
  flip?: boolean;
}) {
  const t = clamp01(wear);
  const haze = (hex: string) => (soft ? mix(aged(hex, t), HAZE, 0.34) : aged(hex, t));
  const left = r2(-w / 2);
  const top = -h;
  const worn = t > 0.45;
  const vigas = Math.max(3, Math.round(w / 9));
  const winX = r2(left + w * 0.16);
  const winW = r2(w * 0.26);
  const doorX = r2(left + w * 0.6);
  const doorW = r2(Math.min(9, w * 0.2));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx="0" cy="0.6" rx={r2(w * 0.56)} ry="2.6" fill={SHADOW} />
      <path d={`M${left} 0V${top + 4}q0-4 4-4h${r2(w - 8)}q4 0 4 4V0z`} fill={haze(wall)} />
      <path
        d={`M${r2(-left - 5)} 0V${top + 3}q0-2 2-2h1q2 0 2 2V0z`}
        fill={haze(mix(wall, BROWN, 0.12))}
        opacity="0.6"
      />
      <path
        d={`M${left + 2} ${top + 1.6}h${r2(w - 4)}`}
        stroke="white"
        strokeWidth="0.8"
        opacity={soft ? 0.25 : 0.4}
      />
      {Array.from({ length: vigas }, (_, i) => {
        if (worn && i === 1) return null;
        const vx = r2(left + (w / (vigas + 1)) * (i + 1));
        return <circle key={i} cx={vx} cy={r2(top + 9)} r="1.4" fill={haze(WOOD_DARK)} />;
      })}
      {label && (
        <text
          x="0"
          y={r2(top + 6.4)}
          textAnchor="middle"
          fontSize={r2(Math.min(5, (w * 0.8) / (label.length * 0.62)))}
          fontWeight="800"
          letterSpacing="0.3"
          fill={haze(MESA_DARK)}
          opacity={r2(1 - 0.55 * t)}
          fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
          transform={flip ? "scale(-1 1)" : undefined}
        >
          {label}
        </text>
      )}
      <rect
        x={winX - 1.4}
        y={r2(top + h * 0.38)}
        width={winW + 2.8}
        height={r2(h * 0.3 + 2.8)}
        rx="1"
        fill={haze(door)}
      />
      <rect
        x={winX}
        y={r2(top + h * 0.38 + 1.4)}
        width={winW}
        height={r2(h * 0.3)}
        fill={worn ? haze("#a89a86") : haze(GLASS)}
      />
      {worn ? (
        <path
          d={`M${winX - 1} ${r2(top + h * 0.45)}l${r2(winW + 2)} ${r2(h * 0.08)}M${winX - 1} ${r2(top + h * 0.6)}l${r2(winW + 2)} -${r2(h * 0.06)}`}
          stroke={haze("#b5a892")}
          strokeWidth="2"
        />
      ) : (
        <path
          d={`M${r2(winX + winW / 2)} ${r2(top + h * 0.38 + 1.4)}v${r2(h * 0.3)}`}
          stroke={haze(door)}
          strokeWidth="0.8"
        />
      )}
      <rect
        x={doorX}
        y={r2(-h * 0.56)}
        width={doorW}
        height={r2(h * 0.56)}
        rx="0.8"
        fill={haze(door)}
      />
      <circle cx={r2(doorX + doorW - 1.8)} cy={r2(-h * 0.26)} r="0.6" fill={haze(GOLD)} />
      {!worn && !soft && (
        <path
          d={`M${r2(doorX - 2.6)} ${r2(-h * 0.6)}v${r2(h * 0.26)}`}
          stroke={MESA}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1.6 0.6"
        />
      )}
      {worn && (
        <g opacity={r2(Math.min(1, (t - 0.45) * 2))}>
          <path
            d={`M${r2(left + w * 0.3)} ${top + 2}l3 6-2 4 3 5M${r2(left + w * 0.86)} ${r2(top + h * 0.3)}l-2 5 2 4`}
            stroke={haze(HOLE)}
            strokeWidth="0.6"
            fill="none"
          />
          <path
            d={`M${r2(left + w * 0.06)} ${r2(-h * 0.24)}h${r2(w * 0.14)}v${r2(h * 0.12)}h-${r2(w * 0.14)}z`}
            fill={haze(DESERT_SAND_DARK)}
          />
        </g>
      )}
    </g>
  );
}

/**
 * A small roadside service station, ground center (`x`, `y`), about 70 wide at `s` 1: a white
 * box office with a Googie boomerang canopy over two pumps and a round GAS pole sign.
 */
export function ServiceStation({
  x,
  y,
  s = 1,
  wear = 0,
  soft,
  lit,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  soft?: boolean;
  lit?: boolean;
}) {
  const t = clamp01(wear);
  const haze = (hex: string) => (soft ? mix(aged(hex, t), HAZE, 0.32) : aged(hex, t));
  const worn = t > 0.45;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.6" rx="40" ry="3" fill={SHADOW} />
      <rect x="-34" y="-24" width="30" height="24" fill={haze(CREAM_LIGHT)} />
      <rect x="-34" y="-24" width="30" height="3.4" fill={haze(MESA)} />
      <rect x="-30" y="-17" width="12" height="10" fill={lit && !worn ? GLOW_SOFT : haze(GLASS)} />
      {worn && <path d="M-31 -16l14 8M-31 -9l14 -6" stroke={haze("#b5a892")} strokeWidth="1.8" />}
      <rect x="-14" y="-17" width="7" height="17" fill={haze(DESERT_TURQUOISE_DARK)} />
      <g transform={worn ? "rotate(4 -4 -30)" : undefined}>
        <path d="M-6 -28L34 -36L36 -32L-4 -25Z" fill={haze(DESERT_TURQUOISE)} />
        <path d="M-6 -28L34 -36" stroke={haze(CREAM_LIGHT)} strokeWidth="0.8" />
      </g>
      <path d="M14 0V-30" stroke={haze(STEEL)} strokeWidth="1.6" />
      {[4, 22].map((px) => (
        <g key={px}>
          <rect x={px - 2.6} y="-11" width="5.2" height="11" rx="1.4" fill={haze(MESA)} />
          <circle cx={px} cy="-12.4" r="2.2" fill={haze(CREAM_LIGHT)} />
          <rect x={px - 1.6} y="-8" width="3.2" height="3" fill={haze(CREAM_SHADE)} />
        </g>
      ))}
      <path d="M44 0V-40" stroke={haze(STEEL)} strokeWidth="1.6" />
      <circle cx="44" cy="-46" r="7" fill={haze(MESA)} />
      <circle cx="44" cy="-46" r="5.6" fill={haze(CREAM_LIGHT)} />
      <text
        x="44"
        y="-44.2"
        textAnchor="middle"
        fontSize="4.6"
        fontWeight="800"
        fill={haze(MESA)}
        opacity={r2(1 - 0.5 * t)}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        GAS
      </text>
    </g>
  );
}

/**
 * The map's name pill, centered on `x` with its top at `y`, turning turquoise once the building
 * is done. Sized from the label so the text is never squeezed.
 */
export function SagebrushPill({
  x,
  y,
  label,
  done,
}: {
  x: number;
  y: number;
  label: string;
  done: boolean;
}) {
  const w = r2(label.length * 3.9 + 18);
  return (
    <g>
      <rect
        x={r2(x - w / 2)}
        y={y}
        width={w}
        height="12"
        rx="6"
        fill={done ? DESERT_TURQUOISE_DARK : CREAM_LIGHT}
        stroke={done ? "#26706f" : CREAM_SHADE}
        strokeWidth="0.8"
        opacity="0.96"
      />
      <text
        x={x}
        y={y + 8.6}
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill={done ? CREAM_LIGHT : BROWN}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

/** A low wooden hitching rail of split cedar, for cabins and the trading post, `x1` to `x2`. */
export function RailFence({
  x1,
  x2,
  y,
  worn,
}: {
  x1: number;
  x2: number;
  y: number;
  worn?: boolean;
}) {
  const posts = Math.max(2, Math.round((x2 - x1) / 14) + 1);
  const step = (x2 - x1) / (posts - 1);
  const wood = worn ? "#a3957e" : WOOD;
  return (
    <g>
      {Array.from({ length: posts }, (_, i) => (
        <rect
          key={i}
          x={r2(x1 + i * step - 1.2)}
          y={y - 10}
          width="2.4"
          height="10"
          fill={worn ? "#8f826c" : WOOD_DARK}
          transform={worn && i === 1 ? `rotate(14 ${r2(x1 + i * step)} ${y})` : undefined}
        />
      ))}
      <path
        d={worn ? `M${x1} ${y - 7}L${r2(x1 + step * 1.6)} ${y - 3}` : `M${x1} ${y - 7}H${x2}`}
        stroke={wood}
        strokeWidth="1.6"
      />
      <path
        d={`M${worn ? r2(x1 + step * 2) : x1} ${y - 3.4}H${x2}`}
        stroke={wood}
        strokeWidth="1.4"
      />
      {!worn && (
        <path d={`M${x1} ${y - 7.6}H${x2}`} stroke={CREAM} strokeWidth="0.4" opacity="0.4" />
      )}
    </g>
  );
}

/**
 * Dead neon lettering centered on (`x`, `y`): dusty gray tubing with the letter at `ghost`
 * burned out to a faint trace.
 */
export function DeadNeon({
  x,
  y,
  text,
  size,
  ghost,
  font = "Figtree, ui-sans-serif, system-ui, sans-serif",
  spacing,
  italic,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  ghost: number;
  font?: string;
  spacing?: number;
  italic?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight="800"
      fontStyle={italic ? "italic" : undefined}
      fontFamily={font}
      letterSpacing={spacing}
      fill="none"
      stroke={GRAY_LIGHT}
      strokeWidth="1.1"
      opacity="0.8"
    >
      {text.slice(0, ghost)}
      <tspan strokeOpacity="0.15">{text[ghost]}</tspan>
      {text.slice(ghost + 1)}
    </text>
  );
}

/** A small terra-cotta pot with a columnar cactus, standing on (`x`, `y`). */
export function CactusPot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="6" ry="1.4" fill={SHADOW} />
      <path d="M-5 -6H5L4 0H-4Z" fill={MESA} />
      <rect x="-5.6" y="-7.2" width="11.2" height="1.8" rx="0.6" fill={MESA_DARK} />
      <path d="M-2.4 -7v-6q0-2.4 2.4-2.4t2.4 2.4v6Z" fill={CACTUS_DARK} />
      <path d="M-1.6 -11.6h-1.6q-1.4 0-1.4-1.4v-2" stroke={CACTUS} strokeWidth="1.6" fill="none" />
      <path d="M0 -15v8" stroke={CACTUS_LIGHT} strokeWidth="0.5" />
      <circle cx="0.4" cy="-15.6" r="1" fill={DUSK_PINK} />
    </g>
  );
}

/** A dark, sun-baked oil stain on concrete or gravel, centered on (`x`, `y`). */
export function OilStain({ x, y, rx, ry }: { x: number; y: number; rx: number; ry: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#6f6658" opacity="0.32" />
      <ellipse
        cx={r2(x + rx * 0.3)}
        cy={r2(y + ry * 0.1)}
        rx={r2(rx * 0.45)}
        ry={r2(ry * 0.5)}
        fill="#5b5248"
        opacity="0.3"
      />
    </g>
  );
}

/** Wind-blown sand drifted against a wall from `x1` to `x2` at ground `y`, `h` deep. */
export function SandDrift({ x1, x2, y, h }: { x1: number; x2: number; y: number; h: number }) {
  const mid = r2((x1 + x2) / 2);
  return (
    <g>
      <path
        d={`M${x1} ${y}Q${r2(x1 + (x2 - x1) * 0.2)} ${r2(y - h)} ${mid} ${r2(y - h * 0.8)}T${x2} ${y}Z`}
        fill={DESERT_SAND_DARK}
        opacity="0.75"
      />
      <path
        d={`M${r2(x1 + 4)} ${r2(y - 1)}Q${r2(x1 + (x2 - x1) * 0.24)} ${r2(y - h * 0.8)} ${mid} ${r2(y - h * 0.66)}`}
        stroke={DESERT_SAND_LIGHT}
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
    </g>
  );
}
