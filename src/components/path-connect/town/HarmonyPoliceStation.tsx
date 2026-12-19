import { missionParapet } from "./harmony-shapes";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { CrackedPane } from "./cedar-hollow-kit";
import {
  MISSION_STUCCO,
  MISSION_STUCCO_DEEP,
  MISSION_STUCCO_SHADE,
  PALM,
  PALM_DARK,
  POLICE_BLUE,
  POLICE_BLUE_DARK,
  POLICE_BLUE_LIGHT,
  TILE_RED,
  TILE_RED_DARK,
  TILE_RED_LIGHT,
  CIVIC_LAWN,
  CIVIC_LAWN_DARK,
} from "./harmony";
import {
  DryWeeds,
  Flagpole,
  HarmonyBuildingSvg,
  Oleander,
  PalmTree,
  PatrolCruiser,
  SANS,
  SERIF,
  StuccoCracks,
  TileRoof,
} from "./harmony-kit";
import {
  BRASS,
  BROWN,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_SOFT,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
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

const GROUND = 232;
const EAVE = 124;
const STRING = 172;
const PAV = { x: 110, w: 70 };
const PAV_CX = PAV.x + PAV.w / 2;
const DOOR = { x: 132, w: 26, spring: 190 };
const LAMP = { x: 170, y: 172 };
/** Ground-floor office windows (x), arched heads, `WIN_W` wide from `WIN_TOP` to the sill. */
const LOWER = [54, 84, 188, 220] as const;
const WIN_W = 18;
const WIN_TOP = 188;
const WIN_SILL = 222;
/** Upper hallway windows (x), square-headed, from `UP_TOP` to `UP_SILL`. */
const UPPER = [56, 86, 190, 222] as const;
const UP_W = 14;
const UP_TOP = 136;
const UP_SILL = 160;
const ANNEX = { x: 10, w: 36, eave: 182 };
const GARAGE = { x: 246, w: 64, eave: 184 };
const BAY = { x: 256, w: 44, spring: 206 };
const WASH = { x: 16, y: 192, w: 9, h: 9 };
const CELL = { x: 28, y: 196, w: 12, h: 18 };
const MAST_X = 226;

/** An arched-head window opening from `top` to `sill`, `w` wide at `x`. */
const archWin = (x: number, w: number, top: number, sill: number) =>
  `M${x} ${sill}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${sill}Z`;

/* ---------------------------------------------------------------------------------------------
 * Station block
 * -------------------------------------------------------------------------------------------*/

/** The two-story stucco block: wings, string course, foundation band and the tile hip roof. */
function Block({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <TileRoof x1={38} x2={252} y={EAVE + 2} h={20} inset={28} wear={worn ? 1 : 0} broken={worn} />
      <rect x="44" y={EAVE} width="202" height={GROUND - EAVE} fill={p.stucco} />
      <rect x="44" y={EAVE} width="202" height="4" fill={p.shade} />
      <rect x="44" y={EAVE} width="5" height={GROUND - EAVE} fill={p.shade} opacity="0.7" />
      <rect x="241" y={EAVE} width="5" height={GROUND - EAVE} fill={p.deep} opacity="0.35" />
      <rect x="42" y={STRING} width="206" height="3.4" fill={p.shade} />
      <path d={`M42 ${STRING + 3.4}H248`} stroke={p.deep} strokeWidth="0.6" />
      <rect x="44" y={GROUND - 7} width="202" height="7" fill={p.deep} />
      <path d={`M44 ${GROUND - 7}H246`} stroke={p.shade} strokeWidth="0.8" />
      {[...LOWER].map((x) => (
        <g key={x}>
          <path d={archWin(x - 2, WIN_W + 4, WIN_TOP - 2, WIN_SILL)} fill={p.deep} />
          <path d={archWin(x, WIN_W, WIN_TOP, WIN_SILL)} fill={p.glass} />
          <path
            d={`M${x + WIN_W / 2} ${WIN_TOP}V${WIN_SILL}M${x} ${WIN_TOP + 16}h${WIN_W}`}
            stroke={p.frame}
            strokeWidth="1"
          />
          <rect x={x - 3} y={WIN_SILL} width={WIN_W + 6} height="2.6" fill={p.shade} />
          <path
            d={`M${x + 2} ${WIN_SILL - 0.4}V${WIN_TOP + 12}M${x + WIN_W - 2} ${WIN_SILL - 0.4}V${WIN_TOP + 12}M${x + 1} ${WIN_SILL - 6}h${WIN_W - 2}`}
            stroke={p.iron}
            strokeWidth="0.6"
            opacity="0.85"
          />
        </g>
      ))}
      {[...UPPER].map((x) => (
        <g key={x}>
          <rect
            x={x - 1.6}
            y={UP_TOP - 1.6}
            width={UP_W + 3.2}
            height={UP_SILL - UP_TOP + 1.6}
            fill={p.deep}
          />
          <rect x={x} y={UP_TOP} width={UP_W} height={UP_SILL - UP_TOP} fill={p.glass} />
          <path
            d={`M${x + UP_W / 2} ${UP_TOP}V${UP_SILL}M${x} ${UP_TOP + 10}h${UP_W}`}
            stroke={p.frame}
            strokeWidth="0.9"
          />
          <rect x={x - 2.4} y={UP_SILL} width={UP_W + 4.8} height="2.2" fill={p.shade} />
        </g>
      ))}
      {worn && (
        <g>
          <StuccoCracks x={60} y={128} s={1.1} />
          <StuccoCracks x={208} y={176} s={1} />
          <StuccoCracks x={236} y={130} s={0.9} />
          <path
            d="M70 176h12v7H70zM196 128h10v6h-10zM102 210h7v10h-7z"
            fill={p.deep}
            opacity="0.9"
          />
          <Grime
            streaks="M50 162v60M116 128v40M244 140v86M178 178v50"
            flecks={[
              [96, 166],
              [214, 168],
            ]}
          />
          <CrackedPane x={UPPER[1]} y={UP_TOP} w={UP_W} h={UP_SILL - UP_TOP} />
          <CrackedPane x={UPPER[3]} y={UP_TOP} w={UP_W} h={UP_SILL - UP_TOP} />
          <path
            d={`M${UPPER[2]} ${UP_TOP}h${UP_W}v${UP_SILL - UP_TOP}h-${UP_W}z`}
            fill="#4f4338"
            opacity="0.85"
          />
        </g>
      )}
    </g>
  );
}

/** The projecting entrance pavilion: mission parapet, badge medallion and the POLICE frieze. */
function Pavilion({ p, worn }: { p: Paint; worn?: boolean }) {
  const top = 100;
  return (
    <g>
      <path d={missionParapet(PAV_CX, top, PAV.w + 6, 32)} fill={p.stucco} />
      <path
        d={missionParapet(PAV_CX, top, PAV.w + 6, 32)}
        stroke={p.shade}
        strokeWidth="1.6"
        fill="none"
      />
      <rect x={PAV.x} y={top} width={PAV.w} height={GROUND - top} fill={p.stucco} />
      <rect x={PAV.x} y={top} width="4" height={GROUND - top} fill={p.shade} />
      <rect
        x={PAV.x + PAV.w - 3}
        y={top}
        width="3"
        height={GROUND - top}
        fill={p.deep}
        opacity="0.4"
      />
      <rect x={PAV.x - 2} y={top + 3} width={PAV.w + 4} height="15" fill={p.shade} />
      <rect x={PAV.x} y={top + 4.6} width={PAV.w} height="11.8" fill={p.stucco} />
      <text
        x={PAV_CX + 0.6}
        y={top + 14.4}
        textAnchor="middle"
        fontSize="10.4"
        fontWeight="800"
        letterSpacing="2.4"
        fill={p.letter}
        opacity={worn ? 0.7 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            POLI<tspan fillOpacity="0.14">C</tspan>E
          </>
        ) : (
          "POLICE"
        )}
      </text>
      <circle cx={PAV_CX} cy={top - 13} r="8.4" fill={p.shade} />
      <circle cx={PAV_CX} cy={top - 13} r="6.6" fill={worn ? DIM : POLICE_BLUE_DARK} />
      <path
        d={`M${PAV_CX} ${top - 18.4}l1.5 3.4 3.7 0.4-2.8 2.5 0.8 3.6-3.2-1.9-3.2 1.9 0.8-3.6-2.8-2.5 3.7-0.4z`}
        fill={worn ? GRAY_LIGHT : "#e8c46a"}
      />
      <rect x={PAV.x - 3} y={STRING} width={PAV.w + 6} height="3.4" fill={p.shade} />
      <rect x={PAV.x} y={GROUND - 7} width={PAV.w} height="7" fill={p.deep} />

      <rect x={PAV_CX - 10} y="126" width="20" height="34" fill={p.deep} />
      <path d={archWin(PAV_CX - 8, 16, 128, 160)} fill={p.glass} />
      <path d={`M${PAV_CX} 136V160M${PAV_CX - 8} 146h16`} stroke={p.frame} strokeWidth="0.9" />
      <rect x={PAV_CX - 14} y="160" width="28" height="2.6" fill={p.shade} />
      <path
        d={`M${PAV_CX - 13} 162.6v6h26v-6M${PAV_CX - 13} 166h26${Array.from({ length: 7 }, (_, i) => `M${r2(PAV_CX - 10 + i * 3.4)} 162.6v6`).join("")}`}
        stroke={p.iron}
        strokeWidth="0.8"
        fill="none"
      />

      <path d={archWin(DOOR.x - 4, DOOR.w + 8, DOOR.spring - 17, GROUND)} fill={p.deep} />
      <path d={archWin(DOOR.x, DOOR.w, DOOR.spring - 13, GROUND)} fill={p.door} />
      <path
        d={`M${DOOR.x} ${DOOR.spring}a${DOOR.w / 2} ${DOOR.w / 2} 0 0 1 ${DOOR.w} 0Z`}
        fill={p.glass}
      />
      <path
        d={`M${PAV_CX} ${DOOR.spring}v-13M${PAV_CX} ${DOOR.spring}l-9 -9M${PAV_CX} ${DOOR.spring}l9 -9`}
        stroke={p.frame}
        strokeWidth="0.8"
      />
      <path d={`M${DOOR.x} ${DOOR.spring}h${DOOR.w}`} stroke={p.frame} strokeWidth="1.4" />
      <path d={`M${PAV_CX} ${DOOR.spring}V${GROUND}`} stroke={p.doorDark} strokeWidth="1" />
      {[DOOR.x + 3, PAV_CX + 3].map((dx) => (
        <g key={dx}>
          <rect x={dx} y={DOOR.spring + 4} width="7" height="14" rx="0.6" fill={p.glass} />
          <rect
            x={dx}
            y={DOOR.spring + 22}
            width="7"
            height="16"
            rx="0.6"
            fill="none"
            stroke={p.doorDark}
            strokeWidth="0.7"
          />
        </g>
      ))}
      <circle cx={PAV_CX - 2.4} cy="214" r="0.9" fill={worn ? GRAY : BRASS} />
      <circle cx={PAV_CX + 2.4} cy="214" r="0.9" fill={worn ? GRAY : BRASS} />
      {worn && (
        <g>
          <StuccoCracks x={PAV.x + 8} y={top + 22} s={0.9} />
          <StuccoCracks x={PAV.x + PAV.w - 10} y={top - 10} s={0.8} />
          <path d={`M${PAV.x + 46} ${top + 30}h9v6h-9z`} fill={p.deep} />
          <CrackedPane x={PAV_CX - 8} y={136} w={16} h={24} />
          <path d={`M${PAV_CX + 4} 163l3 5M${PAV_CX - 8} 163v5`} stroke={DIM} strokeWidth="1.2" />
        </g>
      )}
    </g>
  );
}

