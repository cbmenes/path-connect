import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { CrackedPane } from "./cedar-hollow-kit";
import { PalmTree } from "./harmony-kit";
import { BROWN, GLOW, GLOW_DEEP, GLOW_SOFT, GRAY, SHADOW } from "./palette";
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
import {
  BeachBuildingSvg,
  BeachLitter,
  BoardwalkBench,
  DuneGrass,
  GhostNeon,
  LitPane,
  NEON_SUNSET,
  PeeledStucco,
  PerchedGull,
  SANS,
  Seagull,
} from "./starlight-beach-kit";

const FRESH = {
  wall: SEASIDE_STUCCO,
  shade: SEASIDE_STUCCO_SHADE,
  deep: SEASIDE_STUCCO_DEEP,
  riser: "#fbf6ee",
  riserShade: "#e6dccb",
  seat: SEA,
  seatLight: SEA_LIGHT,
  seatDark: SEA_DARK,
  roof: SEA_DARK,
  fascia: SEA,
  fasciaDark: SEA_DARK,
  steel: "#f6f2ea",
  steelShade: "#d6cfc2",
  box: BEACH_CORAL,
  boxLight: BEACH_CORAL_LIGHT,
  boxDark: BEACH_CORAL_DARK,
  frame: "#2f6f6c",
  glass: "#cfe6e6",
  sign: SEA_DEEP,
  letter: SEASIDE_STUCCO,
  void: "#3d3a36",
};
type Paint = typeof FRESH;
const WORN: Paint = {
  ...wornPaint(FRESH),
  roof: "#72857e",
  fascia: "#8ea39b",
  fasciaDark: "#72857e",
  seat: "#98aaa6",
  seatLight: "#aebab6",
  seatDark: "#7f8f8b",
  steel: "#b3ab9e",
  steelShade: "#9c9488",
  glass: "#8f968f",
};

const r2 = (n: number) => +n.toFixed(2);
const DIM = "#7d786e";
const HOLE = "#5b4535";
const CONDUIT = "#b23a2e";
const RUST = "#a8754e";

const GROUND = 232;
/** The stand spans `X0`–`X1`; end piers stand `PIER` wide outside it. */
const X0 = 26;
const X1 = 294;
const PIER = 8;
/** The cantilevered roof slab and its fascia, which carries the GRANDSTAND neon. */
const ROOF_Y = 94;
const FASCIA = { y: 98, h: 15 };
const EAVE = FASCIA.y + FASCIA.h;
/** Eight tiers of bench seats from `TIER_Y`, `TIER_H` apart, and the two stair aisles. */
const TIERS = 8;
const TIER_Y = 120;
const TIER_H = 9;
const RAIL_Y = TIER_Y + TIERS * TIER_H;
const AISLES = [88, 224] as const;
const AISLE_W = 9;
/** Steel roof columns (x) rising from the front rail to the fascia. */
const COLS = [X0 + 2, 120, 200, X1 - 2] as const;
/** The press box on the roof. */
const BOX = { x: 126, y: 64, w: 68, h: 30 };
const PANES = Array.from({ length: 6 }, (_, i) => BOX.x + 5 + i * 10);
const PANE_Y = BOX.y + 8;
const PANE_H = 12;
/** Five arches in the concourse wall, with their signs: refreshments, gates, entrance, rest rooms. */
const ARCHES = [52, 106, 160, 214, 268] as const;
const ARCH_W = 34;
const ARCH_TOP = 206;
const ARCH_PEAK = 198;
const LABELS = ["REFRESHMENTS", "GATE A", "ENTRANCE", "GATE B", "REST ROOMS"] as const;
const archPath = (c: number, inset = 0) => {
  const l = c - ARCH_W / 2 + inset;
  const r = c + ARCH_W / 2 - inset;
  return `M${l} ${GROUND}V${ARCH_TOP}Q${c} ${ARCH_PEAK + inset * 1.4} ${r} ${ARCH_TOP}V${GROUND}Z`;
};
/** Roofline flagpoles (x) and how far each droops at 0/8. */
const POLES = [34, 66, 98, 222, 254, 286] as const;
const DROOP = [-14, 9, -6, 12, -10, 16] as const;

