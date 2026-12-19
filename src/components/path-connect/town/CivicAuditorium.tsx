import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { CrackedPane } from "./cedar-hollow-kit";
import { PalmTree, PeriodSedan } from "./harmony-kit";
import { CHROME, CREAM_LIGHT, GLOW, GLOW_DEEP, GLOW_SOFT, SHADOW } from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  Intercom,
  NeonWord,
  PullStation,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";
import {
  CITY_CREAM,
  DECO_GOLD,
  DECO_GOLD_DARK,
  DECO_GOLD_LIGHT,
  DEEP_TEAL,
  DEEP_TEAL_LIGHT,
  MARQUEE_RED,
  MARQUEE_RED_DARK,
  MEDIAN_GREEN_DARK,
  MIDNIGHT,
  MIDNIGHT_DARK,
  MIDNIGHT_LIGHT,
  PACIFIC_SHALLOW,
} from "./pacific-city";
import {
  Chevrons,
  CityBench,
  CityBuildingSvg,
  CityLitter,
  DECO_GLASS_DIM,
  DECO_PAINT,
  DecoPlanter,
  DecoStreetlight,
  GhostLetters,
  GhostNeon,
  NEON_TEAL,
  SANS,
  SERIF,
  SidewalkWeeds,
  StoneCracks,
} from "./pacific-city-kit";
import { PerchedGull, Seagull } from "./starlight-beach-kit";

const FRESH = {
  ...DECO_PAINT,
  board: "#f3efe4",
  ink: MIDNIGHT_DARK,
};
type Paint = Record<keyof typeof FRESH, string>;
const WORN: Paint = {
  ...wornPaint(FRESH),
  midnight: "#54575c",
  midnightDark: "#3f4146",
  glass: DECO_GLASS_DIM,
  board: "#c9c3b6",
  ink: "#5d5a55",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4f45";
const PANE_HOLE = "#3e3934";
const SHARD = "#b9c0c2";
const CONDUIT = "#b23a2e";
const BOARD = "#a99c86";
const BOARD_DARK = "#8f826d";
const LIT = "#f8e2ae";
const LIT_DEEP = "#efcd8e";
const SKIN = "#e2b48e";

const GROUND = 232;
/** The west wing from `WX0` to the west pylon under its parapet at `WING_TOP`; east mirrors it. */
const WX0 = 30;
const WING_TOP = 120;
const PIER_W = 7;
/** West-wing lounge window columns (x), `WW` wide from `WIN_TOP` to `WIN_SILL`. */
const WIN_COLS = [43, 60, 77] as const;
const WW = 11;
const WIN_TOP = 142;
const WIN_SILL = 196;
/** Transom bars across every lounge window. */
const TRANSOMS = [160, 178] as const;
/** The rusticated stone base under the wings, from the string course at `PLINTH` down. */
const PLINTH = 202;
/** The west wing's side entrance (under the middle window) and the poster cases either side. */
const WING_DOOR = { x: 58, w: 15, top: 213 };
const POSTERS = [43, 77] as const;
const POSTER = { y: 212, h: 15 };
/** The fluted pylons (x), `PY_W` wide, standing to `PY_TOP` under their stepped crowns. */
const PYLONS = [96, 208] as const;
const PY_W = 16;
const PY_TOP = 56;
const PY_PLINTH = 196;
/** The center block between the pylons, and the fly tower rising behind it. */
const CENTER = { x0: 112, x1: 208, top: 72 };
const FLY = { x0: 130, x1: 190, top: 54 };
/** The sunburst arch: jambs at `x0`/`x1` from `sill` up to `spring`, then a half round of `R`. */
const ARCH = { x0: 120, x1: 200, spring: 126, sill: 180 };
const R = 40;
/** The marquee canopy over the entrance, and the readerboard hung beneath its face. */
const MARQ = { x: 106, w: 108, deck: 180, top: 184, bottom: 199 };
const READER = { x: 114, y: 201.2, w: 92, h: 7 };
/** The five brass entrance doors (x), each `DOOR_W` wide, under a glazed transom. */
const DOORS = [124, 139, 154, 169, 184] as const;
const DOOR_W = 12;
const DOOR_TOP = 212;
/** Washroom (west pylon base) and backstage (east pylon base) windows. */
const WASH = { x: 99, y: 212, w: 8, h: 12 };
const BACKSTAGE = { x: 213, y: 212, w: 8, h: 12 };

const mirror = (x: number, w: number) => r2(320 - x - w);
/** The arch outline grown outward by `inset` on every side. */
const archD = (inset = 0) =>
  `M${ARCH.x0 - inset} ${ARCH.sill}V${ARCH.spring}A${R + inset} ${R + inset} 0 0 1 ${ARCH.x1 + inset} ${ARCH.spring}V${ARCH.sill}Z`;

/** Sunburst rays fanning from the sill center, -90° (west jamb) to 90° (east jamb). */
const RAY_DEG = Array.from({ length: 13 }, (_, i) => -90 + i * 15);
const RAY_LEN = RAY_DEG.map((deg) => {
  const a = (deg * Math.PI) / 180;
  const s = Math.abs(Math.sin(a));
  const c = Math.cos(a);
  const rise = ARCH.sill - ARCH.spring;
  if (s > 0) {
    const t = R / s;
    if (ARCH.sill - t * c >= ARCH.spring) return t;
  }
  return rise * c + Math.sqrt(rise * rise * c * c - (rise * rise - R * R));
});
/** Ray `i` at fraction `f` of its length, as an [x, y] point. */
const rayPt = (i: number, f: number): [number, number] => {
  const a = (RAY_DEG[i]! * Math.PI) / 180;
  const t = RAY_LEN[i]! * f;
  return [r2(160 + Math.sin(a) * t), r2(ARCH.sill - Math.cos(a) * t)];
};
/** The hub and the two rings of the sunburst, as fractions along every ray. */
const HUB = 0.2;
const RINGS = [0.5, 0.78] as const;
const ring = (f: number) => RAY_DEG.map((_, i) => rayPt(i, f).join(" ")).join("L");
const HUB_D = `M${ring(HUB)}Z`;
/** One pane of the sunburst: between rays `i` and `i + 1`, from fraction `f0` out to `f1`. */
const paneD = (i: number, f0: number, f1: number) =>
  `M${rayPt(i, f0).join(" ")}L${rayPt(i, f1).join(" ")}L${rayPt(i + 1, f1).join(" ")}L${rayPt(i + 1, f0).join(" ")}Z`;
/** Sunburst panes punched out at 0/8, and the ones left cracked. */
const MISSING: [number, number, number][] = [
  [2, 0.5, 0.78],
  [3, 0.78, 1],
  [5, 0.78, 1],
  [7, HUB, 0.5],
  [8, 0.5, 0.78],
  [9, 0.78, 1],
  [10, HUB, 0.5],
];
const CRACKED: [number, number, number][] = [
  [1, 0.78, 1],
  [4, 0.5, 0.78],
  [6, 0.78, 1],
  [11, 0.5, 0.78],
];

const MARQ_BULBS: [number, number][] = [184.6, 196.4].flatMap((y) =>
  Array.from({ length: 21 }, (_, i): [number, number] => [MARQ.x + 4 + i * 5, y]),
);
const READER_TEXT = "TONIGHT · SYMPHONY POPS";

/* ---------------------------------------------------------------------------------------------
 * Roof, wings, pylons and the center block
 * -------------------------------------------------------------------------------------------*/

/** A point on the quadratic roof curve from (`x0`, 124) over (160, `cy`) to (320 - `x0`, 124). */
const roofPt = (x0: number, cy: number, t: number) =>
  [
    r2((1 - t) ** 2 * x0 + 2 * t * (1 - t) * 160 + t * t * (320 - x0)),
    r2((1 - t) ** 2 * 124 + 2 * t * (1 - t) * cy + t * t * 124),
  ].join(" ");

/** The curved, stepped roof shell over the hall and the fly tower rising behind the arch. */
function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  const ribs = Array.from({ length: 15 }, (_, i) => 0.06 + i * 0.0629);
  return (
    <g>
      <path d="M54 124Q160 4 266 124Z" fill={p.deep} />
      <path d="M68 124Q160 22 252 124Z" fill={p.shade} />
      <path
        d={ribs.map((t) => `M${roofPt(54, 4, t)}L${roofPt(68, 22, t)}`).join("")}
        stroke={p.shade}
        strokeWidth="0.7"
        opacity="0.8"
      />
      <path
        d={ribs.map((t) => `M${roofPt(68, 22, t)}L${roofPt(84, 44, t)}`).join("")}
        stroke={p.deep}
        strokeWidth="0.6"
        opacity="0.55"
      />
      <path d="M54 124Q160 4 266 124" stroke={p.gold} strokeWidth="1.1" fill="none" />
      <path d="M68 124Q160 22 252 124" stroke={p.goldDark} strokeWidth="0.7" fill="none" />
      <rect
        x={FLY.x0}
        y={FLY.top}
        width={FLY.x1 - FLY.x0}
        height={CENTER.top - FLY.top}
        fill={p.stone}
      />
      <rect
        x={FLY.x0 + 10}
        y={FLY.top - 5}
        width={FLY.x1 - FLY.x0 - 20}
        height="5"
        fill={p.stone}
      />
      <path
        d={`M${FLY.x0 - 1} ${FLY.top}h${FLY.x1 - FLY.x0 + 2}M${FLY.x0 + 9} ${FLY.top - 5}h${FLY.x1 - FLY.x0 - 18}`}
        stroke={p.gold}
        strokeWidth="1"
      />
      <path
        d={[140, 150, 170, 180].map((x) => `M${x} ${FLY.top + 4}V${CENTER.top}`).join("")}
        stroke={p.shade}
        strokeWidth="1.4"
      />
      {[152, 162].map((x) => (
        <g key={x}>
          <rect x={x} y={FLY.top + 4} width="6" height="10" fill={p.tealDark} />
          <path
            d={`M${x} ${FLY.top + 6.5}h6M${x} ${FLY.top + 9}h6M${x} ${FLY.top + 11.5}h6`}
            stroke={p.shade}
            strokeWidth="0.7"
          />
        </g>
      ))}
      <rect
        x={FLY.x1 - 12}
        y={FLY.top}
        width="12"
        height={CENTER.top - FLY.top}
        fill={p.deep}
        opacity="0.22"
      />
      {worn && (
        <g>
          <path d="M76 104l7 -5 5 4 -2 6 -7 1z" fill={HOLE} opacity="0.85" />
          <path d="M232 98l9 2 -1 7 -9 -2z" fill="#6f6a62" opacity="0.8" />
          <path d="M236 98l-1 9M240 99l-1 8" stroke="#55514b" strokeWidth="0.5" />
          <Grime streaks="M142 58v12M176 58v14" />
        </g>
      )}
    </g>
  );
}

