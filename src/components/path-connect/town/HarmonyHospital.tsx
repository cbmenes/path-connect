import { missionParapet } from "./harmony-shapes";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { CrackedPane } from "./cedar-hollow-kit";
import {
  CITRUS,
  CITRUS_LIGHT,
  CIVIC_LAWN,
  CIVIC_LAWN_DARK,
  MISSION_STUCCO,
  MISSION_STUCCO_DEEP,
  MISSION_STUCCO_SHADE,
  PALM,
  PALM_DARK,
  TILE_RED,
  TILE_RED_DARK,
  TILE_RED_LIGHT,
} from "./harmony";
import {
  DryWeeds,
  HarmonyBuildingSvg,
  NEON_CROSS,
  Oleander,
  PalmTree,
  SANS,
  SERIF,
  StuccoCracks,
  TileRoof,
} from "./harmony-kit";
import {
  BRASS,
  CHROME,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  TIRE,
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  Intercom,
  Pendant,
  PullStation,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";
import { Tumbleweed } from "./sagebrush-flats-kit";

const FRESH = {
  stucco: MISSION_STUCCO,
  shade: MISSION_STUCCO_SHADE,
  deep: MISSION_STUCCO_DEEP,
  trim: TILE_RED_DARK,
  letter: TILE_RED_DARK,
  door: "#7a4e32",
  doorDark: "#5e3a24",
  iron: "#2f3336",
  frame: "#6b4a34",
  glass: "#cfe0e6",
  awning: CITRUS,
  awningLight: CREAM_LIGHT,
  hedge: PALM,
  hedgeDark: PALM_DARK,
  lawn: CIVIC_LAWN,
  lawnDark: CIVIC_LAWN_DARK,
  walk: "#e9dcc4",
  walkLine: "#d4c4a6",
};
type Paint = typeof FRESH;
const WORN = { ...wornPaint(FRESH), lawn: "#bfae86", lawnDark: "#a8966e", glass: "#8f968f" };

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";
const PLANK = "#a99c86";
const LAMPLIGHT = "#f6dfaa";
const CURTAIN = "#cfe0c8";
const SHEET = "#f7f4ec";
const CROSS_RED = "#c9392d";

const GROUND = 234;
const WING_EAVE = 128;
const STRING = 176;
const WINGS = [
  { x: 28, w: 98 },
  { x: 194, w: 98 },
] as const;
const CENTER = { x: 122, w: 76, top: 98 };
const CX = 160;
/** Ward windows (x), lower arched from `LOW_TOP` and upper square from `UP_TOP`, `WIN_W` wide. */
const LEFT_WARDS = [34, 56, 78, 100] as const;
const RIGHT_WARDS = [204, 226, 248] as const;
const UPPER_WARDS = [...LEFT_WARDS, ...RIGHT_WARDS, 270] as const;
const LOWER_WARDS = [...LEFT_WARDS, ...RIGHT_WARDS] as const;
const WIN_W = 16;
const LOW_TOP = 192;
const LOW_SILL = 220;
const UP_TOP = 142;
const UP_SILL = 166;
/** Third-floor arched windows of the center block (x), 12 wide. */
const TOP_WINS = [135, 154, 173] as const;
const TOP_TOP = 118;
const TOP_SILL = 140;
const SIDE_WINS = [127, 181] as const;
const CROSS = { x: 144, y: 148, s: 32 };
const DOOR = { x: 147, w: 26, spring: 208 };
const NURSE = { x: 127, y: 200, w: 12, h: 20 };
const EMERGENCY = { x: 268, w: 20, spring: 214 };
const CUPOLA = { x: 146, w: 28, top: 54, base: 86 };
const LANTERN_ARCHES = [149.4, 157, 164.6] as const;

const archWin = (x: number, w: number, top: number, sill: number) =>
  `M${x} ${sill}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${sill}Z`;
const crossPath = (x: number, y: number, s: number) => {
  const a = r2(s * 0.34);
  const b = r2(s * 0.12);
  return `M${r2(x + a)} ${r2(y + b)}h${r2(s - 2 * a)}v${r2(a - b)}h${r2(a - b)}v${r2(s - 2 * a)}h-${r2(a - b)}v${r2(a - b)}h-${r2(s - 2 * a)}v-${r2(a - b)}h-${r2(a - b)}v-${r2(s - 2 * a)}h${r2(a - b)}z`;
};

/* ---------------------------------------------------------------------------------------------
 * Wings, center block and cupola
 * -------------------------------------------------------------------------------------------*/

/** One two-story ward wing under its red-tile hip roof, with striped canvas window awnings. */
function Wing({ side, p, worn }: { side: 0 | 1; p: Paint; worn?: boolean }) {
  const { x, w } = WINGS[side]!;
  const uppers = side === 0 ? LEFT_WARDS : ([...RIGHT_WARDS, 270] as const);
  const lowers = side === 0 ? LEFT_WARDS : RIGHT_WARDS;
  return (
    <g>
      <TileRoof
        x1={x - 6}
        x2={x + w + 6}
        y={WING_EAVE + 2}
        h={17}
        inset={side === 0 ? 16 : 10}
        wear={worn ? 1 : 0}
        broken={worn}
      />
      <rect x={x} y={WING_EAVE} width={w} height={GROUND - WING_EAVE} fill={p.stucco} />
      <rect x={x} y={WING_EAVE} width={w} height="4" fill={p.shade} />
      {side === 0 ? (
        <rect x={x} y={WING_EAVE} width="4" height={GROUND - WING_EAVE} fill={p.shade} />
      ) : (
        <rect
          x={x + w - 4}
          y={WING_EAVE}
          width="4"
          height={GROUND - WING_EAVE}
          fill={p.deep}
          opacity="0.4"
        />
      )}
      <rect x={x - 2} y={STRING} width={w + 4} height="3.4" fill={p.shade} />
      <path d={`M${x - 2} ${STRING + 3.4}h${w + 4}`} stroke={p.deep} strokeWidth="0.6" />
      <rect x={x} y={GROUND - 7} width={w} height="7" fill={p.deep} />
      <path d={`M${x} ${GROUND - 7}h${w}`} stroke={p.shade} strokeWidth="0.8" />
      {uppers.map((wx) => (
        <g key={wx}>
          <rect
            x={wx - 1.6}
            y={UP_TOP - 1.6}
            width={WIN_W + 3.2}
            height={UP_SILL - UP_TOP + 1.6}
            fill={p.deep}
          />
          <rect x={wx} y={UP_TOP} width={WIN_W} height={UP_SILL - UP_TOP} fill={p.glass} />
          <path
            d={`M${wx + WIN_W / 2} ${UP_TOP}V${UP_SILL}M${wx} ${UP_TOP + 11}h${WIN_W}`}
            stroke={p.frame}
            strokeWidth="0.9"
          />
          <rect x={wx - 2.4} y={UP_SILL} width={WIN_W + 4.8} height="2.2" fill={p.shade} />
          <path d={`M${wx - 3} ${UP_TOP - 5}h${WIN_W + 6}l2 6h-${WIN_W + 10}z`} fill={p.awning} />
          <path
            d={Array.from(
              { length: 5 },
              (_, k) => `M${r2(wx - 1.6 + k * 4.6)} ${UP_TOP - 5}l-0.6 6`,
            ).join("")}
            stroke={p.awningLight}
            strokeWidth="1.8"
            opacity={worn ? 0.45 : 0.9}
          />
          <path
            d={`M${wx - 5} ${UP_TOP + 1}${Array.from({ length: 6 }, () => "q1.75 1.6 3.5 0").join("")}`}
            stroke={p.awning}
            strokeWidth="1"
            fill="none"
          />
        </g>
      ))}
      {lowers.map((wx) => (
        <g key={wx}>
          <path d={archWin(wx - 2, WIN_W + 4, LOW_TOP - 2, LOW_SILL)} fill={p.deep} />
          <path d={archWin(wx, WIN_W, LOW_TOP, LOW_SILL)} fill={p.glass} />
          <path
            d={`M${wx + WIN_W / 2} ${LOW_TOP}V${LOW_SILL}M${wx} ${LOW_TOP + 13}h${WIN_W}`}
            stroke={p.frame}
            strokeWidth="1"
          />
          <rect x={wx - 3} y={LOW_SILL} width={WIN_W + 6} height="2.6" fill={p.shade} />
        </g>
      ))}
      {side === 1 && <EmergencyDoor p={p} worn={worn} />}
      {worn && (
        <g>
          <StuccoCracks x={x + 10} y={WING_EAVE + 8} s={1.1} />
          <StuccoCracks x={x + w - 22} y={STRING + 8} s={1} />
          <StuccoCracks x={x + w * 0.5} y={WING_EAVE + 30} s={0.8} />
          <path
            d={`M${x + 16} ${STRING - 8}h11v7h-11zM${x + w - 30} ${WING_EAVE + 6}h9v6h-9zM${x + 44} ${GROUND - 20}h7v10h-7z`}
            fill={p.deep}
            opacity="0.9"
          />
          <path
            d={`M${x + 18} ${STRING - 6}l3 2 3-1M${x + w - 28} ${WING_EAVE + 9}h4`}
            stroke={HOLE}
            strokeWidth="0.5"
            opacity="0.6"
          />
          <Grime
            streaks={`M${x + 6} ${WING_EAVE + 14}v${GROUND - WING_EAVE - 30}M${x + w * 0.5} ${STRING + 4}v40M${x + w - 8} ${WING_EAVE + 10}v80`}
            flecks={[[x + w * 0.3, WING_EAVE + 22]]}
          />
          {uppers.map((wx, i) =>
            i % 2 === side ? (
              <path
                key={wx}
                d={`M${wx + 2} ${UP_TOP - 0.6}l3 6 2 -3 3 8M${wx + 10} ${UP_TOP}l2 5`}
                stroke={p.awning}
                strokeWidth="1.6"
                fill="none"
              />
            ) : null,
          )}
          <CrackedPane x={uppers[1]!} y={UP_TOP} w={WIN_W} h={UP_SILL - UP_TOP} />
          <path
            d={`M${uppers[3]!} ${UP_TOP}h${WIN_W}v${UP_SILL - UP_TOP}h-${WIN_W}z`}
            fill="#4f4338"
            opacity="0.85"
          />
        </g>
      )}
    </g>
  );
}

/** The emergency entrance at the east end of the right wing, with its small enamel sign. */
function EmergencyDoor({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, spring } = EMERGENCY;
  return (
    <g>
      <path d={archWin(x - 2, w + 4, spring - 12, GROUND)} fill={p.deep} />
      <path d={archWin(x, w, spring - 10, GROUND)} fill={p.door} />
      <path d={`M${x + w / 2} ${spring}V${GROUND}`} stroke={p.doorDark} strokeWidth="0.9" />
      <rect x={x + 2.4} y={spring + 2} width="5.6" height="10" rx="0.6" fill={p.glass} />
      <rect x={x + w - 8} y={spring + 2} width="5.6" height="10" rx="0.6" fill={p.glass} />
      <g transform={worn ? `rotate(-7 ${x + w / 2} ${spring - 14})` : undefined}>
        <rect
          x={x - 3}
          y={spring - 20}
          width={w + 6}
          height="7"
          rx="1"
          fill={worn ? "#d9d0c0" : CREAM_LIGHT}
          stroke={p.trim}
          strokeWidth="0.6"
        />
        <text
          x={x + w / 2}
          y={spring - 15.1}
          textAnchor="middle"
          fontSize="3.7"
          fontWeight="800"
          letterSpacing="0.3"
          fill={worn ? GRAY : CROSS_RED}
          fontFamily={SANS}
        >
          {worn ? (
            <>
              EMER<tspan fillOpacity="0.2">G</tspan>ENCY
            </>
          ) : (
            "EMERGENCY"
          )}
        </text>
      </g>
    </g>
  );
}

/**
 * The raised center block: a curving mission parapet with a quatrefoil, the cast HOSPITAL board,
 * three arched third-floor windows, the red-cross panel and the arched entrance under a canopy.
 */
function Center({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, top } = CENTER;
  return (
    <g>
      <path d={missionParapet(CX, top, w + 4, 24)} fill={p.stucco} />
      <path d={missionParapet(CX, top, w + 4, 24)} stroke={p.shade} strokeWidth="1.6" fill="none" />
      <circle cx={CX} cy={top - 11} r="5.4" fill={p.shade} />
      <path
        d={`M${CX} ${top - 15.4}a2.2 2.2 0 0 1 2.2 2.2a2.2 2.2 0 0 1 0 4.4a2.2 2.2 0 0 1 -4.4 0a2.2 2.2 0 0 1 0 -4.4a2.2 2.2 0 0 1 2.2 -2.2z`}
        fill={worn ? "#5f5448" : "#9fb8c6"}
      />
      <rect x={x} y={top} width={w} height={GROUND - top} fill={p.stucco} />
      <rect x={x} y={top} width="4" height={GROUND - top} fill={p.shade} />
      <rect x={x + w - 3} y={top} width="3" height={GROUND - top} fill={p.deep} opacity="0.4" />
      <rect x={x - 2} y={top + 3} width={w + 4} height="13" fill={p.shade} />
      <rect x={x} y={top + 4.4} width={w} height="10.2" fill={p.stucco} />
      <text
        x={CX + 0.8}
        y={top + 12.6}
        textAnchor="middle"
        fontSize="8.6"
        fontWeight="800"
        letterSpacing="1.6"
        fill={p.letter}
        opacity={worn ? 0.7 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            HOSP<tspan fillOpacity="0.14">I</tspan>TAL
          </>
        ) : (
          "HOSPITAL"
        )}
      </text>
      {TOP_WINS.map((wx) => (
        <g key={wx}>
          <path d={archWin(wx - 1.6, 15.2, TOP_TOP - 1.6, TOP_SILL)} fill={p.deep} />
          <path d={archWin(wx, 12, TOP_TOP, TOP_SILL)} fill={p.glass} />
          <path d={`M${wx + 6} ${TOP_TOP + 4}V${TOP_SILL}`} stroke={p.frame} strokeWidth="0.8" />
          <rect x={wx - 2} y={TOP_SILL} width="16" height="2" fill={p.shade} />
        </g>
      ))}
      <rect x={x - 2} y={144} width={w + 4} height="3" fill={p.shade} />
      {SIDE_WINS.map((wx) => (
        <g key={wx}>
          <rect x={wx - 1.4} y={150 - 1.4} width="14.8" height="27.4" fill={p.deep} />
          <rect x={wx} y={150} width="12" height="26" fill={p.glass} />
          <path d={`M${wx + 6} 150V176M${wx} 161h12`} stroke={p.frame} strokeWidth="0.8" />
          <rect x={wx - 2} y={176} width="16" height="2" fill={p.shade} />
        </g>
      ))}
      <rect
        x={CROSS.x - 2.6}
        y={CROSS.y - 2.6}
        width={CROSS.s + 5.2}
        height={CROSS.s + 5.2}
        rx="2.4"
        fill={p.shade}
      />
      <rect
        x={CROSS.x}
        y={CROSS.y}
        width={CROSS.s}
        height={CROSS.s}
        rx="1.6"
        fill={worn ? "#d6cdbc" : CREAM_LIGHT}
      />
      <rect x={x - 2} y={STRING + 6} width={w + 4} height="3" fill={p.shade} />
      <rect
        x={NURSE.x - 1.4}
        y={NURSE.y - 1.4}
        width={NURSE.w + 2.8}
        height={NURSE.h + 1.4}
        fill={p.deep}
      />
      <rect x={NURSE.x} y={NURSE.y} width={NURSE.w} height={NURSE.h} fill={p.glass} />
      <path
        d={`M${NURSE.x + NURSE.w / 2} ${NURSE.y}v${NURSE.h}M${NURSE.x} ${NURSE.y + 9}h${NURSE.w}`}
        stroke={p.frame}
        strokeWidth="0.8"
      />
      <rect x={NURSE.x - 2} y={NURSE.y + NURSE.h} width={NURSE.w + 4} height="2" fill={p.shade} />
      <rect x={181 - 1.4} y={200 - 1.4} width="14.8" height="21.4" fill={p.deep} />
      <rect x={181} y={200} width="12" height="20" fill={p.glass} />
      <path d="M187 200v20M181 209h12" stroke={p.frame} strokeWidth="0.8" />
      <rect x={179} y={220} width="16" height="2" fill={p.shade} />

      <path d={archWin(DOOR.x - 4, DOOR.w + 8, DOOR.spring - 17, GROUND)} fill={p.deep} />
      <path d={archWin(DOOR.x, DOOR.w, DOOR.spring - 13, GROUND)} fill={p.door} />
      <path
        d={`M${DOOR.x} ${DOOR.spring}a${DOOR.w / 2} ${DOOR.w / 2} 0 0 1 ${DOOR.w} 0Z`}
        fill={p.glass}
      />
      <path
        d={`M${CX} ${DOOR.spring}v-13M${CX} ${DOOR.spring}l-9 -9M${CX} ${DOOR.spring}l9 -9`}
        stroke={p.frame}
        strokeWidth="0.8"
      />
      <path d={`M${DOOR.x} ${DOOR.spring}h${DOOR.w}`} stroke={p.frame} strokeWidth="1.4" />
      <path d={`M${CX} ${DOOR.spring}V${GROUND}`} stroke={p.doorDark} strokeWidth="1" />
      {[DOOR.x + 3, CX + 3].map((dx) => (
        <rect key={dx} x={dx} y={DOOR.spring + 4} width="7" height="14" rx="0.6" fill={p.glass} />
      ))}
      <circle cx={CX - 2.4} cy="222" r="0.9" fill={worn ? GRAY : BRASS} />
      <circle cx={CX + 2.4} cy="222" r="0.9" fill={worn ? GRAY : BRASS} />
      <path d={`M${CX - 30} 187h60l-3 5h-54z`} fill={p.trim} />
      <path d={`M${CX - 30} 187h60`} stroke={TILE_RED_LIGHT} strokeWidth="0.8" opacity="0.6" />
      <path
        d={`M${CX - 26} 192V${GROUND}M${CX + 26} 192V${GROUND}`}
        stroke={p.iron}
        strokeWidth="1.2"
      />
      <rect x={x} y={GROUND - 7} width={w} height="7" fill={p.deep} />
      {worn && (
        <g>
          <StuccoCracks x={x + 8} y={top + 22} s={0.9} />
          <StuccoCracks x={x + w - 12} y={top - 10} s={0.8} />
          <StuccoCracks x={CROSS.x + CROSS.s + 4} y={CROSS.y + 6} s={0.8} />
          <path d={`M${x + 50} ${top + 30}h9v6h-9zM${x + 6} 182h8v5h-8z`} fill={p.deep} />
          <CrackedPane x={TOP_WINS[0]} y={TOP_TOP + 6} w={12} h={TOP_SILL - TOP_TOP - 6} />
          <path d={archWin(TOP_WINS[2], 12, TOP_TOP, TOP_SILL)} fill="#4f4338" opacity="0.85" />
          <CrackedPane x={SIDE_WINS[1]} y={150} w={12} h={26} />
          <path d={`M${CX - 30} 192l12 4M${CX + 14} 192l10 5`} stroke={p.trim} strokeWidth="1.4" />
          <Grime streaks={`M${x + 6} ${top + 20}v90M${x + w - 8} ${top + 16}v60`} />
        </g>
      )}
    </g>
  );
}

