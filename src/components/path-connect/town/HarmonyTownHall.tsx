import { Bunting } from "./bluebird-lake-kit";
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
  Flagpole,
  HARMONY_FESTIVE,
  HarmonyBuildingSvg,
  NEON_CITRUS,
  Oleander,
  PalmTree,
  PeriodSedan,
  SANS,
  SERIF,
  StuccoCracks,
  TileRoof,
} from "./harmony-kit";
import { missionParapet } from "./harmony-shapes";
import {
  BRASS,
  BRASS_LIGHT,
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
  NeonWord,
  Pendant,
  PullStation,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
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
  loggia: "#b99d78",
  clock: "#f8f1df",
  hedge: PALM,
  hedgeDark: PALM_DARK,
  lawn: CIVIC_LAWN,
  lawnDark: CIVIC_LAWN_DARK,
  walk: "#e9dcc4",
  walkLine: "#d4c4a6",
};
type Paint = typeof FRESH;
const WORN = {
  ...wornPaint(FRESH),
  lawn: "#bfae86",
  lawnDark: "#a8966e",
  glass: "#8f968f",
  loggia: "#8a7c68",
  clock: "#cfc6b2",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const CONDUIT = "#b23a2e";
const PLANK = "#a99c86";
const LAMPLIGHT = "#f6dfaa";

const GROUND = 234;
const CX = 160;
const HALL = { x: 40, w: 240, eave: 134 };
/** The two end pavilions, with mission parapets cresting above the hall roof. */
const PAVILIONS = [
  { x: 20, w: 54 },
  { x: 246, w: 54 },
] as const;
const PAV_TOP = 122;
const CENTER = { x: 122, w: 76, top: 120 };
const TOWER = { x: 140, w: 40, top: 64 };
const BELFRY = { x: 145, w: 30, top: 38 };
const CLOCK = { cx: CX, cy: 88, r: 13 };
/** Arcade arches along the ground floor of the hall (x), `ARCH_W` wide, springing at `ARCH_SPRING`. */
const ARCADE = [77, 92, 107, 201, 216, 231] as const;
const ARCH_W = 12;
const ARCH_SPRING = 202;
/** Council-room windows on the upper floor of the hall (x), over each arch. */
const COUNCIL = ARCADE;
const UP_TOP = 148;
const UP_SILL = 172;
/** Pavilion windows: upper arched and lower arched, centered on each pavilion. */
const PAV_WIN_W = 20;
const PAV_UP = { top: 138, sill: 170 };
const PAV_LOW = { top: 190, sill: 222 };
const CHAMBER = { x: 148, w: 24, top: 128, sill: 166 };
const BAND = { y: 176, h: 13 };
const DOOR = { x: 146, w: 28, spring: 210 };
const WASH = { x: 290, y: 146, w: 6, h: 10 };

const archWin = (x: number, w: number, top: number, sill: number) =>
  `M${x} ${sill}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${sill}Z`;
const pavCx = (i: 0 | 1) => PAVILIONS[i]!.x + PAVILIONS[i]!.w / 2;

/* ---------------------------------------------------------------------------------------------
 * Clock tower, hall, pavilions and the entrance block
 * -------------------------------------------------------------------------------------------*/

/** The clock tower and its open belfry under a pyramidal tile cap, with a flag on the finial. */
function Tower({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, top } = TOWER;
  const b = BELFRY;
  return (
    <g>
      <rect x={x} y={top} width={w} height={CENTER.top - top + 4} fill={p.stucco} />
      <rect x={x} y={top} width="4" height={CENTER.top - top + 4} fill={p.shade} />
      <rect
        x={x + w - 3}
        y={top}
        width="3"
        height={CENTER.top - top + 4}
        fill={p.deep}
        opacity="0.4"
      />
      <rect x={x - 3} y={top - 3} width={w + 6} height="4" fill={p.shade} />
      <rect x={x - 2} y={108} width={w + 4} height="3" fill={p.shade} />
      {[x + 9, x + w - 15].map((lx) => (
        <path key={lx} d={archWin(lx, 6, 112, 120)} fill={p.deep} />
      ))}
      <rect x={b.x} y={b.top} width={b.w} height={top - b.top - 3} fill={p.stucco} />
      <rect x={b.x} y={b.top} width="3" height={top - b.top - 3} fill={p.shade} />
      <path
        d={archWin(b.x + 6, b.w - 12, b.top + 4, top - 5)}
        fill={worn ? "#4f4338" : "#6a5440"}
      />
      <path d={`M${b.x + 6} ${top - 9}h${b.w - 12}`} stroke={p.shade} strokeWidth="1.4" />
      {worn ? (
        <g transform={`rotate(14 ${CX} ${b.top + 10})`}>
          <path d={`M${CX} ${b.top + 6}v4`} stroke={GRAY} strokeWidth="0.8" />
          <path d={`M${CX - 4} ${b.top + 19}q0 -9 4 -9q4 0 4 9z`} fill="#7c6a54" />
        </g>
      ) : (
        <g>
          <path d={`M${CX} ${b.top + 6}v4`} stroke={p.iron} strokeWidth="0.8" />
          <path d={`M${CX - 4.4} ${b.top + 19}q0 -9.4 4.4 -9.4q4.4 0 4.4 9.4z`} fill={BRASS} />
          <path
            d={`M${CX - 2.6} ${b.top + 17}q0 -5 1.6 -6`}
            stroke={BRASS_LIGHT}
            strokeWidth="0.8"
            fill="none"
          />
        </g>
      )}
      <rect x={b.x - 2} y={b.top - 2} width={b.w + 4} height="3" fill={p.shade} />
      <TileRoof
        x1={b.x - 4}
        x2={b.x + b.w + 4}
        y={b.top}
        h={17}
        inset={17}
        wear={worn ? 1 : 0}
        broken={worn}
        pitch={2.4}
      />
      <circle cx={CX} cy={b.top - 18} r="1.8" fill={worn ? GRAY : BRASS} />
      {worn ? (
        <g>
          <path d={`M${CX} ${b.top - 19}l2 -14`} stroke={GRAY} strokeWidth="0.8" />
          <path d={`M${CX + 1.8} ${b.top - 31}q4 3 2 8l-1.4 -4z`} fill="#c9bfae" />
        </g>
      ) : (
        <path d={`M${CX} ${b.top - 19}V${b.top - 34}`} stroke={p.iron} strokeWidth="0.8" />
      )}
      <circle cx={CLOCK.cx} cy={CLOCK.cy} r={CLOCK.r + 2.6} fill={p.shade} />
      <circle cx={CLOCK.cx} cy={CLOCK.cy} r={CLOCK.r} fill={p.clock} />
      <circle
        cx={CLOCK.cx}
        cy={CLOCK.cy}
        r={CLOCK.r}
        fill="none"
        stroke={worn ? "#8a7c68" : BRASS}
        strokeWidth="1.2"
      />
      <ClockFace worn={worn} />
      {worn && (
        <g>
          <path
            d={`M${CX + 4} ${CLOCK.cy - 12}l-3 7 4 3 -4 9`}
            stroke="#6d5f4e"
            strokeWidth="0.6"
            fill="none"
          />
          <path d={`M${CX - 12} ${CLOCK.cy + 2}l6 -1`} stroke="#6d5f4e" strokeWidth="0.5" />
          <StuccoCracks x={x + 6} y={top + 30} s={0.7} />
          <Grime streaks={`M${x + 8} ${CLOCK.cy + 14}v18M${x + w - 9} ${top + 4}v30`} />
        </g>
      )}
    </g>
  );
}

/** The twelve ticks and the hands; worn, the hands are stopped at twenty past seven. */
function ClockFace({ worn, lit }: { worn?: boolean; lit?: boolean }) {
  const tick = lit ? "#6b4a34" : worn ? "#8a7c68" : "#5c3a24";
  const hands = worn
    ? `M${CX} ${CLOCK.cy}l-4.6 5.4M${CX} ${CLOCK.cy}l7.4 4`
    : `M${CX} ${CLOCK.cy}l-3.6 -5.4M${CX} ${CLOCK.cy}l0 -9.6`;
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const r1 = CLOCK.r - (i % 3 === 0 ? 3.4 : 2);
        const r0 = CLOCK.r - 1;
        return (
          <path
            key={i}
            d={`M${r2(CX + Math.sin(a) * r1)} ${r2(CLOCK.cy - Math.cos(a) * r1)}L${r2(CX + Math.sin(a) * r0)} ${r2(CLOCK.cy - Math.cos(a) * r0)}`}
            stroke={tick}
            strokeWidth={i % 3 === 0 ? 1.2 : 0.6}
          />
        );
      })}
      <path d={hands} stroke={tick} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx={CX} cy={CLOCK.cy} r="1.1" fill={tick} />
    </g>
  );
}