/** The west wing in its own coordinates; the east wing is the same drawn through a mirror. */
function Wing({ p, worn }: { p: Paint; worn?: boolean }) {
  const x1 = PYLONS[0];
  const fx = WX0 + PIER_W;
  const { x: dx, w: dw, top: dt } = WING_DOOR;
  return (
    <g>
      <rect x={WX0} y={WING_TOP} width={x1 - WX0} height={GROUND - WING_TOP} fill={p.wall} />
      {[50, 74].map((bx) => (
        <g key={bx}>
          <rect x={bx} y={WING_TOP - 5} width="12" height="5" fill={p.light} />
          <rect x={bx + 3} y={WING_TOP - 8} width="6" height="3" fill={p.light} />
          <path
            d={`M${bx} ${WING_TOP - 5}h12M${bx + 3} ${WING_TOP - 8}h6`}
            stroke={p.gold}
            strokeWidth="0.7"
          />
        </g>
      ))}
      <rect x={WX0} y={WING_TOP - 2.4} width={x1 - WX0} height="3" fill={p.gold} />
      <rect x={fx} y={WING_TOP + 5} width={x1 - fx} height="7" fill={p.teal} />
      <path
        d={`M${fx} ${WING_TOP + 5}H${x1}M${fx} ${WING_TOP + 12}H${x1}`}
        stroke={p.gold}
        strokeWidth="0.7"
      />
      <Chevrons x={fx + 1} y={WING_TOP + 10.6} w={x1 - fx - 2} color={p.gold} step={5.25} />
      {WIN_COLS.map((x) => (
        <g key={x}>
          <rect x={x + 0.6} y={WIN_TOP - 4} width={WW - 1.2} height="3" fill={p.teal} />
          <rect x={x + 2.6} y={WIN_TOP - 6} width={WW - 5.2} height="2.2" fill={p.teal} />
          <path d={`M${x + 2.6} ${WIN_TOP - 6}h${WW - 5.2}`} stroke={p.gold} strokeWidth="0.6" />
          <rect
            x={x - 1.4}
            y={WIN_TOP - 1.4}
            width={WW + 2.8}
            height={WIN_SILL - WIN_TOP + 2.8}
            fill={p.teal}
          />
          <rect x={x} y={WIN_TOP} width={WW} height={WIN_SILL - WIN_TOP} fill={p.glass} />
          <path
            d={
              `M${x + WW / 2} ${WIN_TOP}V${WIN_SILL}` +
              TRANSOMS.map((y) => `M${x} ${y}h${WW}`).join("")
            }
            stroke={p.tealDark}
            strokeWidth="0.6"
          />
          <path d={`M${x - 2} ${WIN_SILL + 1.8}h${WW + 4}`} stroke={p.gold} strokeWidth="1" />
          <rect x={x} y={WIN_SILL + 3} width={WW} height="3.4" fill={p.tealDark} />
          <path
            d={`M${x + 1.6} ${WIN_SILL + 3}v3.4M${x + 4} ${WIN_SILL + 3}v3.4M${x + 7} ${WIN_SILL + 3}v3.4M${x + 9.4} ${WIN_SILL + 3}v3.4`}
            stroke={p.gold}
            strokeWidth="0.5"
          />
        </g>
      ))}
      <rect x={WX0} y={PLINTH - 1.6} width={x1 - WX0} height="2" fill={p.shade} />
      <rect x={WX0} y={PLINTH} width={x1 - WX0} height={GROUND - PLINTH} fill={p.stone} />
      <path d={`M${WX0} ${PLINTH + 0.6}H${x1}`} stroke={p.gold} strokeWidth="0.8" />
      <path
        d={[210, 218, 226].map((y) => `M${WX0} ${y}H${x1}`).join("")}
        stroke={p.deep}
        strokeWidth="0.6"
        opacity="0.45"
      />
      {POSTERS.map((x) => (
        <g key={x}>
          <rect x={x - 1} y={POSTER.y - 1} width={WW + 2} height={POSTER.h + 2} fill={p.goldDark} />
          <rect x={x} y={POSTER.y} width={WW} height={POSTER.h} fill={p.tealDark} />
        </g>
      ))}
      <rect x={dx - 2} y={dt - 4} width={dw + 4} height="3" fill={p.light} />
      <rect x={dx + 3} y={dt - 6} width={dw - 6} height="2" fill={p.light} />
      <path
        d={`M${dx - 2} ${dt - 4}h${dw + 4}M${dx + 3} ${dt - 6}h${dw - 6}`}
        stroke={p.gold}
        strokeWidth="0.6"
      />
      <rect x={dx - 1} y={dt - 1} width={dw + 2} height={GROUND - dt + 1} fill={p.goldDark} />
      <rect x={dx} y={dt} width={dw} height={GROUND - dt} fill={p.teal} />
      <path d={`M${dx + dw / 2} ${dt}V${GROUND}`} stroke={p.tealDark} strokeWidth="0.7" />
      {[dx + dw / 4, dx + (3 * dw) / 4].map((cx) => (
        <circle
          key={cx}
          cx={cx}
          cy={dt + 6}
          r="2"
          fill={p.glass}
          stroke={p.gold}
          strokeWidth="0.6"
        />
      ))}
      <rect x={dx + 0.6} y={GROUND - 3} width={dw - 1.2} height="2.4" fill={p.gold} opacity="0.8" />
      <rect
        x={WX0}
        y={WING_TOP - 10}
        width={PIER_W}
        height={GROUND - WING_TOP + 10}
        fill={p.light}
      />
      <rect x={WX0 + 1.5} y={WING_TOP - 14} width={PIER_W - 3} height="4" fill={p.light} />
      <rect x={WX0 + 2.8} y={WING_TOP - 17} width="1.4" height="3" fill={p.gold} />
      <path
        d={`M${WX0 - 0.6} ${WING_TOP - 10}h${PIER_W + 1.2}M${WX0 + 1.5} ${WING_TOP - 14}h${PIER_W - 3}`}
        stroke={p.gold}
        strokeWidth="0.8"
      />
      <path
        d={`M${WX0 + 2.3} ${WING_TOP - 4}V${PLINTH - 4}M${WX0 + 4.7} ${WING_TOP - 4}V${PLINTH - 4}`}
        stroke={p.shade}
        strokeWidth="0.8"
      />
      <rect
        x={WX0}
        y={WING_TOP - 10}
        width="2"
        height={GROUND - WING_TOP + 10}
        fill="white"
        opacity={worn ? 0.05 : 0.2}
      />
    </g>
  );
}

