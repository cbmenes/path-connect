import { useId } from "react";
import {
  BROWN,
  CHROME,
  COPPER,
  COPPER_LIGHT,
  CREAM,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GOLD_DARK,
  GRAY_LIGHT,
  MAPLE,
  MAPLE_DARK,
  PUMPKIN,
  SAGE,
  SAGE_DARK,
  SAGE_LIGHT,
  SHADOW,
  svgId,
  TIRE,
  WOOD,
  WOOD_DARK,
} from "./palette";

/**
 * Shared Route 66 town kit. Every piece is a `<g>` placed by its ground point (`x`, `y`), so it
 * drops into any town map's SVG.
 */

const POST = "#4f6450";
const POST_LIGHT = "#7d917b";

/** A cast-iron street lamp with an acorn globe; `lit` adds the warm globe and a pool of light. */
export function LampPost({
  x,
  y,
  lit,
  scale = 1,
}: {
  x: number;
  y: number;
  lit: boolean;
  scale?: number;
}) {
  const glow = svgId(useId());
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {lit && (
        <defs>
          <radialGradient id={glow}>
            <stop offset="0" stopColor={GLOW} stopOpacity="0.8" />
            <stop offset="1" stopColor={GLOW} stopOpacity="0" />
          </radialGradient>
        </defs>
      )}
      {lit && <ellipse cx="0" cy="0" rx="15" ry="4.4" fill={GLOW} opacity="0.45" />}
      <ellipse cx="0" cy="0.4" rx="6.4" ry="1.8" fill={SHADOW} />
      {lit && <circle cx="0" cy="-47" r="17" fill={`url(#${glow})`} />}
      <path d="M-4.4 0h8.8l-1.6-6.4h-5.6z" fill={POST} />
      <rect x="-1.5" y="-41" width="3" height="35" fill={POST} />
      <path d="M-0.6 -39v30" stroke={POST_LIGHT} strokeWidth="0.8" strokeLinecap="round" />
      <rect x="-3.2" y="-43" width="6.4" height="3" rx="1" fill={POST} />
      <path d="M-5 -43c0-6 2-10 5-12.4 3 2.4 5 6.4 5 12.4z" fill={lit ? GLOW_SOFT : GRAY_LIGHT} />
      {lit && <ellipse cx="0" cy="-47.4" rx="2" ry="3.2" fill={GLOW_DEEP} />}
      <path
        d="M-3 -45c0-3 1-5.6 2.4-7"
        stroke="white"
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path d="M-6 -54.4h12l-6-4.6z" fill={POST} />
      <circle cx="0" cy="-60" r="1.3" fill={POST} />
    </g>
  );
}

/** A poured-concrete curb from (`x1`, `y1`) to (`x2`, `y2`). */
export function Curb({
  x1,
  y1,
  x2,
  y2,
  width = 3.2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width?: number;
}) {
  return (
    <g>
      <line
        x1={x1}
        y1={y1 + 1}
        x2={x2}
        y2={y2 + 1}
        stroke={CREAM_EDGE}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={CREAM_SHADE}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <line
        x1={x1}
        y1={y1 - width * 0.25}
        x2={x2}
        y2={y2 - width * 0.25}
        stroke="white"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.5"
      />
    </g>
  );
}

const TRUCK = COPPER;
const TRUCK_DARK = "#9a5a2c";
const TRUCK_LIGHT = "#e8a978";

/**
 * The crew's step-side 1950s pickup, a ladder and copper pipe on the rack. With `marker` it
 * becomes the map's "you are here" token: a gold ring underneath and a pin above the cab.
 */
