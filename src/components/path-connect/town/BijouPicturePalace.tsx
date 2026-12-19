import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { CrackedPane } from "./cedar-hollow-kit";
import { PalmTree, PeriodSedan } from "./harmony-kit";
import {
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
} from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  Intercom,
  NeonWord,
  PullStation,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";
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
  PACIFIC_SHALLOW,
} from "./pacific-city";
import {
  CityBuildingSvg,
  CityLitter,
  Chevrons,
  DECO_GLASS,
  DECO_GLASS_DIM,
  DecoFountain,
  DecoPlanter,
  DecoStreetlight,
  GhostLetters,
  NEON_GOLD,
  NEON_RED,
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
  midnightLight: MIDNIGHT_LIGHT,
  red: MARQUEE_RED,
  redDark: MARQUEE_RED_DARK,
  glass: DECO_GLASS,
  board: CREAM_LIGHT,
  ink: MIDNIGHT_DARK,
};
type Paint = typeof FRESH;
const WORN: Paint = {
  ...wornPaint(FRESH),
  midnight: "#54575c",
  midnightDark: "#3f4146",
  midnightLight: "#6a6d70",
  glass: DECO_GLASS_DIM,
  board: "#c9c3b6",
  ink: "#5d5a55",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4f45";
const CONDUIT = "#b23a2e";
const PLYWOOD = "#a99c86";
const PLYWOOD_DARK = "#8f826d";
const RUST = "#9a6a48";
const SKIN = "#e2b48e";
const LIT = "#f8e2ae";
const LIT_DEEP = "#efcd8e";

const GROUND = 232;
/** The facade from `X0` to `X1` under its cornice at `TOP`, with stone pylons at both ends. */
const X0 = 72;
const X1 = 248;
const TOP = 96;
const PYLON_W = 12;
/** The stepped parapet behind the blade: (half-width, top) of each setback. */
const PARAPET: [half: number, top: number][] = [
  [42, 80],
  [32, 72],
];
/** Deep-teal pilasters (x) framing the center bay, `PIL_W` wide. */
const PILASTERS = [118, 196] as const;
const PIL_W = 6;
/** The west bay's recessed teal panel and its stepped-head window; the east bay mirrors them. */
const BAY = { x: 88, w: 26, top: 104, bottom: 146 };
const WIN = { x: 94, w: 14, top: 110, sill: 130 };
/** Gold sunburst medallions on the center bay, either side of the blade. */
const MEDALLIONS = [135.5, 184.5] as const;
const MEDALLION_Y = 118;
/** The vertical blade sign: `BLADE_Y` baselines of the stacked BIJOU letters at `size`. */
const BLADE = { x: 147, w: 26, top: 28, bottom: 150, size: 18 };
const BLADE_CX = BLADE.x + BLADE.w / 2;
const BLADE_Y = [52, 74, 96, 118, 140] as const;
const BLADE_TEXT = "BIJOU";
/** Burned-out blade letters at 0/8 (the I and the O). */
const BLADE_GHOSTS = [1, 3] as const;
/** The stepped gold crown over the blade: (half-width, top, bottom) of each tier. */
const CROWN: [half: number, top: number, bottom: number][] = [
  [15, 24, 28],
  [11, 19, 24],
  [7.4, 14, 19],
  [3.6, 9, 14],
];
/**
 * The cantilevered marquee: deck, the PICTURE PALACE fascia from `top` to `fascia`, the
 * changeable-letter board between `board` and `boardBottom`, the lower fascia and the soffit.
 */
const MARQ = {
  x: 88,
  w: 144,
  deck: 146,
  top: 150,
  fascia: 159,
  board: 160.5,
  boardBottom: 177.5,
  bottom: 182,
  soffit: 184,
};
const BOARD = { x: 98, w: 124 };
const ROW_Y = [167.6, 175.6] as const;
/** Brass-and-glass lobby doors (x), `DW` wide from `DOOR_TOP`, under sunburst transoms. */
const DOORS = [98, 112, 126, 180, 194, 208] as const;
const DW = 14;
const DOOR_TOP = 193;
const TRANSOM = { y: 186, h: 5, w: 42, xs: [98, 180] as const };
/** The round-fronted ticket booth between the door banks. */
const BOOTH = { x: 147, w: 26, top: 190, counter: 214, crown: 185 };
/** The two lighted poster cases (x), `PW` wide from `POSTER_TOP` to `POSTER_BOTTOM`. */
const POSTERS = [74, 226] as const;
const PW = 20;
const POSTER_TOP = 188;
const POSTER_BOTTOM = 226;
/** Fire alarm gear: the lobby smoke alarm under the soffit, pull box and the bell on the pylon. */
const SMOKE = { x: 112, y: 184 };
const PULL = { x: 176.6, y: 218 };
const BELL = { x: 242, y: 166 };

const mirror = (x: number, w: number) => r2(320 - x - w);
/** The stepped-head window outline at `x`, grown by `out` on every side but the sill. */
const winPath = (x: number, out = 0) => {
  const { top, sill, w } = WIN;
  return `M${x - out} ${sill}V${top + 4 - out}h2v-2h2v-2h${w - 8 + 2 * out}v2h2v2h2V${sill}Z`;
};

const MARQ_BULBS: [number, number][] = [
  ...Array.from({ length: 24 }, (_, i): [number, number] => [r2(91 + i * 6), MARQ.top - 0.4]),
  ...Array.from({ length: 24 }, (_, i): [number, number] => [r2(91 + i * 6), MARQ.bottom - 3.6]),
  ...[MARQ.x + 4.6, MARQ.x + MARQ.w - 4.6].flatMap((bx) =>
    Array.from({ length: 4 }, (_, i): [number, number] => [bx, r2(MARQ.fascia + 2 + i * 4.4)]),
  ),
];
const SOFFIT_BULBS: [number, number][] = Array.from({ length: 12 }, (_, i): [number, number] => [
  r2(MARQ.x + 9 + i * 11.5),
  MARQ.bottom + 0.4,
]);
const BLADE_BULBS: [number, number][] = [BLADE.x + 2.2, BLADE.x + BLADE.w - 2.2].flatMap((bx) =>
  Array.from({ length: 15 }, (_, i): [number, number] => [bx, r2(BLADE.top + 2.6 + i * 7.6)]),
);
/** The bulbs that burn brightest in the chase pattern at 8/8. */
const CHASE = BLADE_BULBS.filter((_, i) => i % 3 === 0);
const POSTER_BULBS: [number, number][] = POSTERS.flatMap((px) => [
  ...Array.from({ length: 4 }, (_, i): [number, number] => [
    r2(px + 3 + i * 4.6),
    POSTER_TOP - 1.6,
  ]),
  ...[px - 1.2, px + PW + 1.2].flatMap((bx) =>
    Array.from({ length: 6 }, (_, i): [number, number] => [bx, r2(POSTER_TOP + 2 + i * 6.4)]),
  ),
]);

/* ---------------------------------------------------------------------------------------------
 * Facade
 * -------------------------------------------------------------------------------------------*/

/** A stone pylon at `x` with its stepped cap, gold flutes and a lit edge. */
function Pylon({ p, x, worn }: { p: Paint; x: number; worn?: boolean }) {
  const cx = x + PYLON_W / 2;
  return (
    <g>
      <rect x={x} y={86} width={PYLON_W} height={GROUND - 86} fill={p.stone} />
      <rect x={x - 2} y={83} width={PYLON_W + 4} height="3.4" fill={p.shade} />
      <rect x={x + 2} y={79} width={PYLON_W - 4} height="4" fill={p.shade} />
      <path d={`M${cx - 1.6} 79V74.6L${cx} 72L${cx + 1.6} 74.6V79Z`} fill={p.gold} />
      <path
        d={`M${x - 2} 83h${PYLON_W + 4}M${x + 2} 79h${PYLON_W - 4}`}
        stroke={p.gold}
        strokeWidth="0.8"
      />
      <path
        d={`M${cx - 2.6} 102V178M${cx} 102V178M${cx + 2.6} 102V178`}
        stroke={p.gold}
        strokeWidth="0.5"
        opacity="0.75"
      />
      <rect
        x={x}
        y={86}
        width="2.6"
        height={GROUND - 86}
        fill="white"
        opacity={worn ? 0.05 : 0.18}
      />
    </g>
  );
}

/** One upper bay at `bx`: the recessed teal panel, gold frame, stepped window and chevrons. */
function Bay({ p, bx, wx }: { p: Paint; bx: number; wx: number }) {
  return (
    <g>
      <rect x={bx} y={BAY.top} width={BAY.w} height={BAY.bottom - BAY.top} fill={p.teal} />
      <rect
        x={bx + 2}
        y={BAY.top + 2}
        width={BAY.w - 4}
        height={BAY.bottom - BAY.top - 4}
        fill="none"
        stroke={p.gold}
        strokeWidth="0.7"
      />
      <path d={winPath(wx, 1.2)} fill={p.gold} />
      <path d={winPath(wx)} fill={p.glass} />
      <path
        d={`M${wx + WIN.w / 2} ${WIN.top}V${WIN.sill}M${wx} ${WIN.top + 12}h${WIN.w}`}
        stroke={p.tealDark}
        strokeWidth="0.6"
      />
      <rect x={wx - 2} y={WIN.sill} width={WIN.w + 4} height="1.6" fill={p.gold} />
      <Chevrons x={bx + 3} y={137} w={BAY.w - 6} color={p.gold} step={5} />
      <Chevrons x={bx + 3} y={142} w={BAY.w - 6} color={p.gold} step={5} />
    </g>
  );
}

/** A sunburst medallion centered (`cx`, `MEDALLION_Y`) on the center bay. */
function Medallion({ p, cx }: { p: Paint; cx: number }) {
  const cy = MEDALLION_Y;
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `M${r2(cx + Math.cos(a) * 2.4)} ${r2(cy + Math.sin(a) * 2.4)}L${r2(cx + Math.cos(a) * 4.6)} ${r2(cy + Math.sin(a) * 4.6)}`;
  }).join("");
  return (
    <g>
      <circle cx={cx} cy={cy} r="6" fill={p.teal} />
      <circle cx={cx} cy={cy} r="5.4" fill="none" stroke={p.gold} strokeWidth="0.7" />
      <path d={rays} stroke={p.goldLight} strokeWidth="0.6" />
      <circle cx={cx} cy={cy} r="1.6" fill={p.gold} />
    </g>
  );
}