/** A fluted pylon at `x` with its gold capital, chevron fan relief and stepped crown. */
function Pylon({ x, p, worn }: { x: number; p: Paint; worn?: boolean }) {
  const cx = x + PY_W / 2;
  const flutes = [3, 5.5, 8, 10.5, 13];
  return (
    <g>
      <rect x={x} y={PY_TOP} width={PY_W} height={GROUND - PY_TOP} fill={p.light} />
      <rect x={x + 2} y={PY_TOP - 6} width={PY_W - 4} height="6" fill={p.light} />
      <rect x={x + 4.5} y={PY_TOP - 11} width={PY_W - 9} height="5" fill={p.light} />
      <rect x={cx - 1.1} y={PY_TOP - 15} width="2.2" height="4" fill={p.gold} />
      <circle cx={cx} cy={PY_TOP - 16} r="1.3" fill={p.gold} />
      <path
        d={`M${x - 1} ${PY_TOP}h${PY_W + 2}M${x + 1.4} ${PY_TOP - 6}h${PY_W - 2.8}M${x + 4} ${PY_TOP - 11}h${PY_W - 8}`}
        stroke={p.gold}
        strokeWidth="1.2"
      />
      <rect x={x} y={PY_TOP + 5} width={PY_W} height="3" fill={p.gold} />
      <rect x={x} y={PY_TOP + 8} width={PY_W} height="2.4" fill={p.teal} />
      <path
        d={[0, 4, 8].map((k) => `M${x + 3} ${PY_TOP + 20 + k}l5 -4l5 4`).join("")}
        stroke={p.gold}
        strokeWidth="0.8"
        fill="none"
      />
      <path
        d={flutes.map((f) => `M${x + f} ${PY_TOP + 30}V${PY_PLINTH - 4}`).join("")}
        stroke={p.shade}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d={flutes.map((f) => `M${x + f + 0.9} ${PY_TOP + 31}V${PY_PLINTH - 5}`).join("")}
        stroke="white"
        strokeWidth="0.45"
        opacity={worn ? 0.15 : 0.55}
      />
      <rect
        x={x + PY_W - 3.6}
        y={PY_TOP - 6}
        width="3.6"
        height={PY_PLINTH - PY_TOP + 6}
        fill={p.deep}
        opacity="0.2"
      />
      <rect x={x - 2.6} y={PY_PLINTH - 1.6} width={PY_W + 5.2} height="2" fill={p.shade} />
      <rect x={x - 2} y={PY_PLINTH} width={PY_W + 4} height={GROUND - PY_PLINTH} fill={p.stone} />
      <path d={`M${x - 2} ${PY_PLINTH + 1}h${PY_W + 4}`} stroke={p.gold} strokeWidth="0.8" />
      <path
        d={`M${x - 2} 210h${PY_W + 4}M${x - 2} 226h${PY_W + 4}`}
        stroke={p.deep}
        strokeWidth="0.6"
        opacity="0.45"
      />
    </g>
  );
}

/** The radiating glazing bars, hub and rings of the arched sunburst window. */
function Sunburst({ color, hub }: { color: string; hub: string }) {
  return (
    <g>
      <path
        d={
          RAY_DEG.slice(1, -1)
            .map((_, k) => `M${rayPt(k + 1, HUB).join(" ")}L${rayPt(k + 1, 1).join(" ")}`)
            .join("") + RINGS.map((f) => `M${ring(f)}`).join("")
        }
        stroke={color}
        strokeWidth="0.8"
        strokeLinejoin="round"
        fill="none"
      />
      <path d={HUB_D} fill={hub} stroke={color} strokeWidth="0.8" />
      <path
        d={`M${rayPt(0, HUB * 0.5).join(" ")}L${rayPt(12, HUB * 0.5).join(" ")}`}
        stroke={color}
        strokeWidth="0.5"
      />
    </g>
  );
}

/** The center block: gold coping, chevron frieze, pilasters and the framed sunburst arch. */
function Center({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x0, x1, top } = CENTER;
  const apex = ARCH.spring - R;
  return (
    <g>
      <rect x={x0} y={top} width={x1 - x0} height={GROUND - top} fill={p.wall} />
      <rect x={x0} y={top - 1.6} width={x1 - x0} height="3" fill={p.gold} />
      <rect x={x0} y={top + 3.4} width={x1 - x0} height="6" fill={p.teal} />
      <path
        d={`M${x0} ${top + 3.4}H${x1}M${x0} ${top + 9.4}H${x1}`}
        stroke={p.gold}
        strokeWidth="0.6"
      />
      <Chevrons x={x0 + 1.5} y={top + 8.2} w={x1 - x0 - 3} color={p.gold} step={5.5} />
      {[114.4, 202].map((x) => (
        <g key={x}>
          <rect x={x} y={top + 12} width="3.6" height={ARCH.sill - top - 12} fill={p.light} />
          <path d={`M${x + 1.8} ${top + 14}V${ARCH.sill}`} stroke={p.gold} strokeWidth="0.5" />
        </g>
      ))}
      <path d={archD(4)} fill={p.gold} />
      <path d={archD(2.2)} fill={p.teal} />
      <path d={archD(0)} fill={p.glass} />
      <Sunburst color={p.tealDark} hub={p.gold} />
      <path
        d={`M${ARCH.x0 - 5} ${ARCH.sill}h${ARCH.x1 - ARCH.x0 + 10}v2.4h-${ARCH.x1 - ARCH.x0 + 10}z`}
        fill={p.shade}
      />
      <path
        d={`M155 ${apex - 7}h10l-1.6 9.4h-6.8z`}
        fill={p.light}
        stroke={p.gold}
        strokeWidth="0.8"
      />
      <path d={`M158 ${apex - 4}h4l-0.8 4h-2.4z`} fill={p.gold} />
      <rect
        x={x0}
        y={top}
        width="3"
        height={GROUND - top}
        fill="white"
        opacity={worn ? 0.05 : 0.16}
      />
    </g>
  );
}