/** The long two-story hall under its red-tile hip roof, with the arcade and the council windows. */
function Hall({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, eave } = HALL;
  return (
    <g>
      <TileRoof
        x1={x - 6}
        x2={x + w + 6}
        y={eave + 2}
        h={18}
        inset={22}
        wear={worn ? 1 : 0}
        broken={worn}
      />
      <rect x={x} y={eave} width={w} height={GROUND - eave} fill={p.stucco} />
      <rect x={x} y={eave} width={w} height="4" fill={p.shade} />
      <rect x={x - 2} y={180} width={w + 4} height="3.4" fill={p.shade} />
      <path d={`M${x - 2} 183.4h${w + 4}`} stroke={p.deep} strokeWidth="0.6" />
      <rect x={x} y={GROUND - 6} width={w} height="6" fill={p.deep} />
      {ARCADE.map((ax) => (
        <g key={ax}>
          <path d={archWin(ax - 2.4, ARCH_W + 4.8, ARCH_SPRING - 8.4, GROUND - 6)} fill={p.shade} />
          <path d={archWin(ax, ARCH_W, ARCH_SPRING - 6, GROUND - 6)} fill={p.loggia} />
          <rect
            x={ax + 2.6}
            y={GROUND - 26}
            width={ARCH_W - 5.2}
            height="20"
            fill={p.door}
            opacity="0.7"
          />
          <path d={`M${ax + ARCH_W / 2} ${GROUND - 26}v20`} stroke={p.doorDark} strokeWidth="0.5" />
          <path d={`M${ax + ARCH_W / 2} ${ARCH_SPRING - 6}v4`} stroke={p.iron} strokeWidth="0.5" />
          <rect
            x={ax + ARCH_W / 2 - 1.6}
            y={ARCH_SPRING - 2}
            width="3.2"
            height="4"
            rx="0.8"
            fill={worn ? "#7a756c" : "#5a4a3a"}
          />
        </g>
      ))}
      {COUNCIL.map((wx) => (
        <g key={wx}>
          <path d={archWin(wx - 1.6, ARCH_W + 3.2, UP_TOP - 1.6, UP_SILL)} fill={p.deep} />
          <path d={archWin(wx, ARCH_W, UP_TOP, UP_SILL)} fill={p.glass} />
          <path
            d={`M${wx + ARCH_W / 2} ${UP_TOP}V${UP_SILL}M${wx} ${UP_TOP + 12}h${ARCH_W}`}
            stroke={p.frame}
            strokeWidth="0.8"
          />
          <rect x={wx - 2.4} y={UP_SILL} width={ARCH_W + 4.8} height="2.2" fill={p.shade} />
        </g>
      ))}
      {worn && (
        <g>
          <StuccoCracks x={x + 46} y={eave + 10} s={1} />
          <StuccoCracks x={x + w - 58} y={186} s={1.1} />
          <path
            d={`M${x + 70} ${eave + 26}h10v6h-10zM${x + w - 70} ${eave + 8}h8v6h-8z`}
            fill={p.deep}
            opacity="0.9"
          />
          <Grime
            streaks={`M${x + 52} ${eave + 8}v40M${x + w - 52} ${eave + 8}v36M${x + 92} 186v30`}
            flecks={[[x + 120, eave + 20]]}
          />
          <CrackedPane x={COUNCIL[1]} y={UP_TOP + 6} w={ARCH_W} h={UP_SILL - UP_TOP - 6} />
          <path
            d={`M${COUNCIL[4]} ${UP_TOP + 6}h${ARCH_W}v${UP_SILL - UP_TOP - 6}h-${ARCH_W}z`}
            fill="#4f4338"
            opacity="0.85"
          />
        </g>
      )}
    </g>
  );
}

