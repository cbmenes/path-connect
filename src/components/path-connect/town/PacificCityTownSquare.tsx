import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { Bunting, PennantFlag, Sailboat, Sparkles, Ripples } from "./bluebird-lake-kit";
import { PalmTree } from "./harmony-kit";
import { BRASS, CHROME, CREAM_LIGHT, GLOW, GLOW_SOFT, GRAY, mix, SHADOW } from "./palette";
import { GlowSpot, Grime, SoundWaves, SpeakerHorn, WallSpeaker, WaterPipe } from "./parts";
import { StringLights } from "./riverton-kit";
import {
  CITY_CREAM,
  CITY_STONE,
  CITY_STONE_DEEP,
  CITY_STONE_LIGHT,
  CITY_STONE_SHADE,
  DECO_GOLD,
  DECO_GOLD_DARK,
  DECO_GOLD_LIGHT,
  DEEP_TEAL,
  DEEP_TEAL_DARK,
  DEEP_TEAL_LIGHT,
  MARQUEE_RED,
  MARQUEE_RED_DARK,
  MIDNIGHT,
  MIDNIGHT_DARK,
  MIDNIGHT_LIGHT,
  PACIFIC,
  PACIFIC_DEEP,
  PACIFIC_FOAM,
  PACIFIC_SHALLOW,
  PACIFIC_SKY,
  PACIFIC_SKY_LIGHT,
} from "./pacific-city";
import {
  Chevrons,
  CITY_FESTIVE,
  CityBench,
  CityBuildingSvg,
  CityLitter,
  DecoPlanter,
  DecoStreetlight,
  GhostLetters,
  SANS,
  SERIF,
  SidewalkWeeds,
  StoneCracks,
} from "./pacific-city-kit";
import { PerchedGull, Seagull } from "./starlight-beach-kit";

const FRESH = {
  wall: CITY_CREAM,
  stone: CITY_STONE,
  shade: CITY_STONE_SHADE,
  deep: CITY_STONE_DEEP,
  light: CITY_STONE_LIGHT,
  teal: DEEP_TEAL,
  tealDark: DEEP_TEAL_DARK,
  tealLight: DEEP_TEAL_LIGHT,
  gold: DECO_GOLD,
  goldDark: DECO_GOLD_DARK,
  goldLight: DECO_GOLD_LIGHT,
  midnight: MIDNIGHT,
  midnightDark: MIDNIGHT_DARK,
  red: MARQUEE_RED,
  redDark: MARQUEE_RED_DARK,
  face: CREAM_LIGHT,
  ink: "#1f2430",
  bell: BRASS,
  bellDark: "#9a6c2c",
};
type Paint = typeof FRESH;
const WORN: Paint = {
  ...wornPaint(FRESH),
  face: "#c9c3b6",
  ink: "#5d5a55",
  bell: "#7f978a",
  bellDark: "#5f7368",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4f45";
const RUST = "#8a5a48";
const WATER = "#6fc3ec";
const SPRAY = "#d6efff";
const LIT_FACE = "#fff4d8";
/** The run-down sea and sky under the fog, matching the town map at 0/40. */
const SLATE_SEA = "#7896b0";
const SLATE_SEA_MID = "#64849f";
const SLATE_SEA_DEEP = "#55738f";
const FOG = "#e9ebe8";

const GROUND = 232;
/** The Pacific from the horizon down behind the balusters to the sea-wall coping. */
const SEA = { x0: 2, x1: 318, horizon: 150, wall: 204 };
/** The sea-wall balustrade: handrail top and bottom, baluster foot, coping and the plaza. */
const RAIL = { top: 186, cap: 189.6, foot: 204, base: 208 };
const BALUSTERS = Array.from({ length: 52 }, (_, i) => 7 + i * 6);
/** Balusters knocked out at 0/8, the ones leaning loose, and the gap in the handrail. */
const MISSING = new Set([5, 6, 14, 26, 27, 40, 43, 44, 49]);
const LEANING = new Set([7, 18, 33, 45]);
const RAIL_GAP = [256, 274] as const;
/** Stone pedestals with urns along the balustrade (centers). */
const PEDESTALS = [9, 110, 210, 311] as const;

/** The clock tower on center `cx`: plinth, lettered base, fluted shaft, clock stage, belfry. */
const TOWER = { cx: 160, clock: 86 };
const CLOCK_R = 11;
const BASE = { half: 20, top: 176, bottom: 224 };
const SHAFT = { half: 11, top: 102, bottom: 176 };
const STAGE = { half: 18, top: 70, bottom: 102 };
const BELFRY = { half: 12, top: 48, open: 6.4, openTop: 52, sill: 67 };
/** Stepped crown setbacks over the belfry as (half width, top), then the gold spire. */
const CROWN: [half: number, top: number][] = [
  [14, 45],
  [10, 39],
  [7, 34],
  [4.4, 30],
];
const SPIRE = { base: 30, tip: 16 };
/** The town bell's yoke in the belfry, and its swing when rung. */
const BELL = { y: 55, ring: -20, askew: 9 };
/** Stopped at 4:37 when the square went dark; set running at ten past ten once relit. */
const STOPPED: [number, number] = [4, 37];
const RUNNING: [number, number] = [10, 9];

/** The coastal bandstand: deck and plaza floor, eave and roof apex, half width of the deck. */
const BAND = { cx: 66, deck: 212, floor: 224, eave: 184, apex: 158, half: 33 };
const BAND_COLS = [-30, -11, 11, 30] as const;
/** Railing spans between the front columns, either side of the open front steps. */
const BAND_RAILS: [number, number][] = [
  [-30, -11],
  [11, 30],
];

/** Square lamps along the walk, the plaza fixtures and the END OF ROUTE 66 sign. */
const LAMPS = [14, 126, 194, 306] as const;
const LAMP_Y = 239;
const LAMP_S = 0.8;
const LAMP_TOP = r2(LAMP_Y - 42 * LAMP_S);
const FOUNTAIN = { x: 160, y: 252 };
const BUBBLER = { x: 226, y: 231 };
const ALARM = { x: 96, y: 249 };
const ROUTE_SIGN = { x: 266, y: 251 };
const BENCHES = [112, 208] as const;

/** The angle (degrees clockwise from 12) of a point at radius `r` around the clock center. */
const onClock = (deg: number, r: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r2(TOWER.cx + Math.cos(a) * r), r2(TOWER.clock + Math.sin(a) * r)];
};

/* ---------------------------------------------------------------------------------------------
 * Sea and sky
 * -------------------------------------------------------------------------------------------*/

/**
 * The Pacific behind the plaza: a pale sky glow over the horizon, a headland to the north and
 * the sea shading from deep blue at the horizon to the shallows against the wall, both faded
 * out at the ends. `t` (0–1) turns the foggy slate sea into the clear California blue.
 */
