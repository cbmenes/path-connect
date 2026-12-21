import { useState, type KeyboardEvent, type ReactNode, type SVGProps } from "react";
import { Ripples, Sailboat, SANS, SERIF, Sparkles, PineTree } from "./bluebird-lake-kit";
import { CedarTree } from "./cedar-hollow-kit";
import { CitrusTree, PalmTree } from "./harmony-kit";
import { MapleTree, WorkTruck } from "./kit";
import {
  BRASS,
  BRASS_LIGHT,
  BROWN,
  BROWN_SOFT,
  CORAL,
  CORAL_DARK,
  CORAL_LIGHT,
  CREAM,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GOLD_DARK,
  GRAY,
  GRAY_LIGHT,
  LAWN,
  LAWN_DARK,
  MAPLE,
  MAPLE_DARK,
  mix,
  NEON_PINK,
  AQUA,
  PUMPKIN,
  SHADOW,
  useMapSvgId,
  WATER_SOFT,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
} from "./palette";
import { MapleLeaf } from "./parts";
import { Cottonwood } from "./riverton-kit";
import { PricklyPear, Saguaro } from "./sagebrush-flats-kit";
import {
  ROUTE_66_LEVELS,
  ROUTE_66_BUILDINGS_PER_TOWN,
  ROUTE_66_LEVELS_PER_TOWN,
  ROUTE_66_STOPS,
  ROUTE_66_TOWN_COUNT,
  route66CurrentTown,
  route66Levels,
  route66Progress,
  type Route66Landmark,
  type Route66StopProgress,
} from "./route-66";
import { highwayShimmer, skylineAmbient, townStopAmbient } from "@/lib/path-connect/ambient";
import { starPath } from "./route-66-geometry";

const MAP_W = 390;
const MAP_H = 780;

const r2 = (n: number) => +n.toFixed(2);

/* Land, water and road paint, pulled from the eight towns' own palettes. */
const FARM = mix(GOLD, CREAM, 0.6);
const OZARK = mix("#7d9a78", CREAM, 0.52);
const OZARK_DARK = mix("#4f6f55", CREAM, 0.3);
const LAKE_LAND = mix(LAWN, CREAM, 0.4);
const PLAINS = mix("#d3cc95", CREAM, 0.42);
const DESERT = mix("#efdcbc", "#e2c39a", 0.45);
const FOOTHILL = mix("#e2c7a2", CREAM, 0.42);
const COAST_LAND = mix("#f8ebd2", "#f1dcb4", 0.4);
const BEACH = "#f1dcb4";
const BEACH_DARK = "#dcc191";
const LAKE = "#5f9cc4";
const LAKE_LIGHT = "#9cc6e0";
const RIVER = mix("#6f7f6a", "#5f9cc4", 0.45);
const RIVER_LIGHT = mix("#9aa78f", "#9cc6e0", 0.5);
const MESA = "#b5613f";
const MESA_DARK = "#8e452c";
const MESA_LIGHT = "#d08664";
const STUCCO = "#f3e6cf";
const STUCCO_DEEP = "#c9b18c";
const TILE_RED = "#b5563a";
const CEDAR = "#9a5b34";
const CEDAR_DARK = "#7a4426";
const NAVY = "#2f4a6b";
const PACIFIC = "#2388d0";
const PACIFIC_DEEP = "#1764ab";
const PACIFIC_SHALLOW = "#4cb3e6";
const PACIFIC_FOAM = "#e8f6fd";
const SLATE_SEA = "#7896b0";
const SLATE_SEA_DEEP = "#55738f";
const DEEP_TEAL = "#2f6b65";
const DEEP_TEAL_LIGHT = "#5d978f";
const MIDNIGHT = "#2b3a55";
const MARQUEE_RED = "#c8473b";
const CITY_STONE = "#cfc6b6";
const CITY_STONE_LIGHT = "#e2dbcd";
const CITY_STONE_SHADE = "#b9ae9c";
const DECO_GOLD = "#d4af5a";
const ROAD = "#8a8178";
const ROAD_DORMANT = "#b6aea2";
const INTERSTATE = "#d3d6d1";
const INTERSTATE_EDGE = "#6f7f8a";
const GLASS = "#bcd6d6";
const NIGHT = "#232a40";
const LIT_PLATE = "#fff2c9";
const DORMANT_PLATE = "#d8d3ca";

/* ------------------------------------------------------------------------------------------ *
 * Geometry: the old road is a chain of S-bends through the stops, vertical at every stop, so
 * each stop's plate can hang on the outside of its bend clear of the road.
 * ------------------------------------------------------------------------------------------ */

type Pt = { x: number; y: number };
type Seg = readonly [Pt, Pt, Pt, Pt];

const START: Pt = { x: 166, y: 800 };
/** The end of the road on the beach below Pacific City. */
const END: Pt = { x: 206, y: 160 };

function bend(a: Pt, b: Pt, k = 0.55): Seg {
  const d = (a.y - b.y) * k;
  return [a, { x: a.x, y: a.y - d }, { x: b.x, y: b.y + d }, b];
}

const SEGMENTS: readonly Seg[] = [
  bend(START, ROUTE_66_STOPS[0]!),
  ...ROUTE_66_STOPS.slice(1).map((stop, i) => bend(ROUTE_66_STOPS[i]!, stop)),
  bend(ROUTE_66_STOPS[ROUTE_66_STOPS.length - 1]!, END, 0.5),
];

const segPath = ([a, b, c, d]: Seg) => `M${a.x} ${a.y}C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`;

function pointAt([a, b, c, d]: Seg, t: number): Pt & { angle: number } {
  const u = 1 - t;
  const x = u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x;
  const y = u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y;
  const dx = 3 * u * u * (b.x - a.x) + 6 * u * t * (c.x - b.x) + 3 * t * t * (d.x - c.x);
  const dy = 3 * u * u * (b.y - a.y) + 6 * u * t * (c.y - b.y) + 3 * t * t * (d.y - c.y);
  return { x: r2(x), y: r2(y), angle: r2((Math.atan2(dy, dx) * 180) / Math.PI + 90) };
}

/** The new interstate: a straight divided highway up the east edge, bypassing every town. */
const I_BOTTOM: Pt = { x: 378, y: 800 };
const I_TOP: Pt = { x: 357, y: 112 };
const interstateX = (y: number) =>
  r2(I_BOTTOM.x + ((I_TOP.x - I_BOTTOM.x) * (I_BOTTOM.y - y)) / (I_BOTTOM.y - I_TOP.y));
const I_ANGLE = r2((Math.atan2(I_TOP.y - I_BOTTOM.y, I_TOP.x - I_BOTTOM.x) * 180) / Math.PI + 90);