export function WorkTruck({
  x,
  y,
  scale = 1,
  flip,
  marker,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  marker?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {marker && (
        <>
          <ellipse cx="2" cy="0" rx="38" ry="9" fill={GOLD} opacity="0.35" />
          <ellipse cx="2" cy="0" rx="28" ry="6" fill={GLOW_SOFT} opacity="0.55" />
        </>
      )}
      <ellipse cx="2" cy="0.6" rx="31" ry="3.4" fill={SHADOW} />
      <rect x="-30" y="-29" width="2.4" height="12" fill={WOOD_DARK} />
      <rect x="-4" y="-29" width="2.4" height="12" fill={WOOD_DARK} />
      <rect x="-31" y="-30.6" width="32" height="2.6" rx="1" fill={WOOD} />
      <path
        d="M-27 -30.6v2.6M-21 -30.6v2.6M-15 -30.6v2.6M-9 -30.6v2.6"
        stroke={WOOD_DARK}
        strokeWidth="1"
      />
      <rect x="-28" y="-21.4" width="26" height="2" rx="1" fill={COPPER_LIGHT} />
      <rect x="-28" y="-23.4" width="26" height="2" rx="1" fill={GOLD} />
      <path d="M-30 -18h29v12h-29z" fill={TRUCK} />
      <path d="M-30 -16.6h29" stroke={TRUCK_LIGHT} strokeWidth="1.2" opacity="0.8" />
      <path d="M-27 -6a10 9 0 0 1 20 0z" fill={TRUCK_DARK} />
      <path
        d="M-25.6 -7a8.6 7.6 0 0 1 17.2 0"
        stroke={TRUCK_LIGHT}
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />
      <rect x="-8" y="-7.6" width="14" height="2" rx="0.8" fill={BROWN} opacity="0.7" />
      <path d="M-1 -6V-26a3 3 0 0 1 3-3h10a3 3 0 0 1 3 2l4 9h12a6 6 0 0 1 6 6v6z" fill={TRUCK} />
      <path d="M-1 -26a3 3 0 0 1 3-3h10a3 3 0 0 1 3 2l0.6 1.4H-1z" fill={CREAM} />
      <path d="M1.4 -24h10.2l3.2 7.4H1.4z" fill="#bcd6d6" />
      <path
        d="M3.6 -22.6l2.6 4.6"
        stroke="white"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path d="M31 -12v6H21l-2-6z" fill={TRUCK_DARK} opacity="0.4" />
      <path d="M10 -6c0-7 5-11 11-11s11 4 11 9v2z" fill={TRUCK} />
      <path
        d="M12.6 -9c1-4 4-6.4 8-6.8"
        stroke={TRUCK_LIGHT}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <circle cx="29" cy="-13" r="2.2" fill={GLOW_SOFT} />
      <rect x="31" y="-15" width="2.4" height="7" rx="1" fill={CHROME} />
      <rect x="28" y="-7.4" width="7" height="2.6" rx="1.2" fill={CHROME} />
      <rect x="-32" y="-8.6" width="4" height="2.6" rx="1" fill={CHROME} />
      <circle cx="6.6" cy="-13" r="3.2" fill={CREAM_LIGHT} />
      <path d="M6.6 -15.2c-1.4 1.8-2 2.8-2 3.6a2 2 0 0 0 4 0c0-0.8-0.6-1.8-2-3.6z" fill={COPPER} />
      {[-17, 21].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="-5" r="6" fill={TIRE} />
          <circle cx={cx} cy="-5" r="3.8" fill={CREAM_LIGHT} />
          <circle cx={cx} cy="-5" r="2.4" fill={TRUCK_DARK} />
          <circle cx={cx} cy="-5" r="1" fill={CHROME} />
        </g>
      ))}
      {marker && (
        <g transform="translate(7 -40)">
          <path d="M0 8c-4-5-7-8-7-12a7 7 0 0 1 14 0c0 4-3 7-7 12z" fill={MAPLE} />
          <path
            d="M7 -4c0 4-3 7-7 12 2-4 4-8 4-12a7 7 0 0 0-3-6 7 7 0 0 1 6 6z"
            fill={MAPLE_DARK}
            opacity="0.5"
          />
          <circle cx="0" cy="-4" r="2.8" fill={CREAM_LIGHT} />
          <path
            d="M-4.6 -6.4a5 5 0 0 1 2.6-3"
            stroke="white"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />
        </g>
      )}
    </g>
  );
}