const FASCIA_BULBS: [number, number][] = Array.from({ length: 27 }, (_, i): [number, number] => [
  r2(X0 - 4 + i * ((X1 - X0 + 8) / 26)),
  EAVE + 1.4,
]);
const BOX_BULBS: [number, number][] = Array.from({ length: 9 }, (_, i): [number, number] => [
  r2(BOX.x - 2 + i * ((BOX.w + 4) / 8)),
  BOX.y - 1.6,
]);
/** Seats with broken planks at 0/8, as (tier, x from, width). */
const BROKEN: [number, number, number][] = [
  [1, 40, 22],
  [2, 150, 18],
  [3, 250, 26],
  [4, 104, 14],
  [5, 176, 20],
  [6, 56, 16],
  [7, 238, 22],
];
/** The fans at 8/8: tier, x, shirt color index. */
const FANS: [number, number, number][] = Array.from({ length: TIERS - 1 }, (_, t) =>
  Array.from({ length: 30 }, (_, k): [number, number, number] => [t, r2(X0 + 6 + k * 9 + ((t * 5) % 9)), (t * 7 + k * 3) % 6]),
)
  .flat()
  .filter(([t, x]) => {
    const seed = (t * 31 + Math.round(x) * 7) % 10;
    const inAisle = AISLES.some((a) => x > a - 4 && x < a + AISLE_W + 4);
    const atCol = COLS.some((c) => Math.abs(x - c) < 3);
    return !inAisle && !atCol && x < X1 - 4 && seed < 6;
  });
const SHIRTS = [BEACH_CORAL, SEA_LIGHT, SUNSET, "#fbf6ee", "#e8d27a", SEA_DARK] as const;
const SKIN = ["#e9c4a1", "#c99a74", "#8d5f43", "#f1d3b5"] as const;

/* ---------------------------------------------------------------------------------------------
 * The stand
 * -------------------------------------------------------------------------------------------*/

/** The seating bowl: dark under-roof wall, risers, turquoise benches, aisles and the front rail. */
function Seating({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={X0} y={EAVE} width={X1 - X0} height={TIER_Y - EAVE} fill={worn ? "#5c5852" : "#4a5f5d"} />
      <rect x={X0} y={EAVE} width={X1 - X0} height="2" fill={BROWN} opacity="0.25" />
      {Array.from({ length: TIERS }, (_, i) => {
        const y = TIER_Y + i * TIER_H;
        return (
          <g key={i}>
            <rect x={X0} y={y} width={X1 - X0} height={TIER_H} fill={p.riser} />
            <rect x={X0} y={y} width={X1 - X0} height="1.4" fill={p.riserShade} />
            <rect x={X0} y={y + 3} width={X1 - X0} height="3.4" fill={p.seat} />
            <path d={`M${X0} ${y + 3.4}H${X1}`} stroke={p.seatLight} strokeWidth="0.7" />
            <path d={`M${X0} ${y + 6.4}H${X1}`} stroke={p.seatDark} strokeWidth="0.8" />
            <path
              d={Array.from({ length: 33 }, (_, k) => `M${r2(X0 + 4 + k * 8.2 + (i % 2) * 4)} ${y + 3}v3.4`).join("")}
              stroke={p.seatDark}
              strokeWidth="0.4"
              opacity="0.6"
            />
          </g>
        );
      })}
      {AISLES.map((a) => (
        <g key={a}>
          <rect x={a} y={TIER_Y} width={AISLE_W} height={RAIL_Y - TIER_Y} fill={p.riser} />
          <path
            d={Array.from({ length: TIERS * 2 }, (_, k) => `M${a} ${r2(TIER_Y + k * (TIER_H / 2))}h${AISLE_W}`).join("")}
            stroke={p.riserShade}
            strokeWidth="0.8"
          />
          <path d={`M${a + AISLE_W / 2} ${TIER_Y - 2}V${RAIL_Y - 1}`} stroke={p.steelShade} strokeWidth="0.8" />
        </g>
      ))}
      <rect x={X0} y={RAIL_Y} width={X1 - X0} height="4" fill={p.seatDark} />
      <path d={`M${X0} ${RAIL_Y - 5}H${X1}`} stroke={p.steel} strokeWidth="1" />
      <path
        d={Array.from({ length: 23 }, (_, k) => `M${r2(X0 + 2 + k * 12)} ${RAIL_Y}v-5`).join("")}
        stroke={p.steel}
        strokeWidth="0.7"
      />
      {worn && (
        <g>
          {BROKEN.map(([t, x, w], i) => {
            const y = TIER_Y + t * TIER_H;
            return (
              <g key={i}>
                <rect x={x} y={y + 3} width={w} height="3.6" fill={HOLE} />
                <g transform={`rotate(${i % 2 ? 14 : -11} ${x + (i % 2 ? w : 0)} ${y + 4.6})`}>
                  <rect x={x + 2} y={y + 3.4} width={w - 4} height="2.8" fill="#a99c86" />
                  <path d={`M${x + 3} ${y + 4.6}h${w - 7}`} stroke="#8a7f6c" strokeWidth="0.4" />
                </g>
              </g>
            );
          })}
          <path d={`M${X0 + 120} ${TIER_Y + 20}l-3 8 4 6-3 10M${X0 + 214} ${TIER_Y + 12}l3 10-2 6`} stroke={DIM} strokeWidth="0.6" fill="none" />
          <path d={`M${X0 + 60} ${RAIL_Y - 5}l14 4`} stroke={p.steel} strokeWidth="1" />
        </g>
      )}
    </g>
  );
}