function Seaview({ t, ids }: { t: number; ids: BuildingIds }) {
  const sky = `${ids.glow}-sky`;
  const sea = `${ids.glow}-sea`;
  const edge = `${ids.glow}-edge`;
  const ends = `${ids.glow}-ends`;
  const foam = mix("#c3cdd4", PACIFIC_FOAM, t);
  const fog = r2(0.9 * (1 - t));
  return (
    <g>
      <defs>
        <linearGradient id={sky} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={mix("#dcdad3", PACIFIC_SKY_LIGHT, t)} stopOpacity="0.95" />
          <stop offset="0.45" stopColor={mix("#e2ded6", PACIFIC_SKY, t)} stopOpacity="0.4" />
          <stop offset="1" stopColor={mix("#e2ded6", PACIFIC_SKY, t)} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={sea} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix(SLATE_SEA_DEEP, PACIFIC_DEEP, t)} />
          <stop offset="0.45" stopColor={mix(SLATE_SEA_MID, PACIFIC, t)} />
          <stop offset="1" stopColor={mix(SLATE_SEA, PACIFIC_SHALLOW, t)} />
        </linearGradient>
        <linearGradient id={edge} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="0.07" stopColor="white" stopOpacity="1" />
          <stop offset="0.93" stopColor="white" stopOpacity="1" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id={ends}>
          <rect x="0" y="60" width="320" height="150" fill={`url(#${edge})`} />
        </mask>
      </defs>
      <g mask={`url(#${ends})`}>
        <rect
          x={SEA.x0}
          y="92"
          width={SEA.x1 - SEA.x0}
          height={SEA.horizon - 92}
          fill={`url(#${sky})`}
        />
        <path
          d={`M${SEA.x0} ${SEA.horizon}Q18 140 34 142Q50 136 64 143Q76 147 92 ${SEA.horizon}Z`}
          fill={mix("#a4aaab", "#7fa3b9", t)}
        />
        <path
          d="M20 143Q34 139 46 141"
          stroke={mix("#c4c8c6", "#b7d4e4", t)}
          strokeWidth="1"
          fill="none"
          opacity="0.7"
        />
        <rect
          x={SEA.x0}
          y={SEA.horizon}
          width={SEA.x1 - SEA.x0}
          height={SEA.wall - SEA.horizon}
          fill={`url(#${sea})`}
        />
        <path
          d={`M${SEA.x0} ${SEA.horizon + 0.4}H${SEA.x1}`}
          stroke={mix("#c9ccc6", PACIFIC_SKY_LIGHT, t)}
          strokeWidth="0.8"
          opacity="0.8"
        />
        <Ripples
          lines={[
            [30, 158, 14],
            [96, 156, 12],
            [140, 161, 10],
            [196, 157, 14],
            [262, 160, 12],
            [60, 168, 16],
            [120, 172, 12],
            [216, 170, 16],
            [292, 172, 14],
            [20, 178, 14],
            [178, 180, 14],
            [248, 182, 16],
          ]}
          color={foam}
          opacity={r2(0.45 + 0.3 * t)}
          width={0.9}
        />
        <path
          d={`M${SEA.x0} 197` + Array.from({ length: 40 }, () => "q2 -2.4 4 0t4 0").join("")}
          stroke={foam}
          strokeWidth="1.2"
          fill="none"
          opacity="0.8"
        />
        <rect x={SEA.x0} y="198" width={SEA.x1 - SEA.x0} height="6" fill={foam} opacity="0.5" />
        <g opacity={fog}>
          <rect x={SEA.x0} y="132" width={SEA.x1 - SEA.x0} height="28" fill={FOG} opacity="0.75" />
          <path
            d="M2 168q40 -5 80 0t80 -1 80 2 76 -1v7q-40 3 -78 0t-80 1 -80 -2 -78 1z"
            fill={FOG}
            opacity="0.55"
          />
          <path d="M2 184q50 -4 100 0t110 -1 106 1v6H2z" fill={FOG} opacity="0.4" />
        </g>
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Sea wall, plaza and clock tower
 * -------------------------------------------------------------------------------------------*/

/** One turned stone baluster at `x`, foot on the coping; `lean` tips it loose. */
function Baluster({ x, p, lean }: { x: number; p: Paint; lean?: boolean }) {
  return (
    <g transform={lean ? `rotate(14 ${x} ${RAIL.foot})` : undefined}>
      <path
        d={`M${x - 1.5} ${RAIL.cap}h3l-0.5 1.8q2.1 3.4 0.9 7.6l0.8 1.4v3.2h-4.4v-3.2l0.8 -1.4q-1.2 -4.2 0.9 -7.6z`}
        fill={p.stone}
      />
      <path
        d={`M${x + 0.9} ${RAIL.cap + 2.2}q1.2 3.2 0.3 7.2`}
        stroke={p.shade}
        strokeWidth="0.8"
        fill="none"
      />
    </g>
  );
}

/** A stone pedestal in the balustrade at center `x`, capped with a ball-topped urn. */
function Pedestal({ x, p, worn }: { x: number; p: Paint; worn?: boolean }) {
  const top = 181;
  return (
    <g>
      <rect x={x - 5} y={top} width="10" height={RAIL.base - top} fill={p.light} />
      <rect x={x + 2} y={top} width="3" height={RAIL.base - top} fill={p.shade} opacity="0.6" />
      <rect x={x - 6.4} y={top - 2.6} width="12.8" height="2.8" fill={p.shade} />
      <path d={`M${x - 6.4} ${top + 0.2}h12.8`} stroke={p.gold} strokeWidth="0.6" />
      <rect
        x={x - 3.4}
        y={top + 5}
        width="6.8"
        height="16"
        fill="none"
        stroke={p.shade}
        strokeWidth="0.6"
      />
      <path
        d={`M${x - 3} ${top - 2.6}h6l-1 -1.6q2.4 -1.6 1.6 -4.6h-7.2q-0.8 3 1.6 4.6z`}
        fill={p.stone}
      />
      <path d={`M${x - 3.6} ${top - 8.8}h7.2`} stroke={p.gold} strokeWidth="0.7" />
      {!(worn && x === PEDESTALS[1]) && <circle cx={x} cy={top - 10.6} r="1.8" fill={p.light} />}
      {worn && (
        <path d={`M${x - 4} ${top + 8}l2 3-1 3 2 4`} stroke={HOLE} strokeWidth="0.6" fill="none" />
      )}
    </g>
  );
}

/** The sea wall: balusters, handrail and urn pedestals, and the paved plaza in front. */
function Balustrade({ p, worn }: { p: Paint; worn?: boolean }) {
  const rail = worn
    ? [
        [4, RAIL_GAP[0]],
        [RAIL_GAP[1], 316],
      ]
    : [[4, 316]];
  return (
    <g>
      <rect x="2" y={RAIL.foot} width="316" height={RAIL.base - RAIL.foot} fill={p.shade} />
      <path d={`M2 ${RAIL.foot}h316`} stroke={p.light} strokeWidth="0.8" />
      {BALUSTERS.map((x, i) => {
        if (worn && MISSING.has(i)) return null;
        if (worn && x > RAIL_GAP[0] && x < RAIL_GAP[1]) return null;
        return <Baluster key={x} x={x} p={p} lean={worn && LEANING.has(i)} />;
      })}
      {rail.map(([a, b]) => (
        <g key={a}>
          <rect
            x={a}
            y={RAIL.top}
            width={b! - a!}
            height={RAIL.cap - RAIL.top}
            rx="0.8"
            fill={p.light}
          />
          <path d={`M${a} ${RAIL.cap}H${b}`} stroke={p.deep} strokeWidth="0.7" opacity="0.6" />
          <path
            d={`M${a} ${RAIL.top + 0.5}H${b}`}
            stroke="white"
            strokeWidth="0.6"
            opacity={worn ? 0.15 : 0.5}
          />
        </g>
      ))}
      {worn && (
        <g>
          <path d={`M${RAIL_GAP[0]} ${RAIL.top}l-2 1.4 1 1.2 -1.4 1z`} fill={HOLE} opacity="0.6" />
          <path
            d={`M${RAIL_GAP[1]} ${RAIL.top}l2.4 1.2 -1.6 1.4 1.2 1z`}
            fill={HOLE}
            opacity="0.6"
          />
        </g>
      )}
      {PEDESTALS.map((x) => (
        <Pedestal key={x} x={x} p={p} worn={worn} />
      ))}
      <rect x="2" y={RAIL.base} width="316" height={GROUND - RAIL.base} fill={p.light} />
      <rect x="2" y={RAIL.base} width="316" height="2" fill={p.deep} opacity="0.35" />
      <path
        d="M2 216H318M2 224H318M40 208L22 232M100 208L90 232M220 208L230 232M280 208L298 232"
        stroke={p.shade}
        strokeWidth="0.6"
        opacity="0.8"
      />
      <Chevrons x={8} y={230.2} w={304} color={worn ? p.shade : p.tealLight} step={6} width={0.7} />
    </g>
  );
}

/** A US 66 highway shield centered at (`x`, `y`), about 12 wide at `s` 1. */
function Shield66({
  x,
  y,
  s = 1,
  ink,
  field,
}: {
  x: number;
  y: number;
  s?: number;
  ink: string;
  field: string;
}) {
  const shape = "M-6 -5.8q1.5 0.9 3 -0.2q3 1.6 6 0q1.5 1.1 3 0.2v4.4q0 4.8 -6 7.6q-6 -2.8 -6 -7.6z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={shape} fill={ink} />
      <path d={shape} fill={field} transform="scale(0.8) translate(0 0.4)" />
      <path d="M-4.2 -2.6h8.4" stroke={ink} strokeWidth="0.45" />
      <text
        x="0"
        y="3"
        textAnchor="middle"
        fontSize="5.2"
        fontWeight="800"
        fill={ink}
        fontFamily={SANS}
      >
        66
      </text>
    </g>
  );
}