/** The coastline from the west edge to the east, Starlight Beach's cove low on the left. */
const COAST: readonly [number, number][] = [
  [0, 214],
  [50, 212],
  [100, 205],
  [140, 192],
  [176, 172],
  [210, 152],
  [250, 134],
  [300, 122],
  [350, 116],
  [390, 112],
];
const smooth = (pts: readonly (readonly [number, number])[], dy = 0) => {
  let d = `${pts[0]![0]} ${pts[0]![1] + dy}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i]!;
    const mx = r2((x0 + x1) / 2);
    d += `Q${x0} ${y0 + dy} ${mx} ${r2((y0 + y1) / 2 + dy)}`;
  }
  const [lx, ly] = pts[pts.length - 1]!;
  return `${d}T${lx} ${ly + dy}`;
};

/** A soft wavy border across the board at `y`. */
const wave = (y: number, amp: number, phase: number): [number, number][] =>
  Array.from({ length: 14 }, (_, i) => {
    const x = i * 30;
    return [x, r2(y + amp * Math.sin(x / 46 + phase) + amp * 0.5 * Math.sin(x / 19 + phase * 2))];
  });

/** Region bands under each town, bottom of the band first; the coast band runs up to the sea. */
const BANDS: readonly { top: number; amp: number; phase: number; fill: string }[] = [
  { top: 684, amp: 4, phase: 0.3, fill: FARM },
  { top: 606, amp: 5, phase: 1.4, fill: OZARK },
  { top: 534, amp: 4, phase: 2.2, fill: LAKE_LAND },
  { top: 452, amp: 4, phase: 0.8, fill: PLAINS },
  { top: 374, amp: 5, phase: 2.9, fill: DESERT },
  { top: 296, amp: 4, phase: 1.1, fill: FOOTHILL },
  { top: 0, amp: 0, phase: 0, fill: COAST_LAND },
];

/** The plains river under Riverton, crossing both highways. */
const RIVER_PATH = "M-6 532C50 522 110 538 183 526S300 514 396 524";

const PLATE_H = 30;
const NAME_SIZE = 9.6;
const STATUS_SIZE = 5.8;

/** Plate widths, measured from the Fraunces names and the longest status line, plus padding. */
const PLATE_W: Record<string, number> = {
  "maple-falls": 78,
  "cedar-hollow": 83,
  "bluebird-lake": 84,
  riverton: 78,
  "sagebrush-flats": 93,
  harmony: 78,
  "starlight-beach": 92,
  "pacific-city": 78,
};

/* ------------------------------------------------------------------------------------------ *
 * Small map pieces.
 * ------------------------------------------------------------------------------------------ */


/** A tiny top-down 1950s car pointing up the page at `angle` 0, about 10 long. */
function MapCar({
  x,
  y,
  angle,
  body,
  roof = CREAM_LIGHT,
}: {
  x: number;
  y: number;
  angle: number;
  body: string;
  roof?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <ellipse cx="0.6" cy="0.8" rx="3.2" ry="5.6" fill={SHADOW} />
      <path d="M-2.6 4.6l-0.6 1.2h1.4zM2.6 4.6l0.6 1.2h-1.4z" fill={body} />
      <rect x="-2.6" y="-5" width="5.2" height="10.2" rx="2.2" fill={body} />
      <rect x="-2" y="-1.8" width="4" height="3.8" rx="1.2" fill={roof} />
      <rect x="-1.9" y="-3" width="3.8" height="1.2" rx="0.4" fill={GLASS} />
      <path d="M-1.8 -5.1h3.6M-1.8 5.3h3.6" stroke={CREAM_LIGHT} strokeWidth="0.6" />
    </g>
  );
}

/** A Route 66 roadside shield on a short post, in the game's own cream-and-brass style. */
export function RouteShield({ x, y, s = 1, lit }: { x: number; y: number; s?: number; lit: boolean }) {
  const shield =
    "M-9.6 -11.4h19.2c0.4 1.6 0.2 3.2-0.8 4.6 2.2 2.4 2.8 5.8 1.8 8.8-1.4 4.4-5.6 6.6-10.2 8.6-4.6-2-8.8-4.2-10.2-8.6-1-3-0.4-6.4 1.8-8.8-1-1.4-1.2-3-0.8-4.6z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="17.4" rx="6" ry="1.6" fill={SHADOW} />
      <rect x="-0.9" y="8" width="1.8" height="9.6" fill={WOOD_DARK} />
      {lit && <circle cx="0" cy="-1" r="17" fill={GLOW} opacity="0.35" />}
      <path d={shield} fill={BROWN} transform="translate(0.8 1)" opacity="0.25" />
      <path d={shield} fill={CREAM_LIGHT} stroke={BROWN} strokeWidth="1.4" />
      <path
        d={shield}
        fill="none"
        stroke={lit ? BRASS : GRAY}
        strokeWidth="0.6"
        transform="scale(0.8) translate(0 0.4)"
      />
      <path d="M-7.6 -6.4h15.2" stroke={lit ? BRASS : GRAY} strokeWidth="0.5" />
      <text
        x="0"
        y="-7.6"
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="800"
        letterSpacing="0.6"
        fill={BROWN}
        fontFamily={SANS}
      >
        ROUTE
      </text>
      <text
        x="0"
        y="4.6"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill={lit ? MAPLE_DARK : BROWN}
        fontFamily={SERIF}
      >
        66
      </text>
    </g>
  );
}

/** A mid-century firework: long and short rays tipped with bulbs, around a soft glow. */
export function Firework({
  x,
  y,
  r,
  color,
  accent,
  glow,
}: {
  x: number;
  y: number;
  r: number;
  color: string;
  accent: string;
  glow: string;
}) {
  const rays = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + 0.1;
    const len = i % 2 ? r * 0.74 : r;
    return {
      x1: r2(x + Math.cos(a) * r * 0.26),
      y1: r2(y + Math.sin(a) * r * 0.26),
      x2: r2(x + Math.cos(a) * len),
      y2: r2(y + Math.sin(a) * len),
      long: i % 2 === 0,
    };
  });
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.25} fill={`url(#${glow})`} opacity="0.8" />
      <path
        d={`M${r2(x - r * 0.3)} ${r2(y + r * 2)}q${r2(r * 0.05)} ${r2(-r)} ${r2(r * 0.3)} ${r2(-r * 1.7)}`}
        stroke={color}
        strokeWidth="0.9"
        strokeDasharray="1.2 2"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
      <path
        d={rays.map((ray) => `M${ray.x1} ${ray.y1}L${ray.x2} ${ray.y2}`).join("")}
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {rays.map((ray, i) => (
        <circle
          key={i}
          cx={ray.x2}
          cy={ray.y2}
          r={ray.long ? 1.4 : 1}
          fill={ray.long ? accent : GLOW_SOFT}
        />
      ))}
      <path
        d={Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2 + 0.3;
          return `M${r2(x + Math.cos(a) * r * 0.1)} ${r2(y + Math.sin(a) * r * 0.1)}L${r2(x + Math.cos(a) * r * 0.42)} ${r2(y + Math.sin(a) * r * 0.42)}`;
        }).join("")}
        stroke={accent}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx={x} cy={y} r={r * 0.1} fill={GLOW_SOFT} />
    </g>
  );
}