/** Roof slab, fascia, steel columns and end piers. */
function Frame({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d={`M${X0 - PIER - 4} ${FASCIA.y}L${X0 - PIER + 4} ${ROOF_Y}H${X1 + PIER - 4}L${X1 + PIER + 4} ${FASCIA.y}Z`} fill={p.roof} />
      <rect x={X0 - PIER - 4} y={FASCIA.y} width={X1 - X0 + PIER * 2 + 8} height={FASCIA.h} fill={p.fascia} />
      <path d={`M${X0 - PIER - 4} ${FASCIA.y + 1}H${X1 + PIER + 4}`} stroke={p.steel} strokeWidth="1" opacity="0.8" />
      <path d={`M${X0 - PIER - 4} ${EAVE - 0.6}H${X1 + PIER + 4}`} stroke={p.fasciaDark} strokeWidth="1.2" />
      {COLS.map((x) => (
        <g key={x}>
          <rect x={x - 1.8} y={EAVE} width="3.6" height={RAIL_Y - EAVE} fill={p.steel} />
          <path d={`M${x + 0.8} ${EAVE}V${RAIL_Y}`} stroke={p.steelShade} strokeWidth="1" />
          <path d={`M${x - 3} ${EAVE + 1}h6`} stroke={p.steelShade} strokeWidth="1.4" />
        </g>
      ))}
      {[X0 - PIER, X1].map((x) => (
        <g key={x}>
          <rect x={x} y={EAVE} width={PIER} height={GROUND - EAVE} fill={p.wall} />
          <rect x={x + (x < 160 ? 0 : PIER - 2)} y={EAVE} width="2" height={GROUND - EAVE} fill={p.deep} opacity="0.5" />
          <path d={`M${x} ${RAIL_Y + 4}h${PIER}M${x} ${GROUND - 4}h${PIER}`} stroke={p.seatDark} strokeWidth="1.2" />
        </g>
      ))}
      {worn && (
        <g>
          <path d={`M${COLS[1]} ${RAIL_Y - 2}v-20M${COLS[2]} ${RAIL_Y - 2}v-30M${COLS[3]} ${RAIL_Y - 2}v-16`} stroke={RUST} strokeWidth="1.4" opacity="0.55" />
          <path d={`M40 ${FASCIA.y + 2}v10M262 ${FASCIA.y + 2}v9M150 ${FASCIA.y + 12}l3 -5`} stroke={GRAY} strokeWidth="1.6" opacity="0.35" />
          <path d={`M${X1 + PIER + 4} ${FASCIA.y}l-8 ${FASCIA.h}h8z`} fill={HOLE} opacity="0.35" />
        </g>
      )}
    </g>
  );
}

