import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { PennantFlag } from "./bluebird-lake-kit";
import { CrackedPane } from "./cedar-hollow-kit";
import { PalmTree } from "./harmony-kit";
import { BROWN, CHROME, GLOW, GLOW_DEEP, GLOW_SOFT, GRAY, SHADOW } from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  Intercom,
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
  PACIFIC_SHALLOW,
} from "./pacific-city";
import {
  Chevrons,
  CityBench,
  CityBuildingSvg,
  CityLitter,
  DecoFountain,
  DecoPlanter,
  DecoStreetlight,
  GhostLetters,
  NEON_GOLD,
  SERIF,
  SidewalkWeeds,
  StoneCracks,
} from "./pacific-city-kit";
import { PerchedGull, Seagull } from "./starlight-beach-kit";

const BRONZE = "#7a5a34";
const BRONZE_LIGHT = "#a8824c";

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
  frame: MIDNIGHT_DARK,
  door: BRONZE,
  doorLight: BRONZE_LIGHT,
  glass: "#cfe2ea",
};
type Paint = typeof FRESH;
const WORN: Paint = {
  ...wornPaint(FRESH),
  glass: "#8f969a",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4f45";
const CONDUIT = "#b23a2e";
const LIT = "#f8e2ae";
const LIT_DEEP = "#efcd8e";
const SILHOUETTE = "#4a4a58";

const GROUND = 232;
/** The west wing (`WX0`–`PX0`) under its cornice at `WING_TOP`; the east wing mirrors it. */
const WX0 = 36;
const WING_TOP = 122;
const PILASTER_W = 6;
/** The rusticated plinth under both wings, from the string course at `PLINTH` to the ground. */
const PLINTH = 212;
/** Tall gallery windows (x) in the west wing, `GW` wide from `GALLERY_TOP` to `GALLERY_SILL`. */
const GALLERY = [46, 72] as const;
const GW = 12;
const GALLERY_TOP = 138;
const GALLERY_SILL = 194;
const GALLERY_BARS = [152, 166, 180] as const;
/** The central pavilion (`PX0`–`PX1`): end piers, the recessed portico and the entablature. */
const PX0 = 100;
const PX1 = 220;
const ANTA = 6;
const CORNICE = 94;
const FRIEZE = { top: 99, bottom: 117 };
const ARCHITRAVE = 122;
/** The stepped attic over the cornice, as (half width, top) pairs centered on the pavilion. */
const ATTIC: [half: number, top: number][] = [
  [22, 86],
  [12, 80],
];
/** The fluted colonnade (column centers), shafts `COL_W` wide from `COL_TOP` to `COL_BOT`. */
const COLS = [110, 130, 150, 170, 190, 210] as const;
const COL_W = 8;
const COL_TOP = ARCHITRAVE;
const COL_BOT = 204;
/** Exhibit hall windows between the columns, `BW` wide from `BAY_TOP` to `BAY_SILL`. */
const BAYS = [114, 134, 174, 194] as const;
const BW = 12;
const BAY_TOP = 132;
const BAY_SILL = 198;
const BAY_BARS = [156, 176] as const;
/** The bronze entry doors under their tall grilled transom. */
const DOOR = { x: 154, w: 12, transom: 130, top: 168 };
/** The grand steps (tread tops, top step first), each widening by `STEP_OUT` a side. */
const STEPS = [204, 211, 218, 225] as const;
const STEP_X0 = 98;
const STEP_OUT = 4;
/** Low cheek walls flanking the steps, each `CHEEK.w` wide, capped with urn planters. */
const CHEEK = { x: 74, w: 12, top: 210 };
/** The small frosted washroom window in the east wing's plinth. */
const WASH = { x: 266, y: 216, w: 10, h: 9 };
/** The courtyard fountain on the walk in front of the west wing. */
const FOUNTAIN = { x: 68, y: 250, s: 0.6 };
/** The frieze lettering. */
const FRIEZE_TEXT = { x: 160, y: 111.4, size: 9, spacing: 1.2, ghosts: [2, 9] as const };
/** Flagpoles standing on the lower attic step. */
const POLES = [140, 180] as const;
const POLE_TOP = 68;

const mirror = (x: number, w: number) => r2(320 - x - w);
const stepX = (i: number) => STEP_X0 - i * STEP_OUT;
const stepW = (i: number) => PX1 - PX0 + 4 + i * STEP_OUT * 2;

/* ---------------------------------------------------------------------------------------------
 * Wings
 * -------------------------------------------------------------------------------------------*/

/** The west gallery wing in its own coordinates; the east wing is the same through a mirror. */
function Wing({ p, worn }: { p: Paint; worn?: boolean }) {
  const w = PX0 - WX0;
  return (
    <g>
      <rect x={WX0} y={WING_TOP} width={w} height={PLINTH - WING_TOP} fill={p.wall} />
      <rect x={WX0 - 2} y={WING_TOP - 4} width={w + 2} height="4" fill={p.light} />
      <path d={`M${WX0 - 2} ${WING_TOP - 4}H${PX0}`} stroke={p.gold} strokeWidth="1.1" />
      <path d={`M${WX0} ${WING_TOP}H${PX0}`} stroke={p.shade} strokeWidth="0.8" />
      <Chevrons x={WX0 + 9} y={WING_TOP - 0.7} w={w - 12} color={p.goldDark} step={4} width={0.6} />
      <rect x={WX0 - 2} y={WING_TOP - 10} width="12" height="6" fill={p.light} />
      <rect x={WX0} y={WING_TOP - 14} width="8" height="4" fill={p.light} />
      <path
        d={`M${WX0 - 2} ${WING_TOP - 10}h12M${WX0} ${WING_TOP - 14}h8`}
        stroke={p.gold}
        strokeWidth="0.8"
      />
      <rect x={WX0} y={WING_TOP} width={PILASTER_W} height={PLINTH - WING_TOP} fill={p.stone} />
      <path
        d={`M${WX0 + 2} ${WING_TOP + 3}V${PLINTH - 3}M${WX0 + 4} ${WING_TOP + 3}V${PLINTH - 3}`}
        stroke={p.gold}
        strokeWidth="0.45"
        opacity="0.8"
      />
      {GALLERY.map((x) => (
        <g key={x}>
          <Chevrons x={x - 1} y={GALLERY_TOP - 4.4} w={14} color={p.gold} step={4.66} />
          <rect
            x={x - 1.4}
            y={GALLERY_TOP - 1.4}
            width={GW + 2.8}
            height={GALLERY_SILL - GALLERY_TOP + 2.8}
            fill={p.light}
          />
          <rect
            x={x}
            y={GALLERY_TOP}
            width={GW}
            height={GALLERY_SILL - GALLERY_TOP}
            fill={p.glass}
          />
          <GalleryBars x={x} color={p.tealDark} />
          <path d={`M${x - 2} ${GALLERY_SILL + 1.6}h${GW + 4}`} stroke={p.gold} strokeWidth="1" />
          <rect x={x} y={GALLERY_SILL + 4} width={GW} height="10" fill={p.teal} />
          <path
            d={`M${x + 3} ${GALLERY_SILL + 5.4}v7.2M${x + 6} ${GALLERY_SILL + 5.4}v7.2M${x + 9} ${GALLERY_SILL + 5.4}v7.2`}
            stroke={p.gold}
            strokeWidth="0.5"
          />
        </g>
      ))}
      <rect x={61} y={142} width="8" height="48" fill={p.shade} opacity="0.55" />
      <path
        d="M65 146v40M61.6 150l3.4 -3 3.4 3M61.6 158l3.4 -3 3.4 3M61.6 178l3.4 3 3.4 -3M61.6 186l3.4 3 3.4 -3"
        stroke={p.goldDark}
        strokeWidth="0.55"
        fill="none"
      />
      <circle cx="65" cy="168" r="3" fill="none" stroke={p.gold} strokeWidth="0.6" />
      <rect
        x={WX0}
        y={WING_TOP}
        width="2.4"
        height={PLINTH - WING_TOP}
        fill="white"
        opacity={worn ? 0.05 : 0.16}
      />
      <rect x={WX0} y={PLINTH} width={w} height={GROUND - PLINTH} fill={p.stone} />
      <rect x={WX0 - 1} y={PLINTH - 2} width={w + 1} height="3" fill={p.shade} />
      <path d={`M${WX0 - 1} ${PLINTH + 1}H${PX0}`} stroke={p.gold} strokeWidth="0.8" />
      <path
        d={
          `M${WX0} 218.6H${PX0}M${WX0} 225.3H${PX0}` +
          [46, 64, 82].map((jx) => `M${jx} ${PLINTH + 1}v5.6`).join("") +
          [55, 73, 91].map((jx) => `M${jx} 218.6v6.7`).join("") +
          [46, 64, 82].map((jx) => `M${jx} 225.3v6.7`).join("")
        }
        stroke={p.deep}
        strokeWidth="0.55"
        opacity="0.5"
      />
    </g>
  );
}

/** The leaded gallery glazing: a center mullion and three transoms. */
function GalleryBars({ x, color }: { x: number; color: string }) {
  return (
    <path
      d={
        `M${x + GW / 2} ${GALLERY_TOP}V${GALLERY_SILL}` +
        GALLERY_BARS.map((y) => `M${x} ${y}h${GW}`).join("")
      }
      stroke={color}
      strokeWidth="0.6"
    />
  );
}

/* ---------------------------------------------------------------------------------------------
 * Pavilion
 * -------------------------------------------------------------------------------------------*/

/** The exhibit hall glazing between two columns: a center mullion and two transoms. */
function BayBars({ x, color }: { x: number; color: string }) {
  const gx = x + 1.4;
  return (
    <path
      d={
        `M${x + BW / 2} ${BAY_TOP + 2}V${BAY_SILL - 2}` +
        BAY_BARS.map((y) => `M${gx} ${y}h${BW - 2.8}`).join("")
      }
      stroke={color}
      strokeWidth="0.6"
    />
  );
}

/** The transom's deco grille: a center bar and nested chevrons rising to the lintel. */
function TransomGrille({ color }: { color: string }) {
  const { x, w, transom, top } = DOOR;
  const cx = x + w / 2;
  return (
    <path
      d={
        `M${cx} ${transom}V${top - 4}` +
        [0, 8, 16, 24]
          .map(
            (dy) =>
              `M${x + 1.4} ${transom + 10 + dy}L${cx} ${transom + 4 + dy}L${x + w - 1.4} ${transom + 10 + dy}`,
          )
          .join("")
      }
      stroke={color}
      strokeWidth="0.6"
      fill="none"
    />
  );
}

/** The recessed portico behind the colonnade: exhibit hall windows and the bronze doors. */
function Portico({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, transom, top } = DOOR;
  return (
    <g>
      <rect x={PX0} y={ARCHITRAVE} width={PX1 - PX0} height={COL_BOT - ARCHITRAVE} fill={p.shade} />
      <rect x={PX0} y={ARCHITRAVE} width={PX1 - PX0} height="7" fill={p.deep} opacity="0.5" />
      {BAYS.map((bx) => (
        <g key={bx}>
          <rect x={bx} y={BAY_TOP} width={BW} height={BAY_SILL - BAY_TOP} fill={p.midnight} />
          <rect
            x={bx + 1.4}
            y={BAY_TOP + 2}
            width={BW - 2.8}
            height={BAY_SILL - BAY_TOP - 4}
            fill={p.glass}
          />
          <BayBars x={bx} color={p.frame} />
          <path d={`M${bx - 1} ${BAY_SILL + 0.6}h${BW + 2}`} stroke={p.gold} strokeWidth="0.9" />
          <rect
            x={bx + 2}
            y={BAY_TOP - 4}
            width={BW - 4}
            height="2.4"
            fill={p.goldDark}
            opacity="0.8"
          />
        </g>
      ))}
      <rect
        x={x - 1.6}
        y={transom - 2}
        width={w + 3.2}
        height={COL_BOT - transom + 2}
        fill={p.midnight}
      />
      <rect x={x + 1.4} y={transom} width={w - 2.8} height={top - transom - 4} fill={p.glass} />
      <TransomGrille color={p.gold} />
      <rect x={x - 1.6} y={top - 3} width={w + 3.2} height="2.4" fill={p.gold} />
      <rect x={x} y={top} width={w} height={COL_BOT - top} fill={p.door} />
      {[x + 1.2, x + w / 2 + 0.8].map((dx) => (
        <g key={dx}>
          <rect x={dx} y={top + 2} width={w / 2 - 2} height="9" fill={p.doorLight} />
          <rect
            x={dx + 0.8}
            y={top + 3}
            width={w / 2 - 3.6}
            height="7"
            fill={p.glass}
            opacity="0.8"
          />
          <rect
            x={dx}
            y={top + 14}
            width={w / 2 - 2}
            height="20"
            fill={p.doorLight}
            opacity="0.55"
          />
          <path
            d={`M${dx + 1} ${top + 19}h${w / 2 - 4}M${dx + 1} ${top + 28}h${w / 2 - 4}`}
            stroke={p.door}
            strokeWidth="0.6"
          />
        </g>
      ))}
      <path
        d={`M${x + w / 2} ${top}V${COL_BOT}M${x + w / 2 - 2.4} ${top + 13}v4M${x + w / 2 + 2.4} ${top + 13}v4`}
        stroke={worn ? p.deep : p.gold}
        strokeWidth="0.8"
      />
      {[PX0, PX1 - ANTA].map((ax) => (
        <g key={ax}>
          <rect x={ax} y={ARCHITRAVE} width={ANTA} height={COL_BOT - ARCHITRAVE} fill={p.wall} />
          <path
            d={`M${ax + ANTA / 2} ${ARCHITRAVE + 4}V${COL_BOT - 4}`}
            stroke={p.gold}
            strokeWidth="0.45"
            opacity="0.7"
          />
        </g>
      ))}
    </g>
  );
}

/** The six fluted columns with stepped gold capitals and stone bases. */
function Colonnade({ p }: { p: Paint }) {
  return (
    <g>
      {COLS.map((cx) => (
        <g key={cx}>
          <rect
            x={cx - COL_W / 2}
            y={COL_TOP + 4}
            width={COL_W}
            height={COL_BOT - COL_TOP - 7}
            fill={p.wall}
          />
          <path
            d={[-2.4, -0.8, 0.8, 2.4]
              .map((dx) => `M${cx + dx} ${COL_TOP + 6}V${COL_BOT - 5}`)
              .join("")}
            stroke={p.shade}
            strokeWidth="0.5"
          />
          <rect
            x={cx + 1.8}
            y={COL_TOP + 4}
            width="2.2"
            height={COL_BOT - COL_TOP - 7}
            fill={p.shade}
            opacity="0.45"
          />
          <rect
            x={cx - COL_W / 2}
            y={COL_TOP + 4}
            width="1.2"
            height={COL_BOT - COL_TOP - 7}
            fill="white"
            opacity="0.25"
          />
          <rect x={cx - 5.4} y={COL_TOP} width="10.8" height="1.8" fill={p.gold} />
          <rect x={cx - 4.6} y={COL_TOP + 1.8} width="9.2" height="1.4" fill={p.goldDark} />
          <rect x={cx - 4} y={COL_TOP + 3.2} width="8" height="1" fill={p.goldLight} />
          <rect x={cx - 4.8} y={COL_BOT - 4.4} width="9.6" height="1.4" fill={p.light} />
          <rect x={cx - 5.4} y={COL_BOT - 3} width="10.8" height="3" fill={p.stone} />
        </g>
      ))}
    </g>
  );
}

/** The entablature: architrave, the lettered frieze, the dentiled cornice and the stepped attic. */
function Entablature({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      {ATTIC.map(([half, top], i) => (
        <g key={top}>
          <rect
            x={160 - half}
            y={top}
            width={half * 2}
            height={(i ? ATTIC[0]![1] : CORNICE) - top}
            fill={i ? p.wall : p.light}
          />
          <path d={`M${160 - half - 1} ${top}h${half * 2 + 2}`} stroke={p.gold} strokeWidth="1.2" />
        </g>
      ))}
      <Chevrons x={141} y={91.6} w={38} color={p.goldDark} step={4.75} />
      <path
        d={[-60, -30, 0, 30, 60]
          .map((deg) => {
            const a = ((deg - 90) * Math.PI) / 180;
            return `M160 ${ATTIC[0]![1]}L${r2(160 + Math.cos(a) * 5)} ${r2(ATTIC[0]![1] + Math.sin(a) * 5)}`;
          })
          .join("")}
        stroke={p.gold}
        strokeWidth="0.6"
      />
      <path d="M156 86a4 4 0 0 1 8 0" fill={p.goldLight} opacity={worn ? 0.5 : 0.9} />
      {[PX0, PX1 - 10].map((ax) => (
        <g key={ax}>
          <rect x={ax} y={CORNICE - 5} width="10" height="5" fill={p.light} />
          <rect x={ax + 2.5} y={CORNICE - 8} width="5" height="3" fill={p.light} />
          <path
            d={`M${ax} ${CORNICE - 5}h10M${ax + 2.5} ${CORNICE - 8}h5`}
            stroke={p.gold}
            strokeWidth="0.7"
          />
        </g>
      ))}
      <rect
        x={PX0 - 2}
        y={CORNICE}
        width={PX1 - PX0 + 4}
        height={FRIEZE.top - CORNICE}
        fill={p.light}
      />
      <path d={`M${PX0 - 2} ${CORNICE}H${PX1 + 2}`} stroke={p.gold} strokeWidth="1.8" />
      <path
        d={Array.from({ length: 30 }, (_, i) => `M${PX0 + 1 + i * 4} ${FRIEZE.top - 1.6}h2`).join(
          "",
        )}
        stroke={p.shade}
        strokeWidth="1.6"
      />
      <rect
        x={PX0}
        y={FRIEZE.top}
        width={PX1 - PX0}
        height={FRIEZE.bottom - FRIEZE.top}
        fill={p.wall}
      />
      <rect x={PX0} y={FRIEZE.top} width={PX1 - PX0} height="1.2" fill={p.shade} opacity="0.6" />
      <rect
        x={PX0}
        y={FRIEZE.bottom}
        width={PX1 - PX0}
        height={ARCHITRAVE - FRIEZE.bottom}
        fill={p.light}
      />
      <path
        d={`M${PX0} ${FRIEZE.bottom}H${PX1}M${PX0} ${ARCHITRAVE - 0.4}H${PX1}`}
        stroke={p.gold}
        strokeWidth="0.9"
      />
      <path d={`M${PX0} ${FRIEZE.bottom + 2.4}H${PX1}`} stroke={p.shade} strokeWidth="0.5" />
      <rect
        x={PX1 - 12}
        y={CORNICE}
        width="12"
        height={ARCHITRAVE - CORNICE}
        fill={p.deep}
        opacity="0.12"
      />
    </g>
  );
}

/** The grand steps and the low cheek walls that flank them. */
function Steps({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      {STEPS.map((y, i) => (
        <g key={y}>
          <rect
            x={stepX(i)}
            y={y}
            width={stepW(i)}
            height={GROUND - y}
            fill={i % 2 ? p.light : p.stone}
          />
          <path
            d={`M${stepX(i)} ${y}h${stepW(i)}`}
            stroke="white"
            strokeWidth="0.7"
            opacity={worn ? 0.2 : 0.65}
          />
          <path
            d={`M${stepX(i)} ${y + 1.6}h${stepW(i)}`}
            stroke={p.deep}
            strokeWidth="0.5"
            opacity="0.35"
          />
        </g>
      ))}
      {[CHEEK.x, mirror(CHEEK.x, CHEEK.w)].map((x) => (
        <g key={x}>
          <rect x={x} y={CHEEK.top} width={CHEEK.w} height={GROUND - CHEEK.top} fill={p.light} />
          <rect x={x - 1} y={CHEEK.top - 2} width={CHEEK.w + 2} height="3" fill={p.stone} />
          <path d={`M${x - 1} ${CHEEK.top + 1}h${CHEEK.w + 2}`} stroke={p.gold} strokeWidth="0.8" />
          <rect
            x={x + 2.5}
            y={CHEEK.top + 5}
            width={CHEEK.w - 5}
            height="12"
            fill={p.shade}
            opacity="0.5"
          />
          <path
            d={`M${x + CHEEK.w / 2} ${CHEEK.top + 6}v10`}
            stroke={p.gold}
            strokeWidth="0.5"
            opacity="0.7"
          />
        </g>
      ))}
    </g>
  );
}

/** Flagpoles on the lower attic step. */
function Poles({ worn }: { worn?: boolean }) {
  return (
    <g>
      {POLES.map((fx) => (
        <g key={fx}>
          <path
            d={`M${fx} ${ATTIC[0]![1]}V${POLE_TOP}`}
            stroke={worn ? GRAY : CHROME}
            strokeWidth="0.8"
          />
          <circle cx={fx} cy={POLE_TOP - 0.6} r="0.9" fill={worn ? GRAY : DECO_GOLD} />
        </g>
      ))}
    </g>
  );
}

/** The whole building shell in paint `p`, the east wing a touch deeper in shadow. */
function Shell({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <Wing p={p} worn={worn} />
      <g transform="translate(320 0) scale(-1 1)">
        <Wing p={p} worn={worn} />
      </g>
      <rect
        x={PX1}
        y={WING_TOP}
        width={284 - PX1}
        height={PLINTH - WING_TOP}
        fill={p.deep}
        opacity="0.16"
      />
      <rect x={WASH.x - 1} y={WASH.y - 1} width={WASH.w + 2} height={WASH.h + 2} fill={p.teal} />
      <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill={p.glass} />
      <path d={`M${WASH.x + WASH.w / 2} ${WASH.y}v${WASH.h}`} stroke={p.frame} strokeWidth="0.5" />
      <Portico p={p} worn={worn} />
      <Colonnade p={p} />
      <Entablature p={p} worn={worn} />
      <Steps p={p} worn={worn} />
    </g>
  );
}

/** Soot, spalled stone, chipped columns and broken treads over the worn shell. */
function Ruin() {
  return (
    <g>
      <Grime
        streaks="M104 100v18M128 100v16M190 100v16M216 100v20M44 124v50M94 124v70M226 124v70M276 124v50M111 128v50M171 128v40M209 128v34M150 90v-2"
        flecks={[
          [52, 196],
          [246, 150],
        ]}
      />
      <StoneCracks x={52} y={126} s={0.8} />
      <StoneCracks x={242} y={124} s={0.9} />
      <StoneCracks x={146} y={82} s={0.6} />
      <StoneCracks x={196} y={100} s={0.7} />
      <StoneCracks x={58} y={214} s={0.8} />
      <StoneCracks x={252} y={216} s={0.8} />
      <path
        d="M118 94l7 0.2 -2 3.6 -4 -0.6zM204 94.6l5 -0.4 1 4 -4.4 -1zM40 118l5 0 -1 3h-3zM270 118.4l6 -0.2 -2 3.2z"
        fill={HOLE}
        opacity="0.55"
      />
      <path
        d={`M${COLS[1] + 4} 150l-2.4 3 0.6 4 1.8 2zM${COLS[3] - 4} 182l2 2.6 -2 3zM${COLS[4] + 1} ${COL_TOP}h4.4v3.2l-2.4 -1.4z`}
        fill={CITY_STONE_DEEP}
        opacity="0.85"
      />
      <path
        d={`M${COLS[4] + 3} ${COL_TOP + 3.2}l1 3 -1.4 1`}
        stroke="#8f8463"
        strokeWidth="0.9"
        fill="none"
      />
      <path
        d={`M${COLS[2] - 1} 140l2 6 -1.6 5 2 6M${COLS[5]} 160l-2 5 2 3`}
        stroke={HOLE}
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d={`M${stepX(2) + 6} ${STEPS[2]}l9 0 -2 3.4 -6 0.6zM${stepX(1) + stepW(1) - 20} ${STEPS[1]}l10 0 -3 3 -5 -0.4zM${stepX(3) + 30} ${STEPS[3]}l7 0 -1.6 2.6z`}
        fill={HOLE}
        opacity="0.6"
      />
      <path
        d={`M132 ${STEPS[0]}l2 3 -1 4M186 ${STEPS[2]}l-2 3 3 4M150 ${STEPS[3]}l2 4`}
        stroke={HOLE}
        strokeWidth="0.6"
        fill="none"
        opacity="0.8"
      />
      <path d="M118 229l4 -2.4 3 2.4zM198 222l5 -2 2 2z" fill="#9c9585" />
    </g>
  );
}

/** The doors boarded over with a chained hasp and a notice. */
function BoardedDoors() {
  const { x, w, top } = DOOR;
  return (
    <g>
      <rect x={x - 0.6} y={top} width={w + 1.2} height={COL_BOT - top} fill="#a99c86" />
      <path
        d={`M${x - 0.6} ${top + 9}h${w + 1.2}M${x - 0.6} ${top + 18}h${w + 1.2}M${x - 0.6} ${top + 27}h${w + 1.2}`}
        stroke="#8f826d"
        strokeWidth="0.6"
      />
      <path
        d={`M${x - 1} ${top + 6}l${w + 2} 8M${x - 1} ${top + 22}l${w + 2} -6`}
        stroke="#b5a892"
        strokeWidth="2.4"
      />
      <path d={`M${x + 2} ${top + 30}q4 3 8 0`} stroke={GRAY} strokeWidth="0.8" fill="none" />
      <rect x={x + 4.6} y={top + 31.4} width="2.8" height="2.4" rx="0.5" fill="#6f6a62" />
      <g transform={`rotate(4 ${x + w / 2} ${top - 12})`}>
        <rect x={x - 2} y={top - 16} width={w + 4} height="8" rx="0.6" fill="#f3ecdd" />
        <text
          x={x + w / 2}
          y={top - 10.4}
          textAnchor="middle"
          fontSize="3.8"
          fontWeight="800"
          letterSpacing="0.2"
          fill={MARQUEE_RED}
          fontFamily={SERIF}
        >
          CLOSED
        </text>
      </g>
    </g>
  );
}

/** A faded exhibition banner torn to a rag on its rod. */
function TornBanner({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 6} 125.6h12`} stroke="#6f6a62" strokeWidth="0.8" />
      <path
        d={`M${x - 5} 126l10 0 -1 14 -2 -4 -1.4 8 -2 -6 -1.6 9 -2 -12z`}
        fill="#9a7a72"
        opacity="0.9"
      />
      <path d={`M${x - 3} 130l5 7`} stroke="#7e6660" strokeWidth="0.5" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lit interiors
 * -------------------------------------------------------------------------------------------*/

const CANVAS = [DEEP_TEAL, MARQUEE_RED, MIDNIGHT_LIGHT, PACIFIC_SHALLOW] as const;

/** Gallery lights: every tall gallery window aglow, a framed painting hung in each. */
function GalleryLights({ glow }: { glow: string }) {
  const all = [...GALLERY, ...GALLERY.map((x) => mirror(x, GW))];
  return (
    <g>
      <GlowSpot cx={68} cy={166} r={40} glow={glow} />
      <GlowSpot cx={252} cy={166} r={40} glow={glow} />
      {all.map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y={GALLERY_TOP}
            width={GW}
            height={GALLERY_SILL - GALLERY_TOP}
            fill={i % 2 ? LIT_DEEP : LIT}
          />
          <rect x={x} y={GALLERY_TOP} width={GW} height="10" fill={GLOW_SOFT} opacity="0.7" />
          <rect x={x + 1.6} y={155} width={GW - 3.2} height="8" fill={DECO_GOLD_DARK} />
          <rect x={x + 2.4} y={155.8} width={GW - 4.8} height="6.4" fill={CANVAS[i]} />
          <path
            d={`M${x + 2.4} ${160 + (i % 2)}q2 -2 3.6 0t3.6 -0.6`}
            stroke={i === 1 ? DECO_GOLD_LIGHT : "#f6efe4"}
            strokeWidth="0.5"
            fill="none"
            opacity="0.8"
          />
          <path
            d={`M${x + 1} ${GALLERY_SILL - 6}h${GW - 2}`}
            stroke={MIDNIGHT_DARK}
            strokeWidth="1.2"
            opacity="0.35"
          />
          <GalleryBars x={x} color={DEEP_TEAL_DARK} />
        </g>
      ))}
    </g>
  );
}

/** A marble figure on a plinth, seen through an exhibit hall window, standing on (`x`, `y`). */
function Statue({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill={SILHOUETTE} opacity="0.6">
      <rect x="-3.4" y="-8" width="6.8" height="8" />
      <rect x="-4" y="-8.8" width="8" height="1.2" />
      <path d="M-1.6 -8.8v-9l-1 -5 1.2 -4.4h2.8l1.2 4.4 -1 5v9z" />
      <circle cx="0" cy="-29.4" r="1.7" />
      <path d="M1.4 -26.6l3.2 -5" stroke={SILHOUETTE} strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

/** A Grecian amphora on a plinth, standing on (`x`, `y`). */
function Amphora({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={SILHOUETTE} opacity="0.6">
      <rect x="-3.4" y="-12" width="6.8" height="12" />
      <rect x="-4" y="-12.8" width="8" height="1.2" />
      <path d="M-1.2 -12.8q-3.4 -3 -2.8 -7.4q0.6 -3.2 2 -4.4v-2h4v2q1.4 1.2 2 4.4q0.6 4.4 -2.8 7.4z" />
      <path
        d="M-2 -24q-2.4 1 -1.4 3.6M2 -24q2.4 1 1.4 3.6"
        stroke={SILHOUETTE}
        strokeWidth="0.6"
        fill="none"
      />
    </g>
  );
}

/** Exhibit hall lights: the halls behind the colonnade glowing, statues and urns on show. */
function ExhibitLights({ glow }: { glow: string }) {
  const { x, w, transom, top } = DOOR;
  return (
    <g>
      <GlowSpot cx={160} cy={168} r={58} glow={glow} />
      {BAYS.map((bx, i) => (
        <g key={bx}>
          <rect
            x={bx + 1.4}
            y={BAY_TOP + 2}
            width={BW - 2.8}
            height={BAY_SILL - BAY_TOP - 4}
            fill={i % 3 ? LIT : LIT_DEEP}
          />
          <rect
            x={bx + 1.4}
            y={BAY_TOP + 2}
            width={BW - 2.8}
            height="12"
            fill={GLOW_SOFT}
            opacity="0.7"
          />
          {i % 3 ? (
            <Statue x={bx + BW / 2} y={BAY_SILL - 2} flip={i > 1} />
          ) : (
            <Amphora x={bx + BW / 2} y={BAY_SILL - 2} />
          )}
          <BayBars x={bx} color={MIDNIGHT_DARK} />
        </g>
      ))}
      <rect x={x + 1.4} y={transom} width={w - 2.8} height={top - transom - 4} fill={LIT} />
      <TransomGrille color={DECO_GOLD_DARK} />
      {[x + 1.2, x + w / 2 + 0.8].map((dx) => (
        <rect key={dx} x={dx + 0.8} y={top + 3} width={w / 2 - 3.6} height="7" fill={GLOW_SOFT} />
      ))}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Signature finish
 * -------------------------------------------------------------------------------------------*/

/** COUNTY MUSEUM in cast letters lit warm gold, with a soft halo behind. */
function LitFrieze({ neon, glow }: { neon: string; glow: string }) {
  const { x, y, size, spacing } = FRIEZE_TEXT;
  const common = {
    x: x + spacing / 2,
    y,
    textAnchor: "middle" as const,
    fontSize: size,
    fontWeight: 800,
    letterSpacing: spacing,
    fontFamily: SERIF,
  };
  return (
    <g>
      <GlowSpot cx={160} cy={108} r={54} glow={glow} />
      <rect
        x={PX0}
        y={FRIEZE.top}
        width={PX1 - PX0}
        height={FRIEZE.bottom - FRIEZE.top}
        fill={GLOW_SOFT}
        opacity="0.16"
      />
      <text
        {...common}
        fill={NEON_GOLD.tube}
        stroke={NEON_GOLD.tube}
        strokeWidth="1.6"
        filter={`url(#${neon})`}
      >
        COUNTY MUSEUM
      </text>
      <text {...common} fill={DECO_GOLD} stroke={BRONZE} strokeWidth="0.5">
        COUNTY MUSEUM
      </text>
      <text {...common} y={y - 0.5} fill="none" stroke={NEON_GOLD.core} strokeWidth="0.3">
        COUNTY MUSEUM
      </text>
    </g>
  );
}

/** Exhibition banners hung from rods under the architrave, crimson and deep teal. */
function Banners() {
  return (
    <g>
      {BAYS.map((bx, i) => {
        const cx = bx + BW / 2;
        const red = i === 0 || i === 3;
        const body = red ? MARQUEE_RED : DEEP_TEAL;
        const edge = red ? MARQUEE_RED_DARK : DEEP_TEAL_DARK;
        return (
          <g key={bx}>
            <path d={`M${cx - 6} 125.6h12`} stroke={DECO_GOLD_DARK} strokeWidth="0.9" />
            <circle cx={cx - 6} cy="125.6" r="0.7" fill={DECO_GOLD} />
            <circle cx={cx + 6} cy="125.6" r="0.7" fill={DECO_GOLD} />
            <path d={`M${cx - 5} 126h10v38l-5 -4.4 -5 4.4z`} fill={body} />
            <path d={`M${cx + 3} 126h2v38l-2 -1.8z`} fill={edge} opacity="0.7" />
            <path
              d={`M${cx - 3.6} 129.4h7.2M${cx - 3.6} 154h7.2`}
              stroke={DECO_GOLD_LIGHT}
              strokeWidth="0.7"
            />
            <circle cx={cx} cy="141" r="3" fill="none" stroke={DECO_GOLD_LIGHT} strokeWidth="0.7" />
            {red ? (
              <path
                d={`M${cx} 138.6l0.7 1.6h1.7l-1.4 1 0.5 1.7 -1.5 -1 -1.5 1 0.5 -1.7 -1.4 -1h1.7z`}
                fill={DECO_GOLD_LIGHT}
              />
            ) : (
              <path
                d={`M${cx - 1.2} 142.6q-0.6 -2.6 1.2 -3.6q1.8 1 1.2 3.6z`}
                fill={DECO_GOLD_LIGHT}
              />
            )}
            <path
              d={`M${cx - 2.4} 148h4.8M${cx - 1.8} 150h3.6`}
              stroke={CITY_CREAM}
              strokeWidth="0.6"
              opacity="0.8"
            />
          </g>
        );
      })}
    </g>
  );
}

/** Warm uplights on the top step washing every column from the base up. */
function ColumnWash({ wash, glow }: { wash: string; glow: string }) {
  return (
    <g>
      {COLS.map((cx) => (
        <g key={cx}>
          <rect
            x={cx - COL_W / 2}
            y={COL_TOP + 4}
            width={COL_W}
            height={COL_BOT - COL_TOP - 7}
            fill={`url(#${wash})`}
          />
          <GlowSpot cx={cx} cy={COL_BOT - 8} r={13} glow={glow} />
          <rect
            x={cx - 1.8}
            y={COL_BOT - 0.4}
            width="3.6"
            height="1.6"
            rx="0.4"
            fill={MIDNIGHT_DARK}
          />
          <rect x={cx - 1.2} y={COL_BOT - 0.8} width="2.4" height="0.8" fill={GLOW_SOFT} />
        </g>
      ))}
      <rect x={PX0} y={COL_TOP} width={PX1 - PX0} height="4" fill={GLOW} opacity="0.18" />
    </g>
  );
}

/** A museum docent in a teal suit and gold name badge, holding a pointer, ground (`x`, `y`). */
function Docent({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0.4" rx="4" ry="1.2" fill={SHADOW} />
      <path d="M-1.4 0v-5M1.4 0v-5" stroke={MIDNIGHT_DARK} strokeWidth="1.2" />
      <path d="M-3 -4.6h6l-0.8 -5h-4.4z" fill={DEEP_TEAL_DARK} />
      <path d="M-2.6 -9.4h5.2l0.4 -5.6h-6z" fill={DEEP_TEAL} />
      <rect x="0.6" y="-13.6" width="1.6" height="0.9" fill={DECO_GOLD} />
      <path
        d="M2.6 -14l2.2 3.6 2.4 -1.6"
        stroke={DEEP_TEAL}
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M7.2 -10l4 -6.4" stroke={BROWN} strokeWidth="0.5" />
      <path d="M-2.6 -14l-1 5" stroke={DEEP_TEAL} strokeWidth="1.1" strokeLinecap="round" />
      <rect x="-4.4" y="-10" width="2.4" height="3" fill={CITY_CREAM} />
      <circle cx="0" cy="-17" r="1.9" fill="#e2b48e" />
      <path d="M-2 -17.6q0 -3 2 -3q2.4 0 2 3q-1 -1.4 -4 0z" fill="#5a3a26" />
    </g>
  );
}

/** A visitor in a fedora and his daughter with a red balloon, ground (`x`, `y`). */
function Visitors({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="3" cy="0.4" rx="8" ry="1.3" fill={SHADOW} />
      <path d="M-1.4 0v-6.4M1.4 0v-6.4" stroke="#3b3a44" strokeWidth="1.4" />
      <path d="M-2.8 -6h5.6l0.4 -8h-6.4z" fill="#8a6a4a" />
      <path d="M0 -14v8" stroke="#6e523a" strokeWidth="0.4" />
      <path d="M2.8 -13l2.4 4.6" stroke="#8a6a4a" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="0" cy="-16" r="1.9" fill="#e2b48e" />
      <path
        d="M-2.8 -17.2h5.6M-1.8 -17.2v-1.8h3.6v1.8"
        stroke="#4a3b30"
        strokeWidth="1"
        fill="#4a3b30"
      />
      <path d="M6 0v-3.6M7.6 0v-3.6" stroke="#f3ecdd" strokeWidth="0.9" />
      <path d="M5 -3.4h3.6l-0.4 -4.6h-2.8z" fill={DEEP_TEAL_LIGHT} />
      <path d="M5.6 -8l-0.6 -0.6" stroke={DEEP_TEAL_LIGHT} strokeWidth="0.9" />
      <circle cx="6.8" cy="-9.4" r="1.4" fill="#e2b48e" />
      <path d="M5.4 -10q1.4 -1.6 2.8 0" stroke="#c9953f" strokeWidth="0.8" fill="none" />
      <path d="M8.4 -7.4q2 -6 1 -12" stroke={GRAY} strokeWidth="0.3" fill="none" />
      <ellipse cx="9.4" cy="-21.6" rx="2.2" ry="2.6" fill={MARQUEE_RED} />
      <path
        d="M8.6 -22.8q0.4 -0.8 1 -1"
        stroke="white"
        strokeWidth="0.5"
        opacity="0.6"
        fill="none"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SidewalkWeeds x={108} y={STEPS[1]} s={0.6} />
      <SidewalkWeeds x={204} y={STEPS[2]} s={0.6} flip />
      <SidewalkWeeds x={128} y={STEPS[3]} s={0.55} />
      <SidewalkWeeds x={166} y={STEPS[0]} s={0.5} flip />
      <SidewalkWeeds x={88} y={GROUND} s={0.8} />
      <SidewalkWeeds x={242} y={GROUND} s={0.8} flip />
      <SidewalkWeeds x={46} y={GROUND} s={0.7} />
      <CityLitter x={178} y={STEPS[3] + 4} s={0.6} />
      <CityLitter x={232} y={246} s={0.8} flip />
      <path d="M140 216l4 -1 1 2.4 -4 0.6z" fill="#e8e2d4" opacity="0.9" />
      <g transform="translate(196 249) rotate(24)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="9"
          fontWeight="800"
          fill="#9a8a62"
          fontFamily={SERIF}
        >
          S
        </text>
      </g>
      <PerchedGull x={166} y={ATTIC[1]![1]} s={0.9} flip />
      <PerchedGull x={WX0 + 4} y={WING_TOP - 14} s={0.85} />
      <PerchedGull x={COLS[1] + 1} y={COL_TOP - 0.2} s={0.7} />
    </g>
  );
}

/**
 * Building 38, Pacific City's County Museum on the civic square: a monumental 1950s
 * stripped-classical Art Deco museum in cream city stone, with a central pavilion of six fluted
 * columns under stepped gold capitals, an entablature carrying the COUNTY MUSEUM frieze and a
 * dentiled cornice, a stepped attic with chevron relief and a carved sunburst, gallery wings of
 * tall leaded windows over teal spandrels and fluted pilasters, a rusticated plinth, grand stone
 * steps between urn-capped cheek walls and bronze doors under a grilled transom. Run-down, the
 * stone is soot-streaked, cracked and spalled, the columns chipped and one capital broken, the
 * treads broken and weedy, the gallery windows boarded or smashed, the doors boarded with a
 * CLOSED notice, a faded banner hangs in rags, the frieze has lost its U and S (the S lies on the
 * walk), the fountain is dry and stained, the palms are dry and the gulls have moved in; restored,
 * the galleries glow on their paintings, statues stand lit in the exhibit halls, the fountain
 * plays, crimson and teal banners hang between the columns, warm uplights wash every column, the
 * frieze shines warm gold, flags fly and a docent welcomes visitors at the steps.
 */
export function CountyMuseum({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);
  const wash = `${glow}-wash`;
  const galleries = [...GALLERY, ...GALLERY.map((x) => mirror(x, GW))];

  return (
    <CityBuildingSvg name="County Museum" ids={ids} svg={svg}>
      <defs>
        <linearGradient id={wash} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.85" />
          <stop offset="0.55" stopColor={GLOW} stopOpacity="0.35" />
          <stop offset="1" stopColor={GLOW_DEEP} stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <g>
        <Shell p={WORN} worn />
        <GhostLetters
          x={FRIEZE_TEXT.x}
          y={FRIEZE_TEXT.y}
          text="COUNTY MUSEUM"
          size={FRIEZE_TEXT.size}
          spacing={FRIEZE_TEXT.spacing}
          fill={WORN.goldDark}
          ghosts={FRIEZE_TEXT.ghosts}
          font={SERIF}
        />
        <Ruin />
      </g>
      <g {...until(5)}>
        <TornBanner x={BAYS[2] + BW / 2} />
        <Poles worn />
        <PennantFlag x={POLES[1] + 0.4} y={POLE_TOP + 1} w={10} h={5} color={MARQUEE_RED} worn />
        <DecoStreetlight x={34} y={252} s={0.9} worn />
        <DecoStreetlight x={286} y={252} s={0.9} worn />
        <CityBench x={262} y={250} s={0.9} worn />
        <DecoPlanter x={CHEEK.x + CHEEK.w / 2} y={CHEEK.top - 2} s={0.75} dry />
        <DecoPlanter x={mirror(CHEEK.x, CHEEK.w) + CHEEK.w / 2} y={CHEEK.top - 2} s={0.75} dry />
      </g>
      <g {...until(1)}>
        {galleries.map((x, i) =>
          i === 0 || i === 3 ? (
            <Boards key={x} x={x} y={GALLERY_TOP + 8} w={GW} h={34} />
          ) : (
            <CrackedPane key={x} x={x} y={GALLERY_TOP + 14} w={GW} h={22} />
          ),
        )}
      </g>
      <g {...until(2)}>
        {BAYS.map((bx) => (
          <Boards key={bx} x={bx + 1} y={BAY_TOP + 16} w={BW - 2} h={38} />
        ))}
        <BoardedDoors />
      </g>
      <g {...until(3)}>
        <CrackedPane x={WASH.x} y={WASH.y} w={WASH.w} h={WASH.h} />
      </g>
      <g {...until(4)}>
        <DecoFountain x={FOUNTAIN.x} y={FOUNTAIN.y} s={FOUNTAIN.s} dry />
      </g>

      <g {...overlay(5)}>
        <Shell p={FRESH} />
        <GhostLetters
          x={FRIEZE_TEXT.x}
          y={FRIEZE_TEXT.y}
          text="COUNTY MUSEUM"
          size={FRIEZE_TEXT.size}
          spacing={FRIEZE_TEXT.spacing}
          fill={DECO_GOLD_DARK}
          font={SERIF}
        />
        <Poles />
        <DecoStreetlight x={34} y={252} s={0.9} />
        <DecoStreetlight x={286} y={252} s={0.9} />
        <CityBench x={262} y={250} s={0.9} />
        <DecoPlanter x={CHEEK.x + CHEEK.w / 2} y={CHEEK.top - 2} s={0.75} />
        <DecoPlanter x={mirror(CHEEK.x, CHEEK.w) + CHEEK.w / 2} y={CHEEK.top - 2} s={0.75} />
      </g>
      <g {...overlay(1)}>
        <GalleryLights glow={glow} />
      </g>
      <g {...overlay(2)}>
        <ExhibitLights glow={glow} />
      </g>
      <g {...overlay(3)}>
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill="#e3f1f2" />
        <path
          d={`M${WASH.x} ${WASH.y + 5.4}h${WASH.w}M${WASH.x} ${WASH.y + 7.2}h${WASH.w}`}
          stroke={PACIFIC_SHALLOW}
          strokeWidth="1"
        />
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill={GLOW_SOFT} opacity="0.5" />
        <circle
          cx={WASH.x + 2.6}
          cy={WASH.y + 2.6}
          r="1.4"
          fill="none"
          stroke={DEEP_TEAL_LIGHT}
          strokeWidth="0.6"
        />
        <path
          d={`M${WASH.x + WASH.w / 2} ${WASH.y}v${WASH.h}`}
          stroke={MIDNIGHT_DARK}
          strokeWidth="0.5"
        />
        <GlowSpot cx={WASH.x + WASH.w / 2} cy={WASH.y + WASH.h / 2} r={10} glow={glow} />
        <WaterPipe d={`M258 ${GROUND}V220.5H${WASH.x - 1.4}`} valve={[258, 227]} />
      </g>
      <g {...overlay(4)}>
        <WaterPipe d={`M46 ${GROUND}V244H${FOUNTAIN.x - 12}`} valve={[46, 238]} />
        <DecoFountain x={FOUNTAIN.x} y={FOUNTAIN.y} s={FOUNTAIN.s} lit glow={glow} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={94} y={132} dir={-1} s={0.42} />
        <SpeakerHorn x={226} y={132} s={0.42} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={86} y={132} dir={-1} s={0.36} />
        <SoundWaves x={234} y={132} s={0.36} />
      </g>
      <g {...overlay(6)}>
        <path d={`M92 ${PLINTH}V196`} stroke={DEEP_TEAL_DARK} strokeWidth="0.8" opacity="0.7" />
        <Intercom x={92} y={190} s={0.6} />
        <GlowSpot cx={93.2} cy={191.2} r={4} glow={glow} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={160} y={ARCHITRAVE + 1.2} r={1.8} />
        <path d={`M228 ${PLINTH}V198`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={228} y={194} />
      </g>

      <PalmTree x={16} y={240} s={1.08} height={1.28} wear={palmWear} lean={-4} />
      <PalmTree x={304} y={240} s={1.02} height={1.22} wear={palmWear} lean={4} flip />
      <WornYard clutter={ids.clutter()} />

      <g {...overlay(8)}>
        <path d={`M228 ${180}v-4`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={228} y={176} s={0.34} />
        <Banners />
        <ColumnWash wash={wash} glow={glow} />
        <LitFrieze neon={neon} glow={glow} />
        {POLES.map((fx, i) => (
          <PennantFlag
            key={fx}
            x={fx + 0.4}
            y={POLE_TOP + 1}
            w={12}
            h={6}
            color={i ? DEEP_TEAL : MARQUEE_RED}
          />
        ))}
        <DecoStreetlight x={34} y={252} s={0.9} lit glow={glow} />
        <DecoStreetlight x={286} y={252} s={0.9} lit glow={glow} />
        <Seagull x={78} y={70} s={1.1} flap={0.4} />
        <Seagull x={246} y={56} s={0.9} flap={0.8} />
        <Docent x={104} y={251} />
        <Visitors x={208} y={251} />
        <path
          d={`M${DOOR.x} ${COL_BOT + 1}h${DOOR.w}`}
          stroke={GLOW}
          strokeWidth="2"
          opacity="0.45"
        />
        <path
          d={`M${stepX(3) + 10} ${GROUND + 1}h${stepW(3) - 20}`}
          stroke={GLOW}
          strokeWidth="2"
          opacity="0.3"
        />
      </g>
    </CityBuildingSvg>
  );
}
