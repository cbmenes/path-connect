import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { BulbRow } from "./bluebird-lake-kit";
import { CrackedPane } from "./cedar-hollow-kit";
import { PalmTree } from "./harmony-kit";
import {
  BROWN,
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
  NeonWord,
  PullStation,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
  WallSpeaker,
  WaterPipe,
} from "./parts";
import {
  BEACH_CORAL,
  BEACH_CORAL_DARK,
  BEACH_CORAL_LIGHT,
  SEA,
  SEA_DARK,
  SEA_DEEP,
  SEA_LIGHT,
  SEASIDE_STUCCO,
  SEASIDE_STUCCO_DEEP,
  SEASIDE_STUCCO_SHADE,
  SUNSET,
} from "./starlight-beach";
import { StringLights } from "./riverton-kit";
import {
  BeachBuildingSvg,
  BeachLitter,
  BoardwalkBench,
  BoardwalkLamp,
  DuneGrass,
  NEON_CORAL,
  PeeledStucco,
  PerchedGull,
  SANS,
  SERIF,
  Seagull,
} from "./starlight-beach-kit";

const FRESH = {
  wall: SEASIDE_STUCCO,
  shade: SEASIDE_STUCCO_SHADE,
  deep: SEASIDE_STUCCO_DEEP,
  trim: SEA_DARK,
  trimLight: SEA,
  dome: SEA,
  domeDark: SEA_DARK,
  domeLight: SEA_LIGHT,
  accent: BEACH_CORAL,
  accentDark: BEACH_CORAL_DARK,
  letter: SEA_DEEP,
  frame: "#2f6f6c",
  door: "#2f6f6c",
  doorDark: "#225452",
  glass: "#cfe6e6",
  board: BEACH_CORAL,
  boardEdge: SEA_DARK,
};
type Paint = typeof FRESH;
const WORN: Paint = {
  ...wornPaint(FRESH),
  dome: "#8aa59a",
  domeDark: "#6f8a80",
  domeLight: "#a9bdb2",
  glass: "#8f968f",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";

const GROUND = 232;
/** Main hall wall top (under the cornice), parapet top and string course. */
const CORNICE = 122;
const PARAPET = 106;
const STRING = 182;
/** The two rounded corner towers, each `TOWER_W` wide, rising to the dome drum at `DRUM`. */
const TOWERS = [44, 276] as const;
const TOWER_W = 44;
const DRUM = 104;
/** The stepped entrance pavilion, its crown steps as (half width, top). */
const PAV = { x: 128, w: 64 };
const PAV_CX = PAV.x + PAV.w / 2;
const STEPS: [half: number, top: number][] = [
  [32, 86],
  [22, 74],
  [12, 64],
];
/** Upper ballroom windows (x), round-headed, `UP_W` wide from `UP_TOP` to `UP_SILL`. */
const UPPER = [71, 89, 107, 199, 217, 235] as const;
const UP_W = 14;
const UP_TOP = 134;
const UP_SILL = 176;
/** Ground-floor French doors (x) under the striped awnings, `LOW_W` wide from `LOW_TOP`. */
const LOWER = [70, 98, 198, 226] as const;
const LOW_W = 24;
const LOW_TOP = 202;
/** The tall arched lobby window over the marquee. */
const LOBBY = { x: 144, w: 32, top: 100, sill: 156 };
/** The BALLROOM sign board and the marquee canopy (top deck, fascia, soffit). */
const SIGN = { x: 116, y: 160, w: 88, h: 16 };
const CANOPY = { x: 104, w: 112, top: 178, face: 184, soffit: 198 };
const DOORS = { x: 138, w: 44, top: 204 };
/** Tower washroom (west) and powder room (east) windows. */
const WASH = { x: 37, y: 198, w: 14, h: 16 };
const POWDER = { x: 269, y: 198, w: 14, h: 16 };

/** A round-headed window opening from `top` to `sill`, `w` wide at `x`. */
const archWin = (x: number, w: number, top: number, sill: number) =>
  `M${x} ${sill}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${sill}Z`;

const MARQUEE_BULBS: [number, number][] = [
  ...Array.from({ length: 19 }, (_, i): [number, number] => [r2(107 + i * 5.8), CANOPY.face + 0.6]),
  ...Array.from({ length: 19 }, (_, i): [number, number] => [
    r2(107 + i * 5.8),
    CANOPY.soffit - 4.6,
  ]),
];
const SIGN_BULBS: [number, number][] = Array.from({ length: 14 }, (_, i): [number, number] => [
  r2(SIGN.x + 4 + i * 6.2),
  SIGN.y - 3.6,
]);

/* ---------------------------------------------------------------------------------------------
 * Towers
 * -------------------------------------------------------------------------------------------*/

/** One rounded corner tower at `cx`: the drum, the onion dome, a porthole and a slit window. */
function Tower({ cx, p, worn }: { cx: number; p: Paint; worn?: boolean }) {
  const x = cx - TOWER_W / 2;
  const x2 = cx + TOWER_W / 2;
  const domeD = `M${x - 1} ${DRUM}C${x - 1} ${DRUM - 18} ${cx - 12} ${DRUM - 30} ${cx} ${DRUM - 33}C${cx + 12} ${DRUM - 30} ${x2 + 1} ${DRUM - 18} ${x2 + 1} ${DRUM}Z`;
  return (
    <g>
      <rect x={x} y={DRUM} width={TOWER_W} height={GROUND - DRUM} fill={p.wall} />
      <rect
        x={x}
        y={DRUM}
        width="7"
        height={GROUND - DRUM}
        fill="white"
        opacity={worn ? 0.06 : 0.22}
      />
      <rect x={x2 - 10} y={DRUM} width="10" height={GROUND - DRUM} fill={p.deep} opacity="0.4" />
      <rect x={x2 - 4} y={DRUM} width="4" height={GROUND - DRUM} fill={p.deep} opacity="0.4" />
      <path d={domeD} fill={p.dome} />
      <path
        d={`M${cx - 8} ${DRUM}C${cx - 8} ${DRUM - 14} ${cx - 5} ${DRUM - 26} ${cx} ${DRUM - 33}M${cx + 8} ${DRUM}C${cx + 8} ${DRUM - 14} ${cx + 5} ${DRUM - 26} ${cx} ${DRUM - 33}`}
        stroke={p.domeDark}
        strokeWidth="0.8"
        fill="none"
        opacity="0.8"
      />
      <path
        d={`M${x + 4} ${DRUM - 2}C${x + 4} ${DRUM - 14} ${cx - 10} ${DRUM - 24} ${cx - 4} ${DRUM - 30}`}
        stroke={p.domeLight}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <path
        d={`M${cx + 6} ${DRUM - 28}C${cx + 14} ${DRUM - 22} ${x2 - 2} ${DRUM - 12} ${x2} ${DRUM}H${x2 + 1}C${x2 + 1} ${DRUM - 18} ${cx + 12} ${DRUM - 30} ${cx} ${DRUM - 33}Z`}
        fill={p.domeDark}
        opacity="0.5"
      />
      <rect x={x - 3} y={DRUM - 1} width={TOWER_W + 6} height="6" rx="1" fill={p.trim} />
      <path d={`M${x - 3} ${DRUM + 5}H${x2 + 3}`} stroke={p.deep} strokeWidth="0.8" />
      <rect x={x - 2} y={CORNICE - 6} width={TOWER_W + 4} height="5" fill={p.shade} />
      <path d={`M${x - 2} ${CORNICE - 1}H${x2 + 2}`} stroke={p.trim} strokeWidth="1.2" />
      <rect x={x - 1} y={STRING} width={TOWER_W + 2} height="3.4" fill={p.shade} />
      <rect x={x} y={GROUND - 8} width={TOWER_W} height="8" fill={p.deep} />
      <path d={`M${x} ${GROUND - 8}H${x2}`} stroke={p.trim} strokeWidth="0.8" />

      <circle cx={cx} cy="134" r="7.4" fill={p.trim} />
      <circle cx={cx} cy="134" r="5.6" fill={p.glass} />
      <path d={`M${cx - 5.6} 134h11.2M${cx} 128.4v11.2`} stroke={p.frame} strokeWidth="0.7" />
      <path d={archWin(cx - 6, 12, 148, 178)} fill={p.trim} />
      <path d={archWin(cx - 4.6, 9.2, 149.4, 178)} fill={p.glass} />
      <path d={`M${cx} 154V178M${cx - 4.6} 164h9.2`} stroke={p.frame} strokeWidth="0.7" />
      <rect x={cx - 7} y="178" width="14" height="2" fill={p.shade} />
      {[WASH, POWDER].map((r) =>
        r.x + r.w / 2 === cx ? (
          <g key={r.x}>
            <rect x={r.x - 1.6} y={r.y - 1.6} width={r.w + 3.2} height={r.h + 3.2} fill={p.trim} />
            <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={p.glass} />
            <path
              d={`M${r.x + r.w / 2} ${r.y}v${r.h}M${r.x} ${r.y + r.h / 2}h${r.w}`}
              stroke={p.frame}
              strokeWidth="0.7"
            />
          </g>
        ) : null,
      )}
      {worn ? (
        <g>
          <path d={`M${cx + 2} ${DRUM - 20}l6 2 2 6-5 1z`} fill="#4f5a54" opacity="0.85" />
          <path
            d={`M${cx - 6} ${DRUM + 6}v18M${cx + 10} ${DRUM + 6}v34`}
            stroke="#7f8f84"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.45"
          />
          <CrackedPane x={cx - 4.6} y={156} w={9.2} h={22} />
          <path d={`M${cx - 5.6} 134a5.6 5.6 0 0 1 8 -4l-3 4 3 3z`} fill="#4f4338" opacity="0.7" />
        </g>
      ) : null}
    </g>
  );
}

/** The finials over the domes and the pavilion star; worn, they are bent and tarnished. */
function Finials({ worn }: { worn?: boolean }) {
  const top = STEPS[2]![1];
  const bend = (deg: number, x: number, y: number) =>
    worn ? `rotate(${deg} ${x} ${y})` : undefined;
  return (
    <g>
      {TOWERS.map((cx) => (
        <g key={cx} transform={bend(cx < 160 ? 14 : -10, cx, DRUM - 33)}>
          <path d={`M${cx} ${DRUM - 33}v-11`} stroke={worn ? DIM : FRESH.frame} strokeWidth="1" />
          <circle cx={cx} cy={DRUM - 38} r={worn ? 1.6 : 1.8} fill={worn ? DIM : SUNSET} />
          {!worn && <circle cx={cx} cy={DRUM - 44.6} r="1" fill={SUNSET} />}
        </g>
      ))}
      <g transform={bend(-18, PAV_CX, top)}>
        <path d={`M${PAV_CX} ${top}v-8`} stroke={worn ? DIM : FRESH.frame} strokeWidth="1" />
        <path
          d={`M${PAV_CX} ${top - 19}l1.6 4.2 4.4-1.2-2.6 3.6 3.8 2.6-4.6 0.4 0.4 4.6-3-3.4-3 3.4 0.4-4.6-4.6-0.4 3.8-2.6-2.6-3.6 4.4 1.2z`}
          fill={worn ? GRAY_LIGHT : SUNSET}
          stroke={worn ? DIM : BEACH_CORAL_DARK}
          strokeWidth="0.5"
        />
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Main hall and pavilion
 * -------------------------------------------------------------------------------------------*/

/** The long ballroom hall between the towers: parapet, wave frieze, windows and French doors. */
function Hall({ p, worn }: { p: Paint; worn?: boolean }) {
  const x0 = 60;
  const x1 = 260;
  return (
    <g>
      <rect x={x0} y={PARAPET} width={x1 - x0} height={GROUND - PARAPET} fill={p.wall} />
      {[70, 200].map((a) => (
        <g key={a}>
          {Array.from({ length: 5 }, (_, i) => (
            <rect
              key={i}
              x={a + i * 10 + 1}
              y={PARAPET + 2.4}
              width="7"
              height="5"
              rx="0.6"
              fill={p.shade}
            />
          ))}
        </g>
      ))}
      <rect x={x0 - 1} y={PARAPET - 2} width={x1 - x0 + 2} height="3" fill={p.trim} />
      <rect x={x0} y={CORNICE - 9} width={x1 - x0} height="9" fill={p.shade} />
      <path
        d={
          `M${x0} ${CORNICE - 2}` +
          Array.from({ length: 33 }, () => `q3 -4.4 6 0`).join("") +
          `V${CORNICE}H${x0}Z`
        }
        fill={p.trimLight}
        opacity={worn ? 0.6 : 0.95}
      />
      <path d={`M${x0} ${CORNICE}H${x1}`} stroke={p.trim} strokeWidth="1.4" />
      <path
        d={Array.from({ length: 40 }, (_, i) => `M${x0 + 2 + i * 5} ${CORNICE + 1}v2.4`).join("")}
        stroke={p.deep}
        strokeWidth="1.6"
        opacity="0.6"
      />
      {UPPER.map((x) => (
        <g key={x}>
          <path d={archWin(x - 2, UP_W + 4, UP_TOP - 2, UP_SILL)} fill={p.deep} />
          <path d={archWin(x, UP_W, UP_TOP, UP_SILL)} fill={p.glass} />
          <path
            d={`M${x + UP_W / 2} ${UP_TOP}V${UP_SILL}M${x} ${UP_TOP + 16}h${UP_W}M${x} ${UP_TOP + 28}h${UP_W}`}
            stroke={p.frame}
            strokeWidth="0.9"
          />
          <rect x={x - 3} y={UP_SILL} width={UP_W + 6} height="2.6" fill={p.shade} />
          <circle
            cx={x + UP_W / 2}
            cy={UP_TOP - 5}
            r="1.6"
            fill={p.accent}
            opacity={worn ? 0.5 : 1}
          />
        </g>
      ))}
      <rect x={x0} y={STRING} width={x1 - x0} height="3.4" fill={p.shade} />
      <path d={`M${x0} ${STRING + 3.4}H${x1}`} stroke={p.trim} strokeWidth="0.8" />
      {LOWER.map((x) => (
        <g key={x}>
          <rect
            x={x - 1.6}
            y={LOW_TOP - 1.6}
            width={LOW_W + 3.2}
            height={GROUND - LOW_TOP + 1.6}
            fill={p.deep}
          />
          <rect x={x} y={LOW_TOP} width={LOW_W} height={GROUND - LOW_TOP} fill={p.glass} />
          <path
            d={`M${x + LOW_W / 2} ${LOW_TOP}V${GROUND}M${x} ${LOW_TOP + 10}h${LOW_W}M${x} ${LOW_TOP + 20}h${LOW_W}M${x + 6} ${LOW_TOP}V${GROUND}M${x + 18} ${LOW_TOP}V${GROUND}`}
            stroke={p.frame}
            strokeWidth="0.8"
          />
        </g>
      ))}
      <rect x={x0} y={GROUND - 6} width={x1 - x0} height="6" fill={p.deep} />
      {worn && (
        <g>
          <PeeledStucco x={78} y={124} s={1} wall={p.deep} />
          <PeeledStucco x={226} y={188} s={0.9} wall={p.deep} />
          <PeeledStucco x={118} y={188} s={0.7} wall={p.deep} />
          <PeeledStucco x={240} y={112} s={0.7} wall={p.deep} />
          <Grime
            streaks="M66 124v54M126 124v40M196 124v52M252 126v50M96 186v14M232 186v14"
            flecks={[
              [102, 128],
              [210, 180],
            ]}
          />
          <path d="M60 120h40M180 121h30" stroke={GRAY} strokeWidth="1.2" opacity="0.5" />
          <path
            d="M136 108l-4 6 3 4-2 6M182 112l3 5-2 4"
            stroke={HOLE}
            strokeWidth="0.7"
            fill="none"
            opacity="0.7"
          />
        </g>
      )}
    </g>
  );
}

/** The marquee canopy's top deck, fascia readerboard and soffit. `sag` drops its east end. */
function Canopy({ p, worn, children }: { p: Paint; worn?: boolean; children?: ReactNode }) {
  const { x, w, top, face, soffit } = CANOPY;
  return (
    <g transform={worn ? `rotate(2.4 ${x + 8} ${face})` : undefined}>
      <path
        d={`M${PAV.x - 2} ${SIGN.y + SIGN.h + 2}L${x + 6} ${face}M${PAV.x + PAV.w + 2} ${SIGN.y + SIGN.h + 2}L${x + w - 6} ${face}`}
        stroke={p.frame}
        strokeWidth="0.8"
      />
      <path d={`M${x + 8} ${top}H${x + w - 8}L${x + w} ${face}H${x}Z`} fill={p.shade} />
      <path d={`M${x + 8} ${top}H${x + w - 8}`} stroke={p.trim} strokeWidth="1" />
      <rect x={x} y={face} width={w} height={soffit - face} fill={p.wall} />
      <rect x={x} y={face} width={w} height="3" fill={p.trim} />
      <rect x={x} y={soffit - 3} width={w} height="3" fill={p.trim} />
      <rect x={x} y={soffit} width={w} height="2.4" fill={p.deep} />
      <text
        x={x + w / 2}
        y={face + 10}
        textAnchor="middle"
        fontSize="5.6"
        fontWeight="800"
        letterSpacing="1.2"
        fill={p.accentDark}
        fontFamily={SANS}
        opacity={worn ? 0.75 : 1}
      >
        {worn ? (
          <>
            DANC<tspan fillOpacity="0.12">I</tspan>NG TON<tspan fillOpacity="0.12">I</tspan>
            GHT
          </>
        ) : (
          "DANCING TONIGHT"
        )}
      </text>
      {children}
    </g>
  );
}

/** The stepped Streamline pavilion: crown steps, star finial, STARLIGHT band and lobby window. */
function Pavilion({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      {STEPS.slice()
        .reverse()
        .map(([half, top], i) => (
          <g key={top}>
            <rect x={PAV_CX - half} y={top} width={half * 2} height={GROUND - top} fill={p.wall} />
            <rect x={PAV_CX - half - 1} y={top} width={half * 2 + 2} height="2.6" fill={p.trim} />
            {i < 2 && (
              <path
                d={`M${PAV_CX - half + 4} ${top + 5}V${STEPS[2 - i - 1]![1]}M${PAV_CX + half - 4} ${top + 5}V${STEPS[2 - i - 1]![1]}`}
                stroke={p.shade}
                strokeWidth="1.6"
              />
            )}
          </g>
        ))}
      <rect x={PAV.x} y={STEPS[0]![1]} width="4" height={GROUND - STEPS[0]![1]} fill={p.shade} />
      <rect
        x={PAV.x + PAV.w - 4}
        y={STEPS[0]![1]}
        width="4"
        height={GROUND - STEPS[0]![1]}
        fill={p.deep}
        opacity="0.55"
      />
      <text
        x={PAV_CX + 0.5}
        y={STEPS[0]![1] + 9}
        textAnchor="middle"
        fontSize="7.2"
        fontWeight="800"
        letterSpacing="1.2"
        fill={p.letter}
        fontFamily={SERIF}
        opacity={worn ? 0.7 : 1}
      >
        {worn ? (
          <>
            STARLI<tspan fillOpacity="0.14">G</tspan>HT
          </>
        ) : (
          "STARLIGHT"
        )}
      </text>
      <path d={archWin(LOBBY.x - 3, LOBBY.w + 6, LOBBY.top - 3, LOBBY.sill)} fill={p.trim} />
      <path d={archWin(LOBBY.x, LOBBY.w, LOBBY.top, LOBBY.sill)} fill={p.glass} />
      <LobbyMuntins p={p} />
      <rect x={LOBBY.x - 5} y={LOBBY.sill} width={LOBBY.w + 10} height="3" fill={p.shade} />

      <rect x={SIGN.x} y={SIGN.y} width={SIGN.w} height={SIGN.h} rx="2" fill={p.board} />
      <rect
        x={SIGN.x + 1.6}
        y={SIGN.y + 1.6}
        width={SIGN.w - 3.2}
        height={SIGN.h - 3.2}
        rx="1.4"
        stroke={p.boardEdge}
        strokeWidth="1.2"
        fill="none"
      />
      <rect x={SIGN.x - 2} y={SIGN.y - 4} width={SIGN.w + 4} height="3" rx="1" fill={p.trim} />

      <rect
        x={DOORS.x - 3}
        y={DOORS.top - 4}
        width={DOORS.w + 6}
        height={GROUND - DOORS.top + 4}
        fill={p.trim}
      />
      <rect x={DOORS.x} y={DOORS.top} width={DOORS.w} height={GROUND - DOORS.top} fill={p.door} />
      <path
        d={`M${PAV_CX} ${DOORS.top}V${GROUND}M${DOORS.x + 11} ${DOORS.top}V${GROUND}M${DOORS.x + 33} ${DOORS.top}V${GROUND}`}
        stroke={p.doorDark}
        strokeWidth="1"
      />
      {[DOORS.x + 5.5, DOORS.x + 16.5, DOORS.x + 27.5, DOORS.x + 38.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={DOORS.top + 9} r="3.4" fill={p.shade} />
          <circle cx={cx} cy={DOORS.top + 9} r="2.6" fill={p.glass} />
        </g>
      ))}
      <path
        d={`M${PAV_CX - 2} ${DOORS.top + 16}v6M${PAV_CX + 2} ${DOORS.top + 16}v6`}
        stroke={worn ? DIM : "#e3c27a"}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </g>
  );
}

/** The lobby window's sunburst: a fan of glazing bars from the sill and a transom rail. */
function LobbyMuntins({ p }: { p: Paint }) {
  const cx = LOBBY.x + LOBBY.w / 2;
  const spring = LOBBY.top + LOBBY.w / 2;
  return (
    <path
      d={
        `M${LOBBY.x} ${spring}h${LOBBY.w}M${cx} ${LOBBY.top}V${LOBBY.sill}M${LOBBY.x + 8} ${spring}V${LOBBY.sill}M${LOBBY.x + LOBBY.w - 8} ${spring}V${LOBBY.sill}` +
        [-60, -30, 30, 60]
          .map((deg) => {
            const a = ((deg - 90) * Math.PI) / 180;
            return `M${cx} ${spring}L${r2(cx + Math.cos(a) * 15)} ${r2(spring + Math.sin(a) * 15)}`;
          })
          .join("")
      }
      stroke={p.frame}
      strokeWidth="0.9"
      fill="none"
    />
  );
}

/** BALLROOM in dead, cracked neon tubing with two letters burned clean away as ghost tspans. */
function DeadNeon() {
  return (
    <text
      x={SIGN.x + SIGN.w / 2 + 0.6}
      y={SIGN.y + 12.2}
      textAnchor="middle"
      fontSize="11.6"
      fontWeight="800"
      letterSpacing="1.2"
      fill="none"
      stroke={GRAY}
      strokeWidth="1.2"
      fontFamily={SERIF}
      opacity="0.8"
    >
      BA<tspan strokeOpacity="0.15">L</tspan>LRO<tspan strokeOpacity="0.15">O</tspan>M
    </text>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lit interiors
 * -------------------------------------------------------------------------------------------*/

/** A warm ballroom window at `x` with a crystal chandelier and, in some, a dancing couple. */
function BallroomWindow({ x, couple, glow }: { x: number; couple?: boolean; glow: string }) {
  const cx = x + UP_W / 2;
  return (
    <g>
      <GlowSpot cx={cx} cy={UP_TOP + 18} r={20} glow={glow} />
      <path d={archWin(x, UP_W, UP_TOP, UP_SILL)} fill="#f8e2ae" />
      <rect x={x} y={UP_SILL - 10} width={UP_W} height="10" fill="#e9c890" />
      <path d={`M${x} ${UP_SILL - 10}h${UP_W}`} stroke="#c99f62" strokeWidth="0.5" />
      <path d={`M${cx} ${UP_TOP}v6`} stroke={BROWN} strokeWidth="0.4" />
      <path d={`M${cx - 4} ${UP_TOP + 8}q4 3 8 0`} stroke="#c9953f" strokeWidth="0.7" fill="none" />
      {[-4, -2, 0, 2, 4].map((dx) => (
        <circle
          key={dx}
          cx={cx + dx}
          cy={UP_TOP + 9.4 + Math.abs(dx) * -0.3}
          r="0.9"
          fill="white"
        />
      ))}
      <circle cx={cx} cy={UP_TOP + 8} r="3" fill={GLOW_SOFT} opacity="0.7" />
      {couple && (
        <g fill="#6a4a3a" opacity="0.75">
          <circle cx={cx - 2} cy={UP_SILL - 21} r="1.5" />
          <path d={`M${cx - 3.4} ${UP_SILL - 19}h2.8l0.4 8h-3.6z`} />
          <circle cx={cx + 2.2} cy={UP_SILL - 20.4} r="1.4" />
          <path d={`M${cx + 0.8} ${UP_SILL - 18.6}h2.8l2 9h-6.4z`} fill={BEACH_CORAL_DARK} />
          <path d={`M${cx - 0.8} ${UP_SILL - 17}l2 0`} stroke="#6a4a3a" strokeWidth="0.8" />
        </g>
      )}
      <path
        d={`M${cx} ${UP_TOP}V${UP_SILL}M${x} ${UP_TOP + 16}h${UP_W}M${x} ${UP_TOP + 28}h${UP_W}`}
        stroke={FRESH.frame}
        strokeWidth="0.9"
        opacity="0.85"
      />
    </g>
  );
}

/** The lit lobby: the sunburst window glowing, portholes and slit windows warm, doors aglow. */
function LobbyLights({ glow }: { glow: string }) {
  return (
    <g>
      <GlowSpot cx={PAV_CX} cy={LOBBY.top + 28} r={30} glow={glow} />
      <path d={archWin(LOBBY.x, LOBBY.w, LOBBY.top, LOBBY.sill)} fill="#f9e6b8" />
      <path d={`M${LOBBY.x} ${LOBBY.sill - 14}h${LOBBY.w}v14h-${LOBBY.w}z`} fill="#efcf96" />
      <LobbyMuntins p={FRESH} />
      {TOWERS.map((cx) => (
        <g key={cx}>
          <GlowSpot cx={cx} cy={134} r={12} glow={glow} />
          <circle cx={cx} cy="134" r="5.6" fill="#f8e2ae" />
          <path
            d={`M${cx - 5.6} 134h11.2M${cx} 128.4v11.2`}
            stroke={FRESH.frame}
            strokeWidth="0.7"
          />
          <path d={archWin(cx - 4.6, 9.2, 149.4, 178)} fill="#f6dda4" />
          <path d={`M${cx} 154V178M${cx - 4.6} 164h9.2`} stroke={FRESH.frame} strokeWidth="0.7" />
        </g>
      ))}
      {[DOORS.x + 5.5, DOORS.x + 16.5, DOORS.x + 27.5, DOORS.x + 38.5].map((cx) => (
        <circle key={cx} cx={cx} cy={DOORS.top + 9} r="2.6" fill={GLOW_SOFT} />
      ))}
      <GlowSpot cx={PAV_CX} cy={DOORS.top + 10} r={18} glow={glow} />
      {LOWER.map((x) => (
        <g key={x}>
          <rect
            x={x}
            y={LOW_TOP}
            width={LOW_W}
            height={GROUND - LOW_TOP}
            fill="#f4dca6"
            opacity="0.9"
          />
          <path
            d={`M${x + LOW_W / 2} ${LOW_TOP}V${GROUND}M${x} ${LOW_TOP + 10}h${LOW_W}M${x} ${LOW_TOP + 20}h${LOW_W}M${x + 6} ${LOW_TOP}V${GROUND}M${x + 18} ${LOW_TOP}V${GROUND}`}
            stroke={FRESH.frame}
            strokeWidth="0.8"
          />
        </g>
      ))}
    </g>
  );
}

/** The stage ribbon microphone on its chrome stand, seen through the lobby window. */
function StageMic() {
  const x = PAV_CX;
  const y = LOBBY.sill;
  return (
    <g>
      <path d={`M${x - 5} ${y}h10`} stroke="#4a4a48" strokeWidth="1.2" strokeLinecap="round" />
      <path d={`M${x} ${y}V${y - 18}`} stroke="#8e8e8a" strokeWidth="0.9" />
      <rect
        x={x - 2.6}
        y={y - 25}
        width="5.2"
        height="7.4"
        rx="2.4"
        fill="#d9d8d2"
        stroke="#6b6b66"
        strokeWidth="0.5"
      />
      <path
        d={`M${x - 1.6} ${y - 23}h3.2M${x - 1.6} ${y - 21.4}h3.2M${x - 1.6} ${y - 19.8}h3.2`}
        stroke="#6b6b66"
        strokeWidth="0.4"
      />
      <path
        d={`M${x - 14} ${y}v-6h6v6M${x + 8} ${y}v-6h6v6`}
        stroke="#8a6a4a"
        strokeWidth="0.8"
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
      <DuneGrass x={14} y={236} s={1.1} dry />
      <DuneGrass x={64} y={234} s={0.9} dry flip />
      <DuneGrass x={250} y={234} s={1} dry />
      <DuneGrass x={306} y={238} s={1.1} dry flip />
      <DuneGrass x={130} y={234} s={0.7} dry />
      <BeachLitter x={104} y={248} s={0.9} />
      <BeachLitter x={236} y={252} s={0.8} />
      <g transform="translate(196 250) rotate(-24)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="none"
          stroke={GRAY}
          strokeWidth="1.2"
          fontFamily={SERIF}
        >
          O
        </text>
      </g>
      <PerchedGull x={CANOPY.x + CANOPY.w - 18} y={CANOPY.top + 4} s={1.1} flip />
      <PerchedGull x={TOWERS[1]} y={DRUM - 32} s={0.9} />
    </g>
  );
}

function FreshYard() {
  return (
    <g>
      {[PAV.x - 8, PAV.x + PAV.w + 8].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="242" rx="6" ry="1.4" fill={SHADOW} />
          <path d={`M${x - 4.6} 242l-1 -7h11.2l-1 7z`} fill={BEACH_CORAL} />
          <rect x={x - 6} y="233.6" width="12" height="2" rx="0.6" fill={BEACH_CORAL_LIGHT} />
          <path
            d={`M${x} 234q-1 -6 -6 -8M${x} 234q1 -7 6 -9M${x} 234q-0.4 -8 -1 -11M${x} 234q3 -4 7 -3`}
            stroke="#5f8a5a"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}
      <BoardwalkBench x={100} y={250} s={0.9} />
      <BoardwalkBench x={222} y={250} s={0.9} />
      <Seagull x={110} y={58} s={1.3} flap={0.4} />
      <Seagull x={212} y={44} s={1} flap={0.8} />
      {TOWERS.map((cx, i) => (
        <g key={cx}>
          <path d={`M${cx} ${DRUM - 45}v-7`} stroke={FRESH.frame} strokeWidth="0.6" />
          <path d={`M${cx} ${DRUM - 52}l9 2-9 2.4z`} fill={i ? SEA : BEACH_CORAL} />
        </g>
      ))}
    </g>
  );
}

/**
 * Building 31, the first of Starlight Beach: the Starlight Beach Ballroom on the boardwalk, a
 * grand Streamline seaside dance hall of cream stucco with two rounded corner towers under
 * turquoise onion domes, a long hall of round-headed oceanfront windows over a wave frieze and a
 * row of French doors under striped awnings, and a stepped entrance pavilion crowned by a star,
 * with its STARLIGHT band, a sunburst lobby window, the BALLROOM neon board and the grand marquee
 * canopy reading DANCING TONIGHT over portholed doors. Run-down, the stucco is peeling to the
 * lath and stained, the domes are patched and stripped to verdigris, the windows and doors are
 * boarded with a CLOSED card, the awnings sag in tatters, the marquee droops with dead and missing
 * bulbs, the neon has two letters gone (one lies on the cracked, sand-drifted boardwalk), the dune
 * grass is straw and the gulls have moved in; restored, the hall glows with chandeliers and
 * dancers, the BALLROOM neon blazes, every marquee bulb is lit and string lights swag the roof.
 */
export function StarlightBeachBallroom({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);

  return (
    <BeachBuildingSvg name="Starlight Beach Ballroom" ids={ids} svg={svg}>
      <PalmTree x={26} y={234} s={1.1} height={1.18} wear={palmWear} lean={-4} />
      <PalmTree x={294} y={234} s={1.02} height={1.12} wear={palmWear} lean={4} flip />

      <g>
        <Hall p={WORN} worn />
        {TOWERS.map((cx) => (
          <Tower key={cx} cx={cx} p={WORN} worn />
        ))}
        <Pavilion p={WORN} worn />
      </g>
      <g {...until(5)}>
        <Finials worn />
        <DeadNeon />
        <g transform="rotate(3 68 190)">
          <StripedAwning
            x={68}
            y={190}
            w={56}
            h={10}
            stripes={9}
            a={WORN.trimLight}
            b="#e9e3d6"
            lean={4}
            worn
          />
        </g>
        <g transform="rotate(-4 252 190)">
          <StripedAwning
            x={196}
            y={190}
            w={56}
            h={10}
            stripes={9}
            a={WORN.accent}
            b="#e9e3d6"
            lean={4}
            worn
          />
        </g>
        <Canopy p={WORN} worn>
          <BulbRow points={MARQUEE_BULBS} lit={false} r={1.2} />
        </Canopy>
      </g>
      <g {...until(1)}>
        {UPPER.map((x) => (
          <Boards key={x} x={x} y={UP_TOP + 8} w={UP_W} h={UP_SILL - UP_TOP - 10} />
        ))}
      </g>
      <g {...until(2)}>
        {LOWER.map((x) => (
          <Boards key={x} x={x} y={LOW_TOP + 2} w={LOW_W} h={GROUND - LOW_TOP - 4} />
        ))}
        <path
          d={`M${DOORS.x - 2} ${DOORS.top + 4}l${DOORS.w + 4} 18M${DOORS.x - 2} ${GROUND - 4}l${DOORS.w + 4} -16`}
          stroke="#a99c86"
          strokeWidth="3.4"
        />
        <g transform={`rotate(-5 ${PAV_CX} 214)`}>
          <rect x={PAV_CX - 13} y="208" width="26" height="10" rx="1" fill={CREAM_LIGHT} />
          <text
            x={PAV_CX}
            y="215"
            textAnchor="middle"
            fontSize="4.8"
            fontWeight="800"
            letterSpacing="0.4"
            fill={BEACH_CORAL_DARK}
            fontFamily={SANS}
          >
            CLOSED
          </text>
        </g>
      </g>
      <g {...until(5)}>
        <BoardwalkLamp x={98} y={244} s={0.9} worn />
        <BoardwalkLamp x={222} y={244} s={0.9} worn />
      </g>

      <g {...overlay(5)}>
        <Hall p={FRESH} />
        {TOWERS.map((cx) => (
          <Tower key={cx} cx={cx} p={FRESH} />
        ))}
        <Pavilion p={FRESH} />
        <Finials />
        <NeonWord
          x={SIGN.x + SIGN.w / 2}
          y={SIGN.y + 12.2}
          text="BALLROOM"
          size={11.6}
          spacing={1.2}
          lit={false}
          font={SERIF}
        />
        <StripedAwning x={68} y={190} w={56} h={10} stripes={9} a={SEA} b="#fbf6ee" lean={4} />
        <StripedAwning
          x={196}
          y={190}
          w={56}
          h={10}
          stripes={9}
          a={BEACH_CORAL}
          b="#fbf6ee"
          lean={4}
        />
        <Canopy p={FRESH}>
          <BulbRow points={MARQUEE_BULBS} lit={false} r={1.2} />
        </Canopy>
        <BoardwalkLamp x={98} y={244} s={0.9} />
        <BoardwalkLamp x={222} y={244} s={0.9} />
      </g>
      <g {...overlay(1)}>
        {UPPER.map((x, i) => (
          <BallroomWindow key={x} x={x} couple={i === 1 || i === 4} glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        <LobbyLights glow={glow} />
      </g>
      <g {...overlay(3)}>
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill="#eef3ef" />
        <path
          d={`M${WASH.x} ${WASH.y + 10}h${WASH.w}M${WASH.x} ${WASH.y + 12.6}h${WASH.w}`}
          stroke={SEA_LIGHT}
          strokeWidth="1.2"
        />
        <rect
          x={WASH.x}
          y={WASH.y}
          width={WASH.w}
          height={WASH.h}
          fill={GLOW_SOFT}
          opacity="0.55"
        />
        <path
          d={`M${WASH.x + WASH.w / 2} ${WASH.y}v${WASH.h}M${WASH.x} ${WASH.y + WASH.h / 2}h${WASH.w}`}
          stroke={FRESH.frame}
          strokeWidth="0.7"
        />
        <GlowSpot cx={WASH.x + WASH.w / 2} cy={WASH.y + WASH.h / 2} r={11} glow={glow} />
        <WaterPipe d={`M26 ${GROUND}v-26h${WASH.x - 26 - 1.6}`} valve={[26, 222]} />
      </g>
      <g {...overlay(4)}>
        <rect x={POWDER.x} y={POWDER.y} width={POWDER.w} height={POWDER.h} fill="#f6e6d6" />
        <GlowSpot cx={POWDER.x + POWDER.w / 2} cy={POWDER.y + 7} r={11} glow={glow} />
        <rect
          x={POWDER.x + 4}
          y={POWDER.y + 1.6}
          width="6"
          height="5"
          rx="2.4"
          fill="#e9e6df"
          stroke="#a9a49a"
          strokeWidth="0.4"
        />
        <g transform={`translate(${POWDER.x + 1.4} ${POWDER.y + 11}) scale(0.8)`}>
          <Sink x={0} y={0} w={14} />
        </g>
        <path
          d={`M${POWDER.x + POWDER.w / 2} ${POWDER.y}v${POWDER.h}`}
          stroke={FRESH.frame}
          strokeWidth="0.7"
          opacity="0.6"
        />
        <WaterPipe
          d={`M294 ${GROUND}v-22h-${294 - POWDER.x - POWDER.w - 1.6}`}
          valve={[294, 224]}
        />
      </g>
      <g {...layer(5)}>
        <StageMic />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={TOWERS[0] - 14} y={192} dir={-1} s={0.5} />
        <SpeakerHorn x={TOWERS[1] + 14} y={192} s={0.5} />
        <WallSpeaker x={PAV.x + 4.6} y={214} r={2.8} />
        <WallSpeaker x={PAV.x + PAV.w - 4.6} y={214} r={2.8} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={TOWERS[0] - 22} y={192} dir={-1} s={0.42} />
        <SoundWaves x={TOWERS[1] + 22} y={192} s={0.42} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={UPPER[1] + UP_W / 2} y={UP_TOP + 1.8} r={2} />
        <SmokeAlarm x={UPPER[4] + UP_W / 2} y={UP_TOP + 1.8} r={2} />
        <path d={`M256 ${GROUND}V212`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={256} y={208} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path
          d={`M${TOWERS[0]} ${STRING + 4}v3`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.7"
        />
        <AlarmBell x={TOWERS[0]} y={STRING + 10} s={0.36} />
        <StringLights
          x1={TOWERS[0] + 20}
          y1={DRUM}
          x2={PAV.x + 10}
          y2={STEPS[0]![1] + 2}
          sag={4}
          count={9}
          lit
          glow={glow}
          r={1.2}
        />
        <StringLights
          x1={PAV.x + PAV.w - 10}
          y1={STEPS[0]![1] + 2}
          x2={TOWERS[1] - 20}
          y2={DRUM}
          sag={4}
          count={9}
          lit
          glow={glow}
          r={1.2}
        />
        <GlowSpot cx={PAV_CX} cy={SIGN.y + 8} r={44} glow={glow} />
        <NeonWord
          x={SIGN.x + SIGN.w / 2}
          y={SIGN.y + 12.2}
          text="BALLROOM"
          size={11.6}
          spacing={1.2}
          lit
          neon={neon}
          tube={NEON_CORAL.tube}
          core={NEON_CORAL.core}
          font={SERIF}
        />
        <BulbRow points={SIGN_BULBS} lit glow={glow} r={1.1} />
        <Canopy p={FRESH}>
          <BulbRow points={MARQUEE_BULBS} lit glow={glow} r={1.2} />
          <rect
            x={CANOPY.x}
            y={CANOPY.soffit}
            width={CANOPY.w}
            height="2.4"
            fill={GLOW}
            opacity="0.7"
          />
        </Canopy>
        <path
          d={`M${CANOPY.x + 4} ${CANOPY.soffit + 3}h${CANOPY.w - 8}`}
          stroke={GLOW_DEEP}
          strokeWidth="3"
          opacity="0.25"
        />
        <BoardwalkLamp x={98} y={244} s={0.9} lit glow={glow} />
        <BoardwalkLamp x={222} y={244} s={0.9} lit glow={glow} />
        <FreshYard />
        <path
          d={`M${DOORS.x} ${GROUND + 2}h${DOORS.w}`}
          stroke={GLOW}
          strokeWidth="2"
          opacity="0.35"
        />
      </g>
    </BeachBuildingSvg>
  );
}