/** The fluted Art Deco clock tower: plinth, lettered base, shaft, clock stage, belfry and spire. */
function Tower({ p, worn }: { p: Paint; worn?: boolean }) {
  const { cx } = TOWER;
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5 + 11.25);
  return (
    <g>
      <rect x={cx - 28} y={228} width="56" height="4" fill={p.shade} />
      <rect x={cx - 24} y={BASE.bottom} width="48" height="4" fill={p.stone} />
      <path
        d={`M${cx - 28} 228h56M${cx - 24} ${BASE.bottom}h48`}
        stroke={p.light}
        strokeWidth="0.6"
      />
      <rect
        x={cx - BASE.half}
        y={BASE.top}
        width={BASE.half * 2}
        height={BASE.bottom - BASE.top}
        fill={p.stone}
      />
      <path
        d={[184, 192, 200, 208, 216]
          .map((y) => `M${cx - BASE.half} ${y}h${BASE.half * 2}`)
          .join("")}
        stroke={p.deep}
        strokeWidth="0.5"
        opacity="0.35"
      />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <rect
            x={sd < 0 ? cx - BASE.half : cx + BASE.half - 3.4}
            y={BASE.top}
            width="3.4"
            height={BASE.bottom - BASE.top}
            fill={p.light}
          />
          <path
            d={`M${cx + sd * (BASE.half - 1.1)} ${BASE.top + 4}V${BASE.bottom - 2}M${cx + sd * (BASE.half - 2.3)} ${BASE.top + 4}V${BASE.bottom - 2}`}
            stroke={p.gold}
            strokeWidth="0.45"
            opacity="0.8"
          />
        </g>
      ))}
      <rect x={cx - 22} y={BASE.top - 2} width="44" height="3" fill={p.gold} />
      <rect x={cx - 21} y={BASE.top + 1} width="42" height="1.4" fill={p.shade} />
      <rect x={cx - 16.6} y={180} width="33.2" height="8.4" fill={p.teal} />
      <path
        d={`M${cx - 16.6} 180.6h33.2M${cx - 16.6} 187.8h33.2`}
        stroke={p.gold}
        strokeWidth="0.5"
      />
      <GhostLetters
        x={cx}
        y={186}
        text="PACIFIC CITY"
        size={3.3}
        spacing={0.3}
        fill={worn ? p.light : p.goldLight}
        ghosts={worn ? [4, 10] : []}
      />
      <circle cx={cx} cy={199} r="8" fill={p.gold} />
      <circle cx={cx} cy={199} r="7" fill={p.midnight} />
      <Shield66 x={cx} y={198.8} s={0.82} ink={p.midnightDark} field={worn ? p.light : p.face} />
      <Chevrons x={cx - 15} y={212} w={30} color={p.goldDark} step={5} />
      <Chevrons x={cx - 15} y={216} w={30} color={p.goldDark} step={5} width={0.5} />
      <rect
        x={cx + 10}
        y={BASE.top}
        width={BASE.half - 13.4}
        height={BASE.bottom - BASE.top}
        fill={p.deep}
        opacity="0.16"
      />

      {[-1, 1].map((sd) => (
        <path
          key={sd}
          d={`M${cx + sd * SHAFT.half} ${SHAFT.bottom}V128h${sd * 3}v8h${sd * 2}V${SHAFT.bottom}Z`}
          fill={p.stone}
        />
      ))}
      <rect
        x={cx - SHAFT.half}
        y={SHAFT.top}
        width={SHAFT.half * 2}
        height={SHAFT.bottom - SHAFT.top}
        fill={p.wall}
      />
      {[-6.6, -1.2, 4.2].map((dx) => (
        <g key={dx}>
          <path d={`M${cx + dx} 170V110a1.2 1.2 0 0 1 2.4 0V170Z`} fill={p.teal} />
          <path
            d={`M${cx + dx + 0.6} 112v56`}
            stroke={p.tealLight}
            strokeWidth="0.5"
            opacity="0.7"
          />
        </g>
      ))}
      <path
        d={`M${cx - SHAFT.half} 105h${SHAFT.half * 2}M${cx - SHAFT.half} 173h${SHAFT.half * 2}`}
        stroke={p.gold}
        strokeWidth="1"
      />
      <rect
        x={cx - SHAFT.half}
        y={SHAFT.top}
        width="2.4"
        height={SHAFT.bottom - SHAFT.top}
        fill="white"
        opacity={worn ? 0.05 : 0.18}
      />
      <rect
        x={cx + SHAFT.half - 3.4}
        y={SHAFT.top}
        width="3.4"
        height={SHAFT.bottom - SHAFT.top}
        fill={p.deep}
        opacity="0.18"
      />

      <rect
        x={cx - STAGE.half - 2}
        y={STAGE.bottom - 1}
        width={STAGE.half * 2 + 4}
        height="3.2"
        fill={p.shade}
      />
      <path
        d={`M${cx - STAGE.half - 2} ${STAGE.bottom - 0.6}h${STAGE.half * 2 + 4}`}
        stroke={p.gold}
        strokeWidth="0.8"
      />
      <rect
        x={cx - STAGE.half}
        y={STAGE.top}
        width={STAGE.half * 2}
        height={STAGE.bottom - STAGE.top - 1}
        fill={p.teal}
      />
      <rect
        x={cx - STAGE.half + 1.6}
        y={STAGE.top + 1.6}
        width={STAGE.half * 2 - 3.2}
        height={STAGE.bottom - STAGE.top - 4.2}
        fill="none"
        stroke={p.gold}
        strokeWidth="0.8"
      />
      <path
        d={rays
          .map((deg) => {
            const a = ((deg - 90) * Math.PI) / 180;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const far = Math.min(
              (STAGE.half - 3) / Math.abs(c || 1e-6),
              12.6 / Math.abs(s || 1e-6),
            );
            return `M${r2(cx + c * (CLOCK_R + 2.4))} ${r2(TOWER.clock + s * (CLOCK_R + 2.4))}L${r2(cx + c * far)} ${r2(TOWER.clock + s * far)}`;
          })
          .join("")}
        stroke={p.goldDark}
        strokeWidth="0.6"
        opacity="0.8"
      />
      <rect
        x={cx - STAGE.half - 2}
        y={STAGE.top - 2.6}
        width={STAGE.half * 2 + 4}
        height="3"
        fill={p.shade}
      />
      <path
        d={`M${cx - STAGE.half - 2} ${STAGE.top - 2.6}h${STAGE.half * 2 + 4}`}
        stroke={p.gold}
        strokeWidth="1"
      />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <rect
            x={cx + sd * (STAGE.half - 1) - 2.6}
            y={STAGE.top - 7}
            width="5.2"
            height="4.4"
            fill={p.light}
          />
          <rect
            x={cx + sd * (STAGE.half - 1) - 1.4}
            y={STAGE.top - 10}
            width="2.8"
            height="3"
            fill={p.light}
          />
          <path
            d={`M${cx + sd * (STAGE.half - 1) - 2.6} ${STAGE.top - 7}h5.2`}
            stroke={p.gold}
            strokeWidth="0.6"
          />
        </g>
      ))}

      <rect
        x={cx - BELFRY.half}
        y={BELFRY.top}
        width={BELFRY.half * 2}
        height={STAGE.top - 2.6 - BELFRY.top}
        fill={p.wall}
      />
      <path
        d={`M${cx - BELFRY.open - 1.2} ${BELFRY.sill + 0.6}V${BELFRY.openTop + BELFRY.open}a${BELFRY.open + 1.2} ${BELFRY.open + 1.2} 0 0 1 ${(BELFRY.open + 1.2) * 2} 0V${BELFRY.sill + 0.6}Z`}
        fill={p.gold}
      />
      <path
        d={`M${cx - BELFRY.open} ${BELFRY.sill}V${BELFRY.openTop + BELFRY.open}a${BELFRY.open} ${BELFRY.open} 0 0 1 ${BELFRY.open * 2} 0V${BELFRY.sill}Z`}
        fill={p.midnightDark}
      />
      <rect
        x={cx - BELFRY.open - 1.6}
        y={BELFRY.sill}
        width={(BELFRY.open + 1.6) * 2}
        height="1.4"
        fill={p.shade}
      />
      <rect
        x={cx + BELFRY.half - 3}
        y={BELFRY.top}
        width="3"
        height={STAGE.top - 2.6 - BELFRY.top}
        fill={p.deep}
        opacity="0.18"
      />

      {CROWN.map(([half, top], i) => (
        <g key={top}>
          <rect
            x={cx - half}
            y={top}
            width={half * 2}
            height={(i ? CROWN[i - 1]![1] : BELFRY.top) - top}
            fill={i ? p.light : p.shade}
          />
          <path
            d={`M${cx - half - 0.6} ${top}h${half * 2 + 1.2}`}
            stroke={p.gold}
            strokeWidth="1"
          />
        </g>
      ))}
      <g transform={worn ? `rotate(5 ${cx} ${SPIRE.base})` : undefined}>
        <path
          d={`M${cx - 3} ${SPIRE.base}L${cx} ${SPIRE.tip}L${cx + 3} ${SPIRE.base}Z`}
          fill={p.gold}
        />
        <path
          d={`M${cx + 1.5} ${SPIRE.base}L${cx} ${SPIRE.tip}L${cx + 3} ${SPIRE.base}Z`}
          fill={p.goldDark}
        />
        <path d={`M${cx - 2.4} 27h4.8M${cx - 1.6} 23h3.2`} stroke={p.goldDark} strokeWidth="0.8" />
        <circle cx={cx} cy={SPIRE.tip - 1} r="1.6" fill={p.goldLight} />
      </g>
    </g>
  );
}

/** The clock dial: gold bezel, cream face, hour bars and the hands set to (`hour`, `minute`). */
function ClockFace({
  p,
  time,
  lit,
  glow,
}: {
  p: Paint;
  time: [hour: number, minute: number];
  lit?: boolean;
  glow?: string;
}) {
  const { cx, clock } = TOWER;
  const [h, m] = time;
  const hourA = (h % 12) * 30 + m / 2;
  const minA = m * 6;
  const [hx, hy] = onClock(hourA, 5.6);
  const [mx, my] = onClock(minA, 8.2);
  const [tx, ty] = onClock(minA + 180, 2);
  return (
    <g>
      {lit && glow && <GlowSpot cx={cx} cy={clock} r={26} glow={glow} />}
      <circle cx={cx} cy={clock} r={CLOCK_R + 1.4} fill={p.goldDark} />
      <circle cx={cx} cy={clock} r={CLOCK_R + 0.6} fill={p.gold} />
      <circle cx={cx} cy={clock} r={CLOCK_R - 0.6} fill={p.midnightDark} />
      <circle cx={cx} cy={clock} r={CLOCK_R - 1.4} fill={lit ? LIT_FACE : p.face} />
      {lit && <circle cx={cx} cy={clock} r={CLOCK_R - 1.4} fill={GLOW_SOFT} opacity="0.45" />}
      <path
        d={Array.from({ length: 12 }, (_, i) => {
          const [ax, ay] = onClock(i * 30, i % 3 ? 8.4 : 7.4);
          const [bx, by] = onClock(i * 30, 9.2);
          return `M${ax} ${ay}L${bx} ${by}`;
        }).join("")}
        stroke={p.ink}
        strokeWidth="0.7"
      />
      <path
        d={[0, 90, 180, 270]
          .map((deg) => {
            const [ax, ay] = onClock(deg, 7.2);
            const [bx, by] = onClock(deg, 9.2);
            return `M${ax} ${ay}L${bx} ${by}`;
          })
          .join("")}
        stroke={p.goldDark}
        strokeWidth="1.4"
      />
      <path
        d={`M${cx} ${clock}L${hx} ${hy}`}
        stroke={p.ink}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path d={`M${tx} ${ty}L${mx} ${my}`} stroke={p.ink} strokeWidth="0.8" strokeLinecap="round" />
      <circle cx={cx} cy={clock} r="1" fill={p.gold} />
      {!lit && (
        <path
          d={`M${cx - 6.6} ${clock - 3.4}a7.4 7.4 0 0 1 5 -4.4`}
          stroke="white"
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
      )}
    </g>
  );
}