/** The press box on the roof: coral cabin with a band of glass and a flat cap. */
function PressBox({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill={p.box} />
      <rect x={BOX.x + BOX.w - 6} y={BOX.y} width="6" height={BOX.h} fill={p.boxDark} opacity="0.45" />
      <rect x={BOX.x - 4} y={BOX.y - 4} width={BOX.w + 8} height="4.4" rx="0.8" fill={p.roof} />
      <rect x={BOX.x + 3} y={PANE_Y - 2} width={BOX.w - 6} height={PANE_H + 4} fill={p.frame} />
      {PANES.map((x) => (
        <rect key={x} x={x} y={PANE_Y} width="8" height={PANE_H} fill={p.glass} />
      ))}
      <path d={`M${BOX.x + 2} ${PANE_Y + PANE_H + 2.6}h${BOX.w - 4}`} stroke={p.boxLight} strokeWidth="1.2" />
      <text
        x={BOX.x + BOX.w / 2 + 0.6}
        y={BOX.y + BOX.h - 3}
        textAnchor="middle"
        fontSize="4.4"
        fontWeight="800"
        letterSpacing="1.2"
        fill={p.letter}
        fontFamily={SANS}
        opacity={worn ? 0.7 : 1}
      >
        {worn ? (
          <>
            PR<tspan fillOpacity="0.15">E</tspan>SS BOX
          </>
        ) : (
          "PRESS BOX"
        )}
      </text>
      {worn && (
        <g>
          <CrackedPane x={PANES[0]!} y={PANE_Y} w={8} h={PANE_H} />
          <rect x={PANES[2]!} y={PANE_Y} width="8" height={PANE_H} fill="#3d3a36" />
          <path d={`M${PANES[2]!} ${PANE_Y}l3 5 2 -3 3 6V${PANE_Y}z`} fill={p.glass} opacity="0.8" />
          <CrackedPane x={PANES[3]!} y={PANE_Y} w={8} h={PANE_H} />
          <CrackedPane x={PANES[5]!} y={PANE_Y} w={8} h={PANE_H} />
          <PeeledStucco x={BOX.x + 6} y={BOX.y + 23} s={0.5} wall={p.boxDark} />
          <path d={`M${BOX.x + 48} ${PANE_Y + PANE_H + 3}v8`} stroke={GRAY} strokeWidth="1.6" opacity="0.3" />
        </g>
      )}
    </g>
  );
}

/** The concourse wall under the stand: the sign band and five arches. */
function Concourse({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={X0} y={RAIL_Y + 4} width={X1 - X0} height={GROUND - RAIL_Y - 4} fill={p.wall} />
      <rect x={X0} y={GROUND - 4} width={X1 - X0} height="4" fill={p.seatDark} />
      {ARCHES.map((c, i) => (
        <g key={c}>
          <path d={archPath(c, -2)} fill={p.shade} />
          <path d={archPath(c)} fill={p.void} />
          <rect x={c - 16} y={RAIL_Y + 5.6} width="32" height="6" rx="0.8" fill={p.sign} />
          <text
            x={c + 0.4}
            y={RAIL_Y + 10}
            textAnchor="middle"
            fontSize={LABELS[i]!.length > 8 ? 3.2 : 3.8}
            fontWeight="800"
            letterSpacing="0.4"
            fill={p.letter}
            fontFamily={SANS}
            opacity={worn ? 0.65 : 1}
          >
            {worn && i === 2 ? (
              <>
                ENT<tspan fillOpacity="0.15">R</tspan>ANCE
              </>
            ) : (
              LABELS[i]
            )}
          </text>
        </g>
      ))}
      {worn && (
        <g>
          <PeeledStucco x={74} y={212} s={0.7} wall={p.deep} />
          <PeeledStucco x={232} y={216} s={0.6} wall={p.deep} />
          <PeeledStucco x={X1 + 1} y={150} s={0.5} wall={p.deep} />
          <PeeledStucco x={X0 - PIER + 1} y={170} s={0.5} wall={p.deep} />
          <Grime streaks="M80 206v20M134 204v24M186 204v22M240 206v18" />
        </g>
      )}
    </g>
  );
}