/** One end pavilion: a mission parapet, an arched upper window and an arched ground window. */
function Pavilion({ side, p, worn }: { side: 0 | 1; p: Paint; worn?: boolean }) {
  const { x, w } = PAVILIONS[side]!;
  const cx = pavCx(side);
  const wx = cx - PAV_WIN_W / 2;
  return (
    <g>
      <path d={missionParapet(cx, PAV_TOP, w + 4, 22)} fill={p.stucco} />
      <path
        d={missionParapet(cx, PAV_TOP, w + 4, 22)}
        stroke={p.shade}
        strokeWidth="1.4"
        fill="none"
      />
      <circle
        cx={cx}
        cy={PAV_TOP - 10}
        r="3.6"
        fill={worn ? "#5f5448" : "#9fb8c6"}
        stroke={p.shade}
        strokeWidth="1.2"
      />
      <rect x={x} y={PAV_TOP} width={w} height={GROUND - PAV_TOP} fill={p.stucco} />
      {side === 0 ? (
        <rect x={x} y={PAV_TOP} width="4" height={GROUND - PAV_TOP} fill={p.shade} />
      ) : (
        <rect
          x={x + w - 4}
          y={PAV_TOP}
          width="4"
          height={GROUND - PAV_TOP}
          fill={p.deep}
          opacity="0.4"
        />
      )}
      <rect x={x - 2} y={PAV_TOP} width={w + 4} height="3" fill={p.shade} />
      <rect x={x - 2} y={180} width={w + 4} height="3.4" fill={p.shade} />
      <rect x={x} y={GROUND - 7} width={w} height="7" fill={p.deep} />
      {[PAV_UP, PAV_LOW].map((win) => (
        <g key={win.top}>
          <path d={archWin(wx - 2, PAV_WIN_W + 4, win.top - 2, win.sill)} fill={p.deep} />
          <path d={archWin(wx, PAV_WIN_W, win.top, win.sill)} fill={p.glass} />
          <path
            d={`M${cx} ${win.top}V${win.sill}M${wx} ${win.top + 14}h${PAV_WIN_W}M${wx} ${win.top + 22}h${PAV_WIN_W}`}
            stroke={p.frame}
            strokeWidth="0.9"
          />
          <rect x={wx - 3} y={win.sill} width={PAV_WIN_W + 6} height="2.6" fill={p.shade} />
        </g>
      ))}
      {side === 1 && (
        <g>
          <rect
            x={WASH.x - 1}
            y={WASH.y - 1}
            width={WASH.w + 2}
            height={WASH.h + 2}
            fill={p.deep}
          />
          <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill={p.glass} />
        </g>
      )}
      {worn && (
        <g>
          <StuccoCracks x={x + 8} y={PAV_TOP + 6} s={0.9} />
          <StuccoCracks x={x + w - 14} y={186} s={0.8} />
          <Grime streaks={`M${x + 6} ${PAV_TOP + 6}v60M${x + w - 8} ${PAV_TOP + 10}v90`} />
          {side === 1 ? (
            <CrackedPane
              x={wx}
              y={PAV_UP.top + 10}
              w={PAV_WIN_W}
              h={PAV_UP.sill - PAV_UP.top - 10}
            />
          ) : (
            <path
              d={`M${wx} ${PAV_UP.top + 14}h${PAV_WIN_W / 2}v${PAV_UP.sill - PAV_UP.top - 14}h-${PAV_WIN_W / 2}z`}
              fill="#4f4338"
              opacity="0.85"
            />
          )}
        </g>
      )}
    </g>
  );
}