/** The dial's shattered glass at 0/8: a broken-out shard and cracks running off the impact. */
function ClockCracks() {
  const { cx, clock } = TOWER;
  const hit: [number, number] = [cx + 3, clock - 3.4];
  return (
    <g>
      <path
        d={`M${cx + 1.4} ${clock - 9.4}l4.6 1.6 2.2 3.4 -3.6 0.6 -1.6 2 -2 -3.6z`}
        fill="#4c5258"
        opacity="0.85"
      />
      <path
        d={`M${hit[0]} ${hit[1]}L${cx - 7.4} ${clock + 2}M${hit[0]} ${hit[1]}L${cx + 2} ${clock + 9}M${hit[0]} ${hit[1]}L${cx + 9} ${clock + 1.6}M${hit[0]} ${hit[1]}L${cx - 4} ${clock - 7.4}M${cx - 2} ${clock + 2.6}l-2 4`}
        stroke="white"
        strokeWidth="0.5"
        opacity="0.7"
      />
    </g>
  );
}

/** The town bell hung from its yoke in the belfry, `swing` degrees off plumb. */
function Bell({ p, swing = 0, rung }: { p: Paint; swing?: number; rung?: boolean }) {
  const { cx } = TOWER;
  return (
    <g>
      <rect
        x={cx - BELFRY.open}
        y={BELL.y - 1.6}
        width={BELFRY.open * 2}
        height="1.4"
        fill={p.bellDark}
      />
      <g transform={`rotate(${swing} ${cx} ${BELL.y})`}>
        <path d={`M${cx - 0.6} ${BELL.y}v1.6h1.2v-1.6z`} fill={p.bellDark} />
        {rung && <circle cx={cx + 1.4} cy={BELL.y + 10.6} r="1" fill={p.bellDark} />}
        <path
          d={`M${cx} ${BELL.y + 1.4}q-3.4 0 -3.6 3.6l-0.5 3.6q-0.3 1 -1.6 1.4v0.9h11.4v-0.9q-1.3 -0.4 -1.6 -1.4l-0.5 -3.6q-0.2 -3.6 -3.6 -3.6z`}
          fill={p.bell}
        />
        <path d={`M${cx - 5.4} ${BELL.y + 9.4}h10.8`} stroke={p.bellDark} strokeWidth="0.7" />
        <path
          d={`M${cx - 2} ${BELL.y + 3}q-1 1.6 -1.3 5`}
          stroke="white"
          strokeWidth="0.6"
          fill="none"
          opacity="0.45"
        />
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Bandstand
 * -------------------------------------------------------------------------------------------*/

/**
 * The coastal bandstand on its stone deck: slim cream columns with gold capitals, a railing
 * either side of the front steps, and the swept teal roof with a scalloped valance and cupola.
 * `children` paint inside, behind the columns and railing. Worn, the roof is holed to the
 * rafters, the railing is smashed and the cupola has slipped.
 */
function Bandstand({ p, worn, children }: { p: Paint; worn?: boolean; children?: ReactNode }) {
  const { cx, deck, floor, eave, apex, half } = BAND;
  const roof = `M${cx - 40} ${eave}Q${cx - 20} ${eave - 6} ${cx - 8} ${apex + 5}L${cx - 5} ${apex}H${cx + 5}L${cx + 8} ${apex + 5}Q${cx + 20} ${eave - 6} ${cx + 40} ${eave}Z`;
  return (
    <g>
      <ellipse cx={cx} cy={floor + 6} rx="38" ry="3" fill={SHADOW} />
      <rect
        x={cx - 30}
        y={eave + 3}
        width="60"
        height={deck - eave - 3}
        fill={p.tealDark}
        opacity="0.22"
      />
      <path
        d={`M${cx - 20} ${eave + 3}V${deck}M${cx + 20} ${eave + 3}V${deck}`}
        stroke={p.shade}
        strokeWidth="1.8"
      />
      {children}
      <rect x={cx - half} y={deck} width={half * 2} height={floor - deck} fill={p.stone} />
      <rect x={cx - half - 2} y={deck - 2} width={half * 2 + 4} height="3" fill={p.light} />
      <path d={`M${cx - half} ${deck + 3.4}h${half * 2}`} stroke={p.gold} strokeWidth="0.8" />
      {[-24, -14, 14, 24].map((dx) => (
        <path
          key={dx}
          d={`M${cx + dx - 2.6} ${floor - 1.6}V${deck + 8.6}a2.6 2.6 0 0 1 5.2 0V${floor - 1.6}Z`}
          fill={p.deep}
        />
      ))}
      <rect
        x={cx + half - 8}
        y={deck}
        width="8"
        height={floor - deck}
        fill={p.deep}
        opacity="0.2"
      />
      <rect x={cx - 11} y={floor} width="22" height="3" fill={p.light} />
      <rect x={cx - 13} y={floor + 3} width="26" height="3" fill={p.shade} />
      <path
        d={`M${cx - 11} ${floor}h22M${cx - 13} ${floor + 3}h26`}
        stroke={p.deep}
        strokeWidth="0.5"
        opacity="0.5"
      />

      {BAND_COLS.map((dx) => (
        <g key={dx}>
          <rect
            x={cx + dx - 1.3}
            y={eave + 3}
            width="2.6"
            height={deck - 2 - eave - 3}
            fill={p.wall}
          />
          <rect x={cx + dx - 2} y={eave + 3} width="4" height="2" fill={p.gold} />
          <rect x={cx + dx - 2} y={deck - 4} width="4" height="2" fill={p.shade} />
          <path
            d={`M${cx + dx + 0.6} ${eave + 5}V${deck - 4}`}
            stroke={p.shade}
            strokeWidth="0.6"
          />
        </g>
      ))}
      {worn && (
        <path
          d={`M${cx + 30} ${eave + 10}l-1 4 1.4 3 -1 4`}
          stroke={HOLE}
          strokeWidth="0.6"
          fill="none"
        />
      )}

      {BAND_RAILS.map(([a, b], k) => {
        const x0 = cx + a + 1.3;
        const x1 = cx + b - 1.3;
        const posts = Array.from({ length: Math.floor((x1 - x0) / 2.6) }, (_, i) =>
          r2(x0 + 1.4 + i * 2.6),
        );
        const broken = worn && k === 0;
        return (
          <g key={a}>
            {posts.map((x, i) =>
              broken && i > 1 && i < 5 ? null : (
                <path key={x} d={`M${x} 203v${deck - 2 - 203}`} stroke={p.wall} strokeWidth="1" />
              ),
            )}
            <path d={`M${x0} ${deck - 4.4}H${x1}`} stroke={p.wall} strokeWidth="1.2" />
            {broken ? (
              <g>
                <path d={`M${x0} 202.4H${x0 + 3.4}`} stroke={p.wall} strokeWidth="1.6" />
                <path d={`M${x0 + 12} 202.4H${x1}`} stroke={p.wall} strokeWidth="1.6" />
                <path d={`M${x0 + 12} 202.4l-6 6.4`} stroke={p.wall} strokeWidth="1.4" />
                <path d={`M${x0 + 5} 206l1 4`} stroke={p.wall} strokeWidth="1" />
              </g>
            ) : (
              <path d={`M${x0} 202.4H${x1}`} stroke={p.wall} strokeWidth="1.6" />
            )}
          </g>
        );
      })}

      <path d={roof} fill={p.teal} />
      <path
        d={`M${cx - 8} ${apex + 5}Q${cx - 2} ${eave - 10} ${cx} ${eave}M${cx + 8} ${apex + 5}Q${cx + 2} ${eave - 10} ${cx} ${eave}`}
        stroke={p.tealDark}
        strokeWidth="0.6"
        fill="none"
        opacity="0.6"
      />
      {[-1, 1].map((sd) => (
        <path
          key={sd}
          d={`M${cx + sd * 5} ${apex + 1}Q${cx + sd * 14} ${eave - 12} ${cx + sd * 24} ${eave - 1}`}
          stroke={p.tealLight}
          strokeWidth="0.8"
          fill="none"
        />
      ))}
      <path
        d={`M${cx + 5} ${apex}L${cx + 8} ${apex + 5}Q${cx + 20} ${eave - 6} ${cx + 40} ${eave}H${cx + 24}Q${cx + 14} ${eave - 10} ${cx + 5} ${apex}Z`}
        fill={p.tealDark}
        opacity="0.35"
      />
      <rect x={cx - 41} y={eave - 0.6} width="82" height="3.4" fill={p.gold} />
      <path d={`M${cx - 41} ${eave + 2.8}h82`} stroke={p.goldDark} strokeWidth="0.6" />
      <path
        d={
          `M${cx - 40} ${eave + 2.8}` +
          Array.from({ length: 16 }, (_, i) =>
            worn && (i === 3 || i === 4 || i === 11) ? "m5 0" : "a2.5 2.2 0 0 0 5 0",
          ).join("")
        }
        fill={p.tealDark}
      />

      <g transform={worn ? `rotate(-7 ${cx} ${apex})` : undefined}>
        <rect x={cx - 5} y={apex - 7} width="10" height="7" fill={p.wall} />
        <path
          d={`M${cx - 2.6} ${apex - 1}v-4.6M${cx} ${apex - 1}v-4.6M${cx + 2.6} ${apex - 1}v-4.6`}
          stroke={p.tealDark}
          strokeWidth="1"
        />
        <path
          d={`M${cx - 6.4} ${apex - 7}Q${cx} ${apex - 14} ${cx + 6.4} ${apex - 7}Z`}
          fill={p.teal}
        />
        <path d={`M${cx - 6.4} ${apex - 7}h12.8`} stroke={p.gold} strokeWidth="1" />
        <path d={`M${cx} ${apex - 10.6}v-4`} stroke={p.goldDark} strokeWidth="0.9" />
        <circle cx={cx} cy={apex - 15.4} r="1.4" fill={p.gold} />
      </g>

      {worn && (
        <g>
          <path d={`M${cx - 26} ${eave - 3}l7 -6 6 1 -2 5 -5 2z`} fill={HOLE} />
          <path
            d={`M${cx - 25} ${eave - 4}l11 -4M${cx - 23} ${eave - 2}l8 -5`}
            stroke="#a08a6a"
            strokeWidth="0.7"
          />
          <path d={`M${cx + 9} ${apex + 10}l8 4 -1 5 -7 -1 -3 -4z`} fill={HOLE} />
          <path
            d={`M${cx + 9} ${apex + 13}l9 2M${cx + 8} ${apex + 16}l8 3`}
            stroke="#a08a6a"
            strokeWidth="0.7"
          />
          <path d={`M${cx + 24} ${eave - 2}l3 -3 3 2 -1 2z`} fill={HOLE} opacity="0.8" />
          <Grime streaks={`M${cx - 30} ${eave + 6}v14M${cx + 12} ${eave + 6}v18`} />
        </g>
      )}
    </g>
  );
}

/** The bandstand's deco pendant lantern, hung on a chain under the cupola. */
function BandLamp({ glow }: { glow: string }) {
  const { cx, eave } = BAND;
  const y = eave + 12;
  return (
    <g>
      <GlowSpot cx={cx} cy={y} r={24} glow={glow} />
      <path d={`M${cx} ${eave + 3}V${y - 4}`} stroke={MIDNIGHT_DARK} strokeWidth="0.6" />
      <path d={`M${cx - 3} ${y - 4}h6l-1 6h-4z`} fill={GLOW_SOFT} />
      <ellipse cx={cx} cy={y - 1} rx="1.4" ry="2" fill={GLOW} />
      <path
        d={`M${cx - 3.6} ${y - 4}h7.2M${cx - 2.2} ${y + 2}h4.4`}
        stroke={DECO_GOLD}
        strokeWidth="0.8"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Plaza fixtures
 * -------------------------------------------------------------------------------------------*/

/**
 * The square's tiered fountain, ground center (`x`, `y`), about 56 wide: a paneled octagonal
 * basin with a gold band, a fluted pedestal, a shell bowl and a top bowl under a deco finial.
 * Running, a jet climbs over the finial and sheets of water fall bowl to bowl into the basin,
 * lit warm from below with `lit`; dry, it is stained and leafy and the top bowl has broken off.
 */
function SquareFountain({
  x,
  y,
  dry,
  lit,
  glow,
}: {
  x: number;
  y: number;
  dry?: boolean;
  lit?: boolean;
  glow?: string;
}) {
  const stone = dry ? "#b5afa4" : CITY_STONE_LIGHT;
  const shade = dry ? "#9b958a" : CITY_STONE_SHADE;
  const deep = dry ? "#8a847a" : CITY_STONE_DEEP;
  const gold = dry ? GRAY : DECO_GOLD;
  const water = dry ? "#9b958a" : lit ? "#8fd3f2" : WATER;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0.6" rx="31" ry="3.6" fill={SHADOW} />
      {lit && glow && <ellipse cx="0" cy="-14" rx="34" ry="20" fill={`url(#${glow})`} />}
      <path d="M-28 0V-9H28V0Q0 2.4 -28 0Z" fill={stone} />
      {[-21, -9, 3, 15].map((px) => (
        <rect
          key={px}
          x={px}
          y="-7.4"
          width="6"
          height="5.2"
          fill="none"
          stroke={shade}
          strokeWidth="0.6"
        />
      ))}
      <path d="M-28 -1.6H28" stroke={gold} strokeWidth="1.1" />
      <rect x="18" y="-9" width="10" height="9.6" fill={deep} opacity="0.2" />
      <ellipse cx="0" cy="-9" rx="28" ry="3.6" fill={shade} />
      <ellipse cx="0" cy="-9" rx="25.6" ry="2.6" fill={water} />
      {dry ? (
        <g>
          <ellipse cx="0" cy="-8.6" rx="22" ry="1.8" fill="#8f897e" opacity="0.6" />
          <path d="M-18 -9.4l4 1 3 -1M8 -8.8l5 0.6" stroke={HOLE} strokeWidth="0.6" fill="none" />
          <path
            d="M-12 -9.4l1.6 -0.6 0.8 0.9zM16 -9l1.3 -0.8 0.7 1zM-2 -8.6l1.2 -0.6 0.6 0.8z"
            fill="#9a7f52"
          />
          <path
            d="M-24 -4l2 4M20 -6l3 4M-6 -3l1.6 3"
            stroke={HOLE}
            strokeWidth="0.6"
            opacity="0.7"
          />
          <path d="M6 -9.6l5 -1.6 3 1.4 -1 1.6 -5 0.4z" fill={stone} />
          <path d="M6 -9.6l5 -1.6 3 1.4" stroke={shade} strokeWidth="0.5" fill="none" />
        </g>
      ) : (
        <path
          d="M-16 -9.4h5M6 -8.6h6M-4 -8.2h4M14 -9.8h3"
          stroke="white"
          strokeWidth="0.6"
          opacity="0.8"
        />
      )}
      <path d="M-3.4 -9V-22H3.4V-9Z" fill={stone} />
      <path d="M-1.6 -10v-11M0.4 -10v-11M2.2 -10v-11" stroke={shade} strokeWidth="0.5" />
      <path d="M-4.4 -21.4h8.8" stroke={gold} strokeWidth="0.9" />
      <path d="M-15 -24Q0 -16.4 15 -24L13 -26.6H-13Z" fill={stone} />
      <path
        d={"M-13.6 -23.4" + Array.from({ length: 7 }, () => "q1.95 2.6 3.9 0").join("")}
        stroke={shade}
        strokeWidth="0.6"
        fill="none"
      />
      <ellipse cx="0" cy="-26.6" rx="13" ry="1.8" fill={water} />
      {dry ? (
        <g>
          <path d="M-2.2 -26.6V-31l1.6 -1.6 1.2 1.4 1.6 -0.8V-26.6Z" fill={stone} />
          <path d="M-8 -26.4l1.2 -0.6 0.6 0.8zM6 -26.8l1 -0.5 0.6 0.7z" fill="#9a7f52" />
          <path d="M-10 -24l2 2M8 -23.6l2 1.6" stroke={HOLE} strokeWidth="0.5" opacity="0.7" />
          <Grime streaks="M-9 -22v12M10 -21v10" />
        </g>
      ) : (
        <g>
          <path d="M-2.2 -26.6V-33.6H2.2V-26.6Z" fill={stone} />
          <path d="M-8.4 -34Q0 -29.6 8.4 -34L7 -35.8H-7Z" fill={stone} />
          <ellipse cx="0" cy="-35.8" rx="7" ry="1.3" fill={water} />
          <path d="M-1.6 -35.8l0.6 -2.6h2l0.6 2.6zM-1 -38.4l0.4 -1.6h1.2l0.4 1.6z" fill={gold} />
          <circle cx="0" cy="-41" r="1.2" fill={gold} />
          <path
            d="M-6 -24.4Q-11 -20 -13 -12M6 -24.4Q11 -20 13 -12M-13.6 -24Q-20 -18 -22 -10M13.6 -24Q20 -18 22 -10"
            stroke={SPRAY}
            strokeWidth="0.9"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M-14 -24Q-20 -17 -22 -9.6H-13Q-11 -18 -6 -23.6ZM14 -24Q20 -17 22 -9.6H13Q11 -18 6 -23.6Z"
            fill={SPRAY}
            opacity="0.32"
          />
          <path
            d="M-6.8 -35Q-11 -32 -11.6 -27M6.8 -35Q11 -32 11.6 -27"
            stroke={SPRAY}
            strokeWidth="0.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M0 -42V-50M0 -50q-4 -1 -6 6M0 -50q4 -1 6 6M0 -47q-2 0 -3.4 4M0 -47q2 0 3.4 4"
            stroke={SPRAY}
            strokeWidth="0.9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-22.6 -10.4l-1.6 -1.6M22.6 -10.4l1.6 -1.6M-13 -12.4l-1.4 -1.4M13 -12.4l1.4 -1.4"
            stroke="white"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity="0.85"
          />
          <circle cx="-6" cy="-44" r="0.6" fill="white" opacity="0.9" />
          <circle cx="6.4" cy="-43" r="0.6" fill="white" opacity="0.9" />
          <circle cx="-17" cy="-16" r="0.5" fill="white" opacity="0.9" />
          <circle cx="18" cy="-15" r="0.5" fill="white" opacity="0.9" />
        </g>
      )}
    </g>
  );
}

/** A fluted cast-stone drinking fountain with a child's step, ground point (`x`, `y`). */
function DrinkingFountain({
  x,
  y,
  p,
  worn,
  running,
}: {
  x: number;
  y: number;
  p: Paint;
  worn?: boolean;
  running?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.15)`}>
      <ellipse cx="0" cy="0.4" rx="7" ry="1.4" fill={SHADOW} />
      <rect x="-6" y="-2.6" width="12" height="2.6" fill={p.shade} />
      <path d="M-3 -2.6V-16H3V-2.6Z" fill={p.stone} />
      <path d="M-1.4 -4v-10.6M0.4 -4v-10.6M2 -4v-10.6" stroke={p.shade} strokeWidth="0.5" />
      <path d="M-6.4 -16h12.8l-1.6 -4h-9.6z" fill={p.light} />
      <path d="M-6.6 -20h13.2" stroke={p.gold} strokeWidth="1" />
      <path d="M-5.6 -17.4h11.2" stroke={p.teal} strokeWidth="1.2" />
      <path d="M-3 -6h6" stroke={p.gold} strokeWidth="0.7" />
      <path d="M1.4 -20.6v-1.4h1.8v1.4z" fill={worn ? GRAY : CHROME} />
      {worn && (
        <g>
          <path d="M-6.6 -20l2 1.6 1.4 -1.6z" fill={HOLE} opacity="0.6" />
          <path d="M1 -16l-1 4 1.4 3" stroke={HOLE} strokeWidth="0.5" fill="none" />
          <path
            d="M2.4 -15.6v9"
            stroke={RUST}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path d="M-2.4 -20.8l1.6 -0.6 0.6 0.9z" fill="#9a7f52" />
        </g>
      )}
      {running && (
        <g>
          <path
            d="M2.4 -22q-1.4 -5 -5 -1.8"
            stroke="#9fd8f2"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="-1.4" cy="-20.2" rx="3.4" ry="0.7" fill={WATER} opacity="0.8" />
          <circle cx="-3.4" cy="-22.6" r="0.4" fill="white" />
        </g>
      )}
    </g>
  );
}

/**
 * A Gamewell street fire-alarm box on its red pedestal with a globe lamp on top, ground point
 * (`x`, `y`). Worn, it is rusted, the door hangs open and the globe is smashed; `lit` glows red.
 */
function AlarmPost({
  x,
  y,
  worn,
  lit,
  glow,
}: {
  x: number;
  y: number;
  worn?: boolean;
  lit?: boolean;
  glow?: string;
}) {
  const red = worn ? RUST : MARQUEE_RED;
  const redDark = worn ? "#6f4a3e" : MARQUEE_RED_DARK;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0.4" rx="5" ry="1.3" fill={SHADOW} />
      <path d="M-3.6 0h7.2l-0.8 -2.4h-5.6zM-2.4 -2.4h4.8l-0.6 -2h-3.6z" fill={redDark} />
      <rect x="-1.2" y="-24" width="2.4" height="19.6" fill={red} />
      <path d="M-1.6 -10h3.2M-1.6 -18h3.2" stroke={worn ? GRAY : DECO_GOLD} strokeWidth="0.8" />
      <rect x="-4.4" y="-35" width="8.8" height="11" rx="1.4" fill={red} />
      <rect x="-3.4" y="-32.6" width="6.8" height="4.2" fill={worn ? "#c9c0ad" : "#f3efe4"} />
      <text
        x="0"
        y="-29.5"
        textAnchor="middle"
        fontSize="2.4"
        fontWeight="800"
        fill={red}
        fontFamily={SANS}
      >
        FIRE
      </text>
      <circle cx="0" cy="-26.2" r="0.8" fill={worn ? GRAY : DECO_GOLD} />
      <path d="M-3 -35h6l-1 -1.6h-4z" fill={redDark} />
      {lit && glow && <GlowSpot cx={0} cy={-39} r={9} glow={glow} />}
      {worn ? (
        <g>
          <path d="M-2.2 -36.6q0 -3.6 2.2 -4l0.6 2 1 -1.4 0.6 3.4z" fill="#cfc8bc" opacity="0.8" />
          <path d="M4.4 -34l3.4 2v9l-3.4 -2.4z" fill={RUST} />
          <path d="M-2 -33v8M1.6 -32v6" stroke="#5f3e33" strokeWidth="0.7" opacity="0.5" />
        </g>
      ) : (
        <g>
          <circle cx="0" cy="-39" r="2.6" fill={lit ? "#ff8a6a" : "#e7b3a6"} />
          {lit && <circle cx="-0.6" cy="-39.6" r="1" fill="#ffd9cc" />}
          <path d="M-1.6 -41.6h3.2" stroke={redDark} strokeWidth="0.8" />
        </g>
      )}
    </g>
  );
}

/**
 * The END OF ROUTE 66 sign on its post at ground point (`x`, `y`): a US 66 shield over a cream
 * plate. Worn, it leans rusted on a loose bolt with letters gone.
 */
function RouteSign({ x, y, worn }: { x: number; y: number; worn?: boolean }) {
  const ink = worn ? "#6b6a66" : MIDNIGHT_DARK;
  const plate = worn ? "#cdc4b1" : CITY_CREAM;
  return (
    <g transform={`translate(${x} ${y})${worn ? " rotate(-6)" : ""}`}>
      <ellipse cx="0" cy="0.4" rx="4" ry="1.1" fill={SHADOW} />
      <rect x="-0.9" y="-36" width="1.8" height="36" fill={worn ? "#7b7b78" : MIDNIGHT_LIGHT} />
      <g transform={worn ? "rotate(4 -14 -24)" : undefined}>
        <rect
          x="-15"
          y="-26"
          width="30"
          height="13.4"
          rx="1.4"
          fill={plate}
          stroke={ink}
          strokeWidth="0.8"
        />
        <GhostLetters
          x={0}
          y={-20.6}
          text="END OF"
          size={4}
          fill={ink}
          font={SANS}
          spacing={0.3}
          ghosts={worn ? [1] : []}
        />
        <GhostLetters
          x={0}
          y={-15.2}
          text="ROUTE 66"
          size={4.4}
          fill={worn ? "#8a5a48" : MARQUEE_RED}
          font={SANS}
          ghosts={worn ? [3] : []}
        />
        {worn && (
          <g>
            <path
              d="M8 -26v4M-11 -14v-3"
              stroke={RUST}
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.55"
            />
            <circle cx="-12.6" cy="-23.6" r="0.6" fill={RUST} />
          </g>
        )}
      </g>
      <Shield66 x={0} y={-32} s={1.05} ink={ink} field={worn ? "#d9d1c1" : CREAM_LIGHT} />
    </g>
  );
}

/**
 * A strolling townsperson, feet at (`x`, `y`), about 18 tall at `s` 1, in a `coat` (a dress
 * with `dress`) and a fedora, sun hat or band cap. `children` are props in the figure's frame.
 */
function Townsperson({
  x,
  y,
  s = 1,
  coat,
  legs = MIDNIGHT_DARK,
  skin = "#e2b48e",
  hat,
  dress,
  flip,
  children,
}: {
  x: number;
  y: number;
  s?: number;
  coat: string;
  legs?: string;
  skin?: string;
  hat?: "fedora" | "sunhat" | "cap";
  dress?: boolean;
  flip?: boolean;
  children?: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0.4" rx="4" ry="1" fill={SHADOW} />
      {dress ? (
        <g>
          <path d="M-1.2 0v-2M1.2 0v-2" stroke={skin} strokeWidth="1" />
          <path d="M-3.8 -1.8h7.6l-1.8 -7.4h-4z" fill={coat} />
        </g>
      ) : (
        <path d="M-1.3 0l0.2 -7M1.5 0l-0.1 -7" stroke={legs} strokeWidth="1.7" />
      )}
      <path d="M-2.6 -7h5.2l0.5 -6.8h-6.2z" fill={coat} />
      <path
        d="M-2.8 -13l-0.9 5.4M2.8 -13l1 5"
        stroke={coat}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M-0.8 -13.8h1.6v-1h-1.6z" fill={skin} />
      <circle cx="0" cy="-16.4" r="2" fill={skin} />
      {hat === "fedora" && (
        <g>
          <path d="M-3.2 -17.6h6.4" stroke={MIDNIGHT_DARK} strokeWidth="0.8" />
          <path d="M-1.9 -17.8v-1.8q1.9 -0.8 3.8 0v1.8z" fill={MIDNIGHT_DARK} />
        </g>
      )}
      {hat === "sunhat" && (
        <g>
          <ellipse cx="0" cy="-17.8" rx="4" ry="0.9" fill={CITY_CREAM} />
          <path d="M-2 -18v-1.4q2 -1 4 0v1.4z" fill={CITY_CREAM} />
          <path d="M-2 -18.2h4" stroke={MARQUEE_RED} strokeWidth="0.5" />
        </g>
      )}
      {hat === "cap" && (
        <g>
          <rect x="-2" y="-19.6" width="4" height="1.8" fill={CREAM_LIGHT} />
          <path d="M-2.2 -17.8h4.6" stroke={MIDNIGHT_DARK} strokeWidth="0.6" />
        </g>
      )}
      {children}
    </g>
  );
}

/** Three bandsmen in red tunics: a trumpeter, the conductor and a sousaphone, on the deck. */
function Bandsmen() {
  const { cx, deck } = BAND;
  return (
    <g>
      <Townsperson x={cx - 20} y={deck} s={0.82} coat={MARQUEE_RED} hat="cap">
        <path d="M2 -13.6h6l1.4 -1v2l-1.4 -1" stroke={BRASS} strokeWidth="0.9" fill="none" />
      </Townsperson>
      <Townsperson x={cx} y={deck} s={0.86} coat={MIDNIGHT} hat="cap" flip>
        <path d="M-3.6 -12.6l-3 -4" stroke={CREAM_LIGHT} strokeWidth="0.5" />
      </Townsperson>
      <Townsperson x={cx + 20} y={deck} s={0.82} coat={MARQUEE_RED} hat="cap" flip>
        <path
          d="M2.6 -9q4 0 3.6 -5.6q-0.4 -4 -3.4 -5.4"
          stroke={BRASS}
          strokeWidth="1.3"
          fill="none"
        />
        <circle cx="1.2" cy="-21.4" r="3.2" fill={BRASS} />
        <circle cx="1.2" cy="-21.4" r="2" fill={DECO_GOLD_LIGHT} />
      </Townsperson>
    </g>
  );
}

/** A little white liner on the horizon at (`x`, `y`), with a red funnel. */
function Liner({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-7 -1.6h14l-1.6 2h-10.8z" fill={MIDNIGHT} />
      <rect x="-4.6" y="-3.4" width="8" height="1.8" fill={CREAM_LIGHT} />
      <rect x="-2.4" y="-4.6" width="4" height="1.2" fill={CREAM_LIGHT} />
      <rect x="0.4" y="-6.4" width="1.8" height="2.4" fill={MARQUEE_RED} />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SidewalkWeeds x={118} y={216} s={0.8} />
      <SidewalkWeeds x={196} y={224} s={0.7} flip />
      <SidewalkWeeds x={250} y={216} s={0.8} />
      <SidewalkWeeds x={300} y={224} s={0.7} flip />
      <SidewalkWeeds x={36} y={228} s={0.7} />
      <SidewalkWeeds x={135} y={228} s={0.6} />
      <CityLitter x={180} y={226} s={0.7} flip />
      <CityLitter x={46} y={244} s={0.8} />
      <path d="M108 218l9 1-2.6 5zM284 220l7 -2 1 4z" fill="#b8b0a2" opacity="0.8" />
      <g transform="translate(232 249) rotate(-24)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="6"
          fontWeight="800"
          fill="#b9b2a2"
          stroke="#8f8878"
          strokeWidth="0.3"
          fontFamily={SERIF}
        >
          F
        </text>
      </g>
      <PerchedGull x={34} y={RAIL.top} s={0.85} />
      <PerchedGull x={292} y={RAIL.top} s={0.8} flip />
      <PerchedGull x={PEDESTALS[3]} y={169.6} s={0.8} flip />
      <PerchedGull x={TOWER.cx + STAGE.half - 2} y={STAGE.top - 10} s={0.7} />
      <PerchedGull x={TOWER.cx - 3} y={BELFRY.sill} s={0.6} />
    </g>
  );
}

/**
 * Building 40, the last of Pacific City and of the whole Route 66 journey: the Pacific City
 * Town Square, an oceanfront 1950s Art Deco civic plaza on the sea wall, with the Pacific
 * running blue to the horizon behind a stone balustrade of turned balusters and urn pedestals,
 * a tall fluted clock tower at its center (a lettered PACIFIC CITY base with a US 66 medallion,
 * a teal clock stage with a gilded sunburst dial, an open belfry with the town bell and a
 * stepped crown under a gold spire), a coastal bandstand with a swept teal roof, a tiered
 * fountain in the foreground, deco lamps, benches, palms and the END OF ROUTE 66 sign. Run-down,
 * the sea is slate under the fog, the clock is stopped at 4:37 behind shattered glass, the
 * frieze has lost two letters (one lies on the walk), the spire is bent and tarnished, the
 * bandstand roof is holed and its railing smashed, balusters are missing and the handrail
 * broken, the fountains are dry and cracked, the lamps lean dark, the alarm box has rusted
 * open, the palms have dried and gulls own the rail; restored, the lamps and festoons glow, the
 * dial shines, the fountains play, the band strikes up under its speakers, the bell rings in
 * the belfry, the sunlit spire flies a flag over bunting, and townsfolk stroll while a sloop
 * sails past on the sparkling Pacific.
 */
export function PacificCityTownSquare({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const t = r2(ids.jobs / 8);
  const palmWear = r2(1 - t);
  const { cx } = TOWER;

  return (
    <CityBuildingSvg name="Pacific City Town Square" ids={ids} svg={svg}>
      <Seaview t={t} ids={ids} />
      <g {...layer(8)}>
        <Liner x={112} y={150.4} />
        <path d="M282 157l3 -7v7z" fill={CREAM_LIGHT} />
        <path d="M280 157.4h7" stroke={MIDNIGHT_LIGHT} strokeWidth="0.8" />
        <Sparkles
          points={[
            [44, 170, 0.7],
            [128, 166, 0.6],
            [196, 176, 0.8],
            [246, 164, 0.6],
            [300, 180, 0.7],
          ]}
        />
        <Sailboat x={214} y={182} s={0.34} a={MARQUEE_RED} b={CITY_CREAM} />
      </g>

      <g>
        <Balustrade p={WORN} worn />
        <Tower p={WORN} worn />
        <ClockFace p={WORN} time={STOPPED} />
        <ClockCracks />
        <Bell p={WORN} swing={BELL.askew} />
        <Grime
          streaks={`M${cx - 8} 108v50M${cx + 6} 112v40M${cx - 15} 182v30M${cx + 14} 180v26M${cx - 10} 50v14`}
          flecks={[
            [cx + 4, 190],
            [cx - 14, 140],
          ]}
        />
        <path
          d={`M${cx - 14} ${STAGE.bottom + 2}v5M${cx - 6} ${STAGE.bottom + 2}v3M${cx + 12} ${STAGE.top - 2}v4`}
          stroke="white"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />
        <StoneCracks x={cx - 9} y={128} s={0.8} />
        <StoneCracks x={cx + 4} y={204} s={0.7} />
        <StoneCracks x={cx - 16} y={STAGE.top + 2} s={0.6} />
        <path d={`M${cx + 15} ${BASE.top + 2}l4 -1 1 4 -3 1z`} fill="#9a907f" />
        <StoneCracks x={60} y={194} s={0.6} />
        <StoneCracks x={226} y={210} s={0.8} />
        <StoneCracks x={20} y={212} s={0.7} />
      </g>
      <g {...until(5)}>
        <path d="M262 214l14 -2 1 3 -14 2z" fill={WORN.light} />
        <path d="M262 214l14 -2" stroke={WORN.deep} strokeWidth="0.5" />
        <path d="M244 220l3 -6h2l1 6z" fill={WORN.stone} transform="rotate(70 247 218)" />
        <Bunting
          x1={cx + STAGE.half}
          y1={STAGE.top}
          x2={PEDESTALS[2]}
          y2={170}
          sag={6}
          count={8}
          size={3.4}
          colors={CITY_FESTIVE}
          torn={1}
        />
      </g>

      <g {...overlay(5)}>
        <Balustrade p={FRESH} />
        <Tower p={FRESH} />
        <ClockFace p={FRESH} time={RUNNING} />
        <g {...until(8)}>
          <Bell p={FRESH} />
        </g>
        <SpeakerHorn x={cx - SHAFT.half - 1} y={116} dir={-1} s={0.42} />
        <SpeakerHorn x={cx + SHAFT.half + 1} y={116} s={0.42} />
        <SoundWaves x={cx - SHAFT.half - 12} y={116} dir={-1} s={0.4} />
        <SoundWaves x={cx + SHAFT.half + 12} y={116} s={0.4} />
      </g>
      <g {...overlay(2)}>
        <ClockFace p={FRESH} time={RUNNING} lit glow={glow} />
      </g>
      <g {...layer(8)}>
        <rect
          x={cx - BELFRY.open}
          y={BELFRY.openTop}
          width={BELFRY.open * 2}
          height={BELFRY.sill - BELFRY.openTop}
          fill={MIDNIGHT_DARK}
        />
        <GlowSpot cx={cx} cy={BELL.y + 6} r={10} glow={glow} />
        <Bell p={FRESH} swing={BELL.ring} rung />
        <path
          d={`M${cx + 5} ${BELL.y + 2}a7 7 0 0 1 1.6 7M${cx - 5} ${BELL.y + 12}a7 7 0 0 1 -1.4 -4`}
          stroke={DECO_GOLD_LIGHT}
          strokeWidth="0.6"
          fill="none"
          opacity="0.8"
        />
        <SoundWaves x={cx - BELFRY.half - 2} y={BELL.y + 4} dir={-1} s={0.5} />
        <SoundWaves x={cx + BELFRY.half + 2} y={BELL.y + 4} s={0.5} />
        <GlowSpot cx={cx} cy={22} r={13} glow={glow} />
        <path
          d={`M${cx - 3} ${SPIRE.base}L${cx} ${SPIRE.tip}L${cx + 0.4} ${SPIRE.base}Z`}
          fill={DECO_GOLD_LIGHT}
        />
        <path
          d={`M${cx - 1.4} 21l0.5 1.6 1.6 0.5 -1.6 0.5 -0.5 1.6 -0.5 -1.6 -1.6 -0.5 1.6 -0.5z`}
          fill="white"
        />
        <path d={`M${cx} ${SPIRE.tip - 2.6}V3`} stroke={CHROME} strokeWidth="0.6" />
        <PennantFlag x={cx + 0.3} y={3} w={13} h={6} color={MARQUEE_RED} />
      </g>

      <Bandstand p={WORN} worn>
        <g {...layer(1)}>
          <BandLamp glow={glow} />
        </g>
      </Bandstand>
      <g {...overlay(6)}>
        <Bandstand p={FRESH}>
          <BandLamp glow={glow} />
          <g {...layer(8)}>
            <Bandsmen />
          </g>
        </Bandstand>
        <WallSpeaker x={BAND.cx - 24} y={BAND.eave + 8} r={2.4} />
        <WallSpeaker x={BAND.cx + 24} y={BAND.eave + 8} r={2.4} />
        <SoundWaves x={BAND.cx - 28} y={BAND.eave + 8} dir={-1} s={0.34} />
        <SoundWaves x={BAND.cx + 28} y={BAND.eave + 8} s={0.34} />
      </g>

      <PalmTree x={12} y={229} s={0.82} height={1.12} wear={palmWear} lean={-5} />
      <PalmTree x={240} y={228} s={1} height={1.2} wear={palmWear} lean={3} />
      <PalmTree x={292} y={230} s={0.9} height={1.08} wear={palmWear} lean={-3} flip />

      <g {...until(2)}>
        <StringLights
          x1={14}
          y1={LAMP_TOP}
          x2={126}
          y2={LAMP_TOP}
          sag={6}
          count={14}
          lit={false}
          torn
        />
        <StringLights
          x1={194}
          y1={LAMP_TOP}
          x2={306}
          y2={LAMP_TOP}
          sag={6}
          count={14}
          lit={false}
        />
      </g>
      <g {...layer(2)}>
        <StringLights
          x1={14}
          y1={LAMP_TOP}
          x2={126}
          y2={LAMP_TOP}
          sag={6}
          count={14}
          lit
          glow={glow}
          r={1}
        />
        <StringLights
          x1={194}
          y1={LAMP_TOP}
          x2={306}
          y2={LAMP_TOP}
          sag={6}
          count={14}
          lit
          glow={glow}
          r={1}
        />
        <StringLights
          x1={126}
          y1={LAMP_TOP}
          x2={cx - 22}
          y2={BASE.top}
          sag={1.4}
          count={3}
          lit
          glow={glow}
          r={1}
        />
        <StringLights
          x1={cx + 22}
          y1={BASE.top}
          x2={194}
          y2={LAMP_TOP}
          sag={1.4}
          count={3}
          lit
          glow={glow}
          r={1}
        />
      </g>

      <g {...until(5)}>
        {BENCHES.map((x) => (
          <CityBench key={x} x={x} y={230} s={0.86} worn />
        ))}
        <DecoPlanter x={cx - 23} y={BASE.bottom} s={0.8} dry />
        <DecoPlanter x={cx + 23} y={BASE.bottom} s={0.8} dry />
      </g>
      <g {...layer(5)}>
        {BENCHES.map((x) => (
          <CityBench key={x} x={x} y={230} s={0.86} />
        ))}
        <DecoPlanter x={cx - 23} y={BASE.bottom} s={0.8} />
        <DecoPlanter x={cx + 23} y={BASE.bottom} s={0.8} />
      </g>

      <DrinkingFountain x={BUBBLER.x} y={BUBBLER.y} p={WORN} worn />
      <g {...overlay(4)}>
        <WaterPipe d={`M${BUBBLER.x + 9} ${GROUND}v-4h-6`} valve={[BUBBLER.x + 9, GROUND - 4]} />
        <DrinkingFountain x={BUBBLER.x} y={BUBBLER.y} p={FRESH} running />
      </g>

      <g {...until(1)}>
        {LAMPS.map((x) => (
          <DecoStreetlight key={x} x={x} y={LAMP_Y} s={LAMP_S} worn />
        ))}
      </g>
      <g {...overlay(1)}>
        {LAMPS.map((x) => (
          <DecoStreetlight key={x} x={x} y={LAMP_Y} s={LAMP_S} lit glow={glow} />
        ))}
      </g>

      <AlarmPost x={ALARM.x} y={ALARM.y} worn />
      <g {...overlay(7)}>
        <AlarmPost x={ALARM.x} y={ALARM.y} lit glow={glow} />
      </g>

      <g {...until(5)}>
        <RouteSign x={ROUTE_SIGN.x} y={ROUTE_SIGN.y} worn />
      </g>
      <g {...layer(5)}>
        <RouteSign x={ROUTE_SIGN.x} y={ROUTE_SIGN.y} />
      </g>

      <g {...until(3)}>
        <SquareFountain x={FOUNTAIN.x} y={FOUNTAIN.y} dry />
      </g>
      <g {...overlay(3)}>
        <SquareFountain x={FOUNTAIN.x} y={FOUNTAIN.y} lit glow={glow} />
      </g>

      <WornYard clutter={ids.clutter()} />

      <g {...overlay(8)}>
        <Bunting
          x1={cx - STAGE.half}
          y1={STAGE.top}
          x2={BAND.cx}
          y2={BAND.apex - 8}
          sag={5}
          count={11}
          size={3.4}
          colors={CITY_FESTIVE}
        />
        <Bunting
          x1={cx + STAGE.half}
          y1={STAGE.top}
          x2={243}
          y2={136}
          sag={5}
          count={9}
          size={3.4}
          colors={CITY_FESTIVE}
        />
        <Bunting
          x1={cx - SHAFT.half}
          y1={SHAFT.top + 2}
          x2={PEDESTALS[1]}
          y2={170}
          sag={4}
          count={7}
          size={3}
          colors={CITY_FESTIVE}
        />
        <Bunting
          x1={cx + SHAFT.half}
          y1={SHAFT.top + 2}
          x2={PEDESTALS[2]}
          y2={170}
          sag={4}
          count={7}
          size={3}
          colors={CITY_FESTIVE}
        />
        {[PEDESTALS[0], PEDESTALS[3]].map((px, i) => (
          <g key={px} transform={i ? `translate(${2 * px} 0) scale(-1 1)` : undefined}>
            <path d={`M${px} 170v-16`} stroke={CHROME} strokeWidth="0.8" />
            <circle cx={px} cy="153.4" r="0.8" fill={DECO_GOLD} />
            <PennantFlag x={px + 0.4} y={155} w={11} h={5.4} color={i ? DEEP_TEAL : DECO_GOLD} />
          </g>
        ))}
        <PennantFlag x={BAND.cx + 0.3} y={BAND.apex - 19} w={10} h={5} color={DEEP_TEAL} />
        <path d={`M${BAND.cx} ${BAND.apex - 16}v-4`} stroke={CHROME} strokeWidth="0.6" />
        <Seagull x={96} y={92} s={1} flap={0.4} />
        <Seagull x={226} y={54} s={1.1} flap={0.8} />
        <Seagull x={256} y={76} s={0.8} flap={0.2} />
        <GlowSpot cx={FOUNTAIN.x} cy={FOUNTAIN.y - 6} r={34} glow={glow} />
        <Townsperson x={44} y={251} coat={MIDNIGHT_LIGHT} hat="fedora" />
        <Townsperson x={52} y={251} coat={MARQUEE_RED} hat="sunhat" dress flip />
        <Townsperson x={208} y={252} s={0.72} coat={DEEP_TEAL} legs={CITY_CREAM}>
          <path d="M3.6 -8.6q2 -6 1 -14" stroke={GRAY} strokeWidth="0.4" fill="none" />
          <ellipse cx="4.6" cy="-25" rx="2.6" ry="3.2" fill={MARQUEE_RED} />
          <path d="M3.6 -27q0.6 -1 1.6 -1" stroke="white" strokeWidth="0.5" opacity="0.6" />
        </Townsperson>
        <Townsperson x={240} y={252} coat={DECO_GOLD_LIGHT} hat="sunhat" dress>
          <path d="M-3.4 -10l2.4 -13" stroke={MIDNIGHT_DARK} strokeWidth="0.5" />
          <path d="M-8 -23q7 -7 14 0z" fill={DEEP_TEAL_LIGHT} />
          <path
            d="M-8 -23q7 -7 14 0M-1 -27.4v-1.4"
            stroke={CITY_CREAM}
            strokeWidth="0.5"
            fill="none"
          />
        </Townsperson>
        <path
          d={`M${FOUNTAIN.x - 30} ${GROUND + 2}h60`}
          stroke={GLOW}
          strokeWidth="2"
          opacity="0.35"
        />
      </g>
    </CityBuildingSvg>
  );
}