/** The one-story holding-room annex on the west end, its washroom window and barred cell window. */
function Annex({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, eave } = ANNEX;
  return (
    <g>
      <rect x={x} y={eave} width={w} height={GROUND - eave} fill={p.stucco} />
      <rect x={x} y={eave} width="3" height={GROUND - eave} fill={p.shade} />
      <rect x={x} y={GROUND - 7} width={w} height="7" fill={p.deep} />
      <TileRoof
        x1={x - 4}
        x2={x + w + 2}
        y={eave + 2}
        h={12}
        inset={8}
        wear={worn ? 1 : 0}
        broken={worn}
      />
      <rect
        x={WASH.x - 1.4}
        y={WASH.y - 1.4}
        width={WASH.w + 2.8}
        height={WASH.h + 2.8}
        fill={p.deep}
      />
      <rect
        x={WASH.x}
        y={WASH.y}
        width={WASH.w}
        height={WASH.h}
        fill={worn ? p.glass : "#e4ecec"}
      />
      <path d={`M${WASH.x} ${WASH.y + WASH.h / 2}h${WASH.w}`} stroke={p.frame} strokeWidth="0.7" />
      <rect
        x={CELL.x - 1.4}
        y={CELL.y - 1.4}
        width={CELL.w + 2.8}
        height={CELL.h + 2.8}
        fill={p.deep}
      />
      <rect
        x={CELL.x}
        y={CELL.y}
        width={CELL.w}
        height={CELL.h}
        fill={worn ? "#5a5048" : "#6d6258"}
      />
      <path
        d={
          Array.from(
            { length: 4 },
            (_, i) => `M${r2(CELL.x + 2 + i * 2.7)} ${CELL.y}v${CELL.h}`,
          ).join("") + `M${CELL.x} ${CELL.y + 6}h${CELL.w}`
        }
        stroke={p.iron}
        strokeWidth="0.9"
      />
      {worn && (
        <g>
          <StuccoCracks x={x + 6} y={eave + 6} s={0.7} />
          <CrackedPane x={WASH.x} y={WASH.y} w={WASH.w} h={WASH.h} />
          <path
            d={`M${CELL.x + 4.7} ${CELL.y + 6}l3 ${CELL.h - 6}`}
            stroke={p.iron}
            strokeWidth="0.9"
          />
        </g>
      )}
    </g>
  );
}