/** A lit concourse arch: warm glow with a turnstile and a hanging globe. */
function LitArch({ c, glow }: { c: number; glow: string }) {
  return (
    <g>
      <GlowSpot cx={c} cy={220} r={20} glow={glow} />
      <path d={archPath(c)} fill="#f6dda4" />
      <path d={archPath(c, 3)} fill="#efc98a" opacity="0.5" />
      <path d={`M${c} ${ARCH_TOP - 4}v5`} stroke="#7a6a58" strokeWidth="0.5" />
      <circle cx={c} cy={ARCH_TOP + 3} r="2.2" fill={GLOW_SOFT} />
      <rect x={c - 9} y={GROUND - 10} width="4" height="10" fill="#9a8f80" />
      <path d={`M${c - 5} ${GROUND - 7}h6M${c - 5} ${GROUND - 4}h5`} stroke="#6f675c" strokeWidth="0.8" />
      <rect x={c + 6} y={GROUND - 10} width="4" height="10" fill="#9a8f80" />
      <path d={`M${c - 14} ${GROUND - 0.6}h28`} stroke={GLOW_DEEP} strokeWidth="1.4" opacity="0.5" />
    </g>
  );
}

/** The rest rooms arch: tiled wall, a basin and a mirror. */
function RestRooms({ glow }: { glow: string }) {
  const c = ARCHES[4];
  return (
    <g>
      <GlowSpot cx={c} cy={220} r={18} glow={glow} />
      <path d={archPath(c)} fill="#eef3ef" />
      <path
        d={Array.from({ length: 5 }, (_, k) => `M${c - 16} ${ARCH_TOP + 3 + k * 5}h32`).join("")}
        stroke={SEA_LIGHT}
        strokeWidth="0.5"
        opacity="0.7"
      />
      <rect x={c - 4} y={ARCH_TOP + 2} width="8" height="7" rx="1" fill="#d8eceb" stroke="#9fb9b6" strokeWidth="0.5" />
      <g transform={`translate(${c} ${GROUND - 10})`}>
        <Sink x={0} y={0} w={12} />
      </g>
      <rect x={c - 6} y={GROUND - 6} width="12" height="6" fill="#dfe9e7" />
    </g>
  );
}

/** The refreshments arch: a counter with soda taps, cups and a menu board. */
function Refreshments({ glow }: { glow: string }) {
  const c = ARCHES[0];
  return (
    <g>
      <GlowSpot cx={c} cy={220} r={20} glow={glow} />
      <path d={archPath(c)} fill="#f6dda4" />
      <rect x={c - 12} y={ARCH_TOP + 1} width="24" height="6" rx="0.6" fill={SEA_DEEP} />
      <path d={`M${c - 10} ${ARCH_TOP + 3}h8M${c + 2} ${ARCH_TOP + 3}h8M${c - 10} ${ARCH_TOP + 5}h6M${c + 2} ${ARCH_TOP + 5}h7`} stroke="#fbf6ee" strokeWidth="0.6" />
      {[-7, -2.4, 2.2].map((dx) => (
        <g key={dx}>
          <rect x={c + dx} y={GROUND - 20} width="2.2" height="5" rx="0.6" fill="#c9ccc8" />
          <circle cx={c + dx + 1.1} cy={GROUND - 20.6} r="1.2" fill={dx < 0 ? BEACH_CORAL : SUNSET} />
          <path d={`M${c + dx + 1.1} ${GROUND - 15}v1.8`} stroke="#8e9496" strokeWidth="0.6" />
        </g>
      ))}
      <path d={`M${c + 7} ${GROUND - 13}l0.6 -3h2.4l0.6 3zM${c + 10.4} ${GROUND - 13}l0.6 -3h2.4l0.6 3z`} fill="#fbf6ee" />
      <rect x={c - 15} y={GROUND - 12} width="30" height="2.6" fill={BEACH_CORAL} />
      <rect x={c - 15} y={GROUND - 9.4} width="30" height="9.4" fill={BEACH_CORAL_DARK} />
      <path d={`M${c - 15} ${GROUND - 6}h30`} stroke={BEACH_CORAL_LIGHT} strokeWidth="0.8" />
    </g>
  );
}