/** The five brass entrance doors with chevron grilles and push bars, under a glazed transom. */
function Doors({ p }: { p: Paint }) {
  return (
    <g>
      <rect
        x="121.6"
        y={DOOR_TOP - 4}
        width="76.8"
        height={GROUND - DOOR_TOP + 4}
        fill={p.goldDark}
      />
      <rect x="123" y={DOOR_TOP - 3} width="74" height="2" fill={p.glass} />
      {DOORS.map((x) => (
        <g key={x}>
          <rect x={x} y={DOOR_TOP} width={DOOR_W} height={GROUND - DOOR_TOP} fill={p.gold} />
          <rect
            x={x + 1.4}
            y={DOOR_TOP + 1.6}
            width={DOOR_W - 2.8}
            height={GROUND - DOOR_TOP - 3}
            fill={p.glass}
          />
          <DoorGrille x={x} color={p.goldDark} />
        </g>
      ))}
    </g>
  );
}

/** The center bar, chevron grille and push bars of the door at `x`. */
function DoorGrille({ x, color }: { x: number; color: string }) {
  return (
    <g>
      <path
        d={`M${x + DOOR_W / 2} ${DOOR_TOP + 1.6}V${GROUND - 1.4}M${x + 1.4} ${DOOR_TOP + 7}l4.6 -3.4l4.6 3.4M${x + 1.4} ${DOOR_TOP + 10}l4.6 -3.4l4.6 3.4`}
        stroke={color}
        strokeWidth="0.6"
        fill="none"
      />
      <path d={`M${x + 2.6} 223h2.4M${x + 7} 223h2.4`} stroke={DECO_GOLD_LIGHT} strokeWidth="1" />
    </g>
  );
}