/** The one-story patrol garage on the east end with its arched bay and PATROL board. */
function Garage({ p, worn, open }: { p: Paint; worn?: boolean; open?: boolean }) {
  const { x, w, eave } = GARAGE;
  return (
    <g>
      <rect x={x} y={eave} width={w} height={GROUND - eave} fill={p.stucco} />
      <rect x={x + w - 4} y={eave} width="4" height={GROUND - eave} fill={p.deep} opacity="0.35" />
      <TileRoof
        x1={x - 2}
        x2={x + w + 4}
        y={eave + 2}
        h={12}
        inset={10}
        wear={worn ? 1 : 0}
        broken={worn}
      />
      <rect x={x + 12} y={eave + 4} width={w - 24} height="8" rx="1" fill={p.shade} />
      <text
        x={x + w / 2}
        y={eave + 10.4}
        textAnchor="middle"
        fontSize="5.4"
        fontWeight="800"
        letterSpacing="1.4"
        fill={p.letter}
        opacity={worn ? 0.6 : 1}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            PAT<tspan fillOpacity="0.15">R</tspan>OL
          </>
        ) : (
          "PATROL"
        )}
      </text>
      <path d={archWin(BAY.x - 3, BAY.w + 6, BAY.spring - 25, GROUND)} fill={p.deep} />
      <path d={archWin(BAY.x, BAY.w, BAY.spring - 22, GROUND)} fill={open ? "#7a6a58" : p.door} />
      {open ? (
        <g>
          <path d={`M${BAY.x} ${GROUND - 26}h${BAY.w}`} stroke="#665646" strokeWidth="0.8" />
          <rect x={BAY.x + 6} y={GROUND - 22} width="8" height="12" fill="#8a7964" />
          <rect x={BAY.x + 30} y={GROUND - 20} width="8" height="10" fill="#8a7964" />
          <ellipse
            cx={BAY.x + BAY.w / 2}
            cy={GROUND - 4}
            rx="18"
            ry="6"
            fill={GLOW}
            opacity="0.25"
          />
        </g>
      ) : (
        <path
          d={Array.from(
            { length: 5 },
            (_, i) => `M${BAY.x + 2} ${BAY.spring + 2 + i * 6}h${BAY.w - 4}`,
          ).join("")}
          stroke={p.doorDark}
          strokeWidth="0.8"
          opacity="0.8"
        />
      )}
      <rect x={x} y={GROUND - 7} width={BAY.x - x - 3} height="7" fill={p.deep} />
      <rect
        x={BAY.x + BAY.w + 3}
        y={GROUND - 7}
        width={x + w - BAY.x - BAY.w - 3}
        height="7"
        fill={p.deep}
      />
      {worn && (
        <g>
          <path
            d={`M${BAY.x + 2} ${BAY.spring - 6}l${BAY.w - 4} 20M${BAY.x + 2} ${GROUND - 4}l${BAY.w - 4} -18`}
            stroke={PLANK}
            strokeWidth="3"
          />
          <StuccoCracks x={x + w - 12} y={eave + 16} s={0.8} />
          <path d={`M${x + 4} ${eave + 20}h7v9h-7z`} fill={p.deep} />
        </g>
      )}
    </g>
  );
}