/** Roofline flagpoles; run-down, each one leans and its pennant hangs limp and torn. */
function Flags({ worn }: { worn?: boolean }) {
  return (
    <g>
      {POLES.map((x, i) => (
        <g key={x} transform={worn ? `rotate(${DROOP[i]} ${x} ${ROOF_Y})` : undefined}>
          <path d={`M${x} ${ROOF_Y}V${ROOF_Y - 24}`} stroke={worn ? DIM : SEA_DEEP} strokeWidth="0.8" />
          <circle cx={x} cy={ROOF_Y - 24.6} r="0.9" fill={worn ? DIM : SUNSET} />
          <PennantFlag
            x={x}
            y={worn ? ROOF_Y - 14 : ROOF_Y - 24}
            w={worn ? 8 : 12}
            h={worn ? 6 : 5.6}
            color={worn ? "#c4b6a6" : [BEACH_CORAL, SEA, SUNSET][i % 3]}
            worn={worn}
          />
        </g>
      ))}
    </g>
  );
}

/** The fans filling the benches at 8/8. */
function Crowd() {
  return (
    <g>
      {FANS.map(([t, x, c], i) => {
        const y = TIER_Y + t * TIER_H + 3;
        return (
          <g key={i}>
            <path d={`M${r2(x - 2.4)} ${y}v-3q2.4 -2 4.8 0v3z`} fill={SHIRTS[c]} />
            <circle cx={x} cy={r2(y - 4.8)} r="1.5" fill={SKIN[(i * 3) % 4]} />
            {i % 5 === 0 && <path d={`M${r2(x - 2)} ${r2(y - 5.6)}h4l-0.6 -1.6h-2.8z`} fill={i % 2 ? "#fbf6ee" : BROWN} />}
            {i % 11 === 0 && <path d={`M${r2(x + 2)} ${r2(y - 3)}l2 -6`} stroke={BROWN} strokeWidth="0.4" />}
            {i % 11 === 0 && <path d={`M${r2(x + 4)} ${r2(y - 9)}l4 1.4 -3.4 1.6z`} fill={i % 2 ? BEACH_CORAL : SUNSET} />}
          </g>
        );
      })}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <DuneGrass x={40} y={236} s={0.9} dry />
      <DuneGrass x={190} y={235} s={0.8} dry flip />
      <DuneGrass x={282} y={236} s={1} dry />
      <BeachLitter x={130} y={248} s={0.9} />
      <BeachLitter x={236} y={250} s={0.8} />
      <g transform="translate(84 252) rotate(-22)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="none"
          stroke={GRAY}
          strokeWidth="1"
          fontFamily={SANS}
        >
          A
        </text>
      </g>
      <g transform="translate(176 250) rotate(8)">
        <rect x="-12" y="-1.6" width="24" height="3" fill="#a99c86" />
        <path d="M-10 -0.4h18" stroke="#8a7f6c" strokeWidth="0.4" />
      </g>
      <PerchedGull x={BOX.x + 14} y={BOX.y - 4} s={1} />
      <PerchedGull x={BOX.x + BOX.w - 8} y={BOX.y - 4} s={0.9} flip />
      <PerchedGull x={150} y={ROOF_Y} s={0.8} />
      <PerchedGull x={X1 + 2} y={ROOF_Y} s={0.9} flip />
      <PerchedGull x={70} y={RAIL_Y - 5} s={0.8} />
    </g>
  );
}