/** The town's landmark, drawn into a medallion about 16 across and centered on the origin. */
function Landmark({ kind }: { kind: Route66Landmark }) {
  switch (kind) {
    case "maple":
      return (
        <g>
          <MapleLeaf x={0} y={0.4} s={0.62} color={MAPLE} rotate={-8} />
          <path d="M0.4 5.6l1 2.2" stroke={MAPLE_DARK} strokeWidth="0.9" strokeLinecap="round" />
        </g>
      );
    case "mill":
      return (
        <g>
          <path
            d="M-8 5.4q2-1.2 4 0t4 0 4 0 4 0"
            stroke={WATER_SOFT}
            strokeWidth="1.2"
            fill="none"
          />
          <rect x="-1" y="-3.6" width="7.4" height="7.2" fill={MAPLE} />
          <path d="M-2 -3.4l4.7-4.4 4.7 4.4z" fill={CEDAR_DARK} />
          <rect x="1.8" y="0" width="1.8" height="3.6" fill={CREAM_LIGHT} />
          <circle cx="-3.4" cy="1.4" r="4" fill="none" stroke={CEDAR} strokeWidth="1.3" />
          <path
            d="M-3.4 -2.6v8M-7.4 1.4h8M-6.2 -1.4l5.6 5.6M-6.2 4.2l5.6-5.6"
            stroke={CEDAR}
            strokeWidth="0.6"
          />
        </g>
      );
    case "sailboat":
      return (
        <g>
          <path
            d="M-7.6 5.6q2-1.2 3.8 0t3.8 0 3.8 0 3.8 0"
            stroke={LAKE}
            strokeWidth="1.1"
            fill="none"
          />
          <path d="M-6.4 2.4h12.4l-2.2 2.6h-8z" fill={NAVY} />
          <path d="M0 2V-8" stroke={BROWN} strokeWidth="0.7" />
          <path
            d="M0.6 1.4V-7.6l5.4 9z"
            fill={CREAM_LIGHT}
            stroke={CREAM_SHADE}
            strokeWidth="0.4"
          />
          <path d="M-0.6 1.4V-5.6l-4.8 7z" fill="#d0574a" />
        </g>
      );
    case "paddlewheel":
      return (
        <g>
          <path d="M-8 5.8q2-1.2 4 0t4 0 4 0 4 0" stroke={LAKE} strokeWidth="1.1" fill="none" />
          <path d="M-6.6 2.2h14l-1.8 2.6h-11z" fill={NAVY} />
          <rect x="-5" y="-1.6" width="10.6" height="3.8" fill={CREAM_LIGHT} />
          <path d="M-5 0.2h10.6" stroke={CREAM_SHADE} strokeWidth="0.5" />
          <rect x="-3" y="-4.2" width="6.6" height="2.6" fill={CREAM_LIGHT} />
          <rect x="-1.6" y="-8.6" width="1.4" height="4.4" fill={BROWN} />
          <rect x="1" y="-8.6" width="1.4" height="4.4" fill={BROWN} />
          <circle cx="-6.6" cy="1.4" r="2.8" fill={MAPLE} />
          <path d="M-6.6 -1.4v5.6M-9.4 1.4h5.6" stroke={CREAM_LIGHT} strokeWidth="0.5" />
        </g>
      );
    case "saguaro":
      return (
        <g>
          <path d="M-8 6.2h16" stroke={MESA_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M-1.6 6V-6.2a1.6 1.6 0 0 1 3.2 0V6zM-1.6 1.2h-2.4a1.6 1.6 0 0 1-1.6-1.6v-3.6a1.2 1.2 0 0 1 2.4 0v2.8h1.6zM1.6-0.8h2.2v-2.8a1.2 1.2 0 0 1 2.4 0v3.4a1.6 1.6 0 0 1-1.6 1.6h-3z"
            fill="#6f8f5a"
          />
          <path d="M0 -6v11" stroke="#98b27e" strokeWidth="0.6" strokeLinecap="round" />
          <circle cx="0" cy="-7.6" r="0.9" fill={CORAL} />
        </g>
      );
    case "mission":
      return (
        <g>
          <rect
            x="2.6"
            y="-0.4"
            width="5.2"
            height="6.6"
            fill={STUCCO}
            stroke={STUCCO_DEEP}
            strokeWidth="0.5"
          />
          <path d="M2.2 -0.4h6l-1-1.6h-4z" fill={TILE_RED} />
          <rect
            x="-3.6"
            y="-4.6"
            width="6.6"
            height="10.8"
            fill={STUCCO}
            stroke={STUCCO_DEEP}
            strokeWidth="0.5"
          />
          <path d="M-2 -0.4v-2a1.3 1.3 0 0 1 2.6 0v2z" fill={BROWN_SOFT} />
          <circle cx="-0.6" cy="-1.4" r="0.8" fill={GOLD} />
          <path d="M-4.4 -4.6h8.2l-1.2-1.4h-5.8z" fill={TILE_RED} />
          <path
            d="M-3 -6c0-2 1.2-3 2.6-3.2 1.4 0.2 2.6 1.2 2.6 3.2z"
            fill={STUCCO}
            stroke={STUCCO_DEEP}
            strokeWidth="0.5"
          />
          <path d="M-0.4 -9.2v-1.6" stroke={BROWN} strokeWidth="0.6" />
          <rect x="-1.4" y="2" width="2" height="4.2" rx="1" fill={BROWN_SOFT} />
        </g>
      );
    case "ferris":
      return (
        <g>
          <path d="M-4.6 7l4.6-8.6 4.6 8.6" stroke={BROWN} strokeWidth="0.9" fill="none" />
          <circle cx="0" cy="-1.6" r="6.2" fill="none" stroke={CORAL_DARK} strokeWidth="1.1" />
          <path
            d={Array.from({ length: 4 }, (_, i) => {
              const a = (i / 4) * Math.PI;
              return `M${r2(Math.cos(a) * 6.2)} ${r2(-1.6 + Math.sin(a) * 6.2)}L${r2(-Math.cos(a) * 6.2)} ${r2(-1.6 - Math.sin(a) * 6.2)}`;
            }).join("")}
            stroke={CORAL_DARK}
            strokeWidth="0.45"
          />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={r2(Math.cos(a) * 6.2)}
                cy={r2(-1.6 + Math.sin(a) * 6.2)}
                r="1"
                fill={i % 2 ? GOLD : AQUA}
              />
            );
          })}
          <circle cx="0" cy="-1.6" r="1" fill={BROWN} />
        </g>
      );
    case "deco":
      return (
        <g>
          <rect x="-6" y="1" width="12" height="6" fill={CITY_STONE} />
          <rect x="-4" y="-3.6" width="8" height="4.8" fill={CITY_STONE_LIGHT} />
          <rect x="-2.2" y="-7" width="4.4" height="3.6" fill={CITY_STONE_LIGHT} />
          <path d="M0 -7v-3.6" stroke={DECO_GOLD} strokeWidth="0.9" strokeLinecap="round" />
          <circle cx="0" cy="-10.8" r="0.9" fill={MARQUEE_RED} />
          <path
            d="M-2.6 -2.4v3M0 -2.4v3M2.6 -2.4v3M-1 -6v2M1 -6v2M-4.4 2.4v3.4M-1.6 2.4v3.4M1.6 2.4v3.4M4.4 2.4v3.4"
            stroke={DEEP_TEAL}
            strokeWidth="0.8"
          />
          <path d="M-6 1h12M-4 -3.6h8" stroke={DECO_GOLD} strokeWidth="0.6" />
        </g>
      );
  }
}

/** A ring of lit marquee bulbs around an open stop's medallion. */
function MarqueeBulbs({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g className="pc-road-bulbs">
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <circle key={i} cx={r2(x + Math.cos(a) * r)} cy={r2(y + Math.sin(a) * r)} r="1.25" fill={i % 2 ? GLOW_SOFT : GLOW} />
        );
      })}
    </g>
  );
}