/** Lawn beds with clipped hedges, the walk and the entry steps. */
function Grounds({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M6 232H314L318 238H2Z" fill={p.lawn} />
      <path d="M2 238H318L322 254H-2Z" fill={p.walk} />
      <path d="M2 238H318" stroke={p.walkLine} strokeWidth="1.2" />
      <path
        d="M40 238l-2 16M90 238l-1 16M200 238l1 16M250 238l2 16M296 238l3 16"
        stroke={p.walkLine}
        strokeWidth="0.6"
      />
      {[
        [48, 106],
        [184, 244],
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
          x={PAV_CX - 18 - k * 3}
          y={GROUND + k * 4}
          width={36 + k * 6}
          height="4"
          fill={k % 2 ? p.shade : p.stucco}
          transform={worn && k === 1 ? `rotate(2 ${PAV_CX} ${GROUND + 6})` : undefined}
        />
      ))}
      <path d={`M${PAV_CX - 24} ${GROUND + 12}h48`} stroke={p.deep} strokeWidth="0.8" />
      {worn && (
        <g>
          <path
            d={`M${PAV_CX - 8} ${GROUND + 4}l6 3 4-1M${PAV_CX + 10} ${GROUND + 8}l-4 4`}
            stroke={HOLE}
            strokeWidth="0.7"
            fill="none"
          />
          <path
            d="M60 240l4 6 -2 5M168 242l-3 5 4 6M262 240l5 4 1 8"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
        </g>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lamps, radio and alarms
 * -------------------------------------------------------------------------------------------*/

/**
 * The blue POLICE lantern on its wall bracket beside the door. Lit, the blue glass glows with
 * white POLICE lettering; dark, the glass is dusty with a cracked pane and a ghost letter.
 */
function PoliceLamp({
  lit,
  worn,
  neon,
  glow,
}: {
  lit?: boolean;
  worn?: boolean;
  neon?: string;
  glow?: string;
}) {
  const { x, y } = LAMP;
  const glass = lit ? POLICE_BLUE_LIGHT : worn ? "#7d8a96" : "#5a7ea8";
  return (
    <g transform={worn ? `rotate(9 ${x} ${y - 9})` : undefined}>
      {lit && (
        <>
          <circle
            cx={x}
            cy={y + 7}
            r="20"
            fill={POLICE_BLUE_LIGHT}
            opacity="0.5"
            filter={neon ? `url(#${neon})` : undefined}
          />
          {glow && <circle cx={x} cy={y + 7} r="14" fill={`url(#${glow})`} opacity="0.6" />}
        </>
      )}
      <path
        d={`M${PAV.x + PAV.w} ${y - 8}h${x - PAV.x - PAV.w}v3`}
        stroke={FRESH.iron}
        strokeWidth="1.4"
        fill="none"
      />
      <path d={`M${x - 5.6} ${y - 1}l2 -3.6h7.2l2 3.6z`} fill={FRESH.iron} />
      <circle cx={x} cy={y - 5.4} r="1.2" fill={FRESH.iron} />
      <path d={`M${x - 5.4} ${y - 1}h10.8l-0.8 13h-9.2z`} fill={glass} />
      {lit && <path d={`M${x - 4} ${y}h8l-0.6 10h-6.8z`} fill="#bfe0ff" opacity="0.7" />}
      <path d={`M${x} ${y - 1}v13`} stroke={FRESH.iron} strokeWidth="0.5" opacity="0.6" />
      <text
        x={x}
        y={y + 7.4}
        textAnchor="middle"
        fontSize="2.9"
        fontWeight="800"
        letterSpacing="0.1"
        fill={lit ? "white" : worn ? GRAY_LIGHT : "#e7eef6"}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            POL<tspan fillOpacity="0.2">I</tspan>CE
          </>
        ) : (
          "POLICE"
        )}
      </text>
      <path d={`M${x - 5} ${y + 12}h10l-1.4 2.6h-7.2z`} fill={FRESH.iron} />
      {worn && (
        <path
          d={`M${x - 3} ${y + 1}l3 4 -1 4M${x + 3} ${y + 2}l-2 3`}
          stroke="white"
          strokeWidth="0.5"
          fill="none"
          opacity="0.6"
        />
      )}
    </g>
  );
}

/** The dispatch radio mast on the roof: a guyed steel whip with a crossbar and insulators. */
function RadioMast({ worn }: { worn?: boolean }) {
  const x = MAST_X;
  if (worn) {
    return (
      <g>
        <path d={`M${x} 112V82l9 -10`} stroke={GRAY} strokeWidth="1.6" fill="none" />
        <path d={`M${x + 9} 72q5 6 2 16`} stroke={GRAY} strokeWidth="0.6" fill="none" />
        <path
          d={`M${x - 5} 92h10`}
          stroke={GRAY}
          strokeWidth="1"
          transform={`rotate(-14 ${x} 92)`}
        />
      </g>
    );
  }
  return (
    <g>
      <path
        d={`M${x - 16} 112L${x} 70L${x + 14} 112`}
        stroke="#6a6f72"
        strokeWidth="0.4"
        fill="none"
      />
      <path d={`M${x} 114V44`} stroke={FRESH.iron} strokeWidth="1.8" />
      <path d={`M${x} 44V30`} stroke={FRESH.iron} strokeWidth="0.8" />
      <path d={`M${x - 7} 60h14M${x - 5} 76h10`} stroke={FRESH.iron} strokeWidth="1" />
      {[-7, 7, -5, 5].map((dx, i) => (
        <circle key={i} cx={x + dx} cy={i < 2 ? 60 : 76} r="1" fill={CREAM_SHADE} />
      ))}
      <rect x={x - 3} y="106" width="6" height="6" fill={FRESH.iron} />
    </g>
  );
}

/** The warm office interior seen through a lit ground-floor window at `x`. */
function OfficeWindow({ x, kind, glow }: { x: number; kind: number; glow: string }) {
  return (
    <g>
      <GlowSpot cx={x + WIN_W / 2} cy={WIN_TOP + 18} r={20} glow={glow} />
      <path d={archWin(x, WIN_W, WIN_TOP, WIN_SILL)} fill="#f6dfaa" />
      <path
        d={`M${x} ${WIN_TOP + 6}h${WIN_W}M${x} ${WIN_TOP + 8}h${WIN_W}M${x} ${WIN_TOP + 10}h${WIN_W}`}
        stroke="#e3c088"
        strokeWidth="0.6"
      />
      {kind === 0 && (
        <g>
          <rect x={x + 2} y={WIN_SILL - 8} width="11" height="2" fill={WOOD_DARK} />
          <path
            d={`M${x + 4} ${WIN_SILL - 6}v6M${x + 11} ${WIN_SILL - 6}v6`}
            stroke={WOOD_DARK}
            strokeWidth="0.9"
          />
          <path
            d={`M${x + 11} ${WIN_SILL - 8}l1.4 -5h2.6`}
            stroke="#3f5a46"
            strokeWidth="0.7"
            fill="none"
          />
          <path d={`M${x + 13.4} ${WIN_SILL - 13}h3.4l-0.8 -1.8h-1.8z`} fill="#3f5a46" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <rect x={x + 10} y={WIN_SILL - 14} width="6" height="14" fill="#9a9a8e" />
          <path
            d={`M${x + 10} ${WIN_SILL - 9.4}h6M${x + 10} ${WIN_SILL - 4.8}h6`}
            stroke="#7d7d72"
            strokeWidth="0.6"
          />
          <rect
            x={x + 2}
            y={WIN_TOP + 13}
            width="6"
            height="7"
            fill={CREAM_LIGHT}
            stroke={BROWN}
            strokeWidth="0.3"
          />
        </g>
      )}
      {kind === 2 && (
        <g>
          <rect x={x + 1} y={WIN_SILL - 7} width="16" height="7" fill={WOOD} />
          <path d={`M${x + 1} ${WIN_SILL - 7}h16`} stroke={WOOD_DARK} strokeWidth="1" />
          <circle
            cx={x + 9}
            cy={WIN_TOP + 12}
            r="2.6"
            fill={CREAM_LIGHT}
            stroke={BROWN}
            strokeWidth="0.4"
          />
        </g>
      )}
      {kind === 3 && (
        <g>
          <rect
            x={x + 3}
            y={WIN_TOP + 11}
            width="12"
            height="8"
            fill="#d8c8a0"
            stroke={WOOD_DARK}
            strokeWidth="0.4"
          />
          <path
            d={`M${x + 5} ${WIN_TOP + 14}h4M${x + 10} ${WIN_TOP + 14}h3M${x + 5} ${WIN_TOP + 16.4}h7`}
            stroke={BROWN}
            strokeWidth="0.5"
          />
          <rect x={x + 2} y={WIN_SILL - 6} width="14" height="2" fill={WOOD_DARK} />
        </g>
      )}
      <path
        d={`M${x + WIN_W / 2} ${WIN_TOP}V${WIN_SILL}M${x} ${WIN_TOP + 16}h${WIN_W}`}
        stroke={FRESH.frame}
        strokeWidth="1"
      />
      <path
        d={`M${x + 2} ${WIN_SILL - 0.4}V${WIN_TOP + 12}M${x + WIN_W - 2} ${WIN_SILL - 0.4}V${WIN_TOP + 12}M${x + 1} ${WIN_SILL - 6}h${WIN_W - 2}`}
        stroke={FRESH.iron}
        strokeWidth="0.6"
        opacity="0.85"
      />
    </g>
  );
}

/** A lit upper hallway window at `x` with its ceiling pendant. */
function HallWindow({ x, glow }: { x: number; glow: string }) {
  return (
    <g>
      <GlowSpot cx={x + UP_W / 2} cy={UP_TOP + 12} r={16} glow={glow} />
      <rect x={x} y={UP_TOP} width={UP_W} height={UP_SILL - UP_TOP} fill="#f6e2b4" />
      <rect x={x} y={UP_SILL - 6} width={UP_W} height="6" fill="#d9b98a" />
      <Pendant x={x + UP_W / 2} y={UP_TOP} len={3} lit />
      <path
        d={`M${x + UP_W / 2} ${UP_TOP}V${UP_SILL}M${x} ${UP_TOP + 10}h${UP_W}`}
        stroke={FRESH.frame}
        strokeWidth="0.9"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Yard
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <DryWeeds x={52} y={233} s={0.9} />
      <DryWeeds x={100} y={233} s={0.7} flip />
      <DryWeeds x={192} y={233} s={0.8} />
      <DryWeeds x={238} y={233} s={0.9} flip />
      <DryWeeds x={14} y={238} s={0.8} />
      <DryWeeds x={306} y={238} s={0.7} flip />
      <Tumbleweed x={92} y={250} s={0.8} />
      <Tumbleweed x={286} y={248} s={0.9} />
      <g transform="translate(206 252) rotate(-14)">
        <rect x="-5" y="-9" width="10" height="9" rx="1" fill="#8f8a80" />
        <path d="M-5 -6h10M-5 -3h10" stroke="#7a756c" strokeWidth="0.6" />
      </g>
      <path d="M218 252c3-1 6 0 8 1" stroke="#cfc6b4" strokeWidth="2" strokeLinecap="round" />
      <g transform="translate(116 252) rotate(-8)">
        <rect x="-8" y="-4" width="16" height="4" fill="#e4dccb" />
        <path d="M-6 -2.6h9M-6 -1.2h12" stroke="#a89e8c" strokeWidth="0.5" />
      </g>
      <g transform="rotate(-4 150 206)">
        <rect x="138" y="200" width="24" height="10" rx="1" fill={CREAM_SHADE} />
        <text
          x="150"
          y="207"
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
        d={`M${DOOR.x - 1} 196l${DOOR.w + 2} 22M${DOOR.x - 1} 224l${DOOR.w + 2} -16`}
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
      <Oleander x={102} y={240} s={0.6} bloom />
      <Oleander x={188} y={240} s={0.6} bloom />
      <g>
        <ellipse cx="78" cy="240.6" rx="7" ry="1.4" fill={SHADOW} />
        <path d="M72 240l-1 -6h14l-1 6z" fill={TILE_RED} />
        <rect x="70.6" y="233" width="14.8" height="2" rx="0.6" fill={TILE_RED_LIGHT} />
        <circle cx="76" cy="230" r="3" fill={PALM} />
        <circle cx="80.4" cy="229.4" r="3.2" fill={PALM_DARK} />
        <circle cx="77" cy="228.4" r="0.9" fill="#e8923a" />
      </g>
      {[-1, 1].map((d) => (
        <path
          key={d}
          d={`M${PAV_CX + d * 21} ${GROUND - 8}V${GROUND + 2}L${PAV_CX + d * 27} ${GROUND + 12}M${PAV_CX + d * 21} ${GROUND - 7}L${PAV_CX + d * 27} ${GROUND + 3}V${GROUND + 12}`}
          stroke={FRESH.iron}
          strokeWidth="0.9"
          fill="none"
        />
      ))}
      <g>
        <ellipse cx="238" cy="252.6" rx="4" ry="1" fill={SHADOW} />
        <rect x="234.4" y="241" width="7.2" height="11" rx="1" fill={POLICE_BLUE} />
        <path d="M234.4 244h7.2" stroke={POLICE_BLUE_DARK} strokeWidth="0.8" />
        <path d="M235 241.4a3 3 0 0 1 6 0z" fill={POLICE_BLUE_DARK} />
        <rect x="236" y="246" width="4" height="1.2" fill={CREAM_LIGHT} />
      </g>
    </g>
  );
}

/**
 * Building 26, the first of Harmony: the police station on the courthouse square, a two-story
 * mission-revival stucco block under a red-tile hip roof with a projecting entrance pavilion
 * (curving parapet, star medallion and a cast POLICE frieze over an arched doorway and a wrought
 * iron balconet), a one-story holding-room annex to the west and the arched patrol garage to the
 * east, a dispatch radio mast on the roof and fan palms behind. Run-down, the stucco is cracked
 * and stained, tiles are missing, the windows are boarded or broken, the door is boarded with a
 * CLOSED card, the mast is snapped, the palms droop and the blue lamp hangs dark and cracked;
 * restored, the blue POLICE lamp glows by the door, the station windows are warm and a
 * black-and-white patrol cruiser waits outside the garage.
 */
export function HarmonyPoliceStation({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);

  return (
    <HarmonyBuildingSvg name="Harmony Police Station" ids={ids} svg={svg}>
      <PalmTree x={30} y={226} s={1.24} wear={palmWear} lean={-4} />
      <PalmTree x={292} y={228} s={1.12} height={1.06} wear={palmWear} lean={5} />
      <g {...until(5)}>
        <RadioMast worn />
        <Flagpole x={PAV_CX} y={70} h={30} worn />
      </g>
      <Block p={WORN} worn />
      <Annex p={WORN} worn />
      <Garage p={WORN} worn />
      <Pavilion p={WORN} worn />
      <Grounds p={WORN} worn />
      <g {...until(1)}>
        {[...LOWER].map((x) => (
          <Boards key={x} x={x} y={WIN_TOP + 4} w={WIN_W} h={WIN_SILL - WIN_TOP - 4} />
        ))}
      </g>
      <g {...until(8)}>
        <PoliceLamp worn />
      </g>

      <g {...overlay(5)}>
        <RadioMast />
        <Block p={FRESH} />
        <Annex p={FRESH} />
        <Garage p={FRESH} />
        <Pavilion p={FRESH} />
        <Grounds p={FRESH} />
        <Flagpole x={PAV_CX} y={70} h={30} />
      </g>
      <g {...overlay(1)}>
        {[...LOWER].map((x, i) => (
          <OfficeWindow key={x} x={x} kind={i} glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        {[...UPPER].map((x) => (
          <HallWindow key={x} x={x} glow={glow} />
        ))}
        <GlowSpot cx={PAV_CX} cy={146} r={16} glow={glow} />
        <path d={archWin(PAV_CX - 8, 16, 128, 160)} fill="#f6e2b4" />
        <path
          d={`M${PAV_CX} 136V160M${PAV_CX - 8} 146h16`}
          stroke={FRESH.frame}
          strokeWidth="0.9"
        />
        <path
          d={`M${DOOR.x} ${DOOR.spring}a${DOOR.w / 2} ${DOOR.w / 2} 0 0 1 ${DOOR.w} 0Z`}
          fill={GLOW_SOFT}
        />
        <path
          d={`M${PAV_CX} ${DOOR.spring}v-13M${PAV_CX} ${DOOR.spring}l-9 -9M${PAV_CX} ${DOOR.spring}l9 -9`}
          stroke={FRESH.frame}
          strokeWidth="0.8"
        />
        <GlowSpot cx={PAV_CX} cy={DOOR.spring - 4} r={14} glow={glow} />
      </g>
      <g {...overlay(3)}>
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill="#eef3ef" />
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill={GLOW_SOFT} opacity="0.6" />
        <path
          d={`M${WASH.x} ${WASH.y + WASH.h / 2}h${WASH.w}`}
          stroke={FRESH.frame}
          strokeWidth="0.7"
        />
        <GlowSpot cx={WASH.x + WASH.w / 2} cy={WASH.y + WASH.h / 2} r={9} glow={glow} />
        <rect x="18" y="166" width="3" height="16" fill="#7d7a74" />
        <path d="M17 166h5l-0.6 -2h-3.8z" fill="#7d7a74" />
        <WaterPipe d="M12 232v-26h4" valve={[12, 220]} />
      </g>
      <g {...overlay(4)}>
        <rect x={CELL.x} y={CELL.y} width={CELL.w} height={CELL.h} fill="#f0dcae" />
        <GlowSpot cx={CELL.x + CELL.w / 2} cy={CELL.y + 8} r={10} glow={glow} />
        <g transform={`translate(${CELL.x + 1.6} ${CELL.y + 12}) scale(0.62)`}>
          <Sink x={0} y={0} w={14} />
        </g>
        <path
          d={
            Array.from(
              { length: 4 },
              (_, i) => `M${r2(CELL.x + 2 + i * 2.7)} ${CELL.y}v${CELL.h}`,
            ).join("") + `M${CELL.x} ${CELL.y + 6}h${CELL.w}`
          }
          stroke={FRESH.iron}
          strokeWidth="0.9"
        />
        <WaterPipe d="M43 232v-14h-3" valve={[43, 226]} />
      </g>
      <g {...overlay(6)}>
        <Intercom x={120} y={204} s={0.8} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={115} y={202} dir={-1} s={0.42} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={MAST_X + 6} y={40} s={0.5} />
        <SoundWaves x={MAST_X - 6} y={40} dir={-1} s={0.5} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={UPPER[1] + UP_W / 2} y={UP_TOP + 1.6} r={2.2} />
        <SmokeAlarm x={UPPER[2] + UP_W / 2} y={UP_TOP + 1.6} r={2.2} />
        <path d="M244 232V196" stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={244} y={192} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path d={`M213 ${EAVE + 4}v14`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={213} y={146} s={0.4} />
        <Garage p={FRESH} open />
        <PoliceLamp lit neon={neon} glow={glow} />
        <FreshYard />
        <PatrolCruiser x={277} y={259} scale={0.8} flip lit glow={glow} />
        <path d={`M${BAY.x} ${GROUND + 2}h${BAY.w}`} stroke={GLOW} strokeWidth="2" opacity="0.35" />
        <circle cx={MAST_X} cy="30" r="1.4" fill="#ff6a50" />
        <circle cx={MAST_X} cy="30" r="4" fill="#ff6a50" opacity="0.3" />
      </g>
    </HarmonyBuildingSvg>
  );
}
