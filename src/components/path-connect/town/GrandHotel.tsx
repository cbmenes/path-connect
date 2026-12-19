import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { CrackedPane } from "./cedar-hollow-kit";
import { PalmTree, PeriodSedan } from "./harmony-kit";
import { BROWN, CHROME, CREAM_LIGHT, GLOW, GLOW_DEEP, GLOW_SOFT, GRAY, SHADOW } from "./palette";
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
  MIDNIGHT,
  MIDNIGHT_DARK,
  MIDNIGHT_LIGHT,
  PACIFIC_SHALLOW,
} from "./pacific-city";
import {
  CityBuildingSvg,
  CityLitter,
  DecoPlanter,
  DecoStreetlight,
  NEON_RED,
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
  canopy: MIDNIGHT,
  canopyDark: MIDNIGHT_DARK,
  frame: MIDNIGHT_DARK,
  door: DEEP_TEAL_DARK,
  glass: "#cfe2ea",
};
type Paint = typeof FRESH;
const WORN: Paint = {
  ...wornPaint(FRESH),
  canopy: "#54575c",
  canopyDark: "#3f4146",
  glass: "#8f969a",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4f45";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";
const LIT = "#f8e2ae";
const LIT_DEEP = "#efcd8e";

const GROUND = 232;
/** The central tower: walls `TX0`–`TX1` up to `TOWER_TOP`, then two stepped setbacks. */
const TX0 = 118;
const TX1 = 202;
const TOWER_TOP = 66;
const CROWN: [half: number, top: number][] = [
  [34, 58],
  [24, 50],
];
/** Tower guest-window columns (x), `TW` wide, in recessed teal strips, and the stair strip. */
const TOWER_COLS = [126, 140, 170, 184] as const;
const TW = 10;
const STAIR = { x: 156, w: 8, top: 70, bottom: 179 };
/** Guest floors (top of each window row), `WH` tall; the wings take the lower six. */
const FLOORS = [72, 83, 94, 105, 116, 127, 138, 149, 160, 171] as const;
const WING_FLOORS = FLOORS.slice(4);
const WH = 7;
/** The west wing (`WX0`–`TX0`) under its parapet at `WING_TOP`; the east wing mirrors it. */
const WX0 = 40;
const WING_TOP = 110;
const PYLON_W = 12;
const WING_COLS = [57, 71, 85, 99] as const;
const WW = 9;
/** The rusticated stone base, from the string course at `STRING` down to the ground. */
const STRING = 182;
/** Ground-floor arcade arches (x) in the west wing, `AW` wide from `ARCH_TOP`. */
const ARCHES = [57, 79, 101] as const;
const AW = 14;
const ARCH_TOP = 192;
const ARCH_SILL = 228;
/** The grand entrance arch over the porte-cochère, and the doors beneath its canopy. */
const ENTRY = { x: 145, w: 30, top: 186 };
const DOORS = { x: 148, w: 24, top: 212 };
const CANOPY = { x: 110, w: 100, deck: 194, face: 199, soffit: 207, post: 250 };
/** The rooftop sign: the GRAND HOTEL letters on a steel lattice over the top setback. */
const SIGN = { x: 160, base: 42, size: 12.4, spacing: 1, rail: 44 };
/** Bath (west pylon) and linen room (east pylon) windows in the base. */
const BATH = { x: 42, y: 196, w: 8, h: 16 };
const LINEN = { x: 270, y: 196, w: 8, h: 16 };

const mirror = (x: number, w: number) => r2(320 - x - w);
/** A round-headed opening from `top` to `sill`, `w` wide at `x`. */
const archWin = (x: number, w: number, top: number, sill: number) =>
  `M${x} ${sill}V${r2(top + w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${sill}Z`;

const CANOPY_BULBS: [number, number][] = Array.from({ length: 17 }, (_, i): [number, number] => [
  r2(CANOPY.x + 4 + i * 5.75),
  CANOPY.soffit - 0.6,
]);
const SIGN_BULBS: [number, number][] = Array.from({ length: 16 }, (_, i): [number, number] => [
  r2(112 + i * 6.4),
  SIGN.rail + 1.6,
]);

/** Every guest window as (x, y, w); `stair` is never among them. */
const GUEST: [number, number, number][] = [
  ...TOWER_COLS.flatMap((x) => FLOORS.map((y): [number, number, number] => [x, y, TW])),
  ...WING_COLS.flatMap((x) =>
    WING_FLOORS.flatMap((y): [number, number, number][] => [
      [x, y, WW],
      [mirror(x, WW), y, WW],
    ]),
  ),
];
/** Guest windows that are broken (cracked pane) at 0/8, and the top-floor ones boarded up. */
const BROKEN = new Set([3, 14, 27, 45, 52, 61]);
const BOARDED = [
  [TOWER_COLS[1], FLOORS[0]],
  [TOWER_COLS[3], FLOORS[1]],
  [WING_COLS[0], WING_FLOORS[0]],
  [mirror(WING_COLS[2], WW), WING_FLOORS[0]],
] as const;

/* ---------------------------------------------------------------------------------------------
 * Wings, tower and base
 * -------------------------------------------------------------------------------------------*/

/** The west wing in its own coordinates; the east wing is the same drawn through a mirror. */
function Wing({ p, worn }: { p: Paint; worn?: boolean }) {
  const px1 = WX0 + PYLON_W;
  return (
    <g>
      <rect x={px1} y={WING_TOP} width={TX0 - px1} height={STRING - WING_TOP} fill={p.wall} />
      <rect x={px1} y={WING_TOP - 4} width={TX0 - px1} height="4" fill={p.shade} />
      <path d={`M${px1} ${WING_TOP - 4}H${TX0}`} stroke={p.gold} strokeWidth="1" />
      {[70, 92].map((bx) => (
        <g key={bx}>
          <rect x={bx} y={WING_TOP - 8} width="10" height="4" fill={p.shade} />
          <rect x={bx + 2.5} y={WING_TOP - 11} width="5" height="3" fill={p.shade} />
          <path d={`M${bx} ${WING_TOP - 8}h10`} stroke={p.gold} strokeWidth="0.7" />
        </g>
      ))}
      <rect x={WX0} y={98} width={PYLON_W} height={GROUND - 98} fill={p.stone} />
      <rect x={WX0 - 2} y={94} width={PYLON_W + 4} height="4" fill={p.shade} />
      <rect x={WX0 + 2} y={89} width={PYLON_W - 4} height="5" fill={p.shade} />
      <rect x={WX0 + 4.5} y={85} width={PYLON_W - 9} height="4" fill={p.gold} />
      <path d={`M${WX0 - 2} 94h${PYLON_W + 4}`} stroke={p.gold} strokeWidth="0.9" />
      <path
        d={`M${WX0 + 3.5} 102V178M${WX0 + 6} 102V178M${WX0 + 8.5} 102V178`}
        stroke={p.gold}
        strokeWidth="0.5"
        opacity="0.75"
      />
      <rect
        x={WX0}
        y={98}
        width="3"
        height={GROUND - 98}
        fill="white"
        opacity={worn ? 0.05 : 0.18}
      />
      {WING_COLS.map((x) =>
        WING_FLOORS.map((y) => (
          <g key={`${x}-${y}`}>
            <rect x={x - 1} y={y - 1} width={WW + 2} height={WH + 2} fill={p.teal} />
            <rect x={x} y={y} width={WW} height={WH} fill={p.glass} />
            <path d={`M${x + WW / 2} ${y}v${WH}`} stroke={p.frame} strokeWidth="0.5" />
            <path d={`M${x - 1.4} ${y + WH + 1.4}h${WW + 2.8}`} stroke={p.gold} strokeWidth="0.7" />
          </g>
        )),
      )}
    </g>
  );
}

/** The ten-story tower with its stepped crown, chevron frieze, teal window strips and stair. */
function Tower({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={TX0} y={TOWER_TOP} width={TX1 - TX0} height={STRING - TOWER_TOP} fill={p.wall} />
      {CROWN.map(([half, top], i) => (
        <g key={top}>
          <rect
            x={160 - half}
            y={top}
            width={half * 2}
            height={(i ? CROWN[0]![1] : TOWER_TOP) - top}
            fill={p.wall}
          />
          <path d={`M${160 - half - 1} ${top}h${half * 2 + 2}`} stroke={p.gold} strokeWidth="1.2" />
          {[-1, 1].map((sd) => (
            <path
              key={sd}
              d={`M${160 + sd * (half - 3)} ${top + 2}V${i ? CROWN[0]![1] : TOWER_TOP}`}
              stroke={p.shade}
              strokeWidth="1.6"
            />
          ))}
        </g>
      ))}
      <rect x={TX0 - 1} y={TOWER_TOP - 1} width={TX1 - TX0 + 2} height="2.4" fill={p.gold} />
      <rect x={TX0} y={TOWER_TOP + 1.4} width={TX1 - TX0} height="4.6" fill={p.teal} />
      <path
        d={
          `M${TX0} ${TOWER_TOP + 5.4}` + Array.from({ length: 14 }, () => "l3 -3.4l3 3.4").join("")
        }
        stroke={p.gold}
        strokeWidth="0.8"
        fill="none"
      />
      {TOWER_COLS.map((x) => (
        <g key={x}>
          <rect x={x - 1.6} y={70} width={TW + 3.2} height={110} fill={p.teal} />
          <rect x={x - 1.6} y={69} width={TW + 3.2} height="1.6" fill={p.gold} />
          {FLOORS.map((y) => (
            <g key={y}>
              <rect x={x} y={y} width={TW} height={WH} fill={p.glass} />
              <path d={`M${x + TW / 2} ${y}v${WH}`} stroke={p.frame} strokeWidth="0.5" />
            </g>
          ))}
        </g>
      ))}
      <rect
        x={STAIR.x - 1}
        y={STAIR.top - 1}
        width={STAIR.w + 2}
        height={STAIR.bottom - STAIR.top + 2}
        fill={p.tealDark}
      />
      <rect
        x={STAIR.x}
        y={STAIR.top}
        width={STAIR.w}
        height={STAIR.bottom - STAIR.top}
        fill={p.glass}
      />
      <path
        d={
          FLOORS.map((y) => `M${STAIR.x} ${y + WH + 2}h${STAIR.w}`).join("") +
          `M160 ${STAIR.top}V${STAIR.bottom}`
        }
        stroke={p.gold}
        strokeWidth="0.6"
      />
      <rect
        x={TX0}
        y={TOWER_TOP}
        width="3"
        height={STRING - TOWER_TOP}
        fill="white"
        opacity={worn ? 0.05 : 0.16}
      />
      {worn && (
        <g>
          <Grime
            streaks="M122 74v60M152 70v40M168 72v80M198 72v66M122 150v26M196 150v24"
            flecks={[
              [130, 130],
              [192, 100],
            ]}
          />
          <StoneCracks x={132} y={56} s={0.8} />
          <StoneCracks x={190} y={120} s={0.9} />
          <path d="M146 60l6 -2 3 5 -5 2z" fill="#9a907f" opacity="0.8" />
        </g>
      )}
    </g>
  );
}

/** The rusticated stone base: string course, joints, arcade arches, pilasters and plinth. */
function Base({ p, worn }: { p: Paint; worn?: boolean }) {
  const arches = [...ARCHES, ...ARCHES.map((x) => mirror(x, AW))];
  return (
    <g>
      <rect x={WX0} y={STRING} width={320 - 2 * WX0} height={GROUND - STRING} fill={p.stone} />
      <path
        d={[190, 198, 206, 214, 222].map((y) => `M${WX0} ${y}H${320 - WX0}`).join("")}
        stroke={p.deep}
        strokeWidth="0.6"
        opacity="0.45"
      />
      <rect x={WX0 - 2} y={STRING - 2} width={320 - 2 * WX0 + 4} height="5" fill={p.shade} />
      <path d={`M${WX0 - 2} ${STRING + 3}H${322 - WX0}`} stroke={p.gold} strokeWidth="1" />
      <rect x={WX0} y={ARCH_SILL} width={320 - 2 * WX0} height={GROUND - ARCH_SILL} fill={p.deep} />
      {arches.map((x) => (
        <g key={x}>
          <path d={archWin(x - 1.6, AW + 3.2, ARCH_TOP - 1.6, ARCH_SILL)} fill={p.teal} />
          <path d={archWin(x, AW, ARCH_TOP, ARCH_SILL)} fill={p.glass} />
          <path
            d={`M${x + AW / 2} ${ARCH_TOP}V${ARCH_SILL}M${x} ${ARCH_TOP + AW / 2 + 2}h${AW}`}
            stroke={p.frame}
            strokeWidth="0.6"
          />
          <circle cx={x + AW / 2} cy={ARCH_TOP - 3.4} r="1.2" fill={p.gold} />
        </g>
      ))}
      {[134, 180].map((x) => (
        <g key={x}>
          <rect x={x} y={STRING + 3} width="6" height={ARCH_SILL - STRING - 3} fill={p.light} />
          <path
            d={`M${x + 2} ${STRING + 6}V${ARCH_SILL}M${x + 4} ${STRING + 6}V${ARCH_SILL}`}
            stroke={p.gold}
            strokeWidth="0.5"
          />
          <rect x={x - 1} y={STRING + 3} width="8" height="2" fill={p.gold} />
        </g>
      ))}
      {worn && (
        <g>
          <StoneCracks x={66} y={186} s={0.9} />
          <StoneCracks x={238} y={190} s={1} />
          <StoneCracks x={120} y={214} s={0.7} />
          <path d="M92 228l10 -3 6 3zM212 228l8 -4 9 4z" fill="#8c8576" opacity="0.9" />
        </g>
      )}
    </g>
  );
}

/** The grand entrance: the gold-framed sunburst arch over the doors under the canopy. */
function Entrance({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, top } = ENTRY;
  const cx = x + w / 2;
  const spring = top + w / 2;
  return (
    <g>
      <path d={archWin(x - 3, w + 6, top - 3, GROUND)} fill={p.gold} />
      <path d={archWin(x - 1.4, w + 2.8, top - 1.4, GROUND)} fill={p.goldDark} />
      <path d={archWin(x, w, top, GROUND)} fill={p.glass} />
      <SunburstMuntins color={p.gold} />
      <path d={`M${x} ${spring}h${w}`} stroke={p.gold} strokeWidth="1" />
      <rect x={DOORS.x} y={DOORS.top} width={DOORS.w} height={GROUND - DOORS.top} fill={p.door} />
      {[DOORS.x + 1.5, DOORS.x + 13.5].map((dx) => (
        <rect
          key={dx}
          x={dx}
          y={DOORS.top + 2}
          width="9"
          height={GROUND - DOORS.top - 4}
          fill={p.glass}
          opacity="0.85"
        />
      ))}
      <path
        d={`M${cx} ${DOORS.top}V${GROUND}M${DOORS.x + 3} ${DOORS.top + 11}h7M${DOORS.x + 14} ${DOORS.top + 11}h7`}
        stroke={worn ? DIM : p.gold}
        strokeWidth="1"
      />
      <rect x={DOORS.x - 1} y={DOORS.top - 1.4} width={DOORS.w + 2} height="1.6" fill={p.gold} />
      <circle cx={cx} cy={top + 3} r="2" fill={p.gold} />
    </g>
  );
}

/** The fanned glazing bars of the entrance arch's sunburst over the transom. */
function SunburstMuntins({ color }: { color: string }) {
  const { x, w, top } = ENTRY;
  const cx = x + w / 2;
  const spring = top + w / 2;
  return (
    <path
      d={
        [-70, -45, -20, 0, 20, 45, 70]
          .map((deg) => {
            const a = ((deg - 90) * Math.PI) / 180;
            return `M${cx} ${spring}L${r2(cx + Math.cos(a) * (w / 2))} ${r2(spring + Math.sin(a) * (w / 2))}`;
          })
          .join("") + `M${cx - 4} ${spring}a4 4 0 0 1 8 0`
      }
      stroke={color}
      strokeWidth="0.7"
      fill="none"
    />
  );
}

/** The steel lattice the rooftop letters stand on, braced down to both setbacks. */
function SignFrame({ worn }: { worn?: boolean }) {
  const steel = worn ? "#7b7b78" : MIDNIGHT_LIGHT;
  return (
    <g>
      <path
        d={`M130 ${CROWN[0]![1]}V${SIGN.rail}M190 ${CROWN[0]![1]}V${SIGN.rail}M146 ${CROWN[1]![1]}V${SIGN.rail}M174 ${CROWN[1]![1]}V${SIGN.rail}M130 ${CROWN[0]![1]}L146 ${SIGN.rail}M190 ${CROWN[0]![1]}L174 ${SIGN.rail}M146 ${CROWN[1]![1]}L160 ${SIGN.rail}M174 ${CROWN[1]![1]}L160 ${SIGN.rail}`}
        stroke={steel}
        strokeWidth="0.8"
      />
      <rect x="110" y={SIGN.rail} width="100" height="1.8" fill={steel} />
      <path d={`M110 ${SIGN.base - 13}h100`} stroke={steel} strokeWidth="0.5" opacity="0.6" />
      <path
        d={`M112 ${SIGN.rail}V${SIGN.base - 13}M208 ${SIGN.rail}V${SIGN.base - 13}`}
        stroke={steel}
        strokeWidth="0.6"
      />
    </g>
  );
}

/** GRAND HOTEL in dead, dusty tubing, the N and O burned clean away as ghost tspans. */
function DeadNeon() {
  return (
    <text
      x={SIGN.x + SIGN.spacing / 2}
      y={SIGN.base}
      textAnchor="middle"
      fontSize={SIGN.size}
      fontWeight="800"
      letterSpacing={SIGN.spacing}
      fill="none"
      stroke={GRAY}
      strokeWidth="1.2"
      fontFamily={SERIF}
      opacity="0.85"
    >
      GRA<tspan strokeOpacity="0.14">N</tspan>D H<tspan strokeOpacity="0.14">O</tspan>TEL
    </text>
  );
}

/** The porte-cochère canopy: deck, chevron fascia, soffit and the two slim front posts. */
function Canopy({ p, worn, children }: { p: Paint; worn?: boolean; children?: ReactNode }) {
  const { x, w, deck, face, soffit, post } = CANOPY;
  return (
    <g transform={worn ? `rotate(-2.6 ${x + w - 6} ${face})` : undefined}>
      {[x + 4, x + w - 4].map((px) => (
        <g key={px}>
          <rect x={px - 1.2} y={soffit} width="2.4" height={post - soffit} fill={p.canopyDark} />
          <path
            d={`M${px - 1.4} ${post - 14}h2.8M${px - 1.4} ${post - 28}h2.8`}
            stroke={p.gold}
            strokeWidth="0.8"
          />
          <rect x={px - 2.4} y={post - 2} width="4.8" height="2" fill={p.canopyDark} />
        </g>
      ))}
      <path d={`M${x} ${face}L${x + 8} ${deck}H${x + w - 8}L${x + w} ${face}Z`} fill={p.shade} />
      <rect x={x} y={face} width={w} height={soffit - face} fill={p.canopy} />
      <path
        d={`M${x} ${face + 0.6}H${x + w}M${x} ${soffit - 0.6}H${x + w}`}
        stroke={p.gold}
        strokeWidth="1.2"
      />
      <path
        d={`M${x + 3} ${face + 5.4}` + Array.from({ length: 16 }, () => "l3 -3l3 3").join("")}
        stroke={p.gold}
        strokeWidth="0.7"
        fill="none"
        opacity={worn ? 0.5 : 0.9}
      />
      <rect x={x} y={soffit} width={w} height="2.4" fill={p.canopyDark} />
      {children}
    </g>
  );
}

/** The canopy torn by storms: ragged fabric hanging off the soffit and a split in the fascia. */
function TornCanopy() {
  const { x, soffit } = CANOPY;
  return (
    <g transform={`rotate(-2.6 ${x + CANOPY.w - 6} ${CANOPY.face})`}>
      <path
        d={`M${x + 18} ${soffit + 2}l2 9 3 -6 2 10 3 -8 2 5 2 -10zM${x + 66} ${soffit + 2}l1 7 3 -4 2 8 2 -6 3 3 1 -8z`}
        fill="#45474b"
      />
      <path
        d={`M${x + 48} ${CANOPY.face}l4 4 -2 3 3 2`}
        stroke={HOLE}
        strokeWidth="0.8"
        fill="none"
      />
      <path d={`M${x + 40} ${CANOPY.face + 1}h14v6h-14z`} fill="#3a3c40" opacity="0.85" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lit interiors
 * -------------------------------------------------------------------------------------------*/

/** One warm guest window at (`x`, `y`): lamp-lit behind tied-back drapes or a half-drawn shade. */
function GuestWindow({ x, y, w }: { x: number; y: number; w: number }) {
  const tone = (Math.round(x) * 7 + y * 3) % 5;
  return (
    <g>
      <rect x={x} y={y} width={w} height={WH} fill={tone % 2 ? LIT_DEEP : LIT} />
      {tone === 4 ? (
        <rect x={x} y={y} width={w} height="3" fill={DECO_GOLD_LIGHT} opacity="0.9" />
      ) : (
        <path
          d={`M${x} ${y}h2.2l-1 ${WH}h-1.2zM${x + w} ${y}h-2.2l1 ${WH}h1.2z`}
          fill={tone < 2 ? MARQUEE_RED : DEEP_TEAL_LIGHT}
          opacity="0.75"
        />
      )}
      <path d={`M${x + w / 2} ${y}v${WH}`} stroke={MIDNIGHT_DARK} strokeWidth="0.5" opacity="0.6" />
    </g>
  );
}

/** Corridor lights: nearly every guest room aglow, a few left dark so the facade reads lived-in. */
function CorridorLights({ glow }: { glow: string }) {
  return (
    <g>
      <GlowSpot cx={160} cy={120} r={60} glow={glow} />
      <GlowSpot cx={80} cy={146} r={34} glow={glow} />
      <GlowSpot cx={240} cy={146} r={34} glow={glow} />
      {GUEST.map(([x, y, w], k) =>
        k % 7 === 5 ? null : <GuestWindow key={`${x}-${y}`} x={x} y={y} w={w} />,
      )}
    </g>
  );
}

/** Staircase lights: the stair strip glowing floor by floor, the arcade and lobby aglow. */
function StairLights({ glow }: { glow: string }) {
  const arches = [...ARCHES, ...ARCHES.map((x) => mirror(x, AW))];
  const { x, w, top } = ENTRY;
  return (
    <g>
      <rect
        x={STAIR.x}
        y={STAIR.top}
        width={STAIR.w}
        height={STAIR.bottom - STAIR.top}
        fill={LIT}
      />
      <path
        d={
          FLOORS.map((y) => `M${STAIR.x} ${y + WH + 2}h${STAIR.w}`).join("") +
          `M160 ${STAIR.top}V${STAIR.bottom}`
        }
        stroke={DECO_GOLD_DARK}
        strokeWidth="0.6"
      />
      {FLOORS.map((y) => (
        <circle key={y} cx="160" cy={y + 3} r="1.1" fill={GLOW_SOFT} />
      ))}
      <GlowSpot cx={160} cy={GROUND - 22} r={30} glow={glow} />
      <path d={archWin(x, w, top, DOORS.top - 1.4)} fill={LIT} />
      <path d={`M${x} ${DOORS.top - 6}h${w}v4.6h-${w}z`} fill={LIT_DEEP} />
      <SunburstMuntins color={DECO_GOLD_DARK} />
      <path d={`M${x} ${top + w / 2}h${w}`} stroke={DECO_GOLD} strokeWidth="1" />
      {[DOORS.x + 1.5, DOORS.x + 13.5].map((dx) => (
        <rect
          key={dx}
          x={dx}
          y={DOORS.top + 2}
          width="9"
          height={GROUND - DOORS.top - 4}
          fill={GLOW_SOFT}
          opacity="0.9"
        />
      ))}
      <path
        d={`M160 ${DOORS.top}V${GROUND}M${DOORS.x + 3} ${DOORS.top + 11}h7M${DOORS.x + 14} ${DOORS.top + 11}h7`}
        stroke={DECO_GOLD}
        strokeWidth="1"
      />
      {arches.map((ax, i) => (
        <g key={ax}>
          <GlowSpot cx={ax + AW / 2} cy={ARCH_TOP + 18} r={14} glow={glow} />
          <path d={archWin(ax, AW, ARCH_TOP, ARCH_SILL)} fill={i % 2 ? LIT_DEEP : LIT} />
          <path
            d={`M${ax + AW / 2} ${ARCH_TOP}V${ARCH_SILL}M${ax} ${ARCH_TOP + AW / 2 + 2}h${AW}`}
            stroke={MIDNIGHT_DARK}
            strokeWidth="0.6"
            opacity="0.7"
          />
          {i % 3 === 0 && (
            <path
              d={`M${ax + 2} ${ARCH_SILL}v-6h${AW - 4}v6`}
              fill={i ? DEEP_TEAL_LIGHT : MARQUEE_RED}
              opacity="0.55"
            />
          )}
        </g>
      ))}
    </g>
  );
}

/** A bellhop in a pillbox cap and red jacket beside a brass luggage cart, ground (`x`, `y`). */
function Bellhop({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="-6" cy="0.4" rx="14" ry="1.6" fill={SHADOW} />
      <path d="M-20 -2h14" stroke={DECO_GOLD_DARK} strokeWidth="1" />
      <path
        d="M-19 -2v-15M-7 -2v-15M-19 -17q6 -4 12 0"
        stroke={DECO_GOLD}
        strokeWidth="0.9"
        fill="none"
      />
      <circle cx="-17" cy="-0.6" r="1.2" fill="#3a3530" />
      <circle cx="-9" cy="-0.6" r="1.2" fill="#3a3530" />
      <rect x="-18.6" y="-8.4" width="11" height="6" rx="0.8" fill="#8a5a3a" />
      <rect x="-17.4" y="-13.4" width="8.6" height="5" rx="0.8" fill={DEEP_TEAL} />
      <path d="M-13 -13.4v-1.2" stroke={BROWN} strokeWidth="0.6" />
      <rect x="-16" y="-6" width="3" height="1" fill={DECO_GOLD_LIGHT} />
      <path d="M-1.6 0v-6.4M1.6 0v-6.4" stroke={MIDNIGHT_DARK} strokeWidth="1.6" />
      <path d="M-2.6 -6h5.2l0.6 -7.6h-6.4z" fill={MARQUEE_RED} />
      <path d="M0 -13.4v7.4" stroke={DECO_GOLD} strokeWidth="0.4" />
      <circle cx="0" cy="-11" r="0.35" fill={DECO_GOLD} />
      <circle cx="0" cy="-9" r="0.35" fill={DECO_GOLD} />
      <path d="M-2.4 -12.8l-3.2 4" stroke={MARQUEE_RED} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="0" cy="-15.4" r="2" fill="#e2b48e" />
      <rect x="-1.6" y="-18.6" width="3.2" height="1.8" fill={MARQUEE_RED} />
      <rect x="-1.6" y="-17.2" width="3.2" height="0.5" fill={DECO_GOLD} />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SidewalkWeeds x={46} y={236} s={1} />
      <SidewalkWeeds x={276} y={236} s={1} flip />
      <SidewalkWeeds x={124} y={234} s={0.7} />
      <CityLitter x={186} y={246} s={0.8} />
      <g transform="translate(232 250) rotate(-20)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="none"
          stroke={GRAY}
          strokeWidth="1.2"
          fontFamily={SERIF}
        >
          O
        </text>
      </g>
      <PerchedGull x={196} y={SIGN.rail} s={1} flip />
      <PerchedGull x={WX0 + 6} y={85} s={0.9} />
    </g>
  );
}

function FreshYard({ glow }: { glow: string }) {
  return (
    <g>
      <DecoPlanter x={126} y={250} s={1} />
      <DecoPlanter x={194} y={250} s={1} />
      <Seagull x={92} y={44} s={1.2} flap={0.4} />
      <Seagull x={244} y={36} s={1} flap={0.8} />
      {[WX0 + 6, 320 - WX0 - 6].map((fx, i) => (
        <g key={fx}>
          <path d={`M${fx} 85v-14`} stroke={CHROME} strokeWidth="0.8" />
          <circle cx={fx} cy="70.6" r="0.8" fill={DECO_GOLD} />
          <PennantFlag x={fx + 0.4} y={72} w={12} h={6} color={i ? DEEP_TEAL : DECO_GOLD} />
        </g>
      ))}
      <path d={`M160 ${CROWN[1]![1]}v-4`} stroke={CHROME} strokeWidth="0.8" />
      <circle cx="160" cy={CROWN[1]![1] - 4.6} r="1" fill="#ff5b4c" />
      <GlowSpot cx={160} cy={CROWN[1]![1] - 4.6} r={5} glow={glow} />
    </g>
  );
}

/**
 * Building 36, the first of Pacific City: the Grand Hotel on the boulevard, a ten-story 1950s
 * coastal Art Deco tower of cream stone between two six-story wings, with stepped setbacks,
 * gold-fluted corner pylons, a chevron frieze, recessed deep-teal window strips and a lit stair
 * hall up the middle, a rusticated city-stone base with an arcade of round-headed lobby windows,
 * a gold sunburst entrance arch and a midnight-blue porte-cochère canopy on slim posts, and the
 * GRAND HOTEL letters on a steel lattice over the crown. Run-down, the stone is cracked, spalled
 * and soot-streaked, guest windows are broken or boarded, the arcade and doors are boarded with a
 * CLOSED card, the canopy sags torn and dark with dead bulbs, the neon has lost its N and O (one
 * lies on the cracked, weedy sidewalk), the palms have dried and the gulls have moved in;
 * restored, the rooms glow behind their drapes, the stair hall shines floor by floor, the neon
 * blazes red, the canopy bulbs burn gold, flags fly and a bellhop meets a sedan at the door.
 */
export function GrandHotel({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);
  const arches = [...ARCHES, ...ARCHES.map((x) => mirror(x, AW))];

  return (
    <CityBuildingSvg name="Grand Hotel" ids={ids} svg={svg}>
      <g>
        <Base p={WORN} worn />
        <Wing p={WORN} worn />
        <g transform="translate(320 0) scale(-1 1)">
          <Wing p={WORN} worn />
        </g>
        <Tower p={WORN} worn />
        <Entrance p={WORN} worn />
        <rect
          x={202}
          y={WING_TOP}
          width={78}
          height={STRING - WING_TOP}
          fill={WORN.deep}
          opacity="0.22"
        />
        <g>
          {GUEST.map(([x, y, w], k) =>
            BROKEN.has(k) ? <CrackedPane key={`${x}-${y}`} x={x} y={y} w={w} h={WH} /> : null,
          )}
          <path d="M60 128l4 3-1 4M250 160l-3 4 2 3" stroke={HOLE} strokeWidth="0.6" fill="none" />
          <StoneCracks x={70} y={118} s={0.7} />
          <StoneCracks x={228} y={150} s={0.8} />
          <Grime streaks="M62 118v40M106 116v54M214 118v30M262 120v50" />
        </g>
      </g>
      <g {...until(5)}>
        <g transform={`rotate(-3 ${SIGN.x} ${SIGN.rail})`}>
          <SignFrame worn />
          <DeadNeon />
        </g>
        <Canopy p={WORN} worn>
          <BulbRow points={CANOPY_BULBS} lit={false} r={1.1} />
        </Canopy>
        <TornCanopy />
        <DecoStreetlight x={38} y={252} s={0.9} worn />
        <DecoStreetlight x={282} y={252} s={0.9} worn />
      </g>
      <g {...until(1)}>
        {BOARDED.map(([x, y]) => (
          <Boards key={`${x}-${y}`} x={x} y={y - 1} w={x < TX0 || x > TX1 ? WW : TW} h={WH + 2} />
        ))}
      </g>
      <g {...until(2)}>
        {arches.map((x) => (
          <Boards key={x} x={x} y={ARCH_TOP + 8} w={AW} h={ARCH_SILL - ARCH_TOP - 10} />
        ))}
        <rect
          x={DOORS.x - 1}
          y={DOORS.top}
          width={DOORS.w + 2}
          height={GROUND - DOORS.top}
          fill="#a99c86"
        />
        <path
          d={`M${DOORS.x - 1} ${DOORS.top + 6}h${DOORS.w + 2}M${DOORS.x - 1} ${DOORS.top + 13}h${DOORS.w + 2}`}
          stroke="#8f826d"
          strokeWidth="0.6"
        />
        <g transform="rotate(-6 160 223)">
          <rect x="149" y="218" width="22" height="9" rx="1" fill={CREAM_LIGHT} />
          <text
            x="160"
            y="224.6"
            textAnchor="middle"
            fontSize="4.6"
            fontWeight="800"
            letterSpacing="0.4"
            fill={MARQUEE_RED}
            fontFamily={SERIF}
          >
            CLOSED
          </text>
        </g>
      </g>

      <g {...overlay(5)}>
        <Base p={FRESH} />
        <Wing p={FRESH} />
        <g transform="translate(320 0) scale(-1 1)">
          <Wing p={FRESH} />
        </g>
        <Tower p={FRESH} />
        <Entrance p={FRESH} />
        <rect
          x={202}
          y={WING_TOP}
          width={78}
          height={STRING - WING_TOP}
          fill={FRESH.deep}
          opacity="0.18"
        />
        <rect
          x={TX1 - 10}
          y={TOWER_TOP}
          width="10"
          height={STRING - TOWER_TOP}
          fill={FRESH.deep}
          opacity="0.16"
        />
        <SignFrame />
        <NeonWord
          x={SIGN.x}
          y={SIGN.base}
          text="GRAND HOTEL"
          size={SIGN.size}
          spacing={SIGN.spacing}
          lit={false}
          font={SERIF}
        />
        <Canopy p={FRESH}>
          <BulbRow points={CANOPY_BULBS} lit={false} r={1.1} />
        </Canopy>
        <DecoStreetlight x={38} y={252} s={0.9} />
        <DecoStreetlight x={282} y={252} s={0.9} />
      </g>
      <g {...overlay(1)}>
        <CorridorLights glow={glow} />
      </g>
      <g {...overlay(2)}>
        <StairLights glow={glow} />
      </g>
      <g {...overlay(3)}>
        <rect x={BATH.x} y={BATH.y} width={BATH.w} height={BATH.h} fill="#e3f1f2" />
        <path
          d={`M${BATH.x} ${BATH.y + 10}h${BATH.w}M${BATH.x} ${BATH.y + 12.4}h${BATH.w}`}
          stroke={PACIFIC_SHALLOW}
          strokeWidth="1.1"
        />
        <rect x={BATH.x} y={BATH.y} width={BATH.w} height={BATH.h} fill={GLOW_SOFT} opacity="0.5" />
        <path
          d={`M${BATH.x} ${BATH.y + BATH.h / 2}h${BATH.w}`}
          stroke={MIDNIGHT_DARK}
          strokeWidth="0.5"
        />
        <GlowSpot cx={BATH.x + BATH.w / 2} cy={BATH.y + BATH.h / 2} r={10} glow={glow} />
        <WaterPipe d={`M30 ${GROUND}v-24h${BATH.x - 30 - 1.6}`} valve={[30, 222]} />
      </g>
      <g {...overlay(4)}>
        <rect x={LINEN.x} y={LINEN.y} width={LINEN.w} height={LINEN.h} fill="#f3ead8" />
        <GlowSpot cx={LINEN.x + LINEN.w / 2} cy={LINEN.y + 6} r={10} glow={glow} />
        <g transform={`translate(${LINEN.x + 0.4} ${LINEN.y + 11}) scale(0.52)`}>
          <Sink x={0} y={0} w={14} />
        </g>
        <path
          d={`M${LINEN.x + 1} ${LINEN.y + 3}h6M${LINEN.x + 1} ${LINEN.y + 5}h6`}
          stroke={DEEP_TEAL_LIGHT}
          strokeWidth="1"
        />
        <WaterPipe d={`M290 ${GROUND}v-22h-${290 - LINEN.x - LINEN.w - 1.6}`} valve={[290, 224]} />
      </g>
      <g {...overlay(5)}>
        <Intercom x={137} y={219} s={0.5} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={CANOPY.x + 12} y={CANOPY.soffit + 5} dir={-1} s={0.42} />
        <SpeakerHorn x={CANOPY.x + CANOPY.w - 12} y={CANOPY.soffit + 5} s={0.42} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={CANOPY.x + 4} y={CANOPY.soffit + 5} dir={-1} s={0.36} />
        <SoundWaves x={CANOPY.x + CANOPY.w - 4} y={CANOPY.soffit + 5} s={0.36} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={160} y={ENTRY.top + 8} r={2} />
        <path d={`M183 ${GROUND}V222`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={183} y={218} />
      </g>

      <PalmTree x={18} y={240} s={1.12} height={1.3} wear={palmWear} lean={-4} />
      <PalmTree x={302} y={240} s={1.06} height={1.26} wear={palmWear} lean={4} flip />
      <WornYard clutter={ids.clutter()} />

      <g {...overlay(8)}>
        <path
          d={`M${WX0 + PYLON_W + 4} ${STRING + 4}v3`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.7"
        />
        <AlarmBell x={WX0 + PYLON_W + 4} y={STRING + 10} s={0.34} />
        <GlowSpot cx={SIGN.x} cy={SIGN.base - 4} r={38} glow={glow} />
        <NeonWord
          x={SIGN.x}
          y={SIGN.base}
          text="GRAND HOTEL"
          size={SIGN.size}
          spacing={SIGN.spacing}
          lit
          neon={neon}
          tube={NEON_RED.tube}
          core={NEON_RED.core}
          font={SERIF}
        />
        <BulbRow points={SIGN_BULBS} lit glow={glow} r={0.9} />
        <Canopy p={FRESH}>
          <BulbRow points={CANOPY_BULBS} lit glow={glow} r={1.1} />
          <rect
            x={CANOPY.x}
            y={CANOPY.soffit}
            width={CANOPY.w}
            height="2.4"
            fill={GLOW}
            opacity="0.75"
          />
        </Canopy>
        <path
          d={`M${CANOPY.x + 6} ${CANOPY.soffit + 4}h${CANOPY.w - 12}`}
          stroke={GLOW_DEEP}
          strokeWidth="4"
          opacity="0.22"
        />
        <DecoStreetlight x={38} y={252} s={0.9} lit glow={glow} />
        <DecoStreetlight x={282} y={252} s={0.9} lit glow={glow} />
        <FreshYard glow={glow} />
        <Bellhop x={104} y={252} />
        <PeriodSedan x={240} y={254} scale={0.6} body={MIDNIGHT_LIGHT} top={CITY_CREAM} />
        <path
          d={`M${DOORS.x} ${GROUND + 2}h${DOORS.w}`}
          stroke={GLOW}
          strokeWidth="2"
          opacity="0.4"
        />
      </g>
    </CityBuildingSvg>
  );
}
