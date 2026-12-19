import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { PalmTree } from "./harmony-kit";
import { BROWN, CREAM_LIGHT, GLOW, GLOW_DEEP, GLOW_SOFT, GRAY, GRAY_LIGHT, SHADOW } from "./palette";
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
  BOARDWALK,
  BOARDWALK_DARK,
  SEA,
  SEA_DARK,
  SEA_DEEP,
  SEA_LIGHT,
  SEASIDE_STUCCO,
  SEASIDE_STUCCO_DEEP,
  SEASIDE_STUCCO_SHADE,
  SUNSET,
} from "./starlight-beach";
import {
  BeachBuildingSvg,
  BeachLitter,
  BoardwalkBench,
  BoardwalkLamp,
  DuneGrass,
  GhostNeon,
  LitPane,
  NEON_CORAL,
  NEON_SEA,
  PeeledStucco,
  PerchedGull,
  SANS,
  Seagull,
} from "./starlight-beach-kit";

const FRESH = {
  wall: BEACH_CORAL,
  wallLight: BEACH_CORAL_LIGHT,
  wallDark: BEACH_CORAL_DARK,
  cream: SEASIDE_STUCCO,
  creamShade: SEASIDE_STUCCO_SHADE,
  creamDeep: SEASIDE_STUCCO_DEEP,
  roof: SEA,
  roofDark: SEA_DARK,
  roofLight: SEA_LIGHT,
  trim: SEA_DARK,
  frame: "#2f6f6c",
  glass: "#cfe6e6",
  block: "#d9ecea",
  blockEdge: "#9fc4c0",
  door: "#2f6f6c",
  doorDark: "#225452",
  board: SEA_DEEP,
  boardEdge: SEASIDE_STUCCO,
  letter: SEASIDE_STUCCO,
  wood: BOARDWALK,
  woodDark: BOARDWALK_DARK,
};
type Paint = typeof FRESH;
const WORN: Paint = {
  ...wornPaint(FRESH),
  roof: "#8ea39b",
  roofDark: "#72857e",
  roofLight: "#a9bab2",
  glass: "#8f968f",
  block: "#a8aca4",
  blockEdge: "#8b8f88",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const PLANK = "#a99c86";
const CONDUIT = "#b23a2e";
const RUST = "#a8754e";

const GROUND = 232;
/** The barrel vault's front arch: springs at (`L`, `SPRING`) and (`R`, `SPRING`), crown at `CROWN`. */
const L = 30;
const R = 290;
const SPRING = 152;
const CTRL = 56;
/** The roof shell's outer edge, standing proud of the facade arch. */
const OUT = { l: 22, r: 298, spring: 154, ctrl: 40 };
/** A point on the facade arch at `u` (0 west spring, 1 east spring), `inset` below the edge. */
const archAt = (u: number, inset = 0): [number, number] => [
  r2(L + (R - L) * u),
  r2((1 - u) ** 2 * SPRING + 2 * (1 - u) * u * CTRL + u ** 2 * SPRING + inset),
];
const outAt = (u: number): [number, number] => [
  r2(OUT.l + (OUT.r - OUT.l) * u),
  r2((1 - u) ** 2 * OUT.spring + 2 * (1 - u) * u * OUT.ctrl + u ** 2 * OUT.spring),
];
const ARCH = `M${L} ${SPRING}Q160 ${CTRL} ${R} ${SPRING}`;
const BODY = `${ARCH}V${GROUND}H${L}Z`;
const ROOF_BAND = `M${OUT.l} ${OUT.spring}Q160 ${OUT.ctrl} ${OUT.r} ${OUT.spring}L${R} ${SPRING}Q160 ${CTRL} ${L} ${SPRING}Z`;

/** Glass-block clerestory windows (x), `HIGH_W` × `HIGH_H` from `HIGH_Y`. */
const HIGH = [42, 70, 98, 202, 230, 258] as const;
const HIGH_W = 20;
const HIGH_H = 14;
const HIGH_Y = 158;
/** Streamline speed bands across the wings. */
const BANDS = [176, 179.4] as const;
/** The skate rental window (west) and snack bar window (east) under their awnings. */
const SKATES = { x: 44, y: 200, w: 44, h: 22 };
const SNACK = { x: 232, y: 200, w: 44, h: 22 };
const AWNING_Y = 190;
const WASH = { x: 104, y: 202, w: 12, h: 13 };
const OFFICE = { x: 204, y: 202, w: 12, h: 13 };
/** The cream entrance pylon, the announcer's booth window, marquee canopy and doors. */
const PYLON = { x: 130, w: 60, top: 150 };
const PY_CX = PYLON.x + PYLON.w / 2;
const BOOTH = { x: 146, y: 155, w: 28, h: 16 };
const CANOPY = { x: 118, w: 84, top: 180, face: 184, soffit: 194 };
const DOORS = { x: 140, w: 40, top: 199 };
/** The ROLLER RINK sign board under the crown and the neon skate on its roof frame. */
const SIGN = { x: 92, y: 122, w: 136, h: 24 };
const SKATE = { x: 160, y: 90, s: 1.15 };

const ARCH_BULBS: [number, number][] = Array.from({ length: 23 }, (_, i) =>
  archAt((i + 0.5) / 23, 2.4),
);
const CANOPY_BULBS: [number, number][] = Array.from({ length: 14 }, (_, i): [number, number] => [
  r2(CANOPY.x + 4 + i * 5.85),
  CANOPY.face + 0.4,
]);

/* ---------------------------------------------------------------------------------------------
 * The hall
 * -------------------------------------------------------------------------------------------*/

/** A glass-block clerestory window at `x`: a 4 × 3 grid of blocks in a cream surround. */
function GlassBlocks({ x, p, worn }: { x: number; p: Paint; worn?: boolean }) {
  const bw = HIGH_W / 4;
  const bh = HIGH_H / 3;
  return (
    <g>
      <rect x={x - 2} y={HIGH_Y - 2} width={HIGH_W + 4} height={HIGH_H + 4} rx="1" fill={p.cream} />
      <rect x={x} y={HIGH_Y} width={HIGH_W} height={HIGH_H} fill={p.block} />
      <path
        d={
          [1, 2, 3].map((k) => `M${r2(x + k * bw)} ${HIGH_Y}v${HIGH_H}`).join("") +
          [1, 2].map((k) => `M${x} ${r2(HIGH_Y + k * bh)}h${HIGH_W}`).join("")
        }
        stroke={p.blockEdge}
        strokeWidth="0.7"
      />
      <path
        d={`M${x + 1} ${HIGH_Y + 1}h3M${x + 6} ${HIGH_Y + 1}h3M${x + 11} ${HIGH_Y + 1}h3M${x + 16} ${HIGH_Y + 1}h3`}
        stroke="white"
        strokeWidth="0.6"
        opacity={worn ? 0.15 : 0.6}
      />
      <rect x={x - 3} y={HIGH_Y + HIGH_H + 1.6} width={HIGH_W + 6} height="2" fill={p.creamShade} />
      {worn && (
        <g>
          <rect x={r2(x + bw)} y={HIGH_Y} width={r2(bw)} height={r2(bh)} fill="#4f4338" opacity="0.85" />
          <rect
            x={r2(x + bw * 2)}
            y={r2(HIGH_Y + bh * 2)}
            width={r2(bw)}
            height={r2(bh)}
            fill="#4f4338"
            opacity="0.7"
          />
          <path
            d={`M${x + 12} ${HIGH_Y + 5}l3 3-2 3M${x + 3} ${HIGH_Y + 9}l4 2`}
            stroke="white"
            strokeWidth="0.5"
            opacity="0.5"
          />
        </g>
      )}
    </g>
  );
}

/** The barrel vault: its seamed roof shell standing proud of the coral facade arch. */
function Vault({ p, worn }: { p: Paint; worn?: boolean }) {
  const seams = Array.from({ length: 27 }, (_, k) => {
    const u = (k + 0.5) / 27;
    const [ix, iy] = archAt(u);
    const [ox, oy] = outAt(u);
    return `M${ix} ${iy}L${ox} ${oy}`;
  }).join("");
  return (
    <g>
      <path d={ROOF_BAND} fill={p.roof} />
      <path d={seams} stroke={p.roofDark} strokeWidth="0.6" opacity="0.8" />
      <path
        d={`M${OUT.l + 2} ${OUT.spring - 1}Q160 ${OUT.ctrl + 1.6} ${OUT.r - 2} ${OUT.spring - 1}`}
        stroke={p.roofLight}
        strokeWidth="1"
        fill="none"
        opacity={worn ? 0.35 : 0.8}
      />
      <path d={ARCH} stroke={p.roofDark} strokeWidth="1.4" fill="none" />
      <rect x={OUT.l - 2} y={OUT.spring - 1} width="10" height="4" rx="1" fill={p.roofDark} />
      <rect x={OUT.r - 8} y={OUT.spring - 1} width="10" height="4" rx="1" fill={p.roofDark} />
      {worn && (
        <g>
          <path d="M70 120l7 -4 3 4-6 3zM232 116l6 2 0 4-6-1z" fill="#4f5a54" opacity="0.85" />
          <path d="M120 104l8 -2 1 5-8 1z" fill={RUST} opacity="0.55" />
          <path
            d="M58 132v10M98 114v12M210 112v10M262 128v12"
            stroke={RUST}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
      )}
    </g>
  );
}

/** The coral hall under the vault: speed bands, clerestory glass blocks, counter windows. */
function Hall({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d={BODY} fill={p.wall} />
      <path
        d={`M${L} ${SPRING}Q160 ${CTRL + 14} ${R} ${SPRING}V${SPRING + 6}H${L}Z`}
        fill={p.wallLight}
        opacity={worn ? 0.15 : 0.3}
      />
      <path
        d={`M${L + 26} ${SPRING}Q160 ${CTRL + 30} ${R - 26} ${SPRING}`}
        stroke={p.wallDark}
        strokeWidth="0.8"
        fill="none"
        opacity="0.5"
      />
      <rect x={L} y={SPRING} width={R - L} height="4" fill={p.cream} />
      <path d={`M${L} ${SPRING + 4}H${R}`} stroke={p.trim} strokeWidth="0.8" />
      <rect x={L} y={SPRING} width="6" height={GROUND - SPRING} fill="white" opacity={worn ? 0.05 : 0.14} />
      <rect x={R - 8} y={SPRING} width="8" height={GROUND - SPRING} fill={p.wallDark} opacity="0.35" />
      {HIGH.map((x) => (
        <GlassBlocks key={x} x={x} p={p} worn={worn} />
      ))}
      {BANDS.map((y) => (
        <g key={y}>
          <path d={`M${L} ${y}H${PYLON.x}M${PYLON.x + PYLON.w} ${y}H${R}`} stroke={p.cream} strokeWidth="1.6" />
        </g>
      ))}
      <path
        d={`M${L} ${BANDS[1] + 2.6}H${PYLON.x}M${PYLON.x + PYLON.w} ${BANDS[1] + 2.6}H${R}`}
        stroke={p.trim}
        strokeWidth="0.8"
      />
      {[SKATES, SNACK].map((r) => (
        <g key={r.x}>
          <rect x={r.x - 2.4} y={r.y - 2} width={r.w + 4.8} height={r.h + 4} fill={p.cream} />
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={p.glass} />
          <path
            d={`M${r.x + r.w / 2} ${r.y}v${r.h}`}
            stroke={p.frame}
            strokeWidth="0.8"
          />
          <rect x={r.x - 4} y={r.y + r.h} width={r.w + 8} height="3.4" rx="0.6" fill={p.wood} />
          <path d={`M${r.x - 4} ${r.y + r.h + 3.4}h${r.w + 8}`} stroke={p.woodDark} strokeWidth="0.8" />
        </g>
      ))}
      <CounterLabel x={SKATES.x + SKATES.w / 2} text="SKATE RENTAL" ghost={worn ? 7 : -1} p={p} />
      <CounterLabel x={SNACK.x + SNACK.w / 2} text="SNACK BAR" ghost={worn ? 2 : -1} p={p} />
      {[WASH, OFFICE].map((r) => (
        <g key={r.x}>
          <rect x={r.x - 1.6} y={r.y - 1.6} width={r.w + 3.2} height={r.h + 3.2} rx="1" fill={p.cream} />
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={p.glass} />
          <path
            d={`M${r.x} ${r.y + r.h / 2}h${r.w}`}
            stroke={p.frame}
            strokeWidth="0.6"
          />
        </g>
      ))}
      <rect x={L} y={GROUND - 7} width={R - L} height="7" fill={p.wallDark} />
      <path d={`M${L} ${GROUND - 7}H${R}`} stroke={p.cream} strokeWidth="0.8" />
      {worn && (
        <g>
          <PeeledStucco x={52} y={138} s={1} wall={p.wallDark} />
          <PeeledStucco x={244} y={136} s={0.9} wall={p.wallDark} />
          <PeeledStucco x={98} y={186} s={0.7} wall={p.wallDark} />
          <PeeledStucco x={252} y={184} s={0.8} wall={p.wallDark} />
          <Grime
            streaks="M48 176v22M92 160v38M120 150v60M200 150v46M226 176v22M282 158v58"
            flecks={[
              [66, 186],
              [214, 186],
              [276, 210],
            ]}
          />
          <path
            d="M36 166l5 4-2 4 4 5M286 170l-4 5 2 3-3 6M110 160l3 6-2 4"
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

/** Painted counter lettering over a window, with one flaked letter as a ghost `<tspan>`. */
function CounterLabel({ x, text, ghost, p }: { x: number; text: string; ghost: number; p: Paint }) {
  return (
    <text
      x={x}
      y={AWNING_Y - 3.6}
      textAnchor="middle"
      fontSize="5"
      fontWeight="800"
      letterSpacing="0.7"
      fill={p.cream}
      fontFamily={SANS}
      opacity={ghost >= 0 ? 0.75 : 1}
    >
      {ghost >= 0
        ? text.split("").map((ch, i) => (
            <tspan key={`${ch}-${i}`} fillOpacity={i === ghost ? 0.12 : undefined}>
              {ch}
            </tspan>
          ))
        : text}
    </text>
  );
}

/** The cream entrance pylon: fluted edges, the announcer's booth window and the double doors. */
function Pylon({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={PYLON.x} y={PYLON.top} width={PYLON.w} height={GROUND - PYLON.top} fill={p.cream} />
      <rect x={PYLON.x} y={PYLON.top} width="4" height={GROUND - PYLON.top} fill="white" opacity={worn ? 0.06 : 0.28} />
      <rect
        x={PYLON.x + PYLON.w - 5}
        y={PYLON.top}
        width="5"
        height={GROUND - PYLON.top}
        fill={p.creamDeep}
        opacity="0.6"
      />
      <path
        d={`M${PYLON.x + 7} ${PYLON.top + 3}V${CANOPY.top - 2}M${PYLON.x + 10} ${PYLON.top + 3}V${CANOPY.top - 2}M${PYLON.x + PYLON.w - 7} ${PYLON.top + 3}V${CANOPY.top - 2}M${PYLON.x + PYLON.w - 10} ${PYLON.top + 3}V${CANOPY.top - 2}`}
        stroke={p.trim}
        strokeWidth="1"
        opacity="0.75"
      />
      <rect x={PYLON.x - 2} y={PYLON.top - 3} width={PYLON.w + 4} height="3.4" rx="1" fill={p.trim} />
      <rect
        x={BOOTH.x - 2.4}
        y={BOOTH.y - 2.4}
        width={BOOTH.w + 4.8}
        height={BOOTH.h + 4.8}
        rx="5"
        fill={p.trim}
      />
      <rect x={BOOTH.x} y={BOOTH.y} width={BOOTH.w} height={BOOTH.h} rx="3.6" fill={p.glass} />
      <path
        d={`M${PY_CX} ${BOOTH.y}v${BOOTH.h}`}
        stroke={p.frame}
        strokeWidth="0.8"
      />
      <path
        d={`M${BOOTH.x + 3} ${BOOTH.y + 2}l5 0`}
        stroke="white"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity={worn ? 0.2 : 0.6}
      />
      <rect x={BOOTH.x - 4} y={BOOTH.y + BOOTH.h + 2.4} width={BOOTH.w + 8} height="2" fill={p.creamShade} />
      <rect
        x={DOORS.x - 3}
        y={DOORS.top - 3}
        width={DOORS.w + 6}
        height={GROUND - DOORS.top + 3}
        fill={p.trim}
      />
      <rect x={DOORS.x} y={DOORS.top} width={DOORS.w} height={GROUND - DOORS.top} fill={p.door} />
      {[DOORS.x + 2.6, PY_CX + 1.4].map((x) => (
        <rect key={x} x={x} y={DOORS.top + 3} width="16" height="18" rx="1.2" fill={p.glass} />
      ))}
      <path
        d={`M${PY_CX} ${DOORS.top}V${GROUND}`}
        stroke={p.doorDark}
        strokeWidth="1.2"
      />
      <path
        d={`M${PY_CX - 2.4} ${DOORS.top + 23}v5M${PY_CX + 2.4} ${DOORS.top + 23}v5`}
        stroke={worn ? DIM : "#e3c27a"}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d={`M${DOORS.x} ${GROUND - 3}h${DOORS.w}`}
        stroke={worn ? DIM : "#e3c27a"}
        strokeWidth="0.8"
        opacity="0.8"
      />
      {worn && (
        <g>
          <PeeledStucco x={PYLON.x + 38} y={PYLON.top + 6} s={0.6} wall={p.creamDeep} />
          <path
            d={`M${BOOTH.x + 18} ${BOOTH.y}l-4 6 3 3-5 7M${BOOTH.x + 18} ${BOOTH.y}l6 7`}
            stroke="white"
            strokeWidth="0.6"
            opacity="0.6"
          />
          <path d={`M${BOOTH.x + 20} ${BOOTH.y + 1}l6 2 0 6-5-2z`} fill="#4f4338" opacity="0.8" />
        </g>
      )}
    </g>
  );
}

/** The marquee canopy over the doors, its fascia reading SKATE TONIGHT. */
function Canopy({ p, worn, children }: { p: Paint; worn?: boolean; children?: ReactNode }) {
  const { x, w, top, face, soffit } = CANOPY;
  return (
    <g transform={worn ? `rotate(-2.2 ${x + w - 6} ${face})` : undefined}>
      <path d={`M${x + 6} ${top}H${x + w - 6}L${x + w} ${face}H${x}Z`} fill={p.creamShade} />
      <path d={`M${x + 6} ${top}H${x + w - 6}`} stroke={p.trim} strokeWidth="1" />
      <rect x={x} y={face} width={w} height={soffit - face} rx="1" fill={p.cream} />
      <rect x={x} y={face} width={w} height="2.4" fill={p.roof} />
      <rect x={x} y={soffit - 2.4} width={w} height="2.4" fill={p.roof} />
      <rect x={x + 2} y={soffit} width={w - 4} height="2" fill={p.creamDeep} />
      <text
        x={x + w / 2}
        y={face + 7.6}
        textAnchor="middle"
        fontSize="4.6"
        fontWeight="800"
        letterSpacing="1"
        fill={p.wallDark}
        fontFamily={SANS}
        opacity={worn ? 0.75 : 1}
      >
        {worn ? (
          <>
            SK<tspan fillOpacity="0.12">A</tspan>TE TONI<tspan fillOpacity="0.12">G</tspan>HT
          </>
        ) : (
          "SKATE TONIGHT"
        )}
      </text>
      {children}
    </g>
  );
}

/** The ROLLER RINK board under the crown: a teal panel with a cream double border. */
function SignBoard({ p }: { p: Paint }) {
  return (
    <g>
      <rect x={SIGN.x - 2} y={SIGN.y - 2} width={SIGN.w + 4} height={SIGN.h + 4} rx="4" fill={p.trim} />
      <rect x={SIGN.x} y={SIGN.y} width={SIGN.w} height={SIGN.h} rx="3" fill={p.board} />
      <rect
        x={SIGN.x + 2}
        y={SIGN.y + 2}
        width={SIGN.w - 4}
        height={SIGN.h - 4}
        rx="2"
        stroke={p.boardEdge}
        strokeWidth="0.8"
        fill="none"
        opacity="0.6"
      />
      <path
        d={`M${SIGN.x + 20} ${SIGN.y + SIGN.h + 2}v6M${SIGN.x + SIGN.w - 20} ${SIGN.y + SIGN.h + 2}v6`}
        stroke={p.frame}
        strokeWidth="1"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * The neon skate
 * -------------------------------------------------------------------------------------------*/

const SKATE_BOOT = "M-12 -6V-25h8l2 7 9 2.4c4.4 1 7 3.4 7 9.6zM-14 -6h28";
const SKATE_LACE = "M-10 -25v-2.4h6M-9 -21h5M-9 -17h6.4M-9 -13h8";
const SKATE_WHEELS =
  "M-8 -1m-3.4 0a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M8 -1m-3.4 0a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M16.4 -5.4m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0";

/** The steel frame that carries the skate over the crown of the vault. */
function SkateFrame({ worn }: { worn?: boolean }) {
  const steel = worn ? "#7f7a70" : "#3f4a4c";
  return (
    <g>
      <path
        d={`M${SKATE.x - 14} ${SKATE.y + 4}L${SKATE.x - 18} 101M${SKATE.x + 14} ${SKATE.y + 4}L${SKATE.x + 18} 101M${SKATE.x - 15} ${SKATE.y + 8}H${SKATE.x + 15}`}
        stroke={steel}
        strokeWidth="1.2"
      />
      <path
        d={`M${SKATE.x - 16} ${SKATE.y + 4}H${SKATE.x + 16}`}
        stroke={steel}
        strokeWidth="1.6"
      />
    </g>
  );
}

/** The roller-skate outline in neon tubing. Dark, the toe end hangs loose and a wheel is gone. */
function Skate({ lit, neon }: { lit?: boolean; neon?: string }) {
  const at = `translate(${SKATE.x} ${SKATE.y}) scale(${SKATE.s})`;
  if (!lit) {
    return (
      <g transform={`${at} rotate(-7 -14 -6)`} fill="none" strokeLinejoin="round" strokeLinecap="round">
        <g stroke={GRAY} strokeWidth="1.1" opacity="0.8">
          <path d={SKATE_BOOT} />
          <path d={SKATE_LACE} strokeOpacity="0.5" />
          <path d="M-8 -1m-3.4 0a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0" />
          <path d="M8 -1m-3.4 0a3.4 3.4 0 1 0 6.8 0" strokeOpacity="0.35" />
        </g>
        <path d="M14 -6q2 4 0 8" stroke={GRAY_LIGHT} strokeWidth="0.6" />
      </g>
    );
  }
  return (
    <g transform={at} fill="none" strokeLinejoin="round" strokeLinecap="round">
      {neon && (
        <g stroke={NEON_SEA.tube} strokeWidth="3.2" filter={`url(#${neon})`}>
          <path d={SKATE_BOOT} />
          <path d={SKATE_WHEELS} />
        </g>
      )}
      <g stroke={NEON_SEA.tube} strokeWidth="1.7">
        <path d={SKATE_BOOT} />
        <path d={SKATE_WHEELS} />
      </g>
      <path d={SKATE_LACE} stroke={NEON_CORAL.tube} strokeWidth="1.2" />
      <g stroke={NEON_SEA.core} strokeWidth="0.6">
        <path d={SKATE_BOOT} />
        <path d={SKATE_WHEELS} />
      </g>
      <path d={SKATE_LACE} stroke={NEON_CORAL.core} strokeWidth="0.45" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lit interiors
 * -------------------------------------------------------------------------------------------*/

/** A lit clerestory: glowing glass blocks with the rink's warm light behind them. */
function LitBlocks({ x, glow }: { x: number; glow: string }) {
  const bw = HIGH_W / 4;
  const bh = HIGH_H / 3;
  return (
    <g>
      <LitPane x={x} y={HIGH_Y} w={HIGH_W} h={HIGH_H} glow={glow} fill="#f8e4b2" />
      <path
        d={
          [1, 2, 3].map((k) => `M${r2(x + k * bw)} ${HIGH_Y}v${HIGH_H}`).join("") +
          [1, 2].map((k) => `M${x} ${r2(HIGH_Y + k * bh)}h${HIGH_W}`).join("")
        }
        stroke="#e0bf86"
        strokeWidth="0.7"
      />
      <path
        d={`M${x + 1.4} ${HIGH_Y + 1.4}h2.4M${x + 6.4} ${HIGH_Y + 1.4}h2.4M${x + 11.4} ${HIGH_Y + 1.4}h2.4M${x + 16.4} ${HIGH_Y + 1.4}h2.4`}
        stroke="white"
        strokeWidth="0.6"
        opacity="0.8"
      />
    </g>
  );
}

/** The skate rental counter, lit: cubbies of skates behind the counter and a pair on the shelf. */
function RentalCounter({ glow }: { glow: string }) {
  const { x, y, w, h } = SKATES;
  return (
    <g>
      <LitPane x={x} y={y} w={w} h={h} glow={glow} />
      <rect x={x} y={y + h - 7} width={w} height="7" fill="#e5c48c" />
      <path d={`M${x} ${y + 8}h${w}M${x} ${y + 15}h${w}`} stroke={BOARDWALK_DARK} strokeWidth="0.8" />
      {[0, 1].map((row) =>
        Array.from({ length: 6 }, (_, k) => {
          const sx = x + 3 + k * 7;
          const sy = y + 7 + row * 7;
          return (
            <g key={`${row}-${k}`}>
              <path
                d={`M${sx} ${sy}v-4.4h2.6l0.8 1.8 2 0.8v1.8z`}
                fill={(k + row) % 3 ? "#f4efe4" : "#5a3d2e"}
              />
              <circle cx={sx + 1} cy={sy + 0.4} r="0.7" fill="#3a3530" />
              <circle cx={sx + 4.4} cy={sy + 0.4} r="0.7" fill="#3a3530" />
            </g>
          );
        }),
      )}
      <path d={`M${x + w / 2} ${y}v${h}`} stroke={FRESH.frame} strokeWidth="0.8" opacity="0.8" />
      <g transform={`translate(${x + 30} ${y + h - 0.4})`}>
        <path d="M0 0v-4.6h3l0.8 2 2.4 0.8v1.8z" fill="#f4efe4" stroke="#b6ab98" strokeWidth="0.3" />
        <circle cx="1.2" cy="0.4" r="0.8" fill={BEACH_CORAL_DARK} />
        <circle cx="5" cy="0.4" r="0.8" fill={BEACH_CORAL_DARK} />
      </g>
      <g fill="#6a4a3a" opacity="0.75">
        <circle cx={x + 11} cy={y + h - 12} r="1.6" />
        <path d={`M${x + 9} ${y + h - 10.4}h4l0.6 4h-5.2z`} fill={SEA_DARK} />
      </g>
    </g>
  );
}

/** The snack bar, lit: the sink and its tap, a red-and-white popcorn box and a soda dispenser. */
function SnackCounter({ glow }: { glow: string }) {
  const { x, y, w, h } = SNACK;
  return (
    <g>
      <LitPane x={x} y={y} w={w} h={h} glow={glow} />
      <rect x={x} y={y + h - 7} width={w} height="7" fill="#e5c48c" />
      <rect x={x + 2} y={y + 2} width="18" height="6" rx="0.8" fill={SEA_DEEP} />
      <text
        x={x + 11}
        y={y + 6.4}
        textAnchor="middle"
        fontSize="3.2"
        fontWeight="800"
        fill={GLOW_SOFT}
        fontFamily={SANS}
      >
        HOT DOGS
      </text>
      <g transform={`translate(${x + 8} ${y + h - 7}) scale(0.8)`}>
        <Sink x={0} y={0} w={12} />
      </g>
      <g transform={`translate(${x + 28} ${y + h - 7})`}>
        <path d="M-3.4 0l-0.8 -8h8.4l-0.8 8z" fill="#fbf4e8" />
        <path d="M-2.6 0l-0.6 -8h1.6l0.4 8zM0.6 0l0.2 -8h1.6l-0.4 8z" fill={BEACH_CORAL} />
        <path d="M-4 -8q4 -4 8 0" fill="#fff4cf" />
        <circle cx="-1.4" cy="-9" r="1" fill="#fff4cf" />
        <circle cx="1.6" cy="-9.4" r="1" fill="#fff4cf" />
      </g>
      <g transform={`translate(${x + 37} ${y + h - 7})`}>
        <rect x="-3.6" y="-11" width="7.2" height="11" rx="1" fill={CREAM_LIGHT} stroke="#b6ab98" strokeWidth="0.3" />
        <rect x="-2.6" y="-9.6" width="5.2" height="3.4" rx="0.6" fill={BEACH_CORAL} />
        <path d="M-1.4 -4v1.6M1.4 -4v1.6" stroke="#8e8e8a" strokeWidth="0.6" />
      </g>
      <path d={`M${x + w / 2} ${y}v${h - 7}`} stroke={FRESH.frame} strokeWidth="0.8" opacity="0.7" />
    </g>
  );
}

/** The lit rink through the open doors: maple floor, a mirror ball and couples skating past. */
function RinkInterior({ glow }: { glow: string }) {
  const panes = [DOORS.x + 2.6, PY_CX + 1.4];
  return (
    <g>
      <GlowSpot cx={PY_CX} cy={DOORS.top + 14} r={30} glow={glow} />
      {panes.map((x) => (
        <rect key={x} x={x} y={DOORS.top + 3} width="16" height="18" rx="1.2" fill="#f8e2ae" />
      ))}
      {panes.map((x) => (
        <rect key={`f${x}`} x={x} y={DOORS.top + 14} width="16" height="7" fill="#e2b67a" />
      ))}
      <path
        d={`M${DOORS.x + 2.6} ${DOORS.top + 17}h16M${PY_CX + 1.4} ${DOORS.top + 17}h16`}
        stroke="#c99f62"
        strokeWidth="0.5"
      />
      <circle cx={PY_CX - 9} cy={DOORS.top + 6} r="2.2" fill="#e9eef0" stroke="#9aa4a6" strokeWidth="0.3" />
      <path
        d={`M${PY_CX - 9} ${DOORS.top + 3}v0.8M${PY_CX - 12} ${DOORS.top + 8}l-2 1.4M${PY_CX - 6} ${DOORS.top + 8}l2 1.4`}
        stroke="white"
        strokeWidth="0.5"
      />
      <g opacity="0.8">
        <circle cx={DOORS.x + 8} cy={DOORS.top + 9.4} r="1.3" fill="#6a4a3a" />
        <path d={`M${DOORS.x + 6.6} ${DOORS.top + 10.8}h2.8l1.8 5.4h-5.4z`} fill={BEACH_CORAL_DARK} />
        <path d={`M${DOORS.x + 7} ${DOORS.top + 16.2}l-1.4 3M${DOORS.x + 9.6} ${DOORS.top + 16.2}l2 3`} stroke="#6a4a3a" strokeWidth="0.7" />
        <circle cx={DOORS.x + 13.4} cy={DOORS.top + 9.8} r="1.3" fill="#6a4a3a" />
        <path d={`M${DOORS.x + 12} ${DOORS.top + 11.2}h2.8l0.4 5h-3.6z`} fill={SEA_DARK} />
        <path d={`M${DOORS.x + 12.4} ${DOORS.top + 16.2}l-1 3M${DOORS.x + 14.4} ${DOORS.top + 16.2}l1.4 3`} stroke="#6a4a3a" strokeWidth="0.7" />
        <path d={`M${DOORS.x + 9.4} ${DOORS.top + 12}l2.6 0.4`} stroke="#6a4a3a" strokeWidth="0.7" />
        <circle cx={PY_CX + 10} cy={DOORS.top + 10} r="1.3" fill="#6a4a3a" />
        <path d={`M${PY_CX + 8.6} ${DOORS.top + 11.4}h2.8l1.6 5h-5.6z`} fill={SUNSET} />
        <path d={`M${PY_CX + 9} ${DOORS.top + 16.4}l-2 2.6M${PY_CX + 11.4} ${DOORS.top + 16.4}l1 3`} stroke="#6a4a3a" strokeWidth="0.7" />
      </g>
      <path d={`M${PY_CX} ${DOORS.top}V${GROUND}`} stroke={FRESH.doorDark} strokeWidth="1.2" />
    </g>
  );
}

/** The announcer at his ribbon microphone, seen through the booth window. */
function AnnouncerMic({ glow }: { glow: string }) {
  const { x, y, w, h } = BOOTH;
  return (
    <g>
      <GlowSpot cx={x + w / 2} cy={y + h / 2} r={18} glow={glow} />
      <rect x={x} y={y} width={w} height={h} rx="3.6" fill="#f8e2ae" />
      <rect x={x} y={y + h - 4} width={w} height="4" fill="#d9b27a" />
      <g fill="#6a4a3a" opacity="0.8">
        <circle cx={x + 8} cy={y + 6.4} r="2" />
        <path d={`M${x + 4.6} ${y + h - 4}q0 -5 3.4 -5.4q3.4 0.4 3.4 5.4z`} />
        <path d={`M${x + 5.6} ${y + 4.6}h4.8l-0.6 -1.4h-3.6z`} fill={BROWN} />
      </g>
      <path d={`M${x + 18} ${y + h - 4}v-6`} stroke="#8e8e8a" strokeWidth="0.8" />
      <rect x={x + 16.4} y={y + 3} width="3.2" height="5" rx="1.4" fill="#d9d8d2" stroke="#6b6b66" strokeWidth="0.4" />
      <path d={`M${x + 17} ${y + 4.4}h2M${x + 17} ${y + 5.8}h2`} stroke="#6b6b66" strokeWidth="0.3" />
      <path d={`M${x + w / 2 + 4} ${y}v${h}`} stroke={FRESH.frame} strokeWidth="0.8" opacity="0.6" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <DuneGrass x={36} y={236} s={1} dry />
      <DuneGrass x={126} y={234} s={0.8} dry flip />
      <DuneGrass x={286} y={236} s={1.1} dry />
      <DuneGrass x={200} y={234} s={0.7} dry />
      <BeachLitter x={98} y={248} s={0.9} />
      <BeachLitter x={252} y={250} s={0.8} />
      <g transform="translate(190 250) rotate(18)">
        <path d="M-6 0v-4.6h3.6l1 2 3 1v1.6z" fill="#cfc6b6" stroke="#8f8678" strokeWidth="0.4" />
        <path d="M-7 0h11" stroke="#6f6a62" strokeWidth="0.8" />
        <circle cx="-4.4" cy="1.4" r="1.3" fill="#6f6a62" />
      </g>
      <circle cx="206" cy="253" r="1.3" fill="#6f6a62" />
      <g transform="translate(64 252) rotate(-20)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="none"
          stroke={GRAY}
          strokeWidth="1.1"
          fontFamily={SANS}
        >
          L
        </text>
      </g>
      <PerchedGull x={CANOPY.x + 12} y={CANOPY.top + 1} s={1} />
      <PerchedGull x={SKATE.x + 16} y={SKATE.y + 4} s={0.9} flip />
      <PerchedGull x={OUT.r - 4} y={OUT.spring - 1} s={0.9} flip />
    </g>
  );
}

function FreshYard() {
  return (
    <g>
      {[PYLON.x - 8, PYLON.x + PYLON.w + 8].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="242" rx="6" ry="1.4" fill={SHADOW} />
          <path d={`M${x - 4.6} 242l-1 -7h11.2l-1 7z`} fill={SEA} />
          <rect x={x - 6} y="233.6" width="12" height="2" rx="0.6" fill={SEA_LIGHT} />
          <path
            d={`M${x} 234q-1 -6 -6 -8M${x} 234q1 -7 6 -9M${x} 234q-0.4 -8 -1 -11M${x} 234q3 -4 7 -3`}
            stroke="#5f8a5a"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={x - 4} cy="227" r="1.4" fill={BEACH_CORAL} />
          <circle cx={x + 4.6} cy="226" r="1.4" fill={SUNSET} />
        </g>
      ))}
      <BoardwalkBench x={74} y={250} s={0.9} />
      <BoardwalkBench x={246} y={250} s={0.9} />
      <Seagull x={62} y={74} s={1.2} flap={0.5} />
      <Seagull x={262} y={60} s={1} flap={0.9} />
      {[OUT.l + 3, OUT.r - 3].map((x, i) => (
        <g key={x}>
          <path d={`M${x} ${OUT.spring - 1}v-16`} stroke={FRESH.frame} strokeWidth="0.7" />
          <PennantFlag x={x} y={OUT.spring - 17} w={11} h={5} color={i ? SEA : BEACH_CORAL} />
        </g>
      ))}
      <g transform={`translate(172 247)`}>
        <path d="M0 0v-4.6h3l0.8 2 2.4 0.8v1.8z" fill="#f4efe4" stroke="#b6ab98" strokeWidth="0.3" />
        <circle cx="1.2" cy="0.4" r="0.8" fill={BEACH_CORAL_DARK} />
        <circle cx="5" cy="0.4" r="0.8" fill={BEACH_CORAL_DARK} />
      </g>
    </g>
  );
}

/**
 * Building 32 on the Starlight Beach boardwalk: the Roller Rink, a classic 1950s seaside rink of
 * coral stucco under a seamed turquoise barrel vault, with a row of glass-block clerestories, cream
 * Streamline speed bands, the SKATE RENTAL counter and the SNACK BAR either side under striped
 * awnings, and a fluted cream entrance pylon with the announcer's booth window, the SKATE TONIGHT
 * marquee canopy and portholed double doors. A teal ROLLER RINK board hangs under the crown and a
 * neon roller skate stands on a steel frame over the vault. Run-down, the stucco is peeling and
 * streaked, the roof patched and rusted, glass blocks are punched out, the counters and doors are
 * boarded with a CLOSED card, the awnings and canopy sag with dead bulbs and ghost letters, the
 * neon has a letter gone (it lies on the cracked boardwalk) and the skate hangs askew missing a
 * wheel; restored, the rink glows, the arch is traced with bulbs, couples skate past the open
 * doors under the mirror ball and the ROLLER RINK neon and its skate blaze.
 */
export function RollerRink({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);
  const awnings = (worn?: boolean) =>
    [SKATES, SNACK].map((r, i) => (
      <g
        key={r.x}
        transform={worn ? `rotate(${i ? -4 : 3} ${i ? r.x + r.w + 4 : r.x - 4} ${AWNING_Y})` : undefined}
      >
        <StripedAwning
          x={r.x - 2}
          y={AWNING_Y}
          w={r.w + 4}
          h={8}
          stripes={9}
          a={worn ? (i ? WORN.roof : WORN.creamDeep) : i ? SEA : SEASIDE_STUCCO}
          b={worn ? "#e9e3d6" : i ? "#fbf6ee" : SEA}
          lean={3}
          worn={worn}
        />
      </g>
    ));

  return (
    <BeachBuildingSvg name="Roller Rink" ids={ids} svg={svg}>
      <PalmTree x={12} y={236} s={0.96} height={1.12} wear={palmWear} lean={-4} />
      <PalmTree x={308} y={236} s={0.9} height={1.06} wear={palmWear} lean={4} flip />

      <g>
        <Vault p={WORN} worn />
        <Hall p={WORN} worn />
        <Pylon p={WORN} worn />
        <SignBoard p={WORN} />
      </g>
      <g {...until(5)}>
        <SkateFrame worn />
        <Skate />
        <GhostNeon x={160} y={140} text="ROLLER RINK" size={15} spacing={1.2} ghosts={[3]} />
        <BulbRow points={ARCH_BULBS} lit={false} r={1.2} />
        {awnings(true)}
        <Canopy p={WORN} worn>
          <BulbRow points={CANOPY_BULBS} lit={false} r={1.1} />
        </Canopy>
        <BoardwalkLamp x={106} y={246} s={0.86} worn />
        <BoardwalkLamp x={214} y={246} s={0.86} worn />
      </g>
      <g {...until(2)}>
        <Boards x={SKATES.x} y={SKATES.y} w={SKATES.w} h={SKATES.h} />
      </g>
      <g {...until(3)}>
        <path
          d={`M${WASH.x - 2} ${WASH.y + 3}l${WASH.w + 4} 6`}
          stroke="#b5a892"
          strokeWidth="3.2"
        />
      </g>
      <g {...until(4)}>
        <Boards x={SNACK.x} y={SNACK.y} w={SNACK.w} h={SNACK.h} />
      </g>
      <g {...until(5)}>
        <path
          d={`M${DOORS.x - 2} ${DOORS.top + 4}l${DOORS.w + 4} 16M${DOORS.x - 2} ${GROUND - 4}l${DOORS.w + 4} -14`}
          stroke={PLANK}
          strokeWidth="3.4"
        />
        <g transform={`rotate(-6 ${PY_CX} 214)`}>
          <rect x={PY_CX - 12} y="209" width="24" height="9" rx="1" fill={CREAM_LIGHT} />
          <text
            x={PY_CX}
            y="215.4"
            textAnchor="middle"
            fontSize="4.6"
            fontWeight="800"
            letterSpacing="0.4"
            fill={BEACH_CORAL_DARK}
            fontFamily={SANS}
          >
            CLOSED
          </text>
        </g>
      </g>

      <g {...overlay(5)}>
        <Vault p={FRESH} />
        <Hall p={FRESH} />
        <Pylon p={FRESH} />
        <SignBoard p={FRESH} />
        <SkateFrame />
        <Skate />
        <NeonWord x={160} y={140} text="ROLLER RINK" size={15} spacing={1.2} lit={false} font={SANS} />
        <BulbRow points={ARCH_BULBS} lit={false} r={1.2} />
        {awnings()}
        <Canopy p={FRESH}>
          <BulbRow points={CANOPY_BULBS} lit={false} r={1.1} />
        </Canopy>
        <BoardwalkLamp x={106} y={246} s={0.86} />
        <BoardwalkLamp x={214} y={246} s={0.86} />
      </g>
      <g {...overlay(1)}>
        {HIGH.map((x) => (
          <LitBlocks key={x} x={x} glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        <RentalCounter glow={glow} />
      </g>
      <g {...overlay(3)}>
        <LitPane x={WASH.x} y={WASH.y} w={WASH.w} h={WASH.h} glow={glow} fill="#eef3ef" />
        <path
          d={`M${WASH.x} ${WASH.y + 8.6}h${WASH.w}M${WASH.x} ${WASH.y + 10.6}h${WASH.w}`}
          stroke={SEA_LIGHT}
          strokeWidth="1"
        />
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill={GLOW_SOFT} opacity="0.45" />
        <path d={`M${WASH.x} ${WASH.y + WASH.h / 2}h${WASH.w}`} stroke={FRESH.frame} strokeWidth="0.6" />
        <WaterPipe d={`M124 ${GROUND}v-18h-${124 - WASH.x - WASH.w - 1.6}`} valve={[124, 224]} />
      </g>
      <g {...overlay(4)}>
        <SnackCounter glow={glow} />
        <WaterPipe d={`M284 ${GROUND}v-14h-${284 - SNACK.x - SNACK.w - 2.4}`} valve={[284, 224]} />
      </g>
      <g {...layer(5)}>
        <AnnouncerMic glow={glow} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={PYLON.x - 4} y={PYLON.top + 10} dir={-1} s={0.5} />
        <SpeakerHorn x={PYLON.x + PYLON.w + 4} y={PYLON.top + 10} s={0.5} />
        <WallSpeaker x={PYLON.x + 6} y={DOORS.top + 8} r={2.6} />
        <WallSpeaker x={PYLON.x + PYLON.w - 6} y={DOORS.top + 8} r={2.6} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={PYLON.x - 12} y={PYLON.top + 10} dir={-1} s={0.42} />
        <SoundWaves x={PYLON.x + PYLON.w + 12} y={PYLON.top + 10} s={0.42} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={HIGH[1] + HIGH_W / 2} y={HIGH_Y + 1.6} r={2} />
        <SmokeAlarm x={HIGH[4] + HIGH_W / 2} y={HIGH_Y + 1.6} r={2} />
        <path d={`M196 ${GROUND - 7}V214`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={196} y={210} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path d={`M${OFFICE.x + 6} ${OFFICE.y - 6}v3`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={OFFICE.x + 6} y={OFFICE.y - 9} s={0.34} />
        <LitPane x={OFFICE.x} y={OFFICE.y} w={OFFICE.w} h={OFFICE.h} glow={glow} />
        <path d={`M${OFFICE.x} ${OFFICE.y + OFFICE.h / 2}h${OFFICE.w}`} stroke={FRESH.frame} strokeWidth="0.6" />
        <RinkInterior glow={glow} />
        <GlowSpot cx={160} cy={132} r={56} glow={glow} />
        <NeonWord
          x={160}
          y={140}
          text="ROLLER RINK"
          size={15}
          spacing={1.2}
          lit
          neon={neon}
          tube={NEON_CORAL.tube}
          core={NEON_CORAL.core}
          font={SANS}
        />
        <GlowSpot cx={SKATE.x} cy={SKATE.y - 12} r={26} glow={glow} />
        <Skate lit neon={neon} />
        <BulbRow points={ARCH_BULBS} lit glow={glow} r={1.2} />
        <Canopy p={FRESH}>
          <BulbRow points={CANOPY_BULBS} lit glow={glow} r={1.1} />
          <rect x={CANOPY.x + 2} y={CANOPY.soffit} width={CANOPY.w - 4} height="2" fill={GLOW} opacity="0.7" />
        </Canopy>
        <path
          d={`M${CANOPY.x + 4} ${CANOPY.soffit + 3}h${CANOPY.w - 8}`}
          stroke={GLOW_DEEP}
          strokeWidth="3"
          opacity="0.25"
        />
        <BoardwalkLamp x={106} y={246} s={0.86} lit glow={glow} />
        <BoardwalkLamp x={214} y={246} s={0.86} lit glow={glow} />
        <FreshYard />
        <path d={`M${DOORS.x} ${GROUND + 2}h${DOORS.w}`} stroke={GLOW} strokeWidth="2" opacity="0.35" />
      </g>
    </BeachBuildingSvg>
  );
}