/** A small padlock tag for a stop that isn't open yet. */
function LockTag({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="4.2" fill={CREAM_LIGHT} stroke={GRAY} strokeWidth="0.7" />
      <path d="M-1.1 -0.4v-1a1.1 1.1 0 0 1 2.2 0v1" stroke={GRAY} strokeWidth="0.8" fill="none" />
      <rect x="-1.8" y="-0.5" width="3.6" height="2.8" rx="0.5" fill={GRAY} />
    </g>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * The eight regional vignettes, each on the free side of its stop.
 * ------------------------------------------------------------------------------------------ */

/** Plowed field patches: a rounded plot with furrow stripes. */
function Field({
  x,
  y,
  w,
  h,
  fill,
  furrow,
  skew = -6,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  furrow: string;
  skew?: number;
}) {
  const rows = Math.max(2, Math.floor(h / 3.4));
  return (
    <g transform={`translate(${x} ${y}) skewX(${skew})`}>
      <rect width={w} height={h} rx="2.4" fill={fill} />
      <path
        d={Array.from({ length: rows }, (_, i) => `M2 ${r2(2.4 + i * 3.4)}h${w - 4}`).join("")}
        stroke={furrow}
        strokeWidth="0.8"
        opacity="0.7"
      />
    </g>
  );
}

function MapleFallsScene() {
  return (
    <g>
      <Field x={214} y={724} w={58} h={18} fill={mix(GOLD, CREAM, 0.15)} furrow={GOLD_DARK} />
      <Field x={282} y={732} w={50} h={16} fill={LAWN} furrow={LAWN_DARK} />
      <Field x={224} y={750} w={70} h={14} fill={mix(PUMPKIN, CREAM, 0.45)} furrow={PUMPKIN} />
      <g transform="translate(298 716)">
        <ellipse cx="6" cy="0.4" rx="20" ry="2.6" fill={SHADOW} />
        <rect x="-10" y="-13" width="20" height="13" fill={MAPLE} />
        <path d="M-12 -12.4l4-6.6h16l4 6.6z" fill={MAPLE_DARK} />
        <path d="M-12 -12.4h24" stroke={CREAM_LIGHT} strokeWidth="0.9" />
        <rect x="-4" y="-8" width="8" height="8" fill={CREAM_LIGHT} />
        <path d="M-4 -8l8 8M4 -8l-8 8" stroke={MAPLE} strokeWidth="1" />
        <rect x="-1.6" y="-16.6" width="3.2" height="2.6" fill={CREAM_LIGHT} />
        <rect x="13" y="-24" width="8" height="24" fill={CREAM_SHADE} />
        <path d="M13 -24a4 4 0 0 1 8 0z" fill={GRAY} />
        <path d="M13 -18h8M13 -12h8M13 -6h8" stroke={CREAM_EDGE} strokeWidth="0.7" />
      </g>
      <MapleTree x={222} y={714} scale={0.34} />
      <MapleTree x={262} y={706} scale={0.3} tone="gold" />
      <MapleTree x={334} y={752} scale={0.28} tone="orange" />
      <MapleTree x={242} y={700} scale={0.24} tone="orange" />
    </g>
  );
}

function CedarHollowScene() {
  return (
    <g>
      <path
        d="M8 670Q40 612 88 640Q118 606 160 632Q186 644 200 668Z"
        fill={OZARK_DARK}
        opacity="0.55"
      />
      <path d="M8 676Q54 640 104 660Q140 640 176 672Z" fill={mix(OZARK_DARK, OZARK, 0.4)} />
      {(
        [
          [26, 650, 0.24],
          [52, 634, 0.26],
          [78, 642, 0.22],
          [106, 626, 0.26],
          [134, 632, 0.22],
          [160, 646, 0.22],
          [40, 664, 0.2],
          [150, 664, 0.2],
        ] as const
      ).map(([x, y, s]) => (
        <CedarTree key={`${x}-${y}`} x={x} y={y} scale={s} />
      ))}
      <path
        d="M4 678Q40 670 70 676T126 676 186 680"
        stroke={WATER_SOFT}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <g transform="translate(92 676)">
        <rect x="-12" y="-7" width="24" height="7.4" fill={MAPLE} />
        <path d="M-13.6 -6.6l3-4h21.2l3 4z" fill={MAPLE_DARK} />
        <rect x="-8" y="-5.6" width="16" height="5.6" fill={BROWN_SOFT} />
        <path d="M-12 0.4h24" stroke={CREAM_LIGHT} strokeWidth="0.8" />
      </g>
    </g>
  );
}

function BluebirdLakeScene() {
  return (
    <g>
      <ellipse cx="264" cy="570" rx="66" ry="21" fill={mix(BEACH, CREAM, 0.3)} />
      <ellipse cx="264" cy="569" rx="60" ry="17" fill={LAKE} />
      <ellipse cx="258" cy="565" rx="40" ry="9" fill={mix(LAKE, LAKE_LIGHT, 0.35)} />
      <Ripples
        lines={[
          [226, 566, 10],
          [276, 574, 12],
          [298, 562, 10],
          [244, 578, 10],
        ]}
        color={LAKE_LIGHT}
        opacity={0.9}
        width={0.8}
      />
      <Sailboat x={262} y={570} s={0.28} />
      <path d="M318 572h12" stroke={WOOD_DARK} strokeWidth="2.4" />
      <PineTree x={208} y={556} scale={0.28} />
      <PineTree x={196} y={566} scale={0.24} />
      <PineTree x={322} y={556} scale={0.3} />
      <PineTree x={336} y={584} scale={0.26} />
      <PineTree x={216} y={594} scale={0.24} />
    </g>
  );
}

function RivertonScene() {
  return (
    <g>
      <path
        d={RIVER_PATH}
        stroke={mix(RIVER, CREAM, 0.6)}
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
      />
      <path d={RIVER_PATH} stroke={RIVER} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path
        d="M20 528q6-2 12 0M120 532q6-2 12 0M262 518q6-2 12 0M316 518q6-2 12 0"
        stroke={RIVER_LIGHT}
        strokeWidth="0.8"
        fill="none"
      />
      <g transform="translate(62 529)">
        <path d="M-10 0h20l-2.6 3h-15z" fill={CREAM_LIGHT} />
        <rect x="-8" y="-4" width="15" height="4" fill={CREAM_LIGHT} />
        <rect x="-5" y="-7" width="9" height="3" fill={CREAM_SHADE} />
        <rect x="-3" y="-12" width="1.6" height="5" fill={BROWN} />
        <rect x="0" y="-12" width="1.6" height="5" fill={BROWN} />
        <circle cx="-10.6" cy="-1" r="3.4" fill={MAPLE} />
        <path d="M-10.6 -4.4v6.8M-14 -1h6.8" stroke={CREAM_LIGHT} strokeWidth="0.5" />
        <path d="M-1.6 -13q3-3 7-2" stroke={CREAM_SHADE} strokeWidth="1.2" fill="none" />
      </g>
      <g transform="translate(150 506)">
        <ellipse cx="0" cy="0.4" rx="14" ry="2" fill={SHADOW} />
        <rect x="-6" y="-30" width="12" height="30" fill={CREAM_SHADE} />
        <rect x="-6" y="-30" width="4" height="30" fill={CREAM_LIGHT} />
        <path d="M-7 -30h14l-3-4h-8z" fill={GRAY} />
        <rect x="6" y="-14" width="10" height="14" fill={WOOD} />
        <path d="M5 -14h12l-2-3h-8z" fill={WOOD_DARK} />
        <path d="M-6 -22h12M-6 -14h12" stroke={CREAM_EDGE} strokeWidth="0.6" />
      </g>
      <Cottonwood x={32} y={504} scale={0.3} />
      <Cottonwood x={98} y={500} scale={0.26} flip />
      <Cottonwood x={190} y={546} scale={0.22} />
    </g>
  );
}

function SagebrushScene() {
  return (
    <g>
      <path d="M206 424l8-26h40l6 6h14l8 20z" fill={MESA} />
      <path d="M214 398h40l6 6" stroke={MESA_LIGHT} strokeWidth="1.6" fill="none" />
      <path d="M232 424l4-14h14l4 14z" fill={MESA_DARK} opacity="0.5" />
      <path d="M286 426l7-20h30l7 20z" fill={MESA_LIGHT} />
      <path d="M293 406h30" stroke={mix(MESA_LIGHT, CREAM, 0.4)} strokeWidth="1.4" />
      <path
        d="M200 426h136"
        stroke={mix(DESERT, MESA, 0.25)}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Saguaro x={196} y={448} s={0.32} />
      <Saguaro x={272} y={446} s={0.28} arms="left" />
      <Saguaro x={332} y={448} s={0.3} arms="right" />
      <PricklyPear x={236} y={444} s={0.3} />
      <PricklyPear x={306} y={448} s={0.26} flip />
    </g>
  );
}

function HarmonyScene() {
  const grove: [number, number, "orange" | "lemon"][] = [
    [30, 334, "orange"],
    [64, 330, "lemon"],
    [98, 334, "orange"],
    [22, 356, "lemon"],
    [56, 354, "orange"],
    [90, 356, "lemon"],
    [40, 376, "orange"],
    [76, 376, "orange"],
  ];
  return (
    <g>
      <path d="M10 330q50-20 110-6v50H10z" fill={mix("#c7a57e", CREAM, 0.5)} opacity="0.8" />
      <path
        d="M14 338h100M12 360h106M14 380h96"
        stroke={mix("#a8875f", CREAM, 0.4)}
        strokeWidth="1"
        strokeDasharray="5 3"
        opacity="0.7"
      />
      {grove.map(([x, y, fruit]) => (
        <CitrusTree key={`${x}-${y}`} x={x} y={y} s={0.4} fruit={fruit} />
      ))}
      <g transform="translate(150 358)">
        <ellipse cx="2" cy="0.4" rx="16" ry="2" fill={SHADOW} />
        <rect x="-2" y="-12" width="18" height="12" fill={STUCCO} />
        <path d="M-3 -12h20l-2-3h-16z" fill={TILE_RED} />
        <rect
          x="-10"
          y="-28"
          width="9"
          height="28"
          fill={STUCCO}
          stroke={STUCCO_DEEP}
          strokeWidth="0.6"
        />
        <path d="M-11 -28h11l-1.6-2h-7.8z" fill={TILE_RED} />
        <path d="M-9 -30c0-3 2-5 3.5-5.4 1.5 0.4 3.5 2.4 3.5 5.4z" fill={STUCCO} />
        <path d="M-5.5 -35.4v-3" stroke={BROWN} strokeWidth="0.8" />
        <path d="M-8 -20v-3a2.5 2.5 0 0 1 5 0v3z" fill={BROWN_SOFT} />
        <circle cx="-5.5" cy="-22" r="1.1" fill={GOLD} />
        <path d="M5 0v-6a2 2 0 0 1 4 0v6z" fill={BROWN_SOFT} />
      </g>
      <PalmTree x={176} y={330} s={0.24} height={1.2} lean={3} />
      <PalmTree x={186} y={312} s={0.2} height={1.2} lean={-2} flip />
      <PalmTree x={124} y={372} s={0.2} height={1.1} />
    </g>
  );
}

function StarlightBeachScene() {
  return (
    <g>
      <g transform="translate(96 208)">
        <path d="M5 -40v40" stroke={PACIFIC_DEEP} strokeWidth="3" opacity="0.25" />
        <rect x="-4" y="-38" width="8" height="38" fill={WOOD_LIGHT} />
        <path
          d={Array.from({ length: 9 }, (_, k) => `M-4 ${-3 - k * 4}h8`).join("")}
          stroke={WOOD_DARK}
          strokeWidth="0.4"
          opacity="0.7"
        />
        <path d="M-4 -38v38M4 -38v38" stroke={WOOD_DARK} strokeWidth="0.8" />
        {Array.from({ length: 5 }, (_, k) => (
          <g key={k}>
            <circle cx="-4.6" cy={-6 - k * 7} r="0.9" fill={BROWN_SOFT} />
            <circle cx="4.6" cy={-6 - k * 7} r="0.9" fill={BROWN_SOFT} />
          </g>
        ))}
        <rect x="-11" y="-49" width="22" height="11" rx="1" fill={WOOD_LIGHT} />
        <rect x="-8" y="-47" width="16" height="6" fill={CREAM_LIGHT} />
        <path d="M-9.6 -46.4h19.2l-2.4-3.4h-14.4z" fill={CORAL_DARK} />
        <path d="M-5 -44.6h2.4M-1.2 -44.6h2.4M2.6 -44.6h2.4" stroke={GLASS} strokeWidth="1.4" />
      </g>
      <g transform="translate(40 232)">
        <path d="M-7 10l7-12 7 12" stroke={BROWN} strokeWidth="1.1" fill="none" />
        <circle cx="0" cy="-2" r="10" fill="none" stroke={CORAL_DARK} strokeWidth="1.4" />
        <path
          d={Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI;
            return `M${r2(Math.cos(a) * 10)} ${r2(-2 + Math.sin(a) * 10)}L${r2(-Math.cos(a) * 10)} ${r2(-2 - Math.sin(a) * 10)}`;
          }).join("")}
          stroke={CORAL_DARK}
          strokeWidth="0.5"
        />
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={r2(Math.cos(a) * 10)}
              cy={r2(-2 + Math.sin(a) * 10)}
              r="1.4"
              fill={i % 2 ? GOLD : AQUA}
            />
          );
        })}
      </g>
      <g transform="translate(282 266)">
        <rect x="-10" y="-9" width="16" height="9" fill={CREAM_LIGHT} />
        <path d="M-11.4 -8.6h18.8l-3-4h-12.8z" fill={CORAL} />
        <rect x="-6" y="-6" width="4" height="4" fill={GLASS} />
        <rect x="10" y="-8" width="14" height="8" fill={CREAM_LIGHT} />
        <path d="M9 -7.6h16l-2.6-3.6h-10.8z" fill={DEEP_TEAL_LIGHT} />
      </g>
      <PalmTree x={250} y={276} s={0.22} height={1.2} lean={-3} />
      <PalmTree x={326} y={284} s={0.24} height={1.3} lean={3} flip />
      <PalmTree x={212} y={292} s={0.18} height={1.1} />
    </g>
  );
}