/** The arcaded lantern cupola behind the parapet, under its tiled cap and copper finial. */
function Cupola({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, top, base } = CUPOLA;
  return (
    <g>
      <rect x={x} y={top} width={w} height={base - top} fill={p.stucco} />
      <rect x={x} y={top} width="3" height={base - top} fill={p.shade} />
      <rect x={x - 2} y={top + 20} width={w + 4} height="2.4" fill={p.shade} />
      {LANTERN_ARCHES.map((lx) => (
        <path key={lx} d={archWin(lx, 6, top + 4, top + 20)} fill={worn ? "#5f5448" : "#8fa7b4"} />
      ))}
      <TileRoof
        x1={x - 4}
        x2={x + w + 4}
        y={top + 1}
        h={15}
        inset={17}
        wear={worn ? 1 : 0}
        broken={worn}
        pitch={2.4}
      />
      <circle cx={CX} cy={top - 16} r="2" fill={worn ? GRAY : "#b98a4e"} />
      {worn ? (
        <path d={`M${CX} ${top - 18}l3 -6`} stroke={GRAY} strokeWidth="0.9" />
      ) : (
        <path d={`M${CX} ${top - 18}v-9`} stroke={p.iron} strokeWidth="0.9" />
      )}
      {worn && <StuccoCracks x={x + 18} y={top + 6} s={0.6} />}
    </g>
  );
}