/**
 * The entrance block under the tower: the tall arched council-chamber window over a balcony, the
 * cast TOWN HALL band and the arched double door.
 */
function Center({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, top } = CENTER;
  const c = CHAMBER;
  return (
    <g>
      <rect x={x} y={top} width={w} height={GROUND - top} fill={p.stucco} />
      <rect x={x} y={top} width="4" height={GROUND - top} fill={p.shade} />
      <rect x={x + w - 3} y={top} width="3" height={GROUND - top} fill={p.deep} opacity="0.4" />
      <rect x={x - 3} y={top - 3} width={w + 6} height="4" fill={p.shade} />
      {[x + 8, x + w - 14].map((px) => (
        <rect
          key={px}
          x={px}
          y={top + 4}
          width="6"
          height={GROUND - top - 10}
          fill={p.shade}
          opacity="0.7"
        />
      ))}
      <path d={archWin(c.x - 2.4, c.w + 4.8, c.top - 2.4, c.sill)} fill={p.deep} />
      <path d={archWin(c.x, c.w, c.top, c.sill)} fill={p.glass} />
      <path
        d={`M${CX} ${c.top}V${c.sill}M${c.x} ${c.top + 16}h${c.w}M${c.x} ${c.top + 26}h${c.w}`}
        stroke={p.frame}
        strokeWidth="0.9"
      />
      <rect x={c.x - 8} y={c.sill} width={c.w + 16} height="3" fill={p.shade} />
      <path
        d={`M${c.x - 6} ${c.sill + 3}v7M${c.x + c.w + 6} ${c.sill + 3}v7${Array.from(
          { length: 7 },
          (_, k) => `M${r2(c.x - 2 + k * 4.6)} ${c.sill + 3}v7`,
        ).join("")}`}
        stroke={p.iron}
        strokeWidth="0.7"
        opacity={worn ? 0.5 : 0.9}
      />
      <path
        d={`M${c.x - 7} ${c.sill + 10}h${c.w + 14}`}
        stroke={p.iron}
        strokeWidth="1.2"
        opacity={worn ? 0.5 : 0.9}
      />
      <rect x={x - 2} y={BAND.y} width={w + 4} height={BAND.h} fill={p.shade} />
      <rect x={x + 1} y={BAND.y + 1.4} width={w - 2} height={BAND.h - 2.8} fill={p.stucco} />
      <text
        x={CX + 0.8}
        y={BAND.y + 9.8}
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        letterSpacing="1.6"
        fill={worn ? GRAY : p.letter}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            TO<tspan fillOpacity="0.18">W</tspan>N HALL
          </>
        ) : (
          "TOWN HALL"
        )}
      </text>
      <path
        d={archWin(DOOR.x - 3, DOOR.w + 6, DOOR.spring - DOOR.w / 2 - 3, GROUND)}
        fill={p.deep}
      />
      <path d={archWin(DOOR.x, DOOR.w, DOOR.spring - DOOR.w / 2, GROUND)} fill={p.door} />
      <path
        d={`M${DOOR.x} ${DOOR.spring}a${DOOR.w / 2} ${DOOR.w / 2} 0 0 1 ${DOOR.w} 0Z`}
        fill={worn ? "#5f5448" : "#c9d8dc"}
      />
      <path
        d={`M${CX} ${DOOR.spring - DOOR.w / 2}V${GROUND}M${DOOR.x} ${DOOR.spring}h${DOOR.w}`}
        stroke={p.doorDark}
        strokeWidth="1"
      />
      {[DOOR.x + 3, CX + 3].map((dx) => (
        <rect
          key={dx}
          x={dx}
          y={DOOR.spring + 4}
          width={DOOR.w / 2 - 6}
          height="16"
          rx="0.6"
          fill={p.doorDark}
          opacity="0.5"
        />
      ))}
      {worn && (
        <g>
          <StuccoCracks x={x + 16} y={top + 8} s={0.9} />
          <StuccoCracks x={x + w - 20} y={BAND.y + 16} s={0.8} />
          <CrackedPane x={c.x} y={c.top + 16} w={c.w} h={c.sill - c.top - 16} />
          <Grime streaks={`M${x + 6} ${top + 10}v80M${x + w - 6} ${BAND.y}v40`} />
        </g>
      )}
    </g>
  );
}