/** Pacific City's Art Deco skyline along the shore, lit when the city is restored. */
function PacificCitySkyline({ lit }: { lit: boolean }) {
  const alive = skylineAmbient(lit);
  const towers: [
    x: number,
    w: number,
    h: number,
    wall: string,
    crown: "step" | "spire" | "flat",
  ][] = [
    [250, 14, 26, CITY_STONE, "flat"],
    [264, 16, 40, CITY_STONE_LIGHT, "step"],
    [281, 14, 56, CITY_STONE, "spire"],
    [296, 18, 34, CITY_STONE_LIGHT, "step"],
    [315, 12, 46, CITY_STONE, "flat"],
    [328, 12, 24, CITY_STONE_LIGHT, "flat"],
  ];
  const base = 176;
  return (
    <g className={alive ? "pc-skyline-alive" : undefined}>
      <ellipse cx="292" cy={base} rx="48" ry="3" fill={SHADOW} />
      {towers.map(([x, w, h, wall, crown]) => {
        const top = base - h;
        const cols = Math.max(2, Math.floor((w - 4) / 3.6));
        return (
          <g key={x}>
            <rect x={x} y={top} width={w} height={h} fill={wall} />
            <rect
              x={x + w - 3}
              y={top}
              width="3"
              height={h}
              fill={CITY_STONE_SHADE}
              opacity="0.7"
            />
            {crown === "step" && (
              <path
                d={`M${x + 2} ${top}v-4h${w - 4}v4M${x + 4} ${top - 4}v-3h${w - 8}v3`}
                fill={wall}
                stroke={wall}
              />
            )}
            {crown === "spire" && (
              <g>
                <path d={`M${x + 2} ${top}l${w / 2 - 2} -10 ${w / 2 - 2} 10z`} fill={wall} />
                <path d={`M${x + w / 2} ${top - 10}v-8`} stroke={DECO_GOLD} strokeWidth="1" />
                <circle cx={x + w / 2} cy={top - 18.6} r="1.2" fill={MARQUEE_RED} />
              </g>
            )}
            <path d={`M${x} ${top + 2}h${w}`} stroke={DECO_GOLD} strokeWidth="0.8" />
            {Array.from({ length: Math.floor((h - 6) / 5) }, (_, row) =>
              Array.from({ length: cols }, (_, c) => (
                <rect
                  key={`${row}-${c}`}
                  x={r2(x + 2 + c * 3.6)}
                  y={top + 5 + row * 5}
                  width="1.8"
                  height="2.6"
                  fill={
                    lit && (row + c + x) % 3 !== 0 ? GLOW_DEEP : mix(DEEP_TEAL, CITY_STONE, 0.3)
                  }
                />
              )),
            )}
          </g>
        );
      })}
      <path d={`M246 ${base}h96`} stroke={DEEP_TEAL} strokeWidth="1.4" />
    </g>
  );
}

const SCENES: Record<number, () => ReactNode> = {
  1: MapleFallsScene,
  2: CedarHollowScene,
  3: BluebirdLakeScene,
  4: RivertonScene,
  5: SagebrushScene,
  6: HarmonyScene,
  7: StarlightBeachScene,
};

/* ------------------------------------------------------------------------------------------ *
 * The map.
 * ------------------------------------------------------------------------------------------ */

export interface Route66RoadMapProps extends Omit<
  SVGProps<SVGSVGElement>,
  "children" | "onSelect"
> {
  /** Campaign levels solved across the whole route, 0–320 (40 per town). */
  completedLevels: number;
  /**
   * The town the player has selected, 1–8; it gets a brass selection ring. Defaults to the town
   * in progress. A locked town is never shown as selected.
   */
  activeTown?: number;
  /** Makes every open stop (finished or in progress) a button that reports its town number. */
  onSelectTown?: (townNumber: number) => void;
  /** Makes locked stops buttons too, so the player can ask what unlocks them. */
  onLockedTown?: (townNumber: number) => void;
  className?: string;
}

/**
 * The Route 66 overworld: a 1950s gas-station road map of the whole trip, portrait for phones.
 * The old road winds up the board from Maple Falls in the Midwest farmland, through the Ozark
 * hills, Bluebird Lake, the Riverton plains river, the Sagebrush Flats mesas, Harmony's citrus
 * groves and the Starlight Beach boardwalk, to Pacific City's deco skyline on the blue Pacific.
 * The new 1956 interstate runs straight up the east edge past every town. Each stop's road
 * segment glows gold once its town is finished, creeps forward as the current town is worked,
 * and stays dormant ahead; the crew's truck parks at the stop in progress. At 320/320 the whole
 * ribbon is lit and fireworks burst over Pacific City and the ocean.
 */