/** The whole facade: pylons, stepped parapet, cornice, bays, stone base, cases, transoms, doors. */
function Facade({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={X0} y={TOP} width={X1 - X0} height={GROUND - TOP} fill={p.wall} />
      {PARAPET.map(([half, top], i) => (
        <g key={top}>
          <rect
            x={160 - half}
            y={top}
            width={half * 2}
            height={(i ? PARAPET[0]![1] : TOP) - top}
            fill={p.wall}
          />
          <path d={`M${160 - half - 1} ${top}h${half * 2 + 2}`} stroke={p.gold} strokeWidth="1.4" />
        </g>
      ))}
      <path
        d="M122 84V94M126 84V94M194 84V94M198 84V94M132 75V79M136 75V79M184 75V79M188 75V79"
        stroke={p.shade}
        strokeWidth="1.4"
      />
      <Chevrons x={120} y={92} w={26} color={p.gold} step={5.2} width={0.6} />
      <Chevrons x={174} y={92} w={26} color={p.gold} step={5.2} width={0.6} />
      <rect x={X0 - 2} y={TOP - 3} width={X1 - X0 + 4} height="3.4" fill={p.gold} />
      <rect x={X0} y={TOP + 0.4} width={X1 - X0} height="4" fill={p.teal} />
      <Chevrons x={X0 + 1} y={TOP + 3.6} w={X1 - X0 - 2} color={p.gold} step={5} width={0.6} />
      {PILASTERS.map((x) => (
        <g key={x}>
          <rect
            x={x}
            y={PARAPET[0]![1] + 2}
            width={PIL_W}
            height={MARQ.deck - PARAPET[0]![1] - 2}
            fill={p.teal}
          />
          <rect x={x - 1} y={PARAPET[0]![1]} width={PIL_W + 2} height="2.4" fill={p.gold} />
          <path
            d={`M${x + PIL_W / 2} ${PARAPET[0]![1] + 6}V${MARQ.deck}`}
            stroke={p.gold}
            strokeWidth="0.5"
          />
        </g>
      ))}
      <Bay p={p} bx={BAY.x} wx={WIN.x} />
      <Bay p={p} bx={mirror(BAY.x, BAY.w)} wx={mirror(WIN.x, WIN.w)} />
      {MEDALLIONS.map((cx) => (
        <g key={cx}>
          <Medallion p={p} cx={cx} />
          <path
            d={`M${cx - 6} 104h12M${cx - 4} 107h8M${cx} 128V144M${cx - 3} 130V142M${cx + 3} 130V142`}
            stroke={p.gold}
            strokeWidth="0.6"
            opacity="0.85"
          />
        </g>
      ))}
      <rect x={X1 - 30} y={TOP} width="30" height={MARQ.deck - TOP} fill={p.deep} opacity="0.12" />
      <rect x={X0} y={MARQ.bottom} width={X1 - X0} height={GROUND - MARQ.bottom} fill={p.stone} />
      <path
        d={[196, 204, 212, 220].map((y) => `M${X0} ${y}H${X1}`).join("")}
        stroke={p.deep}
        strokeWidth="0.5"
        opacity="0.35"
      />
      <rect x={X0} y={GROUND - 6} width={X1 - X0} height="6" fill={p.deep} />
      <path d={`M${X0} ${GROUND - 6}H${X1}`} stroke={p.gold} strokeWidth="0.7" opacity="0.8" />
      {POSTERS.map((px) => (
        <g key={px}>
          <rect
            x={px}
            y={POSTER_TOP}
            width={PW}
            height={POSTER_BOTTOM - POSTER_TOP}
            fill={p.gold}
          />
          <rect
            x={px + 1.6}
            y={POSTER_TOP + 1.6}
            width={PW - 3.2}
            height={POSTER_BOTTOM - POSTER_TOP - 3.2}
            fill={p.midnightDark}
          />
          <rect x={px - 1} y={POSTER_BOTTOM} width={PW + 2} height="2" fill={p.goldDark} />
        </g>
      ))}
      {TRANSOM.xs.map((tx) => (
        <g key={tx}>
          <rect
            x={tx - 0.6}
            y={TRANSOM.y - 0.6}
            width={TRANSOM.w + 1.2}
            height={TRANSOM.h + 1.2}
            fill={p.gold}
          />
          <rect x={tx} y={TRANSOM.y} width={TRANSOM.w} height={TRANSOM.h} fill={p.glass} />
          <TransomMuntins x={tx} color={p.goldDark} />
        </g>
      ))}
      {DOORS.map((x) => (
        <Door key={x} x={x} p={p} />
      ))}
      {worn && (
        <g>
          <Grime
            streaks="M78 100v60M108 148v-8M212 148v-10M126 100v44M150 74v20M194 100v44M242 100v62M90 186v36M236 186v38"
            flecks={[
              [130, 136],
              [204, 128],
              [80, 200],
            ]}
          />
          <path d="M92 146h136v6H92z" fill="#6f6b64" opacity="0.18" />
          <path
            d="M100 192q8 -10 18 -4q10 -8 22 2v6H100zM182 192q10 -9 20 -3q9 -7 20 1v6H182z"
            fill="#5f5b55"
            opacity="0.3"
          />
          <path
            d="M104 104q6 10 2 24M222 104q-4 12 0 26"
            stroke="#6f6b64"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.22"
            fill="none"
          />
          <StoneCracks x={76} y={110} s={0.9} />
          <StoneCracks x={238} y={140} s={0.8} />
          <StoneCracks x={128} y={86} s={0.6} />
          <StoneCracks x={186} y={196} s={0.7} />
          <StoneCracks x={96} y={210} s={0.6} />
          <path
            d="M72 120l3 1-1 4-2 0zM246 196l2 -1 0 6-3 -1zM200 80l4 0 -1 3z"
            fill={HOLE}
            opacity="0.55"
          />
          <path d="M150 226l10 -2 8 3zM230 228l7 -3 5 3z" fill="#8c8576" opacity="0.85" />
        </g>
      )}
    </g>
  );
}