/** The lawn strips, clipped hedges, the walk and the wide entry steps. */
function Grounds({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M8 234H312L316 238H4Z" fill={p.lawn} />
      <path d="M4 238H316L320 254H0Z" fill={p.walk} />
      <path d="M4 238H316" stroke={p.walkLine} strokeWidth="1.2" />
      <path
        d="M44 238l-2 16M100 238l-1 16M220 238l1 16M276 238l2 16"
        stroke={p.walkLine}
        strokeWidth="0.6"
      />
      {[
        [24, 70],
        [250, 296],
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
          x={CX - 22 - k * 3}
          y={GROUND + k * 4}
          width={44 + k * 6}
          height="4"
          fill={k % 2 ? p.shade : p.stucco}
          transform={worn && k === 2 ? `rotate(-2 ${CX} ${GROUND + 10})` : undefined}
        />
      ))}
      {worn && (
        <path
          d={`M${CX + 6} ${GROUND + 2}l-5 3 3 3M${CX - 14} ${GROUND + 8}l4 4M64 241l4 5 -2 6M236 243l-3 5 4 5`}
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
 * Lit rooms
 * -------------------------------------------------------------------------------------------*/

/** The print room behind the left pavilion's ground window: a job press and stacked broadsides. */
function PrintRoom({ glow }: { glow: string }) {
  const cx = pavCx(0);
  const wx = cx - PAV_WIN_W / 2;
  const { top, sill } = PAV_LOW;
  return (
    <g>
      <GlowSpot cx={cx} cy={top + 16} r={22} glow={glow} />
      <path d={archWin(wx, PAV_WIN_W, top, sill)} fill={LAMPLIGHT} />
      <rect x={wx} y={sill - 8} width={PAV_WIN_W} height="8" fill="#e2c48e" />
      <rect x={wx + 2} y={sill - 15} width="9" height="7" rx="1" fill="#4a4440" />
      <circle cx={wx + 6.5} cy={sill - 15.6} r="3.4" fill="none" stroke="#4a4440" strokeWidth="1" />
      <path d={`M${wx + 6.5} ${sill - 15.6}l2.4 -2.4`} stroke="#4a4440" strokeWidth="0.8" />
      <rect x={wx + 13} y={sill - 12} width="5" height="4" fill="#f7f4ec" />
      <rect x={wx + 13.4} y={sill - 14} width="4.4" height="2" fill="#efe6d2" />
      <path
        d={`M${wx + 13.8} ${sill - 11}h3.4M${wx + 13.8} ${sill - 9.6}h2.6`}
        stroke="#b9ab94"
        strokeWidth="0.4"
      />
      <Pendant x={cx} y={top + 2} len={4} lit />
      <path
        d={`M${cx} ${top}V${sill}M${wx} ${top + 14}h${PAV_WIN_W}M${wx} ${top + 22}h${PAV_WIN_W}`}
        stroke={FRESH.frame}
        strokeWidth="0.9"
      />
    </g>
  );
}

/** A lit council window over the arcade: warm light, the top of a high-backed chair. */
function CouncilWindow({ x, glow, kind }: { x: number; glow: string; kind: number }) {
  return (
    <g>
      <GlowSpot cx={x + ARCH_W / 2} cy={UP_TOP + 12} r={15} glow={glow} />
      <path d={archWin(x, ARCH_W, UP_TOP, UP_SILL)} fill="#f6e2b4" />
      <rect x={x} y={UP_SILL - 6} width={ARCH_W} height="6" fill="#dcbc8c" />
      {kind % 2 === 0 ? (
        <path d={`M${x + 3.4} ${UP_SILL}v-9q2.6 -2 5.2 0v9z`} fill={WOOD_DARK} opacity="0.85" />
      ) : (
        <rect x={x + 2} y={UP_SILL - 10} width="2" height="4" fill={TILE_RED} opacity="0.8" />
      )}
      <path
        d={`M${x + ARCH_W / 2} ${UP_TOP}V${UP_SILL}M${x} ${UP_TOP + 12}h${ARCH_W}`}
        stroke={FRESH.frame}
        strokeWidth="0.8"
      />
    </g>
  );
}

/** The council chamber window lit: a brass chandelier over the dais and the state seal. */
function Chamber({ glow }: { glow: string }) {
  const c = CHAMBER;
  return (
    <g>
      <GlowSpot cx={CX} cy={c.top + 18} r={24} glow={glow} />
      <path d={archWin(c.x, c.w, c.top, c.sill)} fill={LAMPLIGHT} />
      <rect x={c.x} y={c.sill - 9} width={c.w} height="9" fill={WOOD} />
      <path d={`M${c.x} ${c.sill - 9}h${c.w}`} stroke={WOOD_DARK} strokeWidth="0.8" />
      <circle cx={CX} cy={c.top + 24} r="4" fill={BRASS_LIGHT} stroke={BRASS} strokeWidth="0.6" />
      <path d={`M${CX} ${c.top + 4}v8`} stroke={BRASS} strokeWidth="0.6" />
      <path d={`M${CX - 6} ${c.top + 14}q6 4 12 0`} stroke={BRASS} strokeWidth="0.8" fill="none" />
      {[-6, 0, 6].map((d) => (
        <circle key={d} cx={CX + d} cy={c.top + (d ? 13.4 : 15.4)} r="1.2" fill={GLOW_SOFT} />
      ))}
      <path
        d={`M${CX} ${c.top}V${c.sill}M${c.x} ${c.top + 16}h${c.w}M${c.x} ${c.top + 26}h${c.w}`}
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
      <DryWeeds x={28} y={233} s={0.9} />
      <DryWeeds x={120} y={233} s={0.7} flip />
      <DryWeeds x={204} y={233} s={0.8} />
      <DryWeeds x={290} y={233} s={0.9} flip />
      <DryWeeds x={10} y={242} s={0.8} />
      <Tumbleweed x={92} y={250} s={0.8} />
      <Tumbleweed x={262} y={251} s={0.9} />
      <Flagpole x={10} y={248} h={56} s={0.9} worn />
      <Bunting
        x1={74}
        y1={136}
        x2={124}
        y2={134}
        sag={3}
        count={5}
        size={4}
        colors={[GRAY, GRAY_LIGHT]}
        torn={1}
      />
      <g transform="translate(212 250) rotate(-12)">
        <path d="M-7 -2l6 -3 7 2 -1 3z" fill="#a86a52" />
        <path d="M2 0l5 -2 4 2 -2 2z" fill="#a86a52" />
      </g>
      <g transform="translate(128 251) rotate(-6)">
        <rect x="-9" y="-4.4" width="18" height="4.4" fill="#e4dccb" />
        <path d="M-7 -3h10M-7 -1.6h13" stroke="#a89e8c" strokeWidth="0.5" />
      </g>
      <g transform={`rotate(-5 ${CX} 220)`}>
        <rect x={CX - 14} y="214" width="28" height="11" rx="1" fill={CREAM_SHADE} />
        <text
          x={CX}
          y="221.6"
          textAnchor="middle"
          fontSize="4.8"
          fontWeight="800"
          letterSpacing="0.3"
          fill={TILE_RED_DARK}
          fontFamily={SANS}
        >
          CLOSED
        </text>
      </g>
      <path
        d={`M${DOOR.x - 2} 206l${DOOR.w + 4} 24M${DOOR.x - 2} 232l${DOOR.w + 4} -20`}
        stroke={PLANK}
        strokeWidth="3"
      />
    </g>
  );
}

function FreshYard() {
  return (
    <g>
      <Oleander x={30} y={244} s={0.7} bloom />
      <Oleander x={128} y={240} s={0.6} bloom />
      <Oleander x={192} y={240} s={0.6} bloom />
      <Oleander x={292} y={244} s={0.7} bloom />
      {[-1, 1].map((d) => (
        <path
          key={d}
          d={`M${CX + d * 25} ${GROUND - 8}V${GROUND + 2}L${CX + d * 31} ${GROUND + 12}M${CX + d * 25} ${GROUND - 7}L${CX + d * 31} ${GROUND + 3}V${GROUND + 12}`}
          stroke={FRESH.iron}
          strokeWidth="0.9"
          fill="none"
        />
      ))}
      {[84, 236].map((px) => (
        <g key={px}>
          <ellipse cx={px} cy="248.6" rx="7" ry="1.4" fill={SHADOW} />
          <path d={`M${px - 6} 248l-1 -6h14l-1 6z`} fill={TILE_RED} />
          <rect x={px - 7.4} y="241" width="14.8" height="2" rx="0.6" fill={TILE_RED_LIGHT} />
          <circle cx={px - 2} cy="238" r="3" fill={PALM} />
          <circle cx={px + 2.4} cy="237.4" r="3.2" fill={PALM_DARK} />
          <circle cx={px - 1} cy="236.4" r="0.9" fill={CITRUS_LIGHT} />
          <circle cx={px + 3} cy="235.6" r="0.9" fill={CITRUS} />
        </g>
      ))}
    </g>
  );
}

/**
 * Building 29: Harmony Town Hall, the seat of the county on the town square, a grand 1950s
 * mission-revival hall: a long two-story block under a red-tile hip roof with an arched ground
 * arcade and council windows above, end pavilions with curving parapets, and a central entrance
 * block with a balconied council-chamber window and the cast TOWN HALL band, crowned by a clock
 * tower and an open belfry under a tile cap. Run-down, the stucco is cracked and stained, tiles
 * are missing, the clock is cracked and stopped, the bell hangs askew, the flag is a rag and the
 * doors are boarded; restored, the clock face glows, TOWN HALL is lit in warm neon, the chamber
 * and council rooms are warm, and bunting is strung along the arcade for a civic day.
 */
export function HarmonyTownHall({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);
  const washroom = WASH;
  const custodian = { cx: pavCx(1), wx: pavCx(1) - PAV_WIN_W / 2 };

  return (
    <HarmonyBuildingSvg name="Harmony Town Hall" ids={ids} svg={svg}>
      <PalmTree x={36} y={232} s={1} height={1.56} wear={palmWear} lean={-5} />
      <PalmTree x={284} y={232} s={0.96} height={1.5} wear={palmWear} lean={5} flip />
      <g {...until(5)}>
        <Tower p={WORN} worn />
      </g>
      <g {...layer(5)}>
        <Tower p={FRESH} />
      </g>
      <Hall p={WORN} worn />
      <Pavilion side={0} p={WORN} worn />
      <Pavilion side={1} p={WORN} worn />
      <g {...layer(3)}>
        <Hall p={FRESH} />
        <Pavilion side={0} p={FRESH} />
        <Pavilion side={1} p={FRESH} />
      </g>
      <Center p={WORN} worn />
      <g {...layer(5)}>
        <Center p={FRESH} />
      </g>
      <Grounds p={WORN} worn />
      <g {...layer(3)}>
        <Grounds p={FRESH} />
      </g>
      <g {...until(2)}>
        {ARCADE.filter((_, i) => i % 2 === 0).map((ax) => (
          <Boards key={ax} x={ax} y={ARCH_SPRING} w={ARCH_W} h={GROUND - 6 - ARCH_SPRING} />
        ))}
      </g>
      <g {...until(1)}>
        <Boards
          x={pavCx(0) - PAV_WIN_W / 2}
          y={PAV_LOW.top + 10}
          w={PAV_WIN_W}
          h={PAV_LOW.sill - PAV_LOW.top - 10}
        />
      </g>
      <g {...until(4)}>
        <Boards
          x={custodian.wx}
          y={PAV_LOW.top + 10}
          w={PAV_WIN_W}
          h={PAV_LOW.sill - PAV_LOW.top - 10}
        />
      </g>

      <g {...overlay(1)}>
        <PrintRoom glow={glow} />
      </g>
      <g {...overlay(2)}>
        {COUNCIL.map((x, i) => (
          <CouncilWindow key={x} x={x} glow={glow} kind={i} />
        ))}
        <Chamber glow={glow} />
        {[0, 1].map((i) => {
          const cx = pavCx(i as 0 | 1);
          return (
            <g key={i}>
              <GlowSpot cx={cx} cy={PAV_UP.top + 14} r={18} glow={glow} />
              <path
                d={archWin(cx - PAV_WIN_W / 2, PAV_WIN_W, PAV_UP.top, PAV_UP.sill)}
                fill="#f6e2b4"
              />
              <path
                d={`M${cx} ${PAV_UP.top}V${PAV_UP.sill}M${cx - PAV_WIN_W / 2} ${PAV_UP.top + 14}h${PAV_WIN_W}M${cx - PAV_WIN_W / 2} ${PAV_UP.top + 22}h${PAV_WIN_W}`}
                stroke={FRESH.frame}
                strokeWidth="0.9"
              />
            </g>
          );
        })}
        {ARCADE.map((ax) => (
          <g key={ax}>
            <circle cx={ax + ARCH_W / 2} cy={ARCH_SPRING + 3} r="7" fill={GLOW} opacity="0.35" />
            <rect
              x={ax + ARCH_W / 2 - 1.6}
              y={ARCH_SPRING - 2}
              width="3.2"
              height="4"
              rx="0.8"
              fill={GLOW_SOFT}
            />
          </g>
        ))}
      </g>
      <g {...overlay(3)}>
        <rect x={washroom.x} y={washroom.y} width={washroom.w} height={washroom.h} fill="#e6eef0" />
        <path
          d={`M${washroom.x} ${washroom.y + washroom.h / 2}h${washroom.w}`}
          stroke={FRESH.frame}
          strokeWidth="0.6"
        />
        <rect x="62" y="114" width="3" height="12" fill="#7d7a74" />
        <path d="M61 114h5l-0.6 -2h-3.8z" fill="#7d7a74" />
        <rect x="254" y="114" width="3" height="12" fill="#7d7a74" />
        <path d="M253 114h5l-0.6 -2h-3.8z" fill="#7d7a74" />
        <WaterPipe d="M298 234v-74h-4" valve={[298, 212]} />
      </g>
      <g {...overlay(4)}>
        <GlowSpot cx={custodian.cx} cy={PAV_LOW.top + 16} r={18} glow={glow} />
        <path d={archWin(custodian.wx, PAV_WIN_W, PAV_LOW.top, PAV_LOW.sill)} fill="#f0dcae" />
        <rect x={custodian.wx} y={PAV_LOW.sill - 8} width={PAV_WIN_W} height="8" fill="#d9c6a0" />
        <g transform={`translate(${custodian.cx - 3} ${PAV_LOW.sill - 8}) scale(0.62)`}>
          <Sink x={0} y={0} w={14} />
        </g>
        <path d={`M${custodian.wx + 15} ${PAV_LOW.sill}v-16`} stroke={WOOD} strokeWidth="0.8" />
        <path d={`M${custodian.wx + 13.6} ${PAV_LOW.sill - 3}h3l-0.4 3h-2.2z`} fill="#8a9aa0" />
        <path
          d={`M${custodian.cx} ${PAV_LOW.top}V${PAV_LOW.sill}M${custodian.wx} ${PAV_LOW.top + 14}h${PAV_WIN_W}M${custodian.wx} ${PAV_LOW.top + 22}h${PAV_WIN_W}`}
          stroke={FRESH.frame}
          strokeWidth="0.9"
        />
        <WaterPipe d="M244 234v-10h4" valve={[244, 229]} />
      </g>
      <g {...overlay(5)}>
        <WallSpeaker x={CHAMBER.x - 7} y={CHAMBER.top + 8} r={2.2} />
        <WallSpeaker x={CHAMBER.x + CHAMBER.w + 7} y={CHAMBER.top + 8} r={2.2} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={CHAMBER.x + CHAMBER.w + 11} y={CHAMBER.top + 8} s={0.4} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={TOWER.x - 1} y={TOWER.top + 8} dir={-1} s={0.5} />
        <SpeakerHorn x={TOWER.x + TOWER.w + 1} y={TOWER.top + 8} s={0.5} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={TOWER.x - 10} y={TOWER.top + 8} dir={-1} s={0.5} />
        <SoundWaves x={TOWER.x + TOWER.w + 10} y={TOWER.top + 8} s={0.5} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={COUNCIL[1] + ARCH_W / 2} y={UP_TOP + 8} r={1.8} />
        <SmokeAlarm x={COUNCIL[4] + ARCH_W / 2} y={UP_TOP + 8} r={1.8} />
        <SmokeAlarm x={CX} y={CHAMBER.top + 7} r={1.8} />
        <path
          d={`M${CENTER.x + 12} ${GROUND}V214`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={CENTER.x + 12} y={210} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path
          d={`M${CENTER.x + CENTER.w - 12} 192v8`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.7"
        />
        <AlarmBell x={CENTER.x + CENTER.w - 12} y={202} s={0.36} />
        <GlowSpot cx={CLOCK.cx} cy={CLOCK.cy} r={26} glow={glow} />
        <circle cx={CLOCK.cx} cy={CLOCK.cy} r={CLOCK.r} fill="#fff4d6" />
        <circle
          cx={CLOCK.cx}
          cy={CLOCK.cy}
          r={CLOCK.r}
          fill="none"
          stroke={BRASS}
          strokeWidth="1.2"
        />
        <ClockFace lit />
        <GlowSpot cx={CX} cy={BELFRY.top + 14} r={14} glow={glow} />
        <rect
          x={CENTER.x + 1}
          y={BAND.y + 1.4}
          width={CENTER.w - 2}
          height={BAND.h - 2.8}
          fill="#fbf1dc"
        />
        <NeonWord
          x={CX}
          y={BAND.y + 9.8}
          text="TOWN HALL"
          size={8}
          spacing={1.6}
          lit
          neon={neon}
          tube={NEON_CITRUS.tube}
          core={NEON_CITRUS.core}
          font={SERIF}
        />
        <Bunting
          x1={74}
          y1={136}
          x2={124}
          y2={136}
          sag={3}
          count={6}
          size={4}
          colors={HARMONY_FESTIVE}
        />
        <Bunting
          x1={196}
          y1={136}
          x2={246}
          y2={136}
          sag={3}
          count={6}
          size={4}
          colors={HARMONY_FESTIVE}
        />
        <g>
          {[0, 1, 2].map((k) => (
            <path
              key={k}
              d={`M${CHAMBER.x - 6 + k * 1.6} ${CHAMBER.sill + 3 + k * 1.8}h${CHAMBER.w + 12 - k * 3.2}a${(CHAMBER.w + 12 - k * 3.2) / 2} ${6.4 - k * 1.8} 0 0 1 -${CHAMBER.w + 12 - k * 3.2} 0z`}
              fill={[TILE_RED, CREAM_LIGHT, "#2f5f9e"][k]}
            />
          ))}
        </g>
        <path d={`M${CX} ${BELFRY.top - 34}h9v5.4h-9z`} fill={TILE_RED} />
        <path d={`M${CX} ${BELFRY.top - 31.4}h9`} stroke={CREAM_LIGHT} strokeWidth="1" />
        <FreshYard />
        <Flagpole x={10} y={248} h={56} s={0.9} />
        <PeriodSedan x={262} y={252} scale={0.62} body={CITRUS} />
      </g>
    </HarmonyBuildingSvg>
  );
}