export function Route66RoadMap({
  completedLevels,
  activeTown,
  onSelectTown,
  onLockedTown,
  className,
  ...svg
}: Route66RoadMapProps) {
  const levels = route66Levels(completedLevels);
  const id = useMapSvgId("route-66", levels);
  const [focused, setFocused] = useState<number | null>(null);
  const progress = levels / ROUTE_66_LEVELS;
  const stops = route66Progress(levels);
  const currentTown = route66CurrentTown(levels);
  const finale = currentTown === null;
  const selected = activeTown ?? currentTown;
  const interactive = Boolean(onSelectTown);

  const ribbon = `${id}-ribbon`;
  const glowFilter = `${id}-glow`;
  const faded = `${id}-faded`;
  const beacon = `${id}-beacon`;
  const burst = `${id}-burst`;
  const night = `${id}-night`;
  const sea = `${id}-sea`;
  const paper = `${id}-paper`;
  const frame = `${id}-frame`;

  /** How much of segment `i` is lit: segment `i` leads into town `i + 1`; the last leaves town 8. */
  const litFraction = (i: number) => {
    if (i >= ROUTE_66_STOPS.length) return finale ? 1 : 0;
    const p = stops[i]!;
    if (p.state === "finished") return 1;
    if (p.state === "current") return p.levels / ROUTE_66_LEVELS_PER_TOWN;
    return 0;
  };
  const dormant = (i: number) => i < ROUTE_66_STOPS.length && stops[i]!.state === "locked";

  const sea0 = mix(SLATE_SEA_DEEP, PACIFIC_DEEP, 0.55 + 0.45 * progress);
  const sea1 = mix(SLATE_SEA, PACIFIC, 0.55 + 0.45 * progress);
  const sea2 = mix(SLATE_SEA, PACIFIC_SHALLOW, 0.55 + 0.45 * progress);

  const coastD = smooth(COAST);
  const seaD = `M0 0H${MAP_W}V${COAST[COAST.length - 1]![1]}L${smooth([...COAST].reverse())}Z`;

  const select = (town: number) => {
    if (stops[town - 1]?.state === "locked") onLockedTown?.(town);
    else onSelectTown?.(town);
  };
  const onKey = (town: number) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select(town);
    }
  };

  const completedTowns = stops.filter((p) => p.state === "finished").length;
  /** The road ahead of the crew sleeps under a dusk wash, down to halfway past the town being worked. */
  const frontier = currentTown === null ? null : ROUTE_66_STOPS[currentTown]
    ? (ROUTE_66_STOPS[currentTown - 1]!.y + ROUTE_66_STOPS[currentTown]!.y) / 2
    : null;
  const nightEdge = frontier ?? 0;
  const truckTown = currentTown ?? ROUTE_66_STOPS.length;
  const truckStop = ROUTE_66_STOPS[truckTown - 1]!;

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role={interactive ? "group" : "img"}
      textRendering="geometricPrecision"
      aria-label={`Route 66 road map, ${completedTowns} of ${ROUTE_66_TOWN_COUNT} towns restored${
        finale ? ", whole route restored" : `, now working in town ${currentTown}`
      }`}
      className={className}
      {...svg}
    >
      <defs>
        <clipPath id={frame}>
          <rect x="4" y="4" width={MAP_W - 8} height={MAP_H - 8} rx="14" />
        </clipPath>
        <radialGradient id={paper} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor={BROWN} stopOpacity="0" />
          <stop offset="1" stopColor={BROWN} stopOpacity="0.16" />
        </radialGradient>
        <linearGradient id={sea} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="216">
          <stop offset="0" stopColor={sea0} />
          <stop offset="0.55" stopColor={sea1} />
          <stop offset="1" stopColor={sea2} />
        </linearGradient>
        <linearGradient id={ribbon} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="800" y2="150">
          <stop offset="0" stopColor="#e8a13c" />
          <stop offset="0.5" stopColor="#f2c25a" />
          <stop offset="1" stopColor="#ef8a74" />
        </linearGradient>
        <filter
          id={glowFilter}
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={MAP_W}
          height={MAP_H}
        >
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <filter id={faded} filterUnits="userSpaceOnUse" x="0" y="0" width={MAP_W} height={MAP_H}>
          <feColorMatrix type="saturate" values="0.05" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.92" intercept="0.07" />
            <feFuncG type="linear" slope="0.92" intercept="0.06" />
            <feFuncB type="linear" slope="0.92" intercept="0.05" />
          </feComponentTransfer>
        </filter>
        <radialGradient id={beacon}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.95" />
          <stop offset="0.55" stopColor={GLOW_DEEP} stopOpacity="0.35" />
          <stop offset="1" stopColor={GLOW_DEEP} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={night} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={nightEdge}>
          <stop offset="0" stopColor={NIGHT} stopOpacity="0.5" />
          <stop offset="0.82" stopColor={NIGHT} stopOpacity="0.42" />
          <stop offset="1" stopColor={NIGHT} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={burst}>
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.7" />
          <stop offset="1" stopColor={GLOW_SOFT} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={MAP_W} height={MAP_H} rx="18" fill={BROWN} />
      <g clipPath={`url(#${frame})`}>
        <rect width={MAP_W} height={MAP_H} fill={CREAM} />
        {BANDS.map((band, i) => {
          const top = band.top
            ? wave(band.top, band.amp, band.phase)
            : [[0, 0] as [number, number], [MAP_W, 0] as [number, number]];
          const bottomEdge = i === 0 ? MAP_H : BANDS[i - 1]!.top;
          return (
            <path
              key={band.top}
              d={`M${top.map(([x, y]) => `${x} ${y}`).join("L")}L${MAP_W} ${bottomEdge + 8}L0 ${bottomEdge + 8}Z`}
              fill={band.fill}
            />
          );
        }).reverse()}

        <path d={seaD} fill={`url(#${sea})`} />
        <path d={`M${smooth(COAST, 5)}`} stroke={BEACH} strokeWidth="11" fill="none" />
        <path
          d={`M${smooth(COAST, 9)}`}
          stroke={BEACH_DARK}
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        <path d={`M${coastD}`} stroke={PACIFIC_FOAM} strokeWidth="1.8" fill="none" opacity="0.9" />
        <path
          d={`M${smooth(COAST, -6)}`}
          stroke={PACIFIC_FOAM}
          strokeWidth="0.8"
          strokeDasharray="10 8 18 10"
          fill="none"
          opacity="0.6"
        />
        <Ripples
          lines={[
            [200, 22, 14],
            [262, 34, 16],
            [330, 24, 14],
            [214, 64, 18],
            [300, 86, 16],
            [20, 92, 14],
            [96, 112, 16],
            [168, 126, 16],
            [30, 176, 18],
            [140, 160, 14],
            [236, 108, 12],
            [360, 60, 12],
          ]}
          color={PACIFIC_FOAM}
          opacity={0.55}
          width={0.9}
        />
        <Sailboat x={110} y={104} s={0.3} a={MARQUEE_RED} b={CREAM_LIGHT} />
        <Sailboat x={236} y={84} s={0.3} a={DEEP_TEAL} b={CREAM_LIGHT} flip />
        {progress > 0.5 && (
          <Sparkles
            points={[
              [120, 140, 0.8],
              [270, 60, 0.9],
              [44, 70, 0.7],
              [330, 96, 0.8],
            ]}
            opacity={r2((progress - 0.5) * 1.6)}
          />
        )}
        <g transform="translate(30 164)" opacity="0.85">
          <circle r="10" fill="none" stroke={CREAM_LIGHT} strokeWidth="0.7" />
          <path d={starPath(0, 0, 9, 2.2, 4)} fill={CREAM_LIGHT} />
          <path d="M0 -9L2.2 0H-2.2z" fill={MAPLE} />
          <text
            x="0"
            y="-12.4"
            textAnchor="middle"
            fontSize="5"
            fontWeight="800"
            fill={CREAM_LIGHT}
            fontFamily={SANS}
          >
            N
          </text>
        </g>

        {stops.map(({ stop, state }) => {
          const Scene = SCENES[stop.town];
          if (!Scene) return null;
          return (
            <g
              key={`scene-${stop.id}`}
              filter={state === "locked" ? `url(#${faded})` : undefined}
              opacity={state === "locked" ? 0.5 : 1}
            >
              <Scene />
            </g>
          );
        })}
        <g
          filter={stops[7]!.state === "locked" ? `url(#${faded})` : undefined}
          opacity={stops[7]!.state === "locked" ? 0.8 : 1}
        >
          <PacificCitySkyline lit={stops[7]!.state === "finished"} />
        </g>

        {/* The 1956 interstate, straight up the east edge past every town. */}
        <path
          d={`M${I_BOTTOM.x} ${I_BOTTOM.y}L${I_TOP.x} ${I_TOP.y}`}
          stroke={INTERSTATE_EDGE}
          strokeWidth="19"
        />
        <path
          d={`M${I_BOTTOM.x} ${I_BOTTOM.y}L${I_TOP.x} ${I_TOP.y}`}
          stroke={INTERSTATE}
          strokeWidth="16.4"
        />
        <path
          d={`M${I_BOTTOM.x} ${I_BOTTOM.y}L${I_TOP.x} ${I_TOP.y}`}
          stroke={mix(LAWN_DARK, INTERSTATE, 0.3)}
          strokeWidth="2.2"
        />
        {([-1, 1] as const).map((side) => (
          <path
            key={side}
            d={`M${I_BOTTOM.x + side * 4.6} ${I_BOTTOM.y}L${I_TOP.x + side * 4.6} ${I_TOP.y}`}
            stroke="white"
            strokeWidth="0.7"
            strokeDasharray="4 5"
            opacity="0.9"
          />
        ))}
        <g>
          <rect
            x={interstateX(523) - 12}
            y="516"
            width="24"
            height="14"
            fill={INTERSTATE}
            stroke={INTERSTATE_EDGE}
            strokeWidth="1"
          />
          <path
            d={`M${interstateX(523) - 12} 516v14M${interstateX(523) + 12} 516v14`}
            stroke={CREAM_LIGHT}
            strokeWidth="1.4"
          />
        </g>
        {(
          [
            [1, 742, MARQUEE_RED],
            [-1, 668, DEEP_TEAL_LIGHT],
            [1, 594, GOLD],
            [-1, 470, CORAL],
            [1, 410, CREAM_SHADE],
            [-1, 330, MIDNIGHT],
            [1, 262, DEEP_TEAL],
            [-1, 186, MAPLE],
          ] as const
        ).map(([lane, y, body]) => (
          <MapCar
            key={`i-car-${y}`}
            x={r2(interstateX(y) + lane * 4.6)}
            y={y}
            angle={lane > 0 ? I_ANGLE : I_ANGLE + 180}
            body={body}
          />
        ))}

        {/* The old road: shoulders and asphalt under everything, then the restored glow. */}
        {SEGMENTS.map((seg, i) => (
          <path
            key={`edge-${i}`}
            d={segPath(seg)}
            stroke={dormant(i) ? CREAM_SHADE : CREAM_EDGE}
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
        ))}
        {(() => {
          const a = pointAt(SEGMENTS[3]!, 0.4);
          const b = pointAt(SEGMENTS[3]!, 0.6);
          return (
            <g>
              <path
                d={`M${a.x} ${a.y}L${b.x} ${b.y}`}
                stroke={BROWN_SOFT}
                strokeWidth="15"
                opacity="0.55"
              />
              <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke={CREAM_LIGHT} strokeWidth="12.6" />
            </g>
          );
        })()}
        {SEGMENTS.map((seg, i) => (
          <path
            key={`road-${i}`}
            d={segPath(seg)}
            stroke={dormant(i) ? ROAD_DORMANT : ROAD}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
        ))}
        {SEGMENTS.map((seg, i) => (
          <path
            key={`dash-${i}`}
            d={segPath(seg)}
            stroke={CREAM_LIGHT}
            strokeWidth="0.8"
            strokeDasharray={dormant(i) ? "2 9" : "3 3.4"}
            fill="none"
            opacity={dormant(i) ? 0.6 : 0.8}
          />
        ))}
        {SEGMENTS.map((seg, i) => {
          const f = litFraction(i);
          if (f <= 0) return null;
          const dash = f < 1 ? `${r2(f)} 1` : undefined;
          return (
            <g key={`lit-${i}`}>
              <path
                d={segPath(seg)}
                pathLength={1}
                stroke={GLOW_DEEP}
                strokeWidth="22"
                strokeLinecap="round"
                strokeDasharray={dash}
                fill="none"
                opacity="0.95"
                filter={`url(#${glowFilter})`}
              />
              <path
                d={segPath(seg)}
                pathLength={1}
                stroke={`url(#${ribbon})`}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={dash}
                fill="none"
              />
              {f === 1 && (
                <path
                  d={segPath(seg)}
                  stroke={GLOW_SOFT}
                  strokeWidth="1"
                  strokeDasharray="3 3.4"
                  fill="none"
                />
              )}
              {highwayShimmer(f) && (
                <path
                  className="pc-highway-shimmer"
                  d={segPath(seg)}
                  pathLength={1}
                  stroke={GLOW_SOFT}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray={dash}
                  fill="none"
                />
              )}
            </g>
          );
        })}
        {[1, 3, 5, 7].map((i, k) =>
          litFraction(i) === 1 ? (
            <MapCar
              key={`old-car-${i}`}
              {...pointAt(SEGMENTS[i]!, i === 3 ? 0.24 : 0.3)}
              body={[CORAL, DEEP_TEAL_LIGHT, GOLD, MARQUEE_RED][k]!}
            />
          ) : null,
        )}

        <RouteShield x={192} y={758} s={0.9} lit={stops[0]!.state === "finished"} />
        <RouteShield x={170} y={174} s={0.78} lit={finale} />
        <g transform={`translate(${END.x} ${END.y})`}>
          <rect x="-0.6" y="-10" width="1.2" height="10" fill={WOOD_DARK} />
          <rect x="-9" y="-15.6" width="18" height="6.4" rx="1.2" fill={finale ? MAPLE : GRAY} />
          <text
            x="0"
            y="-10.9"
            textAnchor="middle"
            fontSize="4"
            fontWeight="800"
            letterSpacing="0.5"
            fill={CREAM_LIGHT}
            fontFamily={SANS}
          >
            END
          </text>
        </g>

        {frontier !== null && (
          <rect
            width={MAP_W}
            height={r2(frontier + 6)}
            fill={`url(#${night})`}
            style={{ mixBlendMode: "multiply" }}
            pointerEvents="none"
          />
        )}

        {/* Stops: plates, medallions, and the crew's truck at the stop being worked. */}
        {stops.map((p) => (
          <StopMarker
            key={p.stop.id}
            progress={p}
            selected={selected === p.stop.town && p.state !== "locked"}
            focused={focused === p.stop.town}
            interactive={interactive && (p.state !== "locked" || Boolean(onLockedTown))}
            ids={{ faded, beacon, glow: glowFilter }}
            onSelect={() => select(p.stop.town)}
            onKeyDown={onKey(p.stop.town)}
            onFocus={() => setFocused(p.stop.town)}
            onBlur={() => setFocused((f) => (f === p.stop.town ? null : f))}
          />
        ))}
        <WorkTruck
          x={truckStop.side < 0 ? truckStop.x + 42 : truckStop.x - 42}
          y={truckStop.y + (truckStop.town === ROUTE_66_STOPS.length ? 14 : 10)}
          scale={0.42}
          flip={truckStop.side < 0}
          marker
        />

        {finale && (
          <g>
            <Firework x={300} y={56} r={26} color={GLOW_DEEP} accent={CORAL_LIGHT} glow={burst} />
            <Firework x={230} y={110} r={16} color={NEON_PINK} accent={GLOW_SOFT} glow={burst} />
            <Firework x={356} y={84} r={15} color={AQUA} accent={GOLD} glow={burst} />
            <Firework x={150} y={124} r={15} color={GOLD} accent={CORAL_LIGHT} glow={burst} />
            <Firework x={64} y={136} r={11} color={CORAL_LIGHT} accent={AQUA} glow={burst} />
            <Sparkles
              points={[
                [262, 26, 0.9],
                [336, 40, 0.8],
                [196, 82, 0.7],
                [120, 98, 0.7],
                [372, 124, 0.7],
              ]}
            />
          </g>
        )}

        <rect width={MAP_W} height={MAP_H} fill={`url(#${paper})`} pointerEvents="none" />
        <rect
          width={MAP_W}
          height={MAP_H}
          fill={GRAY}
          opacity={r2((1 - progress) * 0.08)}
          style={{ mixBlendMode: "multiply" }}
          pointerEvents="none"
        />
        <rect
          width={MAP_W}
          height={MAP_H}
          fill={GOLD}
          opacity={r2(progress * 0.1)}
          style={{ mixBlendMode: "soft-light" }}
          pointerEvents="none"
        />

        <Cartouche completedTowns={completedTowns} />
        <Legend />
      </g>
      <rect
        x="4"
        y="4"
        width={MAP_W - 8}
        height={MAP_H - 8}
        rx="14"
        fill="none"
        stroke={BRASS}
        strokeWidth="1.4"
      />
      <rect
        x="8.5"
        y="8.5"
        width={MAP_W - 17}
        height={MAP_H - 17}
        rx="10"
        fill="none"
        stroke={BRASS_LIGHT}
        strokeWidth="0.6"
        opacity="0.8"
      />
    </svg>
  );
}