/** The fanned gold glazing bars of a transom over a bank of three doors at `x`. */
function TransomMuntins({ x, color }: { x: number; color: string }) {
  const { y, h, w } = TRANSOM;
  const cx = x + w / 2;
  const d =
    [-60, -30, 0, 30, 60]
      .map((deg) => {
        const a = ((deg - 90) * Math.PI) / 180;
        return `M${cx} ${y + h}L${r2(cx + Math.cos(a) * 16)} ${r2(y + h + Math.sin(a) * 6)}`;
      })
      .join("") + `M${x + DW} ${y}v${h}M${x + 2 * DW} ${y}v${h}`;
  return <path d={d} stroke={color} strokeWidth="0.6" fill="none" />;
}

/** A brass-framed glass lobby door at `x`: glass, push bar and kick plate. */
function Door({ x, p, glass }: { x: number; p: Paint; glass?: string }) {
  return (
    <g>
      <rect x={x} y={DOOR_TOP} width={DW} height={GROUND - DOOR_TOP} fill={p.gold} />
      <rect
        x={x + 1.6}
        y={DOOR_TOP + 2}
        width={DW - 3.2}
        height={GROUND - DOOR_TOP - 4}
        fill={glass ?? p.glass}
      />
      <DoorHardware x={x} p={p} />
    </g>
  );
}