function FreshYard() {
  return (
    <g>
      {[ARCHES[2] - 26, ARCHES[2] + 26].map((x) => (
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
      <BoardwalkBench x={78} y={250} s={0.9} />
      <BoardwalkBench x={242} y={250} s={0.9} />
      <Seagull x={60} y={50} s={1.2} flap={0.5} />
      <Seagull x={250} y={42} s={1} flap={0.9} />
      <Seagull x={210} y={60} s={0.8} flap={0.2} />
    </g>
  );
}

/**
 * Building 35 on the Starlight Beach boardwalk: the Boardwalk Grandstand, a 1950s seaside stand
 * of eight tiers of turquoise bench seats on cream risers, split by two stair aisles, under a
 * cantilevered turquoise roof on white steel columns. The GRANDSTAND neon runs along the fascia,
 * a coral press box with a band of glass sits on the roof centre between pennant poles, and
 * below the front rail the cream concourse wall opens in five arches: REFRESHMENTS, GATE A, the
 * ENTRANCE, GATE B and REST ROOMS. Run-down, bench planks are broken out or hang loose, the
 * press-box glass is shattered, every arch is boarded, the flagpoles droop with limp torn
 * pennants, the neon and signs have ghost letters (one lies on the boardwalk), the stucco peels
 * and the steel rusts; restored, the press box glows with the announcer at the mic, PA horns ring
 * from the roof, the concourse is lit, the stand is full of fans, the fascia is traced with bulbs
 * and the GRANDSTAND neon blazes.
 */
export function BoardwalkGrandstand({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);

  return (
    <BeachBuildingSvg name="Boardwalk Grandstand" ids={ids} svg={svg}>
      <PalmTree x={10} y={236} s={0.9} height={1.2} wear={palmWear} lean={-4} />
      <PalmTree x={310} y={236} s={0.86} height={1.14} wear={palmWear} lean={4} flip />

      <g>
        <Seating p={WORN} worn />
        <Frame p={WORN} worn />
        <PressBox p={WORN} worn />
        <Concourse p={WORN} worn />
      </g>
      <g {...until(5)}>
        <Flags worn />
        <GhostNeon x={160} y={109.6} text="GRANDSTAND" size={11} spacing={1.6} ghosts={[2, 8]} />
        <BulbRow points={FASCIA_BULBS} lit={false} r={1} />
        <BulbRow points={BOX_BULBS} lit={false} r={0.9} />
      </g>
      <g {...until(2)}>
        {ARCHES.slice(1, 4).map((c) => (
          <Boards key={c} x={c - 13} y={ARCH_TOP} w={26} h={22} />
        ))}
      </g>
      <g {...until(3)}>
        <Boards x={ARCHES[4] - 13} y={ARCH_TOP} w={26} h={22} />
      </g>
      <g {...until(4)}>
        <Boards x={ARCHES[0] - 13} y={ARCH_TOP} w={26} h={22} />
      </g>

      <g {...overlay(5)}>
        <Seating p={FRESH} />
        <Frame p={FRESH} />
        <PressBox p={FRESH} />
        <Concourse p={FRESH} />
        <NeonWord x={160} y={109.6} text="GRANDSTAND" size={11} spacing={1.6} lit={false} font={SANS} />
        <BulbRow points={FASCIA_BULBS} lit={false} r={1} />
        <BulbRow points={BOX_BULBS} lit={false} r={0.9} />
        <Flags />
      </g>
      <g {...overlay(1)}>
        <GlowSpot cx={BOX.x + BOX.w / 2} cy={PANE_Y + 6} r={34} glow={glow} />
        {PANES.map((x) => (
          <LitPane key={x} x={x} y={PANE_Y} w={8} h={PANE_H} glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        {ARCHES.slice(1, 4).map((c) => (
          <LitArch key={c} c={c} glow={glow} />
        ))}
      </g>
      <g {...overlay(3)}>
        <RestRooms glow={glow} />
        <WaterPipe d={`M${X1 + 4} ${GROUND}v-16h-${X1 + 4 - ARCHES[4] - 12}`} valve={[X1 + 4, 224]} />
      </g>
      <g {...overlay(4)}>
        <Refreshments glow={glow} />
        <WaterPipe d={`M${X0 - 4} ${GROUND}v-14h${ARCHES[0] - 16 - X0 + 4}`} valve={[X0 - 4, 224]} />
      </g>
      <g {...layer(5)}>
        <SpeakerHorn x={BOX.x - 2} y={BOX.y - 8} dir={-1} s={0.5} />
        <SpeakerHorn x={BOX.x + BOX.w + 2} y={BOX.y - 8} s={0.5} />
        <SoundWaves x={BOX.x - 10} y={BOX.y - 8} dir={-1} s={0.42} />
        <SoundWaves x={BOX.x + BOX.w + 10} y={BOX.y - 8} s={0.42} />
      </g>
      <g {...overlay(6)}>
        <g opacity="0.85">
          <circle cx={PANES[2]! + 6} cy={PANE_Y + 6} r="2" fill="#6a4a3a" />
          <path d={`M${PANES[2]! + 2.6} ${PANE_Y + PANE_H}q0 -4.4 3.4 -4.6q3.4 0.2 3.4 4.6z`} fill={SEA_DARK} />
          <path d={`M${PANES[2]! + 3.6} ${PANE_Y + 4.2}h4.8l-0.6 -1.4h-3.6z`} fill={BROWN} />
        </g>
        <path d={`M${PANES[3]! + 2} ${PANE_Y + PANE_H}v-5`} stroke="#8e8e8a" strokeWidth="0.7" />
        <rect x={PANES[3]! + 0.6} y={PANE_Y + 2.4} width="2.8" height="4.4" rx="1.2" fill="#d9d8d2" stroke="#6b6b66" strokeWidth="0.4" />
        {COLS.slice(1, 3).map((x) => (
          <WallSpeaker key={x} x={x} y={EAVE + 6} r={2.4} />
        ))}
      </g>
      <g {...layer(6)}>
        <SoundWaves x={COLS[1] - 6} y={EAVE + 6} dir={-1} s={0.32} />
        <SoundWaves x={COLS[2] + 6} y={EAVE + 6} s={0.32} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={ARCHES[0]} y={ARCH_TOP - 0.4} r={1.8} />
        <SmokeAlarm x={ARCHES[2]} y={ARCH_TOP - 0.4} r={1.8} />
        <SmokeAlarm x={ARCHES[4]} y={ARCH_TOP - 0.4} r={1.8} />
        <SmokeAlarm x={BOX.x + 18} y={BOX.y + 3} r={1.6} />
        <path d={`M${X0 - PIER / 2} ${GROUND - 6}V${RAIL_Y + 26}`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={X0 - PIER / 2} y={RAIL_Y + 22} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path d={`M${X1 + PIER / 2} ${RAIL_Y + 12}v3`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={X1 + PIER / 2} y={RAIL_Y + 9} s={0.34} />
        <Crowd />
        <GlowSpot cx={160} cy={106} r={70} glow={glow} />
        <NeonWord
          x={160}
          y={109.6}
          text="GRANDSTAND"
          size={11}
          spacing={1.6}
          lit
          neon={neon}
          tube={NEON_SUNSET.tube}
          core={NEON_SUNSET.core}
          font={SANS}
        />
        <BulbRow points={FASCIA_BULBS} lit glow={glow} r={1} />
        <BulbRow points={BOX_BULBS} lit glow={glow} r={0.9} />
        <path d={`M${ARCHES[2] - 14} ${GROUND + 2}h28`} stroke={GLOW} strokeWidth="2" opacity="0.35" />
        <FreshYard />
      </g>
    </BeachBuildingSvg>
  );
}