/** The title cartouche in the top-left corner, over the Pacific. */
function Cartouche({ completedTowns }: { completedTowns: number }) {
  const x = 16;
  const y = 16;
  const w = 168;
  const h = 62;
  const notch = 7;
  const plaque = `M${x + notch} ${y}H${x + w - notch}L${x + w} ${y + notch}V${y + h - notch}L${x + w - notch} ${y + h}H${x + notch}L${x} ${y + h - notch}V${y + notch}Z`;
  const cx = x + w / 2;
  return (
    <g>
      <path d={plaque} fill={BROWN} transform="translate(1.2 1.8)" opacity="0.3" />
      <path d={plaque} fill={CREAM_LIGHT} stroke={BROWN} strokeWidth="1.6" />
      <path
        d={plaque}
        fill="none"
        stroke={BRASS}
        strokeWidth="0.7"
        transform={`translate(${cx} ${y + h / 2}) scale(0.94 0.86) translate(${-cx} ${-(y + h / 2)})`}
      />
      <text
        x={cx}
        y={y + 27}
        textAnchor="middle"
        fontSize="22"
        fontWeight="800"
        letterSpacing="1.6"
        fill={BROWN}
        fontFamily={SERIF}
      >
        ROUTE 66
      </text>
      <path
        d={`M${cx - 62} ${y + 33}H${cx - 10}M${cx + 10} ${y + 33}H${cx + 62}`}
        stroke={CORAL}
        strokeWidth="0.8"
      />
      <path d={starPath(cx, y + 33, 3.2, 1.3)} fill={CORAL} />
      <text
        x={cx}
        y={y + 44}
        textAnchor="middle"
        fontSize="7.6"
        fontWeight="800"
        letterSpacing="2.6"
        fill={CORAL_DARK}
        fontFamily={SANS}
      >
        THE ROAD BACK
      </text>
      <text
        x={cx}
        y={y + 54}
        textAnchor="middle"
        fontSize="5.4"
        fontWeight="700"
        letterSpacing="1"
        fill={BROWN_SOFT}
        fontFamily={SANS}
      >
        {completedTowns >= ROUTE_66_TOWN_COUNT
          ? "WHOLE ROUTE RESTORED"
          : completedTowns > 0
            ? `${completedTowns} OF ${ROUTE_66_TOWN_COUNT} TOWNS RESTORED`
            : "MIDWEST TO THE PACIFIC"}
      </text>
    </g>
  );
}