/** A two-tone mid-1950s four-door sedan with whitewalls and a chrome side spear. */
export function Sedan({
  x,
  y,
  scale = 1,
  flip,
  body = "#7fa9a3",
  bodyDark = "#5f8f89",
  top = CREAM,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  body?: string;
  bodyDark?: string;
  top?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0.6" rx="32" ry="3.4" fill={SHADOW} />
      <path
        d="M-31 -6v-7c0-3 2-5 5-5h11l6-7c1.4-1.6 3-2.4 5-2.4h12c2 0 3.6 0.8 5 2.4l6 7h8c4 0 6 2 6 5v7z"
        fill={body}
      />
      <path d="M-9 -18l6-7c1.4-1.6 3-2.4 5-2.4h12c2 0 3.6 0.8 5 2.4l6 7z" fill={top} />
      <path
        d="M-6 -18.6l4.4-5.2c0.8-0.8 1.6-1.2 2.6-1.2h4.4v6.4zM7.4 -18.6V-25h4c1 0 1.8 0.4 2.6 1.2l4.4 5.2z"
        fill="#bcd6d6"
      />
      <path
        d="M-27 -12h52l4-2"
        stroke={CHROME}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M31 -12v6h-8l-2-6z" fill={bodyDark} opacity="0.5" />
      <path
        d="M-26 -16.4h12"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle cx="29.4" cy="-13.4" r="1.8" fill={GLOW_SOFT} />
      <rect x="27" y="-8" width="7" height="2.6" rx="1.2" fill={CHROME} />
      <rect x="-34" y="-8" width="6" height="2.6" rx="1.2" fill={CHROME} />
      {[-18, 18].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 7.4} -6a7.4 6.6 0 0 1 14.8 0z`} fill={bodyDark} />
          <circle cx={cx} cy="-5" r="5.4" fill={TIRE} />
          <circle cx={cx} cy="-5" r="3.4" fill={CREAM_LIGHT} />
          <circle cx={cx} cy="-5" r="1.8" fill={CHROME} />
        </g>
      ))}
    </g>
  );
}

const CANOPY: Record<"red" | "gold" | "orange" | "green", [string, string, string]> = {
  red: [MAPLE, MAPLE_DARK, "#e07a5c"],
  gold: [GOLD, GOLD_DARK, "#f4dba3"],
  orange: [PUMPKIN, "#b85f2c", "#f0a46c"],
  green: [SAGE, SAGE_DARK, SAGE_LIGHT],
};

/** A round street maple in its autumn color; `fallen` scatters a few leaves at the trunk. */
export function MapleTree({
  x,
  y,
  scale = 1,
  tone = "red",
  fallen,
}: {
  x: number;
  y: number;
  scale?: number;
  tone?: keyof typeof CANOPY;
  fallen?: boolean;
}) {
  const [main, dark, light] = CANOPY[tone];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="14" ry="3.4" fill={SHADOW} />
      {fallen && (
        <>
          <ellipse cx="-9" cy="1" rx="2" ry="1" fill={main} />
          <ellipse cx="8" cy="0" rx="2" ry="1" fill={main} />
          <ellipse cx="3" cy="2" rx="1.6" ry="0.8" fill={dark} />
        </>
      )}
      <path d="M-2.4 0l0.8-20h3.2l0.8 20z" fill={WOOD_DARK} />
      <path
        d="M0 -14l-6-6M0.6 -17l5-5"
        stroke={WOOD_DARK}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="-7" cy="-26" r="10" fill={dark} />
      <circle cx="7" cy="-25" r="10" fill={dark} />
      <circle cx="0" cy="-34" r="12" fill={main} />
      <circle cx="-8" cy="-28" r="8.4" fill={main} />
      <circle cx="8" cy="-28" r="8" fill={main} />
      <path
        d="M6 -40a12 12 0 0 1 5 12"
        stroke={dark}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M-7 -38a10 10 0 0 1 6-6"
        stroke={light}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <circle cx="-3" cy="-30" r="1.4" fill={light} opacity="0.7" />
      <circle cx="5" cy="-34" r="1.2" fill={light} opacity="0.7" />
    </g>
  );
}

/** A white picket fence `length` long, its pickets standing on `y`. */
export function PicketFence({
  x,
  y,
  length,
  height = 10,
  color = CREAM_LIGHT,
}: {
  x: number;
  y: number;
  length: number;
  height?: number;
  color?: string;
}) {
  const count = Math.max(2, Math.round(length / 4.6));
  const gap = length / (count - 1);
  return (
    <g>
      <rect x={x} y={y - height * 0.72} width={length} height="1.8" fill={CREAM_SHADE} />
      <rect x={x} y={y - height * 0.32} width={length} height="1.8" fill={CREAM_SHADE} />
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          d={`M${x + i * gap - 1.4} ${y}v${-height + 1.6}l1.4-1.6 1.4 1.6v${height - 1.6}z`}
          fill={color}
        />
      ))}
    </g>
  );
}