/** The marquee canopy: gold deck, rounded end caps, midnight face and the hung readerboard. */
function Marquee({ p, children }: { p: Paint; children?: ReactNode }) {
  const { x, w, deck, top, bottom } = MARQ;
  return (
    <g>
      <path d={`M${x - 6} ${deck}H${x + w + 6}L${x + w} ${top}H${x}Z`} fill={p.goldDark} />
      <path d={`M${x - 6} ${deck}H${x + w + 6}`} stroke={p.goldLight} strokeWidth="0.8" />
      <path
        d={`M${x + 10} ${READER.y}v-2M${x + w - 10} ${READER.y}v-2`}
        stroke={p.goldDark}
        strokeWidth="0.8"
      />
      <rect
        x={READER.x}
        y={READER.y}
        width={READER.w}
        height={READER.h}
        fill={p.board}
        stroke={p.goldDark}
        strokeWidth="0.7"
      />
      <rect x={x - 3.4} y={top} width="4" height={bottom - top} rx="1.8" fill={p.gold} />
      <rect x={x + w - 0.6} y={top} width="4" height={bottom - top} rx="1.8" fill={p.gold} />
      <rect x={x} y={top} width={w} height={bottom - top} fill={p.midnight} />
      <path
        d={`M${x} ${top + 0.6}H${x + w}M${x} ${bottom - 0.6}H${x + w}`}
        stroke={p.teal}
        strokeWidth="1.2"
      />
      <rect x={x - 2} y={bottom} width={w + 4} height="2.2" fill={p.midnightDark} />
      {children}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lit interiors
 * -------------------------------------------------------------------------------------------*/

/** One lit lounge window at `x`: a pendant lamp in the head, drapes tied back, guests below. */
function LoungeWindow({ x, drape, tone }: { x: number; drape: string; tone: number }) {
  const cx = x + WW / 2;
  const mid = TRANSOMS[0];
  return (
    <g>
      <rect x={x} y={WIN_TOP} width={WW} height={WIN_SILL - WIN_TOP} fill={LIT} />
      <rect x={x} y={WIN_TOP} width={WW} height={mid - WIN_TOP} fill={LIT_DEEP} opacity="0.7" />
      <path d={`M${cx} ${WIN_TOP}v5`} stroke={DECO_GOLD_DARK} strokeWidth="0.5" />
      <path d={`M${cx - 2.4} ${WIN_TOP + 7}l1 -2h2.8l1 2z`} fill={DECO_GOLD} />
      <circle cx={cx} cy={WIN_TOP + 8} r="1.2" fill={GLOW_SOFT} />
      <path
        d={`M${x} ${mid}h3.4q-2.6 10 0 17q-1.6 9 0.4 18h-3.8zM${x + WW} ${mid}h-3.4q2.6 10 0 17q1.6 9 -0.4 18h3.8z`}
        fill={drape}
        opacity="0.85"
      />
      {tone !== 1 && (
        <g fill={MIDNIGHT} opacity="0.4">
          <circle cx={x + (tone ? 7 : 4)} cy={WIN_SILL - 9} r="1.4" />
          <path d={`M${x + (tone ? 5 : 2)} ${WIN_SILL}v-4.6q2 -2.6 4 0v4.6z`} />
        </g>
      )}
      <path
        d={`M${cx} ${WIN_TOP}V${mid}` + TRANSOMS.map((y) => `M${x} ${y}h${WW}`).join("")}
        stroke={DEEP_TEAL}
        strokeWidth="0.6"
        opacity="0.8"
      />
    </g>
  );
}

/** One wing's lounge lighting: every tall window aglow and the side door's portholes lit. */
function LoungeLights({ east, glow, drape }: { east?: boolean; glow: string; drape: string }) {
  const at = (x: number, w: number) => (east ? mirror(x, w) : x);
  const door = at(WING_DOOR.x, WING_DOOR.w);
  return (
    <g>
      <GlowSpot cx={east ? 254 : 66} cy={168} r={40} glow={glow} />
      {WIN_COLS.map((x, i) => (
        <LoungeWindow key={x} x={at(x, WW)} drape={drape} tone={i} />
      ))}
      <GlowSpot cx={door + WING_DOOR.w / 2} cy={WING_DOOR.top + 6} r={9} glow={glow} />
      {[door + WING_DOOR.w / 4, door + (3 * WING_DOOR.w) / 4].map((cx) => (
        <circle key={cx} cx={cx} cy={WING_DOOR.top + 6} r="1.7" fill={GLOW_SOFT} />
      ))}
    </g>
  );
}

/** The lobby beyond the brass doors aglow over its red carpet. */
function LobbyLights({ glow }: { glow: string }) {
  return (
    <g>
      <GlowSpot cx={160} cy={GROUND - 10} r={34} glow={glow} />
      <rect x="123" y={DOOR_TOP - 3} width="74" height="2" fill={GLOW_SOFT} />
      {DOORS.map((x) => (
        <g key={x}>
          <rect
            x={x + 1.4}
            y={DOOR_TOP + 1.6}
            width={DOOR_W - 2.8}
            height={GROUND - DOOR_TOP - 3}
            fill={x === 154 ? LIT : LIT_DEEP}
          />
          <rect
            x={x + 1.4}
            y={GROUND - 5}
            width={DOOR_W - 2.8}
            height="3.6"
            fill={MARQUEE_RED}
            opacity="0.7"
          />
          <DoorGrille x={x} color={DECO_GOLD_DARK} />
        </g>
      ))}
    </g>
  );
}

/** The great hall seen through the sunburst: a tiered chandelier over the mezzanine crowd. */
function HallLights({ glow, clip }: { glow: string; clip: string }) {
  const apex = ARCH.spring - R;
  return (
    <g>
      <GlowSpot cx={160} cy={136} r={72} glow={glow} />
      <defs>
        <clipPath id={clip}>
          <path d={archD(0)} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect
          x={ARCH.x0}
          y={apex}
          width={ARCH.x1 - ARCH.x0}
          height={ARCH.sill - apex}
          fill={LIT_DEEP}
        />
        <circle cx="160" cy="118" r="34" fill={LIT} />
        <circle cx="160" cy="116" r="16" fill={GLOW_SOFT} opacity="0.8" />
        <rect
          x={ARCH.x0}
          y="160"
          width={ARCH.x1 - ARCH.x0}
          height="20"
          fill={DECO_GOLD_LIGHT}
          opacity="0.7"
        />
        <g fill={MIDNIGHT} opacity="0.42">
          {Array.from({ length: 11 }, (_, k) => {
            const hx = 124 + k * 7.2;
            return (
              <g key={k}>
                <circle cx={hx} cy={157 - (k % 2)} r="1.6" />
                <path d={`M${hx - 2.2} 162v-2.6q2.2 -2 4.4 0v2.6z`} />
              </g>
            );
          })}
        </g>
        <path d="M120 162H200" stroke={MARQUEE_RED_DARK} strokeWidth="2.4" />
        <path d="M120 163.6H200" stroke={DECO_GOLD} strokeWidth="0.6" />
        <path
          d={Array.from({ length: 16 }, (_, k) => `M${123 + k * 5} 165v14`).join("")}
          stroke={DECO_GOLD_DARK}
          strokeWidth="0.5"
          opacity="0.6"
        />
        <path d={`M160 ${apex}V106`} stroke={DECO_GOLD_DARK} strokeWidth="0.6" />
        <path d="M151 112h18l-3 -4h-12z" fill={DECO_GOLD} />
        <path d="M153.6 117h12.8l-2.4 -3.6h-8z" fill={DECO_GOLD} />
        <path d="M157 121h6l-1.4 -3h-3.2z" fill={DECO_GOLD_DARK} />
        {[151.5, 155, 158.5, 161.5, 165, 168.5].map((bx) => (
          <circle key={bx} cx={bx} cy="112.6" r="0.9" fill="white" opacity="0.9" />
        ))}
        {[154.6, 158.2, 161.8, 165.4].map((bx) => (
          <path key={bx} d={`M${bx} 117v2.4`} stroke={DECO_GOLD_LIGHT} strokeWidth="0.6" />
        ))}
      </g>
      <Sunburst color={DECO_GOLD_DARK} hub={DECO_GOLD} />
    </g>
  );
}

/** A tiled washroom window, lit, at `w`. */
function WashroomWindow({ glow }: { glow: string }) {
  const { x, y, w, h } = WASH;
  return (
    <g>
      <GlowSpot cx={x + w / 2} cy={y + h / 2} r={10} glow={glow} />
      <rect x={x} y={y} width={w} height={h} fill="#e3f1f2" />
      <path
        d={`M${x} ${y + 7.4}h${w}M${x} ${y + 9.4}h${w}`}
        stroke={PACIFIC_SHALLOW}
        strokeWidth="1"
      />
      <rect x={x} y={y} width={w} height={h} fill={GLOW_SOFT} opacity="0.45" />
      <path d={`M${x} ${y + h / 2 - 2}h${w}`} stroke={MIDNIGHT_DARK} strokeWidth="0.5" />
    </g>
  );
}

/** A 1950s chrome ribbon-grille stage microphone on a tripod stand, ground point (`x`, `y`). */
function StageMic({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.3} rx="5" ry="0.9" fill={SHADOW} />
      <path
        d={`M${x - 4.4} ${y}l4.4 -2.6l4.4 2.6`}
        stroke="#4a4a48"
        strokeWidth="0.9"
        fill="none"
      />
      <path d={`M${x} ${y - 2.6}V${y - 16}`} stroke={CHROME} strokeWidth="0.9" />
      <path
        d={`M${x - 3} ${y - 18}q0 3.2 3 3.2q3 0 3 -3.2`}
        stroke="#6b6b66"
        strokeWidth="0.6"
        fill="none"
      />
      <rect
        x={x - 2.4}
        y={y - 23.4}
        width="4.8"
        height="7"
        rx="2.3"
        fill="#d9d8d2"
        stroke="#6b6b66"
        strokeWidth="0.45"
      />
      <path
        d={[-21.6, -20.2, -18.8, -17.4].map((dy) => `M${x - 1.6} ${y + dy}h3.2`).join("")}
        stroke="#6b6b66"
        strokeWidth="0.4"
      />
      <path d={`M${x} ${y - 23.4}v7`} stroke="white" strokeWidth="0.4" opacity="0.6" />
      <path d={`M${x} ${y - 3}q-8 3.4 -16 2.4`} stroke="#3b3a38" strokeWidth="0.5" fill="none" />
    </g>
  );
}

/** A concertgoer in evening dress, ground point (`x`, `y`), about 20 tall. */
function Concertgoer({
  x,
  y,
  look,
  color,
  hair,
}: {
  x: number;
  y: number;
  look: "gown" | "tux";
  color: string;
  hair: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0.4" rx="3.6" ry="0.9" fill={SHADOW} />
      {look === "gown" ? (
        <g>
          <path d="M-1.8 -11.4h3.6l2.8 11.4h-9.2z" fill={color} />
          <path d="M-1.8 -11.4h3.6l-0.4 -4.4h-2.8z" fill={color} />
          <path d="M-1.8 -11.4h3.6" stroke={DECO_GOLD} strokeWidth="0.5" />
          <path
            d="M-1.8 -15l-1.2 4.6M1.8 -15l1.2 4.6"
            stroke={SKIN}
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <path d="M-2.6 -15.4q2.6 1.8 5.2 0l0.4 1.6q-3 1.6 -6 0z" fill={CREAM_LIGHT} />
          <circle cx="0" cy="-17.6" r="1.9" fill={SKIN} />
          <path
            d="M-2 -17.8q0.2 -2.6 2 -2.6q1.8 0 2 2.6q-1 -1.2 -2 -1.2q-1 0 -2 1.2z"
            fill={hair}
          />
          <circle cx="1.2" cy="-19.8" r="1.1" fill={hair} />
        </g>
      ) : (
        <g>
          <path d="M-1 0v-7.4M1 0v-7.4" stroke={MIDNIGHT_DARK} strokeWidth="1.5" />
          <path d="M-2 0h1.6M0.4 0h1.6" stroke="#111" strokeWidth="0.8" />
          <path d="M-2.6 -6.8h5.2l0.2 -8.6h-5.6z" fill={color} />
          <path d="M-1 -15.4h2l-1 4z" fill="white" />
          <path d="M-1.2 -14.8l1.2 0.6l1.2 -0.6v1.2l-1.2 -0.6l-1.2 0.6z" fill="#111" />
          <path
            d="M-2.8 -14.6l-0.6 6.6M2.8 -14.6l0.6 6.6"
            stroke={color}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="0" cy="-17.2" r="1.9" fill={SKIN} />
          <path d="M-2 -17.4q2 -3 4 0q-2 -1 -4 0z" fill={hair} />
        </g>
      )}
    </g>
  );
}

/** Brass stanchions and velvet ropes lining the red carpet from the doors to the curb. */
function RedCarpet() {
  return (
    <g>
      <path d="M141 232H179L184 255H136Z" fill={MARQUEE_RED} />
      <path d="M141 232L136 255M179 232L184 255" stroke={DECO_GOLD} strokeWidth="0.8" />
      <path d="M142 236H178" stroke={MARQUEE_RED_DARK} strokeWidth="0.6" opacity="0.6" />
      {[
        [137.6, 238],
        [136.4, 250],
        [182.4, 238],
        [183.6, 250],
      ].map(([sx, sy]) => (
        <g key={`${sx}-${sy}`}>
          <ellipse cx={sx} cy={sy! + 0.2} rx="1.8" ry="0.5" fill={DECO_GOLD_DARK} />
          <path d={`M${sx} ${sy}v-6`} stroke={DECO_GOLD} strokeWidth="0.9" />
          <circle cx={sx} cy={sy! - 6.4} r="0.8" fill={DECO_GOLD_LIGHT} />
        </g>
      ))}
      <path
        d="M137.6 232.6Q136.6 239 136.4 244.6M182.4 232.6Q183.4 239 183.6 244.6"
        stroke={MARQUEE_RED_DARK}
        strokeWidth="0.9"
        fill="none"
      />
    </g>
  );
}

/** Two concert bills in a poster case at `x`: the symphony and the jazz revue. */
function Poster({ x, kind }: { x: number; kind: number }) {
  const { y, h } = POSTER;
  return kind ? (
    <g>
      <rect x={x} y={y} width={WW} height={h} fill={DEEP_TEAL} />
      <path
        d={`M${x + 5.5} ${y + 2}l1 2.6h2.6l-2 1.6 0.8 2.6-2.4-1.6-2.4 1.6 0.8-2.6-2-1.6h2.6z`}
        fill={DECO_GOLD_LIGHT}
      />
      <path
        d={`M${x + 2} ${y + 11}h7M${x + 3} ${y + 13}h5`}
        stroke={CITY_CREAM}
        strokeWidth="0.9"
      />
    </g>
  ) : (
    <g>
      <rect x={x} y={y} width={WW} height={h} fill={MARQUEE_RED} />
      <circle cx={x + 5.5} cy={y + 5.4} r="3.4" fill={DECO_GOLD} />
      <path
        d={`M${x + 5.5} ${y + 2.4}v6M${x + 3.6} ${y + 5.4}h3.8`}
        stroke={MARQUEE_RED_DARK}
        strokeWidth="0.6"
      />
      <path
        d={`M${x + 2} ${y + 11}h7M${x + 3} ${y + 13}h5`}
        stroke={CITY_CREAM}
        strokeWidth="0.9"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Ruin
 * -------------------------------------------------------------------------------------------*/

/** Weathering painted over the run-down shell: punched-out sunburst panes, cracks and soot. */
function Ruin() {
  return (
    <g>
      {MISSING.map(([i, f0, f1]) => (
        <g key={`${i}-${f0}`}>
          <path d={paneD(i, f0, f1)} fill={PANE_HOLE} />
          <path
            d={`M${rayPt(i, f0).join(" ")}L${rayPt(i, (f0 + f1) / 2).join(" ")}L${rayPt(i + 1, f0 + (f1 - f0) * 0.3).join(" ")}Z`}
            fill={SHARD}
            opacity="0.85"
          />
        </g>
      ))}
      {CRACKED.map(([i, f0, f1]) => {
        const [ax, ay] = rayPt(i, (f0 + f1) / 2);
        const [bx, by] = rayPt(i + 1, f1);
        const [cx, cy] = rayPt(i + 1, f0);
        const mx = r2((ax + bx + cx) / 3);
        const my = r2((ay + by + cy) / 3);
        return (
          <path
            key={`${i}-${f0}`}
            d={`M${mx} ${my}L${ax} ${ay}M${mx} ${my}L${bx} ${by}M${mx} ${my}L${cx} ${cy}`}
            stroke="white"
            strokeWidth="0.5"
            opacity="0.85"
          />
        );
      })}
      <CrackedPane x={WIN_COLS[1]} y={TRANSOMS[0]} w={WW} h={18} />
      <CrackedPane x={mirror(WIN_COLS[2], WW)} y={WIN_TOP} w={WW} h={18} />
      <Grime
        streaks="M36 116v60M54 124v30M90 126v66M100 60v100M110 64v80M126 76v20M194 76v16M212 60v110M222 64v70M232 126v40M268 124v54M286 116v70M150 196v6M170 196v6"
        flecks={[
          [64, 132],
          [246, 140],
          [118, 100],
        ]}
      />
      <StoneCracks x={36} y={150} s={0.9} />
      <StoneCracks x={100} y={92} s={0.8} />
      <StoneCracks x={212} y={160} s={1} />
      <StoneCracks x={270} y={206} s={0.9} />
      <StoneCracks x={48} y={214} s={0.7} />
      <StoneCracks x={186} y={86} s={0.7} />
      <path
        d="M80 118l7 -1 2 3 -8 1zM226 228l9 -3 5 3zM34 230l6 -4 4 4z"
        fill="#8c8576"
        opacity="0.9"
      />
      <path d="M104 64l5 -1 1 4 -5 1z" fill="#9a907f" opacity="0.8" />
      {POSTERS.flatMap((x) => [x, mirror(x, WW)]).map((x, k) => (
        <path
          key={x}
          d={`M${x} ${POSTER.y}h${k % 2 ? 7 : 11}l-2 ${k % 2 ? 6 : 4} 1.6 3 -3 2.4H${x}z`}
          fill={k % 2 ? "#b9a99a" : "#c4b8a2"}
          opacity="0.9"
        />
      ))}
    </g>
  );
}

/** Plywood nailed over a window or door opening. */
function Plywood({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x - 0.6} y={y} width={w + 1.2} height={h} fill={BOARD} />
      <path
        d={`M${x + w * 0.3} ${y + 2}q1 ${h * 0.4} -0.6 ${h - 4}M${x + w * 0.7} ${y + 4}q-1 ${h * 0.3} 0.4 ${h - 6}`}
        stroke={BOARD_DARK}
        strokeWidth="0.5"
        fill="none"
      />
      {[
        [x + 1, y + 1.4],
        [x + w - 1, y + 1.4],
        [x + 1, y + h - 1.4],
        [x + w - 1, y + h - 1.4],
      ].map(([nx, ny]) => (
        <circle key={`${nx}-${ny}`} cx={nx} cy={ny} r="0.6" fill="#6f6252" />
      ))}
    </g>
  );
}

/** Boards over one wing: a plywood sheet, crossed planks and the side door sealed. */
function WingBoards({ east }: { east?: boolean }) {
  const at = (x: number, w: number) => (east ? mirror(x, w) : x);
  const ply = at(WIN_COLS[east ? 0 : 0], WW);
  const planks = at(WIN_COLS[east ? 1 : 2], WW);
  const door = at(WING_DOOR.x, WING_DOOR.w);
  return (
    <g>
      <Plywood x={ply} y={WIN_TOP} w={WW} h={WIN_SILL - WIN_TOP} />
      <Boards x={planks} y={WIN_TOP + 4} w={WW} h={22} />
      <Boards x={planks} y={WIN_TOP + 28} w={WW} h={22} />
      <Plywood x={door} y={WING_DOOR.top} w={WING_DOOR.w} h={GROUND - WING_DOOR.top} />
      <Boards x={door} y={WING_DOOR.top} w={WING_DOOR.w} h={GROUND - WING_DOOR.top} />
    </g>
  );
}

/** The marquee hanging askew: dead tubing, empty sockets and a readerboard missing its letters. */
function SaggingMarquee() {
  return (
    <g transform={`rotate(2.2 ${MARQ.x} ${MARQ.top})`}>
      <Marquee p={WORN}>
        <GhostNeon x={160} y={194.6} text="AUDITORIUM" size={9} spacing={1.2} ghosts={[2, 7]} />
        <BulbRow points={MARQ_BULBS} lit={false} r={0.8} />
        <GhostLetters
          x={160}
          y={206.3}
          text={READER_TEXT}
          size={4.2}
          spacing={0.3}
          fill={WORN.ink}
          ghosts={[3, 12, 15, 20]}
          font={SANS}
        />
      </Marquee>
      <path
        d={`M${MARQ.x + MARQ.w - 4} ${MARQ.bottom + 2}q3 6 -1 12`}
        stroke="#3b3a38"
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d={`M${MARQ.x + 40} ${MARQ.bottom + 2.2}l3 5 -2 3`}
        stroke="#3b3a38"
        strokeWidth="0.5"
        fill="none"
      />
      <path
        d={`M${MARQ.x + 70} ${MARQ.top}l6 3 -3 4 4 4`}
        stroke={HOLE}
        strokeWidth="0.7"
        fill="none"
      />
      <PerchedGull x={MARQ.x + MARQ.w - 4} y={MARQ.deck} s={0.85} flip />
    </g>
  );
}

/** The entrance sealed with plywood under a CONDEMNED notice. */
function SealedEntrance() {
  return (
    <g>
      <Plywood x={122.2} y={DOOR_TOP - 3} w={75.6} h={GROUND - DOOR_TOP + 3} />
      <path
        d={`M141 ${DOOR_TOP - 3}V${GROUND}M160 ${DOOR_TOP - 3}V${GROUND}M179 ${DOOR_TOP - 3}V${GROUND}`}
        stroke={BOARD_DARK}
        strokeWidth="0.7"
      />
      <g transform="rotate(-5 160 221)">
        <rect x="145" y="216.6" width="30" height="9" rx="0.8" fill={CREAM_LIGHT} />
        <text
          x="160"
          y="222.8"
          textAnchor="middle"
          fontSize="4.4"
          fontWeight="800"
          letterSpacing="0.3"
          fill={MARQUEE_RED}
          fontFamily={SERIF}
        >
          CONDEMNED
        </text>
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SidewalkWeeds x={58} y={236} s={1} />
      <SidewalkWeeds x={118} y={234} s={0.8} flip />
      <SidewalkWeeds x={206} y={235} s={0.9} />
      <SidewalkWeeds x={264} y={236} s={1} flip />
      <CityLitter x={150} y={246} s={0.8} />
      <CityLitter x={238} y={242} s={0.7} flip />
      <CityBench x={74} y={244} s={0.8} worn />
      <path d="M156 236l3 -2 1 3zM166 238l2 -3 2 3zM148 239l3 -1 0 2z" fill={SHARD} opacity="0.9" />
      <g transform="translate(204 250) rotate(24)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="none"
          stroke="#8a8a86"
          strokeWidth="1.1"
          fontFamily={SERIF}
        >
          D
        </text>
      </g>
      <PerchedGull x={PYLONS[0] + 3} y={PY_TOP - 11} s={0.9} flip />
      <PerchedGull x={66} y={WING_TOP - 8} s={0.85} />
    </g>
  );
}

function FreshYard({ glow }: { glow: string }) {
  const poles: [number, string][] = [
    [56, MARQUEE_RED],
    [80, DEEP_TEAL],
    [mirror(80, 0), DECO_GOLD],
    [mirror(56, 0), MARQUEE_RED],
  ];
  return (
    <g>
      {poles.map(([px, color]) => (
        <g key={px}>
          <path d={`M${px} ${WING_TOP - 8}v-14`} stroke={CHROME} strokeWidth="0.7" />
          <circle cx={px} cy={WING_TOP - 22.4} r="0.7" fill={DECO_GOLD} />
          <PennantFlag x={px + 0.3} y={WING_TOP - 21.6} w={9} h={5} color={color} />
        </g>
      ))}
      {PYLONS.map((x, i) => (
        <g key={x}>
          <path d={`M${x + PY_W / 2} ${PY_TOP - 17}v-18`} stroke={CHROME} strokeWidth="0.8" />
          <circle cx={x + PY_W / 2} cy={PY_TOP - 35.6} r="0.9" fill={DECO_GOLD} />
          <PennantFlag
            x={x + PY_W / 2 + 0.4}
            y={PY_TOP - 34.6}
            w={13}
            h={7}
            color={i ? DEEP_TEAL : MARQUEE_RED}
          />
        </g>
      ))}
      <path d={`M160 ${FLY.top - 5}v-14`} stroke={CHROME} strokeWidth="0.8" />
      <circle cx="160" cy={FLY.top - 19.6} r="0.9" fill={DECO_GOLD} />
      <PennantFlag x={160.4} y={FLY.top - 18.6} w={12} h={6} color={DECO_GOLD} />
      <Seagull x={62} y={58} s={1.2} flap={0.4} />
      <Seagull x={262} y={44} s={1} flap={0.8} />
      <DecoPlanter x={112} y={242} s={1} />
      <DecoPlanter x={208} y={242} s={1} />
      <CityBench x={74} y={244} s={0.8} />
      <RedCarpet />
      <path d="M124 233h72" stroke={GLOW} strokeWidth="2" opacity="0.4" />
      <GlowSpot cx={160} cy={MARQ.bottom + 4} r={20} glow={glow} />
      <Concertgoer x={126} y={247} look="tux" color="#1f2430" hair="#3a2a20" />
      <Concertgoer x={132} y={248} look="gown" color={MARQUEE_RED} hair="#c9a06a" />
      <Concertgoer x={190} y={246} look="gown" color={DEEP_TEAL_LIGHT} hair="#5a3a2a" />
      <Concertgoer x={196} y={247} look="tux" color={MIDNIGHT} hair="#6a4a3a" />
      <Concertgoer x={86} y={250} look="gown" color={DECO_GOLD_LIGHT} hair="#3a2a20" />
    </g>
  );
}

/**
 * Building 39 of Pacific City: the Civic Auditorium, the city's grand 1950s coastal Art Deco
 * concert hall — two tall fluted cream pylons with gold capitals, chevron fan reliefs and stepped
 * crowns flanking a monumental arched sunburst window of radiating gold muntins, a curved and
 * stepped roof shell and fly tower behind, and long wings either side with chevron friezes, tall
 * teal-framed lounge windows (the Clover Room west, the Meadow Loft east), porthole side doors and
 * poster cases on a rusticated stone base. The midnight-blue AUDITORIUM marquee with bulb borders
 * and a hung readerboard caps five brass doors. Run-down, the stone is cracked, spalled and
 * soot-streaked, wing windows and side doors are boarded, the sunburst has lost panes, the entrance
 * is sealed under a CONDEMNED notice, the marquee sags dark with dead bulbs and ghost letters (its
 * D lies on the weedy sidewalk), posters hang in shreds, the lamps lean dark and the palms are dry;
 * restored, both lounges glow behind their drapes, the great hall blazes through the sunburst under
 * its chandelier, the marquee neon and bulbs burn, pennants fly along the roofline and concertgoers
 * in evening dress cross the red carpet as a sedan pulls up to the curb.
 */
export function CivicAuditorium({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);
  const shell = (p: Paint, worn?: boolean) => (
    <g>
      <Roof p={p} worn={worn} />
      <Wing p={p} worn={worn} />
      <g transform="translate(320 0) scale(-1 1)">
        <Wing p={p} worn={worn} />
      </g>
      <rect
        x={224}
        y={WING_TOP - 10}
        width={66}
        height={GROUND - WING_TOP + 10}
        fill={p.deep}
        opacity="0.14"
      />
      <Center p={p} worn={worn} />
      <Doors p={p} />
      {PYLONS.map((x) => (
        <Pylon key={x} x={x} p={p} worn={worn} />
      ))}
    </g>
  );

  return (
    <CityBuildingSvg name="Civic Auditorium" ids={ids} svg={svg}>
      {shell(WORN, true)}
      <Ruin />
      <g {...until(5)}>
        <SaggingMarquee />
        <DecoStreetlight x={40} y={252} s={0.9} worn />
        <DecoStreetlight x={280} y={252} s={0.9} worn />
      </g>
      <g {...until(1)}>
        <WingBoards />
      </g>
      <g {...until(2)}>
        <WingBoards east />
      </g>
      <g {...until(5)}>
        <SealedEntrance />
      </g>

      <g {...overlay(5)}>
        {shell(FRESH)}
        <Marquee p={FRESH}>
          <NeonWord
            x={160}
            y={194.6}
            text="AUDITORIUM"
            size={9}
            spacing={1.2}
            lit={false}
            font={SERIF}
          />
          <BulbRow points={MARQ_BULBS} lit={false} r={0.8} />
          <GhostLetters
            x={160}
            y={206.3}
            text={READER_TEXT}
            size={4.2}
            spacing={0.3}
            fill={FRESH.ink}
            font={SANS}
          />
        </Marquee>
        <DecoStreetlight x={40} y={252} s={0.9} twin />
        <DecoStreetlight x={280} y={252} s={0.9} twin />
      </g>
      <g {...overlay(1)}>
        <LoungeLights glow={glow} drape={MEDIAN_GREEN_DARK} />
      </g>
      <g {...overlay(2)}>
        <LoungeLights east glow={glow} drape={MARQUEE_RED} />
      </g>
      <g {...overlay(3)}>
        <WashroomWindow glow={glow} />
        <WaterPipe d={`M91 ${GROUND}V218H${WASH.x - 1.6}`} valve={[91, 226]} />
      </g>
      <g {...overlay(4)}>
        <GlowSpot cx={BACKSTAGE.x + 4} cy={BACKSTAGE.y + 5} r={10} glow={glow} />
        <rect
          x={BACKSTAGE.x}
          y={BACKSTAGE.y}
          width={BACKSTAGE.w}
          height={BACKSTAGE.h}
          fill="#f3ead8"
        />
        <path
          d={`M${BACKSTAGE.x + 1} ${BACKSTAGE.y + 2.6}h6M${BACKSTAGE.x + 1} ${BACKSTAGE.y + 4.4}h6`}
          stroke={DEEP_TEAL_LIGHT}
          strokeWidth="0.9"
        />
        <g transform={`translate(${BACKSTAGE.x + 0.6} ${BACKSTAGE.y + 8}) scale(0.48)`}>
          <Sink x={0} y={0} w={14} />
        </g>
        <WaterPipe d={`M229 ${GROUND}V218H${BACKSTAGE.x + BACKSTAGE.w + 1.6}`} valve={[229, 226]} />
      </g>
      <g {...overlay(5)}>
        <LobbyLights glow={glow} />
        <StageMic x={160} y={GROUND + 1} />
        <Intercom x={PYLONS[0] + PY_W / 2} y={172} s={0.5} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={PYLONS[0] - 1} y={150} dir={-1} s={0.44} />
        <SpeakerHorn x={PYLONS[1] + PY_W + 1} y={150} s={0.44} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={PYLONS[0] - 8} y={150} dir={-1} s={0.38} />
        <SoundWaves x={PYLONS[1] + PY_W + 8} y={150} s={0.38} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={160} y={ARCH.spring - R + 6} r={2.2} />
        <path d={`M117 ${GROUND}V226`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={117} y={221} />
      </g>

      <PalmTree x={12} y={240} s={1.1} height={1.3} wear={palmWear} lean={-4} />
      <PalmTree x={308} y={240} s={1.04} height={1.24} wear={palmWear} lean={4} flip />
      <WornYard clutter={ids.clutter()} />

      <g {...overlay(8)}>
        <path d={`M${PYLONS[1] + 11} 164v-6`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={PYLONS[1] + 11} y={168} s={0.34} />
        <HallLights glow={glow} clip={`${glow}-arch`} />
        <SmokeAlarm x={160} y={ARCH.spring - R + 6} r={2.2} />
        {POSTERS.flatMap((x, k) => [
          <Poster key={x} x={x} kind={k} />,
          <Poster key={mirror(x, WW)} x={mirror(x, WW)} kind={1 - k} />,
        ])}
        <Marquee p={FRESH}>
          <GlowSpot cx={160} cy={191} r={44} glow={glow} />
          <rect
            x={MARQ.x}
            y={MARQ.top}
            width={MARQ.w}
            height={MARQ.bottom - MARQ.top}
            fill={MIDNIGHT}
          />
          <path
            d={`M${MARQ.x} ${MARQ.top + 0.6}H${MARQ.x + MARQ.w}M${MARQ.x} ${MARQ.bottom - 0.6}H${MARQ.x + MARQ.w}`}
            stroke={DEEP_TEAL_LIGHT}
            strokeWidth="1.2"
          />
          <NeonWord
            x={160}
            y={194.6}
            text="AUDITORIUM"
            size={9}
            spacing={1.2}
            lit
            neon={neon}
            tube={NEON_TEAL.tube}
            core={NEON_TEAL.core}
            font={SERIF}
          />
          <BulbRow points={MARQ_BULBS} lit glow={glow} r={0.8} />
          <rect
            x={READER.x}
            y={READER.y}
            width={READER.w}
            height={READER.h}
            fill={GLOW_SOFT}
            stroke={DECO_GOLD}
            strokeWidth="0.7"
          />
          <GhostLetters
            x={160}
            y={206.3}
            text={READER_TEXT}
            size={4.2}
            spacing={0.3}
            fill={MIDNIGHT_DARK}
            font={SANS}
          />
          <rect
            x={MARQ.x - 2}
            y={MARQ.bottom}
            width={MARQ.w + 4}
            height="2.2"
            fill={GLOW}
            opacity="0.8"
          />
        </Marquee>
        <path
          d={`M${READER.x + 4} ${READER.y + READER.h + 2}h${READER.w - 8}`}
          stroke={GLOW_DEEP}
          strokeWidth="3"
          opacity="0.2"
        />
        <DecoStreetlight x={40} y={252} s={0.9} twin lit glow={glow} />
        <DecoStreetlight x={280} y={252} s={0.9} twin lit glow={glow} />
        <FreshYard glow={glow} />
        <PeriodSedan x={252} y={256} scale={0.56} body={MIDNIGHT_LIGHT} top={CITY_CREAM} flip />
      </g>
    </CityBuildingSvg>
  );
}