/** The map key in the bottom-left corner: the old road beside the new interstate. */
function Legend() {
  const x = 16;
  const y = 742;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="104"
        height="28"
        rx="5"
        fill={CREAM_LIGHT}
        stroke={BROWN}
        strokeWidth="0.9"
        opacity="0.96"
      />
      <path
        d={`M${x + 7} ${y + 9.4}h16`}
        stroke={CREAM_EDGE}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d={`M${x + 7} ${y + 9.4}h16`}
        stroke="#ecae48"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <text
        x={x + 29}
        y={y + 11.4}
        fontSize="5.6"
        fontWeight="800"
        letterSpacing="0.5"
        fill={BROWN}
        fontFamily={SANS}
      >
        OLD ROUTE 66
      </text>
      <path d={`M${x + 6} ${y + 19.6}h18`} stroke={INTERSTATE_EDGE} strokeWidth="6" />
      <path d={`M${x + 6} ${y + 19.6}h18`} stroke={INTERSTATE} strokeWidth="4.4" />
      <path
        d={`M${x + 6} ${y + 19.6}h18`}
        stroke={mix(LAWN_DARK, INTERSTATE, 0.3)}
        strokeWidth="0.8"
      />
      <text
        x={x + 29}
        y={y + 21.6}
        fontSize="5.6"
        fontWeight="800"
        letterSpacing="0.5"
        fill={BROWN}
        fontFamily={SANS}
      >
        NEW INTERSTATE · 1956
      </text>
    </g>
  );
}

function StopMarker({
  progress: { stop, state, buildings },
  selected,
  focused,
  interactive,
  ids,
  onSelect,
  onKeyDown,
  onFocus,
  onBlur,
}: {
  progress: Route66StopProgress;
  selected: boolean;
  focused: boolean;
  interactive: boolean;
  ids: { faded: string; beacon: string; glow: string };
  onSelect: () => void;
  onKeyDown: (e: KeyboardEvent<SVGGElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const { x, y } = stop;
  const w = PLATE_W[stop.id] ?? 96;
  const px = stop.side < 0 ? x - 16 - w : x + 16;
  const py = y - PLATE_H / 2;
  const tx = px + 8;
  const locked = state === "locked";
  const current = state === "current";
  const finished = state === "finished";
  const status = locked
    ? `TOWN ${stop.town} · LOCKED`
    : current
      ? "BUILDINGS"
      : "RESTORED";
  const label = `${stop.name}, town ${stop.town}: ${
    locked
      ? "locked"
      : current
        ? `${buildings} of ${ROUTE_66_BUILDINGS_PER_TOWN} buildings restored`
        : "restored"
  }`;

  return (
    <g
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? label : undefined}
      onClick={interactive ? onSelect : undefined}
      onKeyDown={interactive ? onKeyDown : undefined}
      onFocus={interactive ? onFocus : undefined}
      onBlur={interactive ? onBlur : undefined}
      style={interactive ? { cursor: "pointer", outline: "none" } : undefined}
      data-town={stop.town}
      data-state={state}
    >
      {interactive && (
        <rect
          x={Math.min(px, x - 14) - 4}
          y={py - 4}
          width={w + 30 + 8}
          height={PLATE_H + 8}
          fill="transparent"
        />
      )}
      {focused && (
        <rect
          x={px - 3}
          y={py - 3}
          width={w + 6}
          height={PLATE_H + 6}
          rx="11"
          fill="none"
          stroke={MIDNIGHT}
          strokeWidth="1.6"
          strokeDasharray="3 2"
        />
      )}

      <g opacity={locked ? 0.62 : 1}>
        {!locked && (
          <rect
            className={townStopAmbient(state) ? "pc-stop-alive" : undefined}
            x={px - 3}
            y={py - 3}
            width={w + 6}
            height={PLATE_H + 6}
            rx="11"
            fill={GLOW}
            opacity={current ? 0.95 : 0.8}
            filter={`url(#${ids.glow})`}
          />
        )}
        <rect
          x={px + 0.8}
          y={py + 1.4}
          width={w}
          height={PLATE_H}
          rx="8"
          fill={BROWN}
          opacity={locked ? 0.1 : 0.22}
        />
        <rect
          x={px}
          y={py}
          width={w}
          height={PLATE_H}
          rx="8"
          fill={finished ? LIT_PLATE : locked ? DORMANT_PLATE : CREAM_LIGHT}
          stroke={finished ? GOLD : locked ? GRAY_LIGHT : stop.accent}
          strokeWidth={locked ? 1 : 1.6}
        />
        {finished && (
          <rect
            x={px + 2.4}
            y={py + 2.4}
            width={w - 4.8}
            height={PLATE_H - 4.8}
            rx="6"
            fill="none"
            stroke={BRASS}
            strokeWidth="0.5"
          />
        )}
        <text
          x={tx}
          y={py + 13.2}
          fontSize={NAME_SIZE}
          fontWeight="800"
          fill={locked ? GRAY : BROWN}
          fontFamily={SERIF}
        >
          {stop.name}
        </text>
        {current ? (
          <g>
            <rect x={tx} y={py + 17.6} width="18" height="8.2" rx="4.1" fill={stop.accent} />
            <text
              x={tx + 9}
              y={py + 23.8}
              textAnchor="middle"
              fontSize={STATUS_SIZE}
              fontWeight="800"
              fill={CREAM_LIGHT}
              fontFamily={SANS}
            >
              {`${buildings}/${ROUTE_66_BUILDINGS_PER_TOWN}`}
            </text>
            <text
              x={tx + 22}
              y={py + 23.8}
              fontSize={STATUS_SIZE}
              fontWeight="800"
              letterSpacing="0.7"
              fill={stop.accentDark}
              fontFamily={SANS}
            >
              {status}
            </text>
          </g>
        ) : (
          <g>
            {finished && <path d={starPath(tx + 2.6, py + 21.8, 2.8, 1.2)} fill={GOLD} />}
            <text
              x={finished ? tx + 7.4 : tx}
              y={py + 23.8}
              fontSize={STATUS_SIZE}
              fontWeight="800"
              letterSpacing="0.7"
              fill={finished ? GOLD_DARK : GRAY}
              fontFamily={SANS}
            >
              {status}
            </text>
          </g>
        )}
      </g>

      {!locked && (
        <circle
          className={current ? "pc-road-beacon" : undefined}
          cx={x}
          cy={y}
          r={current ? 36 : 28}
          fill={`url(#${ids.beacon})`}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      )}
      {current && (
        <g>
          <circle
            cx={x}
            cy={y}
            r="17"
            fill="none"
            stroke={GLOW_DEEP}
            strokeWidth="2.2"
            opacity="0.85"
          />
          <circle
            cx={x}
            cy={y}
            r="21"
            fill="none"
            stroke={GOLD}
            strokeWidth="0.9"
            strokeDasharray="2.4 2.6"
          />
        </g>
      )}
      {selected && !current && (
        <circle
          cx={x}
          cy={y}
          r="16"
          fill="none"
          stroke={BRASS}
          strokeWidth="1.4"
          strokeDasharray="3 2.4"
        />
      )}
      <ellipse cx={x + 1} cy={y + 11.6} rx="9" ry="2" fill={SHADOW} />
      <g filter={locked ? `url(#${ids.faded})` : undefined}>
        <circle
          cx={x}
          cy={y}
          r="11.6"
          fill={locked ? GRAY_LIGHT : stop.accent}
          stroke={locked ? GRAY : finished ? GOLD : stop.accentDark}
          strokeWidth={finished ? 1.6 : 1}
        />
        <circle cx={x} cy={y} r="9" fill={locked ? CREAM_SHADE : CREAM_LIGHT} />
        <g transform={`translate(${x} ${y})`} opacity={locked ? 0.55 : 1}>
          <Landmark kind={stop.landmark} />
        </g>
      </g>
      {!locked && <MarqueeBulbs x={x} y={y} r={14.4} />}
      {locked && <LockTag x={x + 8.6} y={y + 8.4} />}
      {finished && (
        <g>
          <circle cx={x} cy={y - 13.4} r="7" fill={`url(#${ids.beacon})`} />
          <path
            d={starPath(x, y - 13.4, 4.2, 1.8)}
            fill={GOLD}
            stroke={GOLD_DARK}
            strokeWidth="0.5"
          />
          <circle cx={x} cy={y - 13.4} r="1" fill={GLOW_SOFT} />
        </g>
      )}
    </g>
  );
}