/** The lawn strip, clipped hedges, the walk and the entry steps. */
function Grounds({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M8 234H312L316 238H4Z" fill={p.lawn} />
      <path d="M4 238H316L320 254H0Z" fill={p.walk} />
      <path d="M4 238H316" stroke={p.walkLine} strokeWidth="1.2" />
      <path
        d="M40 238l-2 16M92 238l-1 16M228 238l1 16M280 238l2 16"
        stroke={p.walkLine}
        strokeWidth="0.6"
      />
      {[
        [30, 120],
        [196, 266],
      ].map(([a, b]) => (
        <g key={a}>
          <rect
            x={a}
            y={GROUND - 9}
            width={b! - a!}
            height="8"
            rx="3.6"
            fill={worn ? "#a69a72" : p.hedgeDark}
          />
          <rect
            x={a! + 1}
            y={GROUND - 10}
            width={b! - a! - 2}
            height="5"
            rx="2.4"
            fill={worn ? "#b6aa80" : p.hedge}
          />
        </g>
      ))}
      {[0, 1, 2].map((k) => (
        <rect
          key={k}
          x={CX - 18 - k * 3}
          y={GROUND + k * 4}
          width={36 + k * 6}
          height="4"
          fill={k % 2 ? p.shade : p.stucco}
          transform={worn && k === 1 ? `rotate(2 ${CX} ${GROUND + 6})` : undefined}
        />
      ))}
      {worn && (
        <path
          d={`M${CX - 8} ${GROUND + 4}l6 3 4-1M${CX + 10} ${GROUND + 8}l-4 4M58 240l4 6 -2 5M214 242l-3 5 4 6`}
          stroke={HOLE}
          strokeWidth="0.7"
          fill="none"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Red cross, lit windows and the ambulance
 * -------------------------------------------------------------------------------------------*/

/** The red cross on its enamel panel: lit in red neon, or faded with a cracked tube. */
function RedCross({ lit, neon, glow }: { lit?: boolean; neon?: string; glow?: string }) {
  const d = crossPath(CROSS.x + 2, CROSS.y + 2, CROSS.s - 4);
  if (!lit) {
    return (
      <g>
        <path d={d} fill="#c9a39a" opacity="0.75" />
        <path d={d} fill="none" stroke={GRAY} strokeWidth="0.8" opacity="0.7" />
        <path
          d={`M${CROSS.x + 18} ${CROSS.y + 4}l-3 6 3 3-2 5`}
          stroke="#7d6a60"
          strokeWidth="0.7"
          fill="none"
        />
        <path
          d={`M${CROSS.x + 4} ${CROSS.y + 22}c4 2 8 2 12 6`}
          stroke={GRAY}
          strokeWidth="1.6"
          opacity="0.4"
          fill="none"
        />
      </g>
    );
  }
  return (
    <g>
      {glow && <GlowSpot cx={CX} cy={CROSS.y + CROSS.s / 2} r={34} glow={glow} />}
      <circle
        cx={CX}
        cy={CROSS.y + CROSS.s / 2}
        r="24"
        fill={NEON_CROSS.tube}
        opacity="0.16"
        filter={neon ? `url(#${neon})` : undefined}
      />
      <rect x={CROSS.x} y={CROSS.y} width={CROSS.s} height={CROSS.s} rx="1.6" fill="#fff6ee" />
      {neon && <path d={d} fill={NEON_CROSS.tube} filter={`url(#${neon})`} opacity="0.95" />}
      <path d={d} fill={NEON_CROSS.tube} />
      <path d={d} fill="none" stroke={NEON_CROSS.core} strokeWidth="1" />
      <path
        d={d}
        transform={`translate(${CX} ${CROSS.y + CROSS.s / 2}) scale(0.62) translate(-${CX} -${CROSS.y + CROSS.s / 2})`}
        fill="none"
        stroke={NEON_CROSS.core}
        strokeWidth="0.8"
        opacity="0.7"
      />
    </g>
  );
}

/** A lit lower ward window at `x`: an iron hospital bed, white sheets and a bedside vase. */
function WardWindow({ x, glow, kind }: { x: number; glow: string; kind: number }) {
  return (
    <g>
      <GlowSpot cx={x + WIN_W / 2} cy={LOW_TOP + 16} r={18} glow={glow} />
      <path d={archWin(x, WIN_W, LOW_TOP, LOW_SILL)} fill={LAMPLIGHT} />
      <path d={`M${x} ${LOW_SILL - 9}h${WIN_W}V${LOW_SILL}H${x}z`} fill="#e9cf98" />
      <path
        d={`M${x + 1.6} ${LOW_SILL - 2}v-9M${x + 1.6} ${LOW_SILL - 8}h11`}
        stroke="#8a9aa0"
        strokeWidth="0.8"
      />
      <rect x={x + 2.4} y={LOW_SILL - 8.6} width="11" height="3.4" rx="1" fill={SHEET} />
      <rect x={x + 2.4} y={LOW_SILL - 10} width="3.6" height="2" rx="0.8" fill="white" />
      {kind % 2 === 0 ? (
        <g>
          <rect x={x + 12} y={LOW_SILL - 12} width="1.6" height="3" fill="#a8c4cc" />
          <circle cx={x + 12.8} cy={LOW_SILL - 13} r="1.2" fill={CITRUS} />
        </g>
      ) : (
        <path
          d={`M${x + 11} ${LOW_SILL - 20}v8M${x + 9.6} ${LOW_SILL - 20}h3`}
          stroke="#8a9aa0"
          strokeWidth="0.6"
        />
      )}
      <path
        d={`M${x + WIN_W / 2} ${LOW_TOP}V${LOW_SILL}M${x} ${LOW_TOP + 13}h${WIN_W}`}
        stroke={FRESH.frame}
        strokeWidth="1"
      />
    </g>
  );
}

/** A lit upper ward window at `x`: a ceiling pendant and a pale green privacy curtain. */
function UpperWard({ x, glow }: { x: number; glow: string }) {
  return (
    <g>
      <GlowSpot cx={x + WIN_W / 2} cy={UP_TOP + 12} r={16} glow={glow} />
      <rect x={x} y={UP_TOP} width={WIN_W} height={UP_SILL - UP_TOP} fill="#f6e2b4" />
      <path d={`M${x + 10} ${UP_TOP + 4}v20q1.6-2 3-0.6v-19.4z`} fill={CURTAIN} opacity="0.95" />
      <path d={`M${x + 11.4} ${UP_TOP + 5}v18`} stroke="#b4c8ac" strokeWidth="0.5" />
      <rect x={x} y={UP_SILL - 5} width={WIN_W} height="5" fill="#dcbc8c" />
      <Pendant x={x + 5} y={UP_TOP} len={2.4} lit />
      <path
        d={`M${x + WIN_W / 2} ${UP_TOP}V${UP_SILL}M${x} ${UP_TOP + 11}h${WIN_W}`}
        stroke={FRESH.frame}
        strokeWidth="0.9"
      />
    </g>
  );
}

function Tire({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy="-5.4" r="5.6" fill={TIRE} />
      <circle cx={cx} cy="-5.4" r="3.6" fill="#f4f1ea" />
      <circle cx={cx} cy="-5.4" r="2.2" fill={CHROME} />
      <circle cx={cx} cy="-5.4" r="0.8" fill="#9a9a96" />
    </g>
  );
}

/**
 * A classic 1950s white ambulance, a long-wheelbase combination car with a tall roof, small rear
 * fins, a red waistline stripe, frosted rear windows with a red cross, AMBULANCE on the body and a
 * red beacon on the roof. Ground point (`x`, `y`), facing right, about 82 long at `s` 1.
 */
function Ambulance({ x, y, s = 1, glow }: { x: number; y: number; s?: number; glow?: string }) {
  const body = "#f6f4ef";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="42" ry="3" fill={SHADOW} />
      {glow && <circle cx="8" cy="-36" r="16" fill={`url(#${glow})`} />}
      <path d="M-41 -19.4l-1.6 -5.4 5 4.6z" fill={body} />
      <path
        d="M-41 -6.4V-15Q-41 -19 -37.4 -19.6L-36.4 -30.6Q-36 -33.4 -33 -33.4H12Q16.4 -33.4 19.4 -27.6L23.4 -19.2H33.4Q40 -18.4 41 -12.6V-6.4Z"
        fill={body}
      />
      <path d="M-36.4 -30.6Q-36 -33.4 -33 -33.4H12Q16.4 -33.4 18.2 -30.6Z" fill="#e7e3da" />
      <path d="M-33 -29.4h17v8.6h-17z" fill="#eef0ec" stroke="#c9c6be" strokeWidth="0.5" />
      <path d="M-26.4 -28.6h3.6v2.6h2.6v3.4h-2.6v-0.6h-3.6v0.6h-2.6v-3.4h2.6z" fill={CROSS_RED} />
      <path d="M-13.6 -29.4h12v8.6h-12z" fill="#bcd3dc" />
      <path d="M1 -29.4h10.6Q14.6 -29.4 16.6 -25.6L19 -20.8H1z" fill="#bcd3dc" />
      <path d="M4 -21.4l3.4 -6" stroke="white" strokeWidth="0.8" opacity="0.5" />
      <path d="M-41 -16.4H41" stroke={CROSS_RED} strokeWidth="2" />
      <path d="M-41 -14.6H41" stroke={CHROME} strokeWidth="0.6" opacity="0.9" />
      <path d="M-1 -20.8V-7M-14.4 -20.8V-7" stroke="#c9c6be" strokeWidth="0.6" />
      <path d="M26 -11.4c3-5 10-5 13 0" fill="#e2ded4" />
      <path d="M-34 -11.4c3-5 10-5 13 0" fill="#e2ded4" />
      <text
        x="-1.4"
        y="-9.4"
        textAnchor="middle"
        fontSize="4.4"
        fontWeight="800"
        letterSpacing="0.4"
        fill={CROSS_RED}
        fontFamily={SANS}
      >
        AMBULANCE
      </text>
      <Tire cx={-27.6} />
      <Tire cx={32.4} />
      <rect x="-43" y="-8.6" width="6" height="3" rx="1.4" fill={CHROME} />
      <rect x="37" y="-8.6" width="6.4" height="3" rx="1.4" fill={CHROME} />
      <circle cx="39.4" cy="-13.6" r="1.8" fill="#fff6d8" />
      <rect x="-41.6" y="-18.6" width="1.8" height="3" rx="0.6" fill="#c9503f" />
      <path d="M33 -19.2v-2h3" stroke={CHROME} strokeWidth="0.8" fill="none" />
      <rect x="4.6" y="-35.4" width="6.6" height="2.2" rx="0.8" fill={CHROME} />
      <path d="M5.2 -35.2a2.7 3 0 0 1 5.4 0z" fill={glow ? "#ff4a3a" : "#a33a30"} />
      {glow && <circle cx="7.9" cy="-36.2" r="1" fill="#ffd4cc" />}
      <path d="M-4 -33.4v-1.6h3.4v1.6" stroke={CHROME} strokeWidth="0.8" fill="none" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Yard
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <DryWeeds x={36} y={233} s={0.9} />
      <DryWeeds x={116} y={233} s={0.7} flip />
      <DryWeeds x={200} y={233} s={0.8} />
      <DryWeeds x={262} y={233} s={0.9} flip />
      <DryWeeds x={12} y={240} s={0.8} />
      <DryWeeds x={300} y={240} s={0.7} flip />
      <Tumbleweed x={86} y={250} s={0.8} />
      <Tumbleweed x={240} y={250} s={0.9} />
      <g transform="translate(206 252) rotate(-10)">
        <path d="M-12 -2h22" stroke="#8f8a80" strokeWidth="1.4" />
        <path d="M-10 -2v-6h12" stroke="#8f8a80" strokeWidth="1" fill="none" />
        <circle cx="-8" cy="0" r="2.2" fill="none" stroke="#7a756c" strokeWidth="0.8" />
        <circle cx="8" cy="0" r="2.2" fill="none" stroke="#7a756c" strokeWidth="0.8" />
      </g>
      <g transform="translate(112 252) rotate(-8)">
        <rect x="-8" y="-4" width="16" height="4" fill="#e4dccb" />
        <path d="M-6 -2.6h9M-6 -1.2h12" stroke="#a89e8c" strokeWidth="0.5" />
      </g>
      <g transform={`rotate(-4 ${CX} 216)`}>
        <rect x={CX - 13} y="210" width="26" height="10" rx="1" fill={CREAM_SHADE} />
        <text
          x={CX}
          y="217"
          textAnchor="middle"
          fontSize="4.6"
          fontWeight="800"
          letterSpacing="0.3"
          fill={TILE_RED_DARK}
          fontFamily={SANS}
        >
          CLOSED
        </text>
      </g>
      <path
        d={`M${DOOR.x - 1} 202l${DOOR.w + 2} 24M${DOOR.x - 1} 230l${DOOR.w + 2} -18`}
        stroke={PLANK}
        strokeWidth="3"
      />
      <path
        d={`M${EMERGENCY.x - 1} ${EMERGENCY.spring}l${EMERGENCY.w + 2} 16`}
        stroke={PLANK}
        strokeWidth="3"
      />
    </g>
  );
}

function FreshYard() {
  return (
    <g>
      <Oleander x={22} y={244} s={0.8} bloom />
      <Oleander x={124} y={240} s={0.6} bloom />
      <Oleander x={196} y={240} s={0.6} bloom />
      <Oleander x={300} y={244} s={0.7} bloom />
      {[-1, 1].map((d) => (
        <path
          key={d}
          d={`M${CX + d * 21} ${GROUND - 8}V${GROUND + 2}L${CX + d * 27} ${GROUND + 12}M${CX + d * 21} ${GROUND - 7}L${CX + d * 27} ${GROUND + 3}V${GROUND + 12}`}
          stroke={FRESH.iron}
          strokeWidth="0.9"
          fill="none"
        />
      ))}
      <g>
        <ellipse cx="88" cy="248.6" rx="7" ry="1.4" fill={SHADOW} />
        <path d="M82 248l-1 -6h14l-1 6z" fill={TILE_RED} />
        <rect x="80.6" y="241" width="14.8" height="2" rx="0.6" fill={TILE_RED_LIGHT} />
        <circle cx="86" cy="238" r="3" fill={PALM} />
        <circle cx="90.4" cy="237.4" r="3.2" fill={PALM_DARK} />
        <circle cx="87" cy="236.4" r="0.9" fill={CITRUS_LIGHT} />
      </g>
    </g>
  );
}

/**
 * Building 27: Harmony Hospital, the county hospital across Main Street from the square, a
 * 1950s mission-revival block in cream stucco: two long two-story ward wings under red-tile hip
 * roofs with striped canvas awnings, a raised three-story center block with a curving parapet,
 * quatrefoil and cast HOSPITAL lettering, an arcaded lantern cupola on the roof, the red-cross
 * panel over the arched entrance and its canopy, and an emergency door at the east end. Run-down,
 * the stucco is cracked and stained, tiles are missing, the awnings hang in shreds, the ward
 * windows are boarded or broken, the doors are boarded with a CLOSED card and the cross is
 * faded and cracked; restored, the red cross glows over the entrance, the wards are warm and a
 * white 1950s ambulance waits by the emergency door.
 */
export function HarmonyHospital({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);

  return (
    <HarmonyBuildingSvg name="Harmony Hospital" ids={ids} svg={svg}>
      <PalmTree x={38} y={232} s={1.02} height={1.5} wear={palmWear} lean={-5} />
      <PalmTree x={282} y={232} s={0.98} height={1.44} wear={palmWear} lean={5} flip />
      <g {...until(1)}>
        <Cupola p={WORN} worn />
      </g>
      <g {...layer(1)}>
        <Cupola p={FRESH} />
      </g>
      <Wing side={0} p={WORN} worn />
      <Wing side={1} p={WORN} worn />
      <g {...layer(3)}>
        <Wing side={0} p={FRESH} />
        <Wing side={1} p={FRESH} />
      </g>
      <Center p={WORN} worn />
      <g {...layer(5)}>
        <Center p={FRESH} />
      </g>
      <Grounds p={WORN} worn />
      <g {...layer(3)}>
        <Grounds p={FRESH} />
      </g>
      <g {...until(8)}>
        <RedCross />
      </g>
      <g {...until(2)}>
        {LOWER_WARDS.filter((_, i) => i % 2 === 0).map((x) => (
          <Boards key={x} x={x} y={LOW_TOP + 4} w={WIN_W} h={LOW_SILL - LOW_TOP - 4} />
        ))}
        <Boards x={NURSE.x} y={NURSE.y} w={NURSE.w} h={NURSE.h} />
      </g>

      <g {...overlay(1)}>
        {LANTERN_ARCHES.map((lx) => (
          <path key={lx} d={archWin(lx, 6, CUPOLA.top + 4, CUPOLA.top + 20)} fill={LAMPLIGHT} />
        ))}
        {LANTERN_ARCHES.map((lx) => (
          <circle key={lx} cx={lx + 3} cy={CUPOLA.top + 13} r="1.2" fill={GLOW_SOFT} />
        ))}
        <GlowSpot cx={CX} cy={CUPOLA.top + 12} r={22} glow={glow} />
      </g>
      <g {...overlay(2)}>
        {LOWER_WARDS.map((x, i) => (
          <WardWindow key={x} x={x} glow={glow} kind={i} />
        ))}
        {UPPER_WARDS.map((x) => (
          <UpperWard key={x} x={x} glow={glow} />
        ))}
        {TOP_WINS.map((wx) => (
          <g key={wx}>
            <path d={archWin(wx, 12, TOP_TOP, TOP_SILL)} fill="#f6e2b4" />
            <path
              d={`M${wx + 6} ${TOP_TOP + 4}V${TOP_SILL}`}
              stroke={FRESH.frame}
              strokeWidth="0.8"
            />
          </g>
        ))}
        {SIDE_WINS.map((wx) => (
          <g key={wx}>
            <rect x={wx} y={150} width="12" height="26" fill="#f6e2b4" />
            <path d={`M${wx + 6} 150V176M${wx} 161h12`} stroke={FRESH.frame} strokeWidth="0.8" />
          </g>
        ))}
        <path
          d={`M${DOOR.x} ${DOOR.spring}a${DOOR.w / 2} ${DOOR.w / 2} 0 0 1 ${DOOR.w} 0Z`}
          fill={GLOW_SOFT}
        />
        <path
          d={`M${CX} ${DOOR.spring}v-13M${CX} ${DOOR.spring}l-9 -9M${CX} ${DOOR.spring}l9 -9`}
          stroke={FRESH.frame}
          strokeWidth="0.8"
        />
        <GlowSpot cx={CX} cy={DOOR.spring - 4} r={14} glow={glow} />
      </g>
      <g {...overlay(3)}>
        {[LEFT_WARDS[1], RIGHT_WARDS[1]].map((x) => (
          <g key={x} transform={`translate(${x + 11} ${LOW_SILL - 10}) scale(0.5)`}>
            <Sink x={0} y={0} w={12} />
          </g>
        ))}
        <rect x="52" y="112" width="3" height="12" fill="#7d7a74" />
        <path d="M51 112h5l-0.6 -2h-3.8z" fill="#7d7a74" />
        <rect x="262" y="114" width="3" height="10" fill="#7d7a74" />
        <path d="M261 114h5l-0.6 -2h-3.8z" fill="#7d7a74" />
        <WaterPipe d="M30 234v-50h4" valve={[30, 214]} />
      </g>
      <g {...overlay(4)}>
        <rect x={NURSE.x} y={NURSE.y} width={NURSE.w} height={NURSE.h} fill="#f0dcae" />
        <GlowSpot cx={NURSE.x + NURSE.w / 2} cy={NURSE.y + 8} r={11} glow={glow} />
        <rect x={NURSE.x} y={NURSE.y + 13} width={NURSE.w} height="7" fill={WOOD} />
        <path d={`M${NURSE.x} ${NURSE.y + 13}h${NURSE.w}`} stroke={WOOD_DARK} strokeWidth="0.8" />
        <g transform={`translate(${NURSE.x + 7} ${NURSE.y + 13}) scale(0.55)`}>
          <Sink x={0} y={0} w={12} />
        </g>
        <rect x={NURSE.x + 1.4} y={NURSE.y + 3} width="3" height="5" rx="0.6" fill="#c9d8dc" />
        <path
          d={`M${NURSE.x + NURSE.w / 2} ${NURSE.y}v${NURSE.h}M${NURSE.x} ${NURSE.y + 9}h${NURSE.w}`}
          stroke={FRESH.frame}
          strokeWidth="0.8"
        />
        <WaterPipe d="M124 234v-12h3" valve={[124, 228]} />
      </g>
      <g {...overlay(5)}>
        <Intercom x={CX + 33} y={208} s={0.8} />
        <Intercom x={EMERGENCY.x - 5} y={218} s={0.62} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={CX + 38} y={206} s={0.42} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={CENTER.x + 3} y={CENTER.top + 22} dir={-1} s={0.5} />
        <SpeakerHorn x={CENTER.x + CENTER.w - 3} y={CENTER.top + 22} s={0.5} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={UPPER_WARDS[1] + WIN_W / 2} y={UP_TOP + 1.6} r={2.2} />
        <SmokeAlarm x={UPPER_WARDS[5] + WIN_W / 2} y={UP_TOP + 1.6} r={2.2} />
        <SmokeAlarm x={TOP_WINS[1] + 6} y={TOP_TOP + 7.4} r={1.8} />
        <path d={`M${CX - 33} ${GROUND}V214`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={CX - 33} y={210} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path d={`M120 ${WING_EAVE + 4}v12`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={117} y={148} s={0.4} />
        <RedCross lit neon={neon} glow={glow} />
        <path d={`M${CX - 28} 193h56`} stroke={GLOW} strokeWidth="2" opacity="0.45" />
        <GlowSpot
          cx={EMERGENCY.x + EMERGENCY.w / 2}
          cy={EMERGENCY.spring - 16}
          r={14}
          glow={glow}
        />
        <rect
          x={EMERGENCY.x - 3}
          y={EMERGENCY.spring - 20}
          width={EMERGENCY.w + 6}
          height="7"
          rx="1"
          fill="#fff6ee"
          stroke={TILE_RED_DARK}
          strokeWidth="0.6"
        />
        <text
          x={EMERGENCY.x + EMERGENCY.w / 2}
          y={EMERGENCY.spring - 15.1}
          textAnchor="middle"
          fontSize="3.7"
          fontWeight="800"
          letterSpacing="0.3"
          fill="#e2402f"
          fontFamily={SANS}
        >
          EMERGENCY
        </text>
        <FreshYard />
        <Ambulance x={226} y={253} s={0.7} glow={glow} />
        <path
          d={`M${EMERGENCY.x} ${GROUND + 2}h${EMERGENCY.w}`}
          stroke={GLOW_DEEP}
          strokeWidth="2"
          opacity="0.35"
        />
      </g>
    </HarmonyBuildingSvg>
  );
}