function DoorHardware({ x, p }: { x: number; p: Paint }) {
  return (
    <g>
      <path d={`M${x + 1.6} 212h${DW - 3.2}`} stroke={p.goldDark} strokeWidth="1.1" />
      <rect
        x={x + 1.6}
        y={GROUND - 7}
        width={DW - 3.2}
        height="5"
        fill={p.goldDark}
        opacity="0.9"
      />
      <path d={`M${x + 2.4} ${GROUND - 4.6}h${DW - 4.8}`} stroke={p.goldLight} strokeWidth="0.4" />
      <rect x={x} y={DOOR_TOP} width="0.8" height={GROUND - DOOR_TOP} fill={p.goldDark} />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Ticket booth and posters
 * -------------------------------------------------------------------------------------------*/

const BOOTH_GLASS = `M${BOOTH.x + 1.4} ${BOOTH.counter}V${BOOTH.top + 9}Q${BOOTH.x + 1.4} ${BOOTH.top + 1.4} ${BLADE_CX} ${BOOTH.top + 1.4}Q${BOOTH.x + BOOTH.w - 1.4} ${BOOTH.top + 1.4} ${BOOTH.x + BOOTH.w - 1.4} ${BOOTH.top + 9}V${BOOTH.counter}Z`;

/** The Art Deco ticket booth: rounded glass over a midnight base, gold fins and TICKETS. */
function Booth({ p, worn, glass }: { p: Paint; worn?: boolean; glass?: string }) {
  const { x, w, top, counter, crown } = BOOTH;
  const cx = x + w / 2;
  return (
    <g>
      <ellipse cx={cx} cy={GROUND + 0.4} rx="16" ry="1.4" fill={SHADOW} />
      <path
        d={`M${x} ${GROUND}V${top + 9}Q${x} ${top} ${cx} ${top}Q${x + w} ${top} ${x + w} ${top + 9}V${GROUND}Z`}
        fill={p.gold}
      />
      <path d={BOOTH_GLASS} fill={glass ?? p.glass} />
      <path
        d={`M${cx - 6} ${top + 2.4}V${counter}M${cx + 6} ${top + 2.4}V${counter}`}
        stroke={p.goldDark}
        strokeWidth="0.6"
      />
      <path
        d={`M${x + 3.4} ${top + 8}V${counter - 2}`}
        stroke="white"
        strokeWidth="0.8"
        opacity={worn ? 0.15 : 0.45}
      />
      <path d={`M${cx - 3} ${crown + 5}h6l-1 -2.6h-4z`} fill={p.gold} />
      <path d={`M${cx - 1.4} ${crown + 2.4}h2.8l-1.4 -2.4z`} fill={p.goldLight} />
      <rect x={x - 1.4} y={counter} width={w + 2.8} height="2" fill={p.goldDark} />
      <rect
        x={x + 1}
        y={counter + 2}
        width={w - 2}
        height={GROUND - counter - 4}
        fill={p.midnight}
      />
      <path d={`M${x + 1} ${counter + 4}h${w - 2}`} stroke={p.gold} strokeWidth="0.5" />
      <text
        x={cx + 0.2}
        y={counter + 9.4}
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.4"
        fill={p.goldLight}
        fontFamily={SANS}
      >
        TICKETS
      </text>
      <Chevrons x={x + 3} y={GROUND - 3} w={w - 6} color={p.gold} step={4} width={0.5} />
      <rect x={cx - 3} y={counter - 1.6} width="6" height="1.6" rx="0.4" fill={p.midnightDark} />
    </g>
  );
}

/** The two 1950s posters behind the case glass: PACIFIC MOON and THE LAST MILE. */
function FreshPosters() {
  const [w, e] = POSTERS;
  const px = (x: number) => x + 3;
  const y0 = POSTER_TOP + 3;
  const pw = PW - 6;
  const ph = POSTER_BOTTOM - POSTER_TOP - 6;
  return (
    <g>
      <rect x={px(w)} y={y0} width={pw} height={ph} fill={MIDNIGHT} />
      <circle cx={px(w) + 9.4} cy={y0 + 7} r="3.8" fill={DECO_GOLD_LIGHT} />
      <rect x={px(w)} y={y0 + 14} width={pw} height="5" fill={PACIFIC} />
      <path
        d={`M${px(w)} ${y0 + 15.4}h${pw}M${px(w) + 3} ${y0 + 17}h7`}
        stroke={PACIFIC_SHALLOW}
        strokeWidth="0.5"
      />
      <path
        d={`M${px(w) + 3} ${y0 + 19}q-0.4 -6 1.2 -10M${px(w) + 4.2} ${y0 + 9}l-3 1.4M${px(w) + 4.2} ${y0 + 9}l3 0.6M${px(w) + 4.2} ${y0 + 9}l-1 -2.4`}
        stroke={MIDNIGHT_DARK}
        strokeWidth="0.8"
        fill="none"
      />
      <path
        d={`M${px(w) + 8} ${y0 + 14}v-3.4a1 1 0 0 1 2 0v3.4zM${px(w) + 10} ${y0 + 14}v-3a0.9 0.9 0 0 1 1.8 0v3z`}
        fill={MIDNIGHT_DARK}
      />
      <text
        x={px(w) + pw / 2}
        y={y0 + 24}
        textAnchor="middle"
        fontSize="2.4"
        fontWeight="800"
        fill={CITY_CREAM}
        fontFamily={SANS}
      >
        PACIFIC
      </text>
      <text
        x={px(w) + pw / 2}
        y={y0 + 29}
        textAnchor="middle"
        fontSize="3.8"
        fontWeight="800"
        fill={DECO_GOLD}
        fontFamily={SERIF}
      >
        MOON
      </text>
      <rect x={px(e)} y={y0} width={pw} height={ph} fill={MARQUEE_RED} />
      <path
        d={`M${px(e)} ${y0 + 19}h${pw}V${y0 + 9}Q${px(e) + 7} ${y0 + 6} ${px(e) + pw} ${y0 + 9}Z`}
        fill={DECO_GOLD}
        opacity="0.55"
      />
      <path d={`M${px(e) + 5.4} ${y0 + 19}l1.4 -9h0.4l1.4 9z`} fill="#5a5a5a" />
      <path
        d={`M${px(e) + 7} ${y0 + 18}v-1.4M${px(e) + 7} ${y0 + 15}v-1M${px(e) + 7} ${y0 + 12.6}v-0.8`}
        stroke={CREAM_LIGHT}
        strokeWidth="0.4"
      />
      <path
        d={`M${px(e) + 4.4} ${y0 + 2}h5.2v2.6q0 2.4 -2.6 3.4q-2.6 -1 -2.6 -3.4z`}
        fill={CREAM_LIGHT}
        stroke={MIDNIGHT_DARK}
        strokeWidth="0.4"
      />
      <text
        x={px(e) + 7}
        y={y0 + 5.9}
        textAnchor="middle"
        fontSize="2.8"
        fontWeight="800"
        fill={MIDNIGHT_DARK}
        fontFamily={SANS}
      >
        66
      </text>
      <text
        x={px(e) + pw / 2}
        y={y0 + 24}
        textAnchor="middle"
        fontSize="2.2"
        fontWeight="800"
        fill={CREAM_LIGHT}
        fontFamily={SANS}
      >
        THE LAST
      </text>
      <text
        x={px(e) + pw / 2}
        y={y0 + 29}
        textAnchor="middle"
        fontSize="3.8"
        fontWeight="800"
        fill={DECO_GOLD_LIGHT}
        fontFamily={SERIF}
      >
        MILE
      </text>
      {POSTERS.map((x) => (
        <path
          key={x}
          d={`M${x + 2.4} ${POSTER_TOP + 3}l4 -1.2v${POSTER_BOTTOM - POSTER_TOP - 6}l-4 1.2z`}
          fill="white"
          opacity="0.12"
        />
      ))}
    </g>
  );
}

/** Sun-bleached posters torn half away behind cracked case glass. */
function TornPosters() {
  return (
    <g>
      {POSTERS.map((x, i) => {
        const l = x + 3;
        const t = POSTER_TOP + 3;
        return (
          <g key={x}>
            <rect
              x={l}
              y={t}
              width={PW - 6}
              height={POSTER_BOTTOM - POSTER_TOP - 6}
              fill={i ? "#a88f84" : "#7f8590"}
            />
            <circle cx={l + 9} cy={t + 7} r="3.4" fill="#b9b2a2" opacity={i ? 0 : 0.8} />
            <path
              d={
                i
                  ? `M${l} ${t}h14v9l-4 3 -3 -2 -4 5 -3 -1z`
                  : `M${l + 6} ${t}h8v14l-3 -2 -2 3 -3 -5z`
              }
              fill="#5e5a54"
            />
            <path
              d={i ? `M${l} ${t + 14}l4 -2 3 2 0 4z` : `M${l + 11} ${t + 15}l3 -3v6z`}
              fill="#d8d0bf"
            />
            <path
              d={`M${l + 2} ${t + 22}h9M${l + 3} ${t + 26}h7`}
              stroke="#cbc3b2"
              strokeWidth="1"
              opacity="0.6"
            />
            <path
              d={`M${l + 1} ${t + 30}l3 -4 2 2 4 -3`}
              stroke="#4a4642"
              strokeWidth="0.6"
              fill="none"
            />
            <CrackedPane
              x={x + 1.6}
              y={POSTER_TOP + 1.6}
              w={PW - 3.2}
              h={POSTER_BOTTOM - POSTER_TOP - 3.2}
            />
          </g>
        );
      })}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Blade sign
 * -------------------------------------------------------------------------------------------*/

/** The blade sign's cabinet with its stepped gold crown, finial and guy cables. */
function Blade({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, top, bottom } = BLADE;
  return (
    <g>
      <path
        d={`M${BLADE_CX - 6} ${top + 2}L${X0 + 6} 80M${BLADE_CX + 6} ${top + 2}L${X1 - 6} 80`}
        stroke={p.midnightLight}
        strokeWidth="0.45"
        opacity={worn ? 0.5 : 0.8}
      />
      {CROWN.map(([half, t, b], i) => (
        <g key={t}>
          <rect
            x={BLADE_CX - half}
            y={t}
            width={half * 2}
            height={b - t}
            fill={i % 2 ? p.goldDark : p.gold}
          />
          <path d={`M${BLADE_CX - half} ${t}h${half * 2}`} stroke={p.goldLight} strokeWidth="0.6" />
        </g>
      ))}
      <path
        d={`M${BLADE_CX - 13} 26.4h26`}
        stroke={p.midnightDark}
        strokeWidth="0.6"
        opacity="0.6"
      />
      <g transform={worn ? `rotate(16 ${BLADE_CX} 9)` : undefined}>
        <path d={`M${BLADE_CX - 1.2} 9L${BLADE_CX} 3.4L${BLADE_CX + 1.2} 9Z`} fill={p.goldDark} />
        {!worn && <circle cx={BLADE_CX} cy="3.2" r="1.6" fill={p.gold} />}
      </g>
      <rect x={x} y={top} width={w} height={bottom - top} fill={p.midnight} />
      <rect
        x={x + 0.6}
        y={top + 0.6}
        width={w - 1.2}
        height={bottom - top - 1.2}
        fill="none"
        stroke={p.gold}
        strokeWidth="1.2"
      />
      <rect x={x + 4} y={top + 3} width={w - 8} height={bottom - top - 6} fill={p.midnightDark} />
      <path
        d={`M${x + 4} ${top + 3}v${bottom - top - 6}`}
        stroke={p.midnightLight}
        strokeWidth="0.6"
        opacity="0.7"
      />
      {worn && (
        <g>
          <path
            d={`M${x + 6} ${top + 30}v30M${x + w - 6} ${top + 60}v34M${x + 10} ${top + 96}v16`}
            stroke={RUST}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d={`M${x + w} ${top + 48}l-4 3 1 4 -2 3`}
            stroke={HOLE}
            strokeWidth="0.6"
            fill="none"
          />
        </g>
      )}
    </g>
  );
}

/**
 * The stacked BIJOU letters, one `<tspan>` per letter in each single `<text>`: dusty gray tubing
 * with `ghosts` burned out, or lit like `NeonWord` (blurred halo, colored tube, pale core).
 */
function BladeLetters({
  lit,
  neon,
  ghosts = [],
  dim,
}: {
  lit?: boolean;
  neon?: string;
  ghosts?: readonly number[];
  dim?: boolean;
}) {
  const common = {
    textAnchor: "middle" as const,
    fontSize: BLADE.size,
    fontWeight: 800,
    fontFamily: SERIF,
  };
  const spans = BLADE_TEXT.split("").map((ch, i) => (
    <tspan
      key={`${ch}-${i}`}
      x={BLADE_CX}
      y={BLADE_Y[i]}
      strokeOpacity={ghosts.includes(i) ? 0.14 : undefined}
    >
      {ch}
    </tspan>
  ));
  if (!lit) {
    return (
      <text
        {...common}
        fill="none"
        stroke={dim ? GRAY : "#b98d84"}
        strokeWidth="1.3"
        opacity={dim ? 0.82 : 0.9}
      >
        {spans}
      </text>
    );
  }
  return (
    <g>
      {neon && (
        <text
          {...common}
          fill={NEON_RED.tube}
          stroke={NEON_RED.tube}
          strokeWidth="3"
          filter={`url(#${neon})`}
        >
          {spans}
        </text>
      )}
      <text {...common} fill="none" stroke={NEON_RED.tube} strokeWidth="1.8">
        {spans}
      </text>
      <text {...common} fill="none" stroke={NEON_RED.core} strokeWidth="0.7">
        {spans}
      </text>
    </g>
  );
}

/** Gold neon tubing outlining the blade and its crown, with the beacon on the finial. */
function BladeTube({ neon, glow }: { neon: string; glow: string }) {
  const { x, w, top, bottom } = BLADE;
  const d = `M${x + 2.6} ${bottom - 4}V${top + 2.6}H${x + w - 2.6}V${bottom - 4}`;
  const crown = CROWN.map(
    ([half, t]) => `M${BLADE_CX - half + 0.8} ${t + 1}h${half * 2 - 1.6}`,
  ).join("");
  return (
    <g>
      <GlowSpot cx={BLADE_CX} cy={86} r={52} glow={glow} />
      <path
        d={d + crown}
        stroke={NEON_GOLD.tube}
        strokeWidth="2.6"
        fill="none"
        filter={`url(#${neon})`}
      />
      <path d={d + crown} stroke={NEON_GOLD.tube} strokeWidth="1.1" fill="none" />
      <path d={d + crown} stroke={NEON_GOLD.core} strokeWidth="0.4" fill="none" />
      <GlowSpot cx={BLADE_CX} cy={3.2} r={6} glow={glow} />
      <circle cx={BLADE_CX} cy="3.2" r="1.4" fill={GLOW_SOFT} />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Marquee
 * -------------------------------------------------------------------------------------------*/

/** The cantilevered marquee: deck, fascias, end caps and the changeable-letter board. */
function Marquee({
  p,
  worn,
  board,
  children,
}: {
  p: Paint;
  worn?: boolean;
  board?: string;
  children?: ReactNode;
}) {
  const { x, w, deck, top, fascia, bottom, soffit } = MARQ;
  return (
    <g>
      <path d={`M${x - 4} ${deck}H${x + w + 4}L${x + w} ${top}H${x}Z`} fill={p.goldDark} />
      <path d={`M${x - 4} ${deck}H${x + w + 4}`} stroke={p.goldLight} strokeWidth="0.6" />
      <rect x={x} y={top} width={w} height={bottom - top} fill={p.midnight} />
      <rect x={x} y={top} width={w} height="2.4" fill={p.red} />
      <rect x={x} y={bottom - 4.6} width={w} height="4.6" fill={p.red} />
      <path d={`M${x} ${fascia}H${x + w}`} stroke={p.gold} strokeWidth="0.8" />
      <rect
        x={BOARD.x - 1.2}
        y={MARQ.board - 1.2}
        width={BOARD.w + 2.4}
        height={MARQ.boardBottom - MARQ.board + 2.4}
        fill={p.gold}
      />
      <rect
        x={BOARD.x}
        y={MARQ.board}
        width={BOARD.w}
        height={MARQ.boardBottom - MARQ.board}
        fill={board ?? p.board}
      />
      <path
        d={`M${BOARD.x} ${r2((MARQ.board + MARQ.boardBottom) / 2 + 0.4)}H${BOARD.x + BOARD.w}`}
        stroke={p.shade}
        strokeWidth="0.4"
        opacity="0.6"
      />
      {[x, x + w - 10].map((ex) => (
        <g key={ex}>
          <rect x={ex} y={fascia} width="10" height={bottom - 4.6 - fascia} fill={p.midnightDark} />
          <path
            d={`M${ex + 2} ${fascia + 1}v${bottom - fascia - 6.6}M${ex + 8} ${fascia + 1}v${bottom - fascia - 6.6}`}
            stroke={p.gold}
            strokeWidth="0.5"
          />
        </g>
      ))}
      <rect x={x} y={bottom} width={w} height={soffit - bottom} fill={p.midnightDark} />
      {children}
      {worn && (
        <path
          d={`M${x + 30} ${top}l3 6 -2 4 4 5 -1 6 3 6`}
          stroke={HOLE}
          strokeWidth="0.7"
          fill="none"
        />
      )}
    </g>
  );
}

/** The fascia lettering over the board: gold paint, its letters fallen to ghosts when worn. */
function FasciaLetters({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <GhostLetters
      x={160}
      y={MARQ.fascia - 2}
      text="PICTURE PALACE"
      size={5.2}
      spacing={0.9}
      fill={worn ? GRAY_LIGHT : p.goldLight}
      ghosts={worn ? [2, 9] : []}
      font={SANS}
    />
  );
}

/** The cracked marquee as found: dim board, NOW SHOWING with ghosts, FOR LEASE, a hanging letter. */
function DeadMarquee() {
  return (
    <g transform={`rotate(1.8 ${MARQ.x} ${MARQ.top})`}>
      <Marquee p={WORN} worn>
        <BulbRow points={MARQ_BULBS} lit={false} r={0.85} />
        <FasciaLetters p={WORN} worn />
        <GhostLetters
          x={160}
          y={ROW_Y[0]}
          text="NOW SHOWING"
          size={6.2}
          spacing={1}
          fill={WORN.ink}
          ghosts={[1, 8, 10]}
          font={SANS}
        />
        <GhostLetters
          x={160}
          y={ROW_Y[1]}
          text="FOR LEASE"
          size={6.2}
          spacing={1}
          fill={MARQUEE_RED_DARK}
          ghosts={[5]}
          font={SANS}
        />
        <g transform="rotate(24 191 176)">
          <rect x="187.6" y="176" width="6.4" height="7.4" fill={WORN.board} />
          <text
            x="190.8"
            y="182"
            textAnchor="middle"
            fontSize="6.2"
            fontWeight="800"
            fill={WORN.ink}
            fontFamily={SANS}
          >
            S
          </text>
        </g>
        <path
          d={`M${MARQ.x + 96} ${MARQ.board}l4 5 -3 4 5 8`}
          stroke={HOLE}
          strokeWidth="0.6"
          fill="none"
        />
        <path d={`M${MARQ.x + 112} ${MARQ.bottom - 4.6}h10v4.6h-10z`} fill={WORN.midnightDark} />
      </Marquee>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lobby
 * -------------------------------------------------------------------------------------------*/

/** A crystal chandelier hung from `y`, centered on `cx`, seen through the door glass. */
function Chandelier({ cx, y }: { cx: number; y: number }) {
  return (
    <g>
      <path d={`M${cx} ${y}v3`} stroke={DECO_GOLD_DARK} strokeWidth="0.5" />
      <path d={`M${cx - 6} ${y + 4}q6 4 12 0`} stroke={DECO_GOLD} strokeWidth="0.8" fill="none" />
      <path d={`M${cx - 3.4} ${y + 3}l3.4 7 3.4 -7z`} fill={DECO_GOLD_LIGHT} opacity="0.9" />
      {[-6, -3, 0, 3, 6].map((dx) => (
        <circle
          key={dx}
          cx={cx + dx}
          cy={y + 5.6 + (Math.abs(dx) === 3 ? 1 : 0)}
          r="0.7"
          fill="white"
        />
      ))}
      <circle cx={cx} cy={y + 10.6} r="0.9" fill="white" />
    </g>
  );
}

/** The warm lobby behind the doors: gold-paneled walls, chandeliers and the red carpet. */
function Lobby({ clip, glow }: { clip: string; glow: string }) {
  return (
    <g>
      <g clipPath={`url(#${clip})`}>
        <rect x={96} y={TRANSOM.y} width={128} height={GROUND - TRANSOM.y} fill={LIT} />
        <path
          d={[103, 117, 131, 189, 203, 217].map((x) => `M${x} 196v20`).join("")}
          stroke={LIT_DEEP}
          strokeWidth="3"
        />
        <path d="M96 216H224" stroke={DECO_GOLD} strokeWidth="0.8" />
        <rect x={96} y={218} width={128} height={GROUND - 218} fill={MARQUEE_RED} />
        <path d="M96 220.4H224" stroke={MARQUEE_RED_DARK} strokeWidth="0.8" />
        <Chandelier cx={119} y={DOOR_TOP + 1} />
        <Chandelier cx={201} y={DOOR_TOP + 1} />
        <path d="M130 202h6v14h-6zM184 202h6v14h-6z" fill={DECO_GOLD_LIGHT} opacity="0.55" />
        <path
          d="M100.6 222q1 -8 3 -8t2 8zM207 222q1 -7 2.6 -7t2 7z"
          fill={MIDNIGHT_DARK}
          opacity="0.35"
        />
        {TRANSOM.xs.map((tx) => (
          <rect
            key={tx}
            x={tx}
            y={TRANSOM.y}
            width={TRANSOM.w}
            height={TRANSOM.h}
            fill={GLOW_SOFT}
          />
        ))}
      </g>
      {TRANSOM.xs.map((tx) => (
        <TransomMuntins key={tx} x={tx} color={DECO_GOLD_DARK} />
      ))}
      {DOORS.map((x) => (
        <DoorHardware key={x} x={x} p={FRESH} />
      ))}
      <GlowSpot cx={119} cy={212} r={26} glow={glow} />
      <GlowSpot cx={201} cy={212} r={26} glow={glow} />
    </g>
  );
}

/** The booth glass lit warm, a cashier in a pillbox cap at the window. */
function BoothLit({ glow, cashier }: { glow: string; cashier?: boolean }) {
  return (
    <g>
      <GlowSpot cx={BLADE_CX} cy={204} r={16} glow={glow} />
      <path d={BOOTH_GLASS} fill={LIT} />
      {cashier && (
        <g>
          <path d={`M${BLADE_CX - 4} ${BOOTH.counter}q0 -7 4 -7q4 0 4 7z`} fill={MARQUEE_RED} />
          <circle cx={BLADE_CX} cy={BOOTH.counter - 9.4} r="2.2" fill={SKIN} />
          <path d={`M${BLADE_CX - 2.4} ${BOOTH.counter - 10.6}q2.4 -3 4.8 0`} fill="#6b4a32" />
          <rect
            x={BLADE_CX - 1.6}
            y={BOOTH.counter - 13.6}
            width="3.2"
            height="1.4"
            fill={MARQUEE_RED}
          />
        </g>
      )}
      <path
        d={`M${BLADE_CX - 6} ${BOOTH.top + 2.4}V${BOOTH.counter}M${BLADE_CX + 6} ${BOOTH.top + 2.4}V${BOOTH.counter}`}
        stroke={DECO_GOLD_DARK}
        strokeWidth="0.6"
      />
      <path
        d={`M${BOOTH.x + 3.4} ${BOOTH.top + 8}V${BOOTH.counter - 2}`}
        stroke="white"
        strokeWidth="0.8"
        opacity="0.55"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

/** A couple out for the picture, ground (`x`, `y`): a man in a fedora, his date with popcorn. */
function Moviegoers({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="3.6" cy="0.4" rx="9" ry="1.4" fill={SHADOW} />
      <path d="M-1.4 0v-7M1.4 0v-7" stroke={MIDNIGHT_DARK} strokeWidth="1.6" />
      <path d="M-3 -6.6h6l0.4 -8.6h-6.8z" fill={MIDNIGHT_LIGHT} />
      <path d="M0 -15v5" stroke={MARQUEE_RED} strokeWidth="0.7" />
      <path d="M3.2 -13l3 4" stroke={MIDNIGHT_LIGHT} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="0" cy="-17" r="2" fill={SKIN} />
      <ellipse cx="0" cy="-18.6" rx="3.2" ry="0.7" fill="#4a3b30" />
      <rect x="-1.8" y="-21" width="3.6" height="2.4" rx="0.6" fill="#4a3b30" />
      <path d="M-1.8 -19h3.6" stroke={DECO_GOLD_DARK} strokeWidth="0.4" />
      <path d="M6.4 0v-4.6M8.2 0v-4.6" stroke={SKIN} strokeWidth="0.8" />
      <path d="M3.4 -4.4q3.9 1.6 7.8 0l-2 -6.6h-3.8z" fill={DEEP_TEAL_LIGHT} />
      <path d="M5.6 -11h3.4l-0.4 -3.4h-2.6z" fill={DEEP_TEAL} />
      <path
        d="M3.6 -4.6q3.7 1.2 7.4 0"
        stroke="white"
        strokeWidth="0.5"
        opacity="0.6"
        fill="none"
      />
      <circle cx="7.3" cy="-16.2" r="1.8" fill={SKIN} />
      <path d="M5.4 -16.4q0 -3 1.9 -3q2.2 0 2 3.4q-0.6 -2 -1.8 -2.2z" fill="#6b4a32" />
      <path d="M10 -9.6h2.6l-0.4 -3.4h-1.8z" fill={CREAM_LIGHT} />
      <path d="M10.6 -9.6v-3.4M11.6 -9.6v-3.4" stroke={MARQUEE_RED} strokeWidth="0.5" />
      <circle cx="10.8" cy="-13.4" r="0.6" fill={DECO_GOLD_LIGHT} />
      <circle cx="11.8" cy="-13.6" r="0.6" fill={DECO_GOLD_LIGHT} />
    </g>
  );
}

/** A lone moviegoer in the ticket line, ground (`x`, `y`), in a sport coat with his hat in hand. */
function Patron({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0.4" rx="4" ry="1.2" fill={SHADOW} />
      <path d="M-1.4 0v-7M1.4 0v-7" stroke="#5c4a3a" strokeWidth="1.6" />
      <path d="M-3 -6.6h6l0.4 -8.4h-6.8z" fill={MARQUEE_RED_DARK} />
      <path d="M-3 -13.6l-2 5" stroke={MARQUEE_RED_DARK} strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="-5.2" cy="-8" rx="1.8" ry="0.6" fill={BROWN} />
      <circle cx="0" cy="-17" r="2" fill={SKIN} />
      <path d="M-2 -17.6q0 -2.2 2 -2.2q2 0 2 2.2q-1 -1 -2 -1z" fill="#3b2f26" />
    </g>
  );
}

/** Brass stanchions and a red velvet rope for the line along the east doors. */
function Stanchions() {
  const xs = [182, 198, 214];
  return (
    <g>
      <path
        d={`M${xs[0]} 238q8 4 16 0q8 4 16 0`}
        stroke={MARQUEE_RED}
        strokeWidth="1.2"
        fill="none"
      />
      {xs.map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="245.4" rx="2.4" ry="0.8" fill={DECO_GOLD_DARK} />
          <path d={`M${x} 245v-8`} stroke={DECO_GOLD} strokeWidth="1" />
          <circle cx={x} cy="236.6" r="1" fill={DECO_GOLD_LIGHT} />
        </g>
      ))}
    </g>
  );
}

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SidewalkWeeds x={X0 + 2} y={234} s={0.9} />
      <SidewalkWeeds x={X1 - 2} y={234} s={0.9} flip />
      <SidewalkWeeds x={162} y={234} s={0.6} />
      <CityLitter x={110} y={244} s={0.8} flip />
      <path
        d="M134 236l4 -1 1 2zM176 238l3 -2 2 2zM200 235l3 1 -2 2z"
        fill="#b9c6ca"
        opacity="0.8"
      />
      <g transform="translate(144 250) rotate(-22)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="none"
          stroke={GRAY}
          strokeWidth="1.2"
          fontFamily={SERIF}
        >
          O
        </text>
      </g>
      <g transform="translate(232 244) rotate(14)">
        <rect x="-3.2" y="-7" width="6.4" height="7.4" fill="#c9c3b6" />
        <text
          x="0"
          y="-1"
          textAnchor="middle"
          fontSize="6.2"
          fontWeight="800"
          fill="#5d5a55"
          fontFamily={SANS}
        >
          E
        </text>
      </g>
      <path d="M58 250l10 -2 2 4 -9 1z" fill="#a8907e" opacity="0.8" />
      <PerchedGull x={BLADE_CX - 11} y={CROWN[0]![1]} s={0.9} />
      <PerchedGull x={X1 - 6} y={79} s={0.8} flip />
      <PerchedGull x={MARQ.x + 18} y={MARQ.deck} s={0.8} />
    </g>
  );
}

function FreshYard({ glow }: { glow: string }) {
  return (
    <g>
      <Seagull x={52} y={40} s={1.1} flap={0.4} />
      <Seagull x={272} y={30} s={0.9} flap={0.8} />
      {[X0 + PYLON_W / 2, X1 - PYLON_W / 2].map((fx, i) => (
        <g key={fx}>
          <path d={`M${fx} 72v-14`} stroke={CHROME} strokeWidth="0.8" />
          <circle cx={fx} cy="57.6" r="0.8" fill={DECO_GOLD} />
          <PennantFlag x={fx + 0.4} y={58.6} w={12} h={6} color={i ? DEEP_TEAL : MARQUEE_RED} />
        </g>
      ))}
      <GlowSpot cx={BELL.x} cy={BELL.y} r={4} glow={glow} />
    </g>
  );
}

/**
 * Building 37, Pacific City's Bijou Picture Palace: a 1950s coastal Art Deco movie palace of
 * cream stone between fluted pylons, its stepped parapet crowned by a tall midnight-blue BIJOU
 * blade sign with a stepped gold crown and finial, recessed deep-teal bays with stepped windows
 * and sunburst medallions, a wide cantilevered marquee with bulb-lined red fascias, PICTURE
 * PALACE lettering and a changeable-letter board, lighted poster cases, sunburst transoms over
 * brass-and-glass lobby doors and a round-fronted ticket booth in gold trim. Run-down, the stone
 * is cracked and sooty, the blade leans dark with its I and O burned out (the O lies on the
 * walk), its bulbs dead or gone and its finial bent, the marquee hangs cracked and tilted with
 * NOW SHOWING half missing over FOR LEASE, the doors and booth are boarded up, the posters are
 * torn behind broken glass, the fountain is dry, the palms are brown and the gulls have moved in;
 * restored, the marquee bulbs chase over NOW SHOWING PACIFIC MOON, the lobby glows gold under
 * its chandeliers, the blade blazes red and gold, searchlights sweep the sky and a couple with
 * popcorn joins the line while a sedan waits at the curb.
 */
export function BijouPicturePalace({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);
  const lobbyClip = `${glow}-lobby`;
  const eastWin = mirror(WIN.x, WIN.w);

  return (
    <CityBuildingSvg name="Bijou Picture Palace" ids={ids} svg={svg}>
      <defs>
        <clipPath id={lobbyClip}>
          {DOORS.map((x) => (
            <rect
              key={x}
              x={x + 1.6}
              y={DOOR_TOP + 2}
              width={DW - 3.2}
              height={GROUND - DOOR_TOP - 4}
            />
          ))}
          {TRANSOM.xs.map((tx) => (
            <rect key={tx} x={tx} y={TRANSOM.y} width={TRANSOM.w} height={TRANSOM.h} />
          ))}
        </clipPath>
      </defs>
      <g {...layer(8)}>
        <path d="M76 80L30 0H52ZM244 80L268 0H290Z" fill={GLOW_SOFT} opacity="0.32" />
        <path d="M76 80L40 0H46ZM244 80L278 0H284Z" fill="white" opacity="0.3" />
      </g>
      <g>
        <Facade p={WORN} worn />
        <Pylon p={WORN} x={X0} worn />
        <Pylon p={WORN} x={X1 - PYLON_W} worn />
        <TornPosters />
        <Booth p={WORN} worn />
        <CrackedPane x={BOOTH.x + 9} y={BOOTH.top + 4} w={12} h={18} />
        {TRANSOM.xs.map((tx) => (
          <CrackedPane key={tx} x={tx + 4} y={TRANSOM.y} w={14} h={TRANSOM.h} />
        ))}
        <CrackedPane x={eastWin} y={WIN.top + 4} w={WIN.w} h={WIN.sill - WIN.top - 4} />
      </g>
      <g {...until(5)}>
        <g transform={`rotate(-2.4 ${BLADE_CX} ${BLADE.bottom})`}>
          <Blade p={WORN} worn />
          <BladeLetters ghosts={BLADE_GHOSTS} dim />
          <BulbRow points={BLADE_BULBS} lit={false} r={0.8} />
        </g>
        <DecoStreetlight x={40} y={252} s={0.9} worn />
        <DecoStreetlight x={282} y={252} s={0.9} worn />
        <DecoPlanter x={60} y={244} s={0.9} dry />
      </g>
      <g {...until(3)}>
        <Boards x={WIN.x} y={WIN.top + 2} w={WIN.w} h={WIN.sill - WIN.top - 2} />
      </g>
      <g {...until(2)}>
        {[98, 180].map((x) => (
          <g key={x}>
            <rect
              x={x - 0.6}
              y={DOOR_TOP}
              width={3 * DW + 1.2}
              height={GROUND - DOOR_TOP}
              fill={PLYWOOD}
            />
            <path
              d={`M${x + DW} ${DOOR_TOP}V${GROUND}M${x + 2 * DW} ${DOOR_TOP}V${GROUND}M${x - 0.6} ${DOOR_TOP + 13}h${3 * DW + 1.2}`}
              stroke={PLYWOOD_DARK}
              strokeWidth="0.6"
            />
            <Boards x={x + 4} y={DOOR_TOP + 6} w={3 * DW - 8} h={30} />
          </g>
        ))}
        <path d={BOOTH_GLASS} fill={PLYWOOD} />
        <path
          d={`M${BOOTH.x + 2} ${BOOTH.top + 10}h${BOOTH.w - 4}M${BOOTH.x + 2} ${BOOTH.top + 17}h${BOOTH.w - 4}`}
          stroke={PLYWOOD_DARK}
          strokeWidth="0.6"
        />
        <g transform={`rotate(-5 ${BLADE_CX} 204)`}>
          <rect x={BLADE_CX - 10} y="199.4" width="20" height="8.4" rx="1" fill={CREAM_LIGHT} />
          <text
            x={BLADE_CX + 0.2}
            y="205.4"
            textAnchor="middle"
            fontSize="4.4"
            fontWeight="800"
            letterSpacing="0.4"
            fill={MARQUEE_RED}
            fontFamily={SERIF}
          >
            CLOSED
          </text>
        </g>
      </g>
      <DecoFountain x={262} y={246} s={0.5} dry />
      <g {...until(1)}>
        <DeadMarquee />
        <path d="M150 186l-3 6 2 3M206 186l4 5" stroke={HOLE} strokeWidth="0.6" fill="none" />
      </g>

      <g {...overlay(5)}>
        <Facade p={FRESH} />
        <Pylon p={FRESH} x={X0} />
        <Pylon p={FRESH} x={X1 - PYLON_W} />
        <FreshPosters />
        <Booth p={FRESH} />
        <rect
          x={X1 - 22}
          y={TOP}
          width="22"
          height={GROUND - TOP}
          fill={FRESH.deep}
          opacity="0.1"
        />
        <Blade p={FRESH} />
        <BladeLetters />
        <BulbRow points={BLADE_BULBS} lit={false} r={0.8} />
        <DecoStreetlight x={40} y={252} s={0.9} />
        <DecoStreetlight x={282} y={252} s={0.9} />
        <DecoPlanter x={60} y={244} s={0.9} />
      </g>
      <g {...overlay(1)}>
        <GlowSpot cx={160} cy={166} r={58} glow={glow} />
        <Marquee p={FRESH} board="#fdf3d6">
          <BulbRow points={MARQ_BULBS} lit glow={glow} r={0.85} />
          <FasciaLetters p={FRESH} />
          <GhostLetters
            x={160}
            y={ROW_Y[0]}
            text="NOW SHOWING"
            size={6.2}
            spacing={1}
            fill={FRESH.ink}
            font={SANS}
          />
          <GhostLetters
            x={160}
            y={ROW_Y[1]}
            text="PACIFIC MOON"
            size={6.2}
            spacing={1}
            fill={FRESH.red}
            font={SANS}
          />
          <BulbRow points={SOFFIT_BULBS} lit glow={glow} r={0.8} />
        </Marquee>
      </g>
      <g {...overlay(2)}>
        <Lobby clip={lobbyClip} glow={glow} />
        <BoothLit glow={glow} />
        <GlowSpot cx={eastWin + WIN.w / 2} cy={120} r={14} glow={glow} />
        <path d={winPath(eastWin)} fill={LIT} />
        <path
          d={`M${eastWin} ${WIN.top + 12}h${WIN.w}M${eastWin + WIN.w / 2} ${WIN.top}V${WIN.sill}`}
          stroke={DEEP_TEAL_DARK}
          strokeWidth="0.6"
        />
        <path
          d={`M${eastWin + 2} ${WIN.top + 4}l2 0 -1 16h-1zM${eastWin + WIN.w - 2} ${WIN.top + 4}l-2 0 1 16h1z`}
          fill={MARQUEE_RED}
          opacity="0.7"
        />
      </g>
      <g {...overlay(3)}>
        <path d={winPath(WIN.x)} fill="#e3f1f2" />
        <path
          d={`M${WIN.x} ${WIN.sill - 6}h${WIN.w}M${WIN.x} ${WIN.sill - 3.4}h${WIN.w}`}
          stroke={PACIFIC_SHALLOW}
          strokeWidth="1.1"
        />
        <path d={winPath(WIN.x)} fill={GLOW_SOFT} opacity="0.5" />
        <path
          d={`M${WIN.x + WIN.w / 2} ${WIN.top}V${WIN.sill}M${WIN.x} ${WIN.top + 12}h${WIN.w}`}
          stroke={DEEP_TEAL_DARK}
          strokeWidth="0.6"
        />
        <GlowSpot cx={WIN.x + WIN.w / 2} cy={120} r={12} glow={glow} />
        <WaterPipe d={`M68 ${GROUND}V124H${WIN.x - 2.4}`} valve={[68, 214]} />
      </g>
      <g {...overlay(4)}>
        <DecoFountain x={262} y={246} s={0.5} lit glow={glow} />
        <WaterPipe d={`M${X1} 228h4v10h${262 - 11 - X1 - 4}`} valve={[X1 + 4, 232]} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={PILASTERS[0] + 3} y={112} dir={-1} s={0.42} />
        <SpeakerHorn x={PILASTERS[1] + 3} y={112} s={0.42} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={PILASTERS[0] - 5} y={112} dir={-1} s={0.36} />
        <SoundWaves x={PILASTERS[1] + 11} y={112} s={0.36} />
      </g>
      <g {...overlay(6)}>
        <Intercom x={BLADE_CX} y={BOOTH.counter - 6} s={0.4} />
        <path
          d={`M${BLADE_CX - 7} ${BOOTH.counter - 0.8}h14`}
          stroke={DECO_GOLD_LIGHT}
          strokeWidth="0.6"
        />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={SMOKE.x} y={SMOKE.y} r={1.8} />
        <path
          d={`M${PULL.x} ${GROUND}V${PULL.y + 4}`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={PULL.x} y={PULL.y} />
      </g>

      <PalmTree x={18} y={240} s={1.08} height={1.28} wear={palmWear} lean={-4} />
      <PalmTree x={302} y={240} s={1.02} height={1.24} wear={palmWear} lean={4} flip />
      <WornYard clutter={ids.clutter()} />

      <g {...overlay(8)}>
        <path d={`M${BELL.x} ${BELL.y - 10}v4`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={BELL.x} y={BELL.y} s={0.34} />
        <BladeTube neon={neon} glow={glow} />
        <BladeLetters lit neon={neon} />
        <BulbRow points={BLADE_BULBS} lit glow={glow} r={0.8} />
        {CHASE.map(([bx, by]) => (
          <circle key={`${bx}-${by}`} cx={bx} cy={r2(by + 1)} r="1.1" fill="white" />
        ))}
        <NeonWord
          x={160}
          y={MARQ.fascia - 2}
          text="PICTURE PALACE"
          size={5.2}
          spacing={0.9}
          lit
          neon={neon}
          tube={NEON_GOLD.tube}
          core={NEON_GOLD.core}
          font={SANS}
        />
        <BulbRow points={POSTER_BULBS} lit glow={glow} r={0.6} />
        {POSTERS.map((px) => (
          <GlowSpot key={px} cx={px + PW / 2} cy={207} r={14} glow={glow} />
        ))}
        <BoothLit glow={glow} cashier />
        <Intercom x={BLADE_CX} y={BOOTH.counter - 6} s={0.4} />
        <rect x={MARQ.x} y={MARQ.bottom} width={MARQ.w} height="2" fill={GLOW} opacity="0.7" />
        <path
          d={`M${MARQ.x + 8} ${MARQ.soffit + 3}h${MARQ.w - 16}`}
          stroke={GLOW_DEEP}
          strokeWidth="5"
          opacity="0.2"
        />
        <DecoStreetlight x={40} y={252} s={0.9} lit glow={glow} />
        <DecoStreetlight x={282} y={252} s={0.9} lit glow={glow} />
        <FreshYard glow={glow} />
        <path
          d={`M98 ${GROUND + 1.6}h42M180 ${GROUND + 1.6}h42`}
          stroke={GLOW}
          strokeWidth="2"
          opacity="0.4"
        />
        <Stanchions />
        <Patron x={206} y={247} />
        <Moviegoers x={104} y={248} />
        <PeriodSedan x={226} y={257} scale={0.6} body={MARQUEE_RED} top={CITY_CREAM} />
      </g>
    </CityBuildingSvg>
  );
}
