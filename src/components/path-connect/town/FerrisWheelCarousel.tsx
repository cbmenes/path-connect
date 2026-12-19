import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { BROWN, CHROME, CREAM_LIGHT, GLOW, GLOW_DEEP, GLOW_SOFT, GRAY, GRAY_LIGHT } from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  PullStation,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";
import { StringLights } from "./riverton-kit";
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
  SUNSET_DARK,
  SUNSET_LIGHT,
} from "./starlight-beach";
import {
  BeachBuildingSvg,
  BeachLitter,
  BoardwalkLamp,
  LitPane,
  PerchedGull,
  SANS,
  SERIF,
  Seagull,
} from "./starlight-beach-kit";

const FRESH = {
  steel: "#f6f2ea",
  steelShade: "#d6cfc2",
  steelDark: "#b9b1a4",
  hub: SEA_DARK,
  hubCore: SUNSET,
  canopyA: BEACH_CORAL,
  canopyB: "#fbf6ee",
  valance: SEA,
  valanceDark: SEA_DARK,
  scallop: "#fbf6ee",
  gold: "#e3c27a",
  goldDark: "#c9a254",
  column: "#f3e6c8",
  deck: BOARDWALK,
  deckDark: BOARDWALK_DARK,
  skirt: SEA_DARK,
  wall: SEASIDE_STUCCO,
  shade: SEASIDE_STUCCO_SHADE,
  deep: SEASIDE_STUCCO_DEEP,
  roof: SEA_DARK,
  booth: BEACH_CORAL,
  boothDark: BEACH_CORAL_DARK,
  frame: "#2f6f6c",
  glass: "#cfe6e6",
  letter: SEASIDE_STUCCO,
  horse: "#fbf6ee",
  horseShade: "#e6dccb",
  saddleA: BEACH_CORAL,
  saddleB: SEA,
  mane: SUNSET_DARK,
};
type Paint = typeof FRESH;
const WORN: Paint = {
  ...wornPaint(FRESH),
  steel: "#a49c90",
  steelShade: "#928a7e",
  steelDark: "#857d72",
  glass: "#8f968f",
};

const r2 = (n: number) => +n.toFixed(2);
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";
const RUST = "#a8754e";
const HOLE = "#5b4535";

const GROUND = 232;
/** The Ferris wheel: hub at (`cx`, `cy`), outer rim `r`, inner rim `r - RIM`, `SPOKES` gondolas. */
const WHEEL = { cx: 94, cy: 110, r: 68 };
const RIM = 7;
const SPOKES = 16;
const LEGS = 38;
const rimAt = (k: number, r = WHEEL.r): [number, number] => {
  const a = (k / SPOKES) * Math.PI * 2 - Math.PI / 2;
  return [r2(WHEEL.cx + Math.cos(a) * r), r2(WHEEL.cy + Math.sin(a) * r)];
};
const RIM_BULBS: [number, number][] = Array.from({ length: 32 }, (_, i) => {
  const a = (i / 32) * Math.PI * 2;
  return [r2(WHEEL.cx + Math.cos(a) * (WHEEL.r - 3.4)), r2(WHEEL.cy + Math.sin(a) * (WHEEL.r - 3.4) - 1.4)];
});
const RADIAL_BULBS: [number, number][] = Array.from({ length: SPOKES }, (_, k) =>
  [0.36, 0.56, 0.76].map((f) => rimAt(k + 0.5, WHEEL.r * f)),
).flat();
/** Gondolas missing or hanging askew at 0/8. */
const MISSING = [3, 8, 13] as const;
const ASKEW: Record<number, number> = { 5: 26, 11: -22 };
const GONDOLA = [BEACH_CORAL, SEA, SUNSET, SEA_LIGHT] as const;
const GONDOLA_WORN = ["#b9a59a", "#98aaa6", "#c4b294", "#b2c0bc"] as const;
/** The carousel: canopy peak, eave line, half width and the platform it turns on. */
const CAR = { cx: 236, peak: 110, eave: 148, rx: 62, deck: 218 };
const PANELS = 14;
const CAR_BULBS: [number, number][] = Array.from({ length: 17 }, (_, i): [number, number] => [
  r2(CAR.cx - CAR.rx + 4 + i * ((CAR.rx * 2 - 8) / 16)),
  CAR.eave + 14.6,
]);
const CANOPY_BULBS: [number, number][] = Array.from({ length: 13 }, (_, i): [number, number] => {
  const u = (i + 0.5) / 13;
  return [r2(CAR.cx - CAR.rx + u * CAR.rx * 2), r2(CAR.eave - 1)];
});
/** Horses on the front row as (dx from center, rise), and the gaps left at 0/8. */
const HORSES = [-46, -23, 0, 23, 46] as const;
const GONE = [1, 4] as const;
/** The ride washroom kiosk, the ticket booth and the drinking fountain on the deck. */
const KIOSK = { x: 6, y: 192, w: 28 };
const TICKET = { x: 138, y: 194, w: 26 };
const FOUNTAIN = { x: 118, y: 248 };
/** The pier railing along the deck's front edge and its lamp posts. */
const RAIL_Y = 254;
const LAMPS = [40, 190, 290] as const;

/* ---------------------------------------------------------------------------------------------
 * The Ferris wheel
 * -------------------------------------------------------------------------------------------*/

/** One gondola hanging from rim point `k`: a striped bonnet over a rounded tub with a seat bar. */
function Gondola({ k, worn }: { k: number; worn?: boolean }) {
  const [x, y] = rimAt(k);
  const tilt = worn ? (ASKEW[k] ?? 0) : 0;
  const body = worn ? GONDOLA_WORN[k % 4]! : GONDOLA[k % 4]!;
  const bonnet = worn ? "#c9c0b0" : "#fbf6ee";
  return (
    <g transform={tilt ? `rotate(${tilt} ${x} ${y})` : undefined}>
      <path d={`M${x} ${y}v4.4`} stroke={worn ? DIM : "#8e8678"} strokeWidth="0.7" />
      <path d={`M${r2(x - 6.4)} ${r2(y + 5)}q6.4 -4.6 12.8 0z`} fill={bonnet} />
      <path d={`M${r2(x - 2.2)} ${r2(y + 2.6)}l-1.2 2.4M${r2(x + 2.2)} ${r2(y + 2.6)}l1.2 2.4`} stroke={worn ? GRAY : body} strokeWidth="1.1" />
      <path d={`M${r2(x - 5.4)} ${r2(y + 5)}v1.6M${r2(x + 5.4)} ${r2(y + 5)}v1.6`} stroke={worn ? DIM : "#8e8678"} strokeWidth="0.5" />
      <path d={`M${r2(x - 6)} ${r2(y + 7)}h12l-1.2 6.6q-4.8 2 -9.6 0z`} fill={body} />
      <path d={`M${r2(x - 5.4)} ${r2(y + 8.6)}h10.8`} stroke={worn ? "#d6cfc2" : CREAM_LIGHT} strokeWidth="0.7" opacity="0.8" />
      {worn && tilt !== 0 && (
        <path d={`M${r2(x - 3)} ${r2(y + 10)}l2 3`} stroke={RUST} strokeWidth="1" opacity="0.6" />
      )}
    </g>
  );
}

/** The steel wheel on its A-frame: lattice rim, spokes, hub star and the loading platform. */
function Wheel({ p, worn }: { p: Paint; worn?: boolean }) {
  const { cx, cy, r } = WHEEL;
  const lattice = Array.from({ length: SPOKES * 2 }, (_, k) => {
    const [x0, y0] = rimAt(k / 2);
    const [x1, y1] = rimAt((k + 1) / 2, r - RIM);
    return `M${x0} ${y0}L${x1} ${y1}`;
  }).join("");
  return (
    <g>
      <path
        d={`M${cx} ${cy}L${cx - LEGS} ${GROUND}M${cx} ${cy}L${cx + LEGS} ${GROUND}M${cx - 4} ${cy}L${cx - LEGS + 6} ${GROUND}M${cx + 4} ${cy}L${cx + LEGS - 6} ${GROUND}`}
        stroke={p.steelDark}
        strokeWidth="2.4"
      />
      <path
        d={`M${cx - 24} ${r2(cy + 76)}H${cx + 24}M${cx - 14} ${r2(cy + 44)}H${cx + 14}M${cx - 24} ${r2(cy + 76)}L${cx + 14} ${r2(cy + 44)}M${cx + 24} ${r2(cy + 76)}L${cx - 14} ${r2(cy + 44)}`}
        stroke={p.steelDark}
        strokeWidth="1"
      />
      <circle cx={cx} cy={cy} r={r} stroke={p.steel} strokeWidth="2.4" fill="none" />
      <circle cx={cx} cy={cy} r={r - RIM} stroke={p.steel} strokeWidth="1.4" fill="none" />
      <path d={lattice} stroke={p.steelShade} strokeWidth="0.6" />
      <circle cx={cx} cy={cy} r={r * 0.3} stroke={p.steelShade} strokeWidth="0.8" fill="none" />
      {Array.from({ length: SPOKES }, (_, k) => {
        if (worn && k === 9) return null;
        const [x, y] = rimAt(k, r - RIM);
        const [xa, ya] = rimAt(k - 0.18, 10);
        const [xb, yb] = rimAt(k + 0.18, 10);
        return (
          <path key={k} d={`M${xa} ${ya}L${x} ${y}L${xb} ${yb}`} stroke={p.steel} strokeWidth="0.8" fill="none" />
        );
      })}
      {worn && (
        <path d={`M${rimAt(9, 10).join(" ")}L${rimAt(9.3, 30).join(" ")}`} stroke={p.steel} strokeWidth="0.8" />
      )}
      <circle cx={cx} cy={cy} r="9" fill={p.hub} />
      <path
        d={Array.from({ length: 8 }, (_, k) => {
          const a = (k / 8) * Math.PI * 2;
          return `M${cx} ${cy}L${r2(cx + Math.cos(a) * 8)} ${r2(cy + Math.sin(a) * 8)}`;
        }).join("")}
        stroke={worn ? GRAY_LIGHT : p.gold}
        strokeWidth="0.9"
      />
      <circle cx={cx} cy={cy} r="3" fill={p.hubCore} />
      <rect x={cx - 26} y={GROUND - 22} width="52" height="22" fill={p.shade} />
      <path
        d={Array.from({ length: 7 }, (_, k) => `M${cx - 26 + k * 8} ${GROUND}l8 -22M${cx - 18 + k * 8} ${GROUND}l-8 -22`).join("")}
        stroke={p.valance}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <rect x={cx - 26} y={GROUND - 26} width="52" height="5" rx="1" fill={p.deck} />
      <path d={`M${cx - 26} ${GROUND - 21}h52`} stroke={p.deckDark} strokeWidth="0.8" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={cx - 10 - k * 3} y={GROUND - 15 + k * 5} width={20 + k * 6} height="5" fill={p.deck} />
          <path d={`M${cx - 10 - k * 3} ${GROUND - 15 + k * 5}h${20 + k * 6}`} stroke={p.deckDark} strokeWidth="0.7" />
        </g>
      ))}
      <path d={`M${cx - 26} ${GROUND - 26}v-8M${cx + 26} ${GROUND - 26}v-8M${cx - 26} ${GROUND - 32}h10M${cx + 16} ${GROUND - 32}h10`} stroke={p.steelDark} strokeWidth="0.9" />
      {worn && (
        <g>
          <path
            d={`M${cx - 44} ${cy - 46}l5 10M${cx + 52} ${cy + 8}l-2 12M${cx - 60} ${cy + 20}l2 9M${cx + 20} ${cy - 62}l-4 8`}
            stroke={RUST}
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path d={`M${cx - LEGS + 8} ${GROUND - 20}v14M${cx + LEGS - 10} ${GROUND - 30}v18`} stroke={RUST} strokeWidth="1.4" opacity="0.5" />
          <path d={`M${cx - 20} ${GROUND - 26}h8v5h-8z`} fill={HOLE} opacity="0.7" />
        </g>
      )}
      {Array.from({ length: SPOKES }, (_, k) =>
        worn && (MISSING as readonly number[]).includes(k) ? (
          <path key={k} d={`M${rimAt(k).join(" ")}v3`} stroke={DIM} strokeWidth="0.7" />
        ) : (
          <Gondola key={k} k={k} worn={worn} />
        ),
      )}
    </g>
  );
}

/** The wheel lit up: radial rows of bulbs along the spokes, the rim ring and the hub aglow. */
function WheelLights({ glow }: { glow: string }) {
  return (
    <g>
      <GlowSpot cx={WHEEL.cx} cy={WHEEL.cy} r={WHEEL.r + 16} glow={glow} />
      {Array.from({ length: SPOKES }, (_, k) => {
        const [x0, y0] = rimAt(k + 0.5, 11);
        const [x1, y1] = rimAt(k + 0.5, WHEEL.r - RIM - 1);
        return (
          <path
            key={k}
            d={`M${x0} ${y0}L${x1} ${y1}`}
            stroke={k % 2 ? GLOW : "#ffd9c9"}
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.75"
          />
        );
      })}
      {RADIAL_BULBS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.1" fill={i % 3 === 1 ? "#ffd9c9" : GLOW_SOFT} />
      ))}
      <BulbRow points={RIM_BULBS} lit glow={glow} r={1.1} />
      <circle cx={WHEEL.cx} cy={WHEEL.cy} r="11" fill={GLOW} opacity="0.35" />
      <circle cx={WHEEL.cx} cy={WHEEL.cy} r="3.4" fill={GLOW_SOFT} />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * The carousel
 * -------------------------------------------------------------------------------------------*/

/** A painted carousel horse at (`x`, `y`) (its belly), facing right, on a brass pole. */
function Horse({
  x,
  y,
  p,
  saddle,
  worn,
  s = 1,
}: {
  x: number;
  y: number;
  p: Paint;
  saddle: string;
  worn?: boolean;
  s?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9 -1q-2 -6 3 -7h9l4 -6 3 -1 2 2 -1 4q2 4 -1 7l-2 -0.6q-1 -2.4 -3 -2v3.6q-2 1.6 -5 1.6h-6q-3 0 -3 -1.6z" fill={p.horse} />
      <path d="M-8 -2q4 2 12 0" stroke={p.horseShade} strokeWidth="1.2" fill="none" />
      <path d="M-7 -1l-4 6M-4 -1l-1 7M3 -1l3 6M5 -1.6l5 4" stroke={p.horse} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M-11 5l-0.8 1.4M-5 6l0 1.6M6 5l1.4 1M10 2.4l1.4 0.6" stroke={worn ? DIM : p.goldDark} strokeWidth="1" strokeLinecap="round" />
      <path d="M-9 -6q-5 0 -6 5" stroke={p.mane} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M2 -9q2 -3 5 -5.4M4 -8q2 -3 5 -4.6" stroke={p.mane} strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M-5 -8h7l-0.6 4h-6z" fill={saddle} />
      <path d="M-5 -4h6.4" stroke={worn ? DIM : p.gold} strokeWidth="0.8" />
      <circle cx="10.4" cy="-12.6" r="0.6" fill={BROWN} />
      {!worn && <path d="M7 -13l4 3" stroke={p.gold} strokeWidth="0.6" />}
    </g>
  );
}

/** The carousel: striped canopy, scalloped valance, mirrored column, horses and platform. */
function Carousel({ p, worn }: { p: Paint; worn?: boolean }) {
  const { cx, peak, eave, rx, deck } = CAR;
  const val = eave + 12;
  return (
    <g>
      <ellipse cx={cx} cy={deck + 6} rx={rx - 1} ry="8" fill={p.skirt} />
      <path
        d={`M${cx - rx + 1} ${deck}v6a${rx - 1} 8 0 0 0 ${(rx - 1) * 2} 0v-6`}
        fill={p.skirt}
      />
      <path
        d={`M${cx - rx + 2} ${deck + 3.4}a${rx - 2} 7.4 0 0 0 ${(rx - 2) * 2} 0`}
        stroke={worn ? DIM : p.gold}
        strokeWidth="0.8"
        fill="none"
      />
      <ellipse cx={cx} cy={deck} rx={rx - 1} ry="8" fill={p.deck} />
      <path
        d={Array.from({ length: 9 }, (_, i) => {
          const dx = -rx + 12 + i * ((rx * 2 - 24) / 8);
          return `M${r2(cx + dx * 0.6)} ${deck - 7}L${r2(cx + dx)} ${deck + 7}`;
        }).join("")}
        stroke={p.deckDark}
        strokeWidth="0.5"
        opacity="0.6"
      />
      <rect x={cx - 34} y={val} width="68" height={deck - val - 6} fill={p.column} opacity="0.55" />
      {[-26, -13, 0, 13, 26].map((dx) => (
        <path
          key={dx}
          d={`M${cx + dx} ${val + 2}V${deck - 6}`}
          stroke={worn ? "#b0a898" : "#c8b892"}
          strokeWidth="0.9"
          opacity="0.8"
        />
      ))}
      {[-38, -12, 14, 40].map((dx, i) => (
        <g key={dx} opacity="0.7">
          <path d={`M${cx + dx} ${val}V${deck - 3}`} stroke={worn ? "#b0a898" : p.goldDark} strokeWidth="0.8" />
          {!(worn && i === 2) && (
            <Horse x={cx + dx - 2} y={deck - 18 - (i % 2) * 4} p={p} saddle={i % 2 ? p.saddleB : p.saddleA} worn={worn} s={0.72} />
          )}
        </g>
      ))}
      <rect x={cx - 7} y={val} width="14" height={deck - val - 2} fill={p.column} />
      {[0, 1, 2].map((k) => (
        <rect
          key={k}
          x={cx - 4.4}
          y={val + 4 + k * 12}
          width="8.8"
          height="9"
          rx="1"
          fill={worn ? "#9da49e" : "#d8eceb"}
          stroke={worn ? DIM : p.gold}
          strokeWidth="0.7"
        />
      ))}
      <path d={`M${cx - 7} ${val}h14M${cx - 7} ${deck - 4}h14`} stroke={worn ? DIM : p.gold} strokeWidth="1.2" />
      {HORSES.map((dx, i) => {
        const hx = cx + dx;
        const rise = i % 2 ? 7 : 0;
        if (worn && (GONE as readonly number[]).includes(i)) {
          return (
            <g key={dx}>
              <path d={`M${hx} ${val + 1}V${deck - 1}`} stroke="#b0a898" strokeWidth="1.1" />
              <path d={`M${hx - 1.4} ${deck - 16}h2.8`} stroke={RUST} strokeWidth="1" opacity="0.6" />
            </g>
          );
        }
        return (
          <g key={dx}>
            <path d={`M${hx} ${val + 1}V${deck - 1}`} stroke={worn ? "#b8b0a0" : p.gold} strokeWidth="1.2" />
            <path d={`M${hx - 0.4} ${val + 1}V${deck - 1}`} stroke="white" strokeWidth="0.4" opacity={worn ? 0.15 : 0.5} />
            <Horse
              x={hx - 2}
              y={deck - 20 - rise}
              p={p}
              saddle={[p.saddleA, p.saddleB, SUNSET][i % 3]!}
              worn={worn}
            />
          </g>
        );
      })}
      {Array.from({ length: PANELS }, (_, i) => {
        const x0 = cx - rx + (i * rx * 2) / PANELS;
        const x1 = cx - rx + ((i + 1) * rx * 2) / PANELS;
        if (worn && (i === 4 || i === 10)) {
          return (
            <g key={i}>
              <path d={`M${cx} ${peak}L${r2(x0)} ${eave}H${r2(x1)}Z`} fill="#4f4338" opacity="0.75" />
              <path d={`M${cx} ${peak}L${r2((x0 + x1) / 2)} ${eave}`} stroke={DIM} strokeWidth="0.7" />
              <path d={`M${r2(x0 + 2)} ${eave - 4}l3 8 2 -3 2 5`} stroke={p.canopyA} strokeWidth="1.6" fill="none" />
            </g>
          );
        }
        return (
          <path key={i} d={`M${cx} ${peak}L${r2(x0)} ${eave}H${r2(x1)}Z`} fill={i % 2 ? p.canopyB : p.canopyA} />
        );
      })}
      <path d={`M${cx} ${peak}L${cx - rx} ${eave}H${cx + rx}Z`} fill={BROWN} opacity={worn ? 0.14 : 0.04} />
      <path d={`M${cx} ${peak}L${cx + rx} ${eave}H${cx + rx * 0.4}Z`} fill={BROWN} opacity="0.06" />
      <rect x={cx - rx} y={eave} width={rx * 2} height="11" fill={p.valance} />
      <path d={`M${cx - rx} ${eave + 0.6}h${rx * 2}M${cx - rx} ${eave + 10.4}h${rx * 2}`} stroke={worn ? DIM : p.gold} strokeWidth="0.9" />
      {[-48, -30, 30, 48].map((dx) => (
        <circle key={dx} cx={cx + dx} cy={eave + 5.5} r="2.4" fill={worn ? "#9da49e" : "#d8eceb"} stroke={worn ? DIM : p.gold} strokeWidth="0.6" />
      ))}
      <text
        x={cx + 0.8}
        y={eave + 8}
        textAnchor="middle"
        fontSize="6.6"
        fontWeight="800"
        letterSpacing="1.6"
        fill={worn ? "#e9e3d6" : GLOW_SOFT}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            CAR<tspan fillOpacity="0.15">O</tspan>US<tspan fillOpacity="0.15">E</tspan>L
          </>
        ) : (
          "CAROUSEL"
        )}
      </text>
      <path
        d={
          `M${cx - rx} ${val - 1}` +
          Array.from({ length: 16 }, (_, i) =>
            worn && (i === 5 || i === 11) ? `m${r2((rx * 2) / 16)} 0` : `q${r2(rx / 16)} 5 ${r2((rx * 2) / 16)} 0`,
          ).join("")
        }
        fill={p.scallop}
        stroke={p.valanceDark}
        strokeWidth="0.4"
      />
      <path d={`M${cx} ${peak}v-6`} stroke={worn ? DIM : SEA_DEEP} strokeWidth="1" />
      <circle cx={cx} cy={peak - 7} r="2.4" fill={worn ? DIM : SUNSET} />
      {worn && (
        <g>
          <path d={`M${cx - 30} ${eave + 2}l3 8M${cx + 40} ${eave + 1}l-2 9`} stroke={RUST} strokeWidth="1.2" opacity="0.5" />
          <g transform={`translate(${cx + 34} ${deck + 2}) rotate(-78)`}>
            <Horse x={0} y={0} p={p} saddle={p.saddleB} worn s={0.8} />
          </g>
        </g>
      )}
    </g>
  );
}

/** The carousel's lights: bulbs on the valance and the canopy eave, warm glow on the column. */
function CarouselLights({ glow }: { glow: string }) {
  const { cx, eave, deck } = CAR;
  return (
    <g>
      <GlowSpot cx={cx} cy={eave + 30} r={58} glow={glow} />
      <rect x={cx - 34} y={eave + 12} width="68" height={deck - eave - 18} fill={GLOW_SOFT} opacity="0.35" />
      <BulbRow points={CAR_BULBS} lit glow={glow} r={1.1} />
      <BulbRow points={CANOPY_BULBS} lit glow={glow} r={1} />
      <path
        d={`M${cx - 50} ${deck + 9}q50 8 100 0M${cx - 44} ${deck + 11.4}q44 6 88 0`}
        stroke={GLOW}
        strokeWidth="1"
        strokeDasharray="6 4"
        fill="none"
        opacity="0.8"
      />
      <path d={`M${cx - 7} ${eave + 12}h14`} stroke={GLOW_DEEP} strokeWidth="1.6" opacity="0.6" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Booths and the deck
 * -------------------------------------------------------------------------------------------*/

/** The ride washroom kiosk at the west end and the striped-roof ticket booth. */
function Stands({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={KIOSK.x} y={KIOSK.y} width={KIOSK.w} height={GROUND - KIOSK.y} fill={p.wall} />
      <rect x={KIOSK.x + KIOSK.w - 4} y={KIOSK.y} width="4" height={GROUND - KIOSK.y} fill={p.deep} opacity="0.5" />
      <path
        d={`M${KIOSK.x - 3} ${KIOSK.y}h${KIOSK.w + 6}l-4 -9h${-(KIOSK.w - 2)}z`}
        fill={p.roof}
        transform={worn ? `rotate(3 ${KIOSK.x} ${KIOSK.y})` : undefined}
      />
      <rect x={KIOSK.x + 3} y={KIOSK.y + 7} width="9" height="9" fill={p.glass} />
      <path d={`M${KIOSK.x + 3} ${KIOSK.y + 11.5}h9`} stroke={p.frame} strokeWidth="0.6" />
      <rect x={KIOSK.x + 15} y={KIOSK.y + 8} width="10" height={GROUND - KIOSK.y - 8} fill={p.frame} />
      <circle cx={KIOSK.x + 23} cy={KIOSK.y + 24} r="0.7" fill={worn ? DIM : p.gold} />
      <text
        x={KIOSK.x + 20}
        y={KIOSK.y + 6}
        textAnchor="middle"
        fontSize="3"
        fontWeight="800"
        fill={p.frame}
        fontFamily={SANS}
      >
        REST
      </text>

      <rect x={TICKET.x} y={TICKET.y} width={TICKET.w} height={GROUND - TICKET.y} fill={p.booth} />
      <rect x={TICKET.x + TICKET.w - 4} y={TICKET.y} width="4" height={GROUND - TICKET.y} fill={p.boothDark} opacity="0.5" />
      {Array.from({ length: 6 }, (_, i) => {
        const x0 = TICKET.x - 3 + (i * (TICKET.w + 6)) / 6;
        const x1 = TICKET.x - 3 + ((i + 1) * (TICKET.w + 6)) / 6;
        const ax = TICKET.x + TICKET.w / 2;
        return (
          <path
            key={i}
            d={`M${ax} ${TICKET.y - 12}L${r2(x0)} ${TICKET.y}H${r2(x1)}Z`}
            fill={i % 2 ? (worn ? "#e2dbcd" : "#fbf6ee") : p.valance}
          />
        );
      })}
      <path d={`M${TICKET.x + TICKET.w / 2} ${TICKET.y - 12}v-5`} stroke={worn ? DIM : SEA_DEEP} strokeWidth="0.7" />
      <rect x={TICKET.x + 4} y={TICKET.y + 4} width={TICKET.w - 8} height="12" rx="1" fill={p.glass} />
      <rect x={TICKET.x + 2} y={TICKET.y + 16} width={TICKET.w - 4} height="2.4" fill={p.deck} />
      <text
        x={TICKET.x + TICKET.w / 2}
        y={TICKET.y + 25}
        textAnchor="middle"
        fontSize="4.4"
        fontWeight="800"
        letterSpacing="0.3"
        fill={p.letter}
        fontFamily={SANS}
        opacity={worn ? 0.75 : 1}
      >
        {worn ? (
          <>
            TICK<tspan fillOpacity="0.15">E</tspan>TS
          </>
        ) : (
          "TICKETS"
        )}
      </text>
      <text
        x={TICKET.x + TICKET.w / 2}
        y={TICKET.y + 31}
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="700"
        fill={p.letter}
        fontFamily={SANS}
        opacity={worn ? 0.5 : 0.9}
      >
        RIDES 10¢
      </text>
    </g>
  );
}

/** The white pier railing along the deck's front edge. */
function Railing({ worn }: { worn?: boolean }) {
  const wood = worn ? "#c9c0b0" : "#f6f2ea";
  const dark = worn ? "#9a9184" : "#cfc8bc";
  const posts = Array.from({ length: 17 }, (_, i) => 4 + i * 19.5);
  return (
    <g>
      <path
        d={posts.map((x, i) => (worn && i === 6 ? "" : `M${r2(x)} ${RAIL_Y}v-10`)).join("")}
        stroke={wood}
        strokeWidth="1.6"
      />
      <path
        d={worn ? `M2 ${RAIL_Y - 10}H112M136 ${RAIL_Y - 10}H318` : `M2 ${RAIL_Y - 10}H318`}
        stroke={wood}
        strokeWidth="1.6"
      />
      <path
        d={worn ? `M2 ${RAIL_Y - 5}H190M210 ${RAIL_Y - 4}L230 ${RAIL_Y - 1}M232 ${RAIL_Y - 5}H318` : `M2 ${RAIL_Y - 5}H318`}
        stroke={dark}
        strokeWidth="1"
      />
      {worn && <path d={`M112 ${RAIL_Y - 10}l8 7`} stroke={wood} strokeWidth="1.6" />}
    </g>
  );
}

/** The cast-iron drinking fountain on the deck, its bubbler running once the tap is fixed. */
function Fountain() {
  const { x, y } = FOUNTAIN;
  return (
    <g>
      <ellipse cx={x} cy={y + 0.4} rx="5" ry="1.2" fill="rgb(20 60 62 / 0.2)" />
      <path d={`M${x - 4} ${y}h8l-1.4 -3h-5.2z`} fill={SEA_DEEP} />
      <path d={`M${x - 2.4} ${y - 3}l0.6 -12h3.6l0.6 12z`} fill={SEA_DARK} />
      <path d={`M${x - 0.4} ${y - 14}v10`} stroke={SEA_LIGHT} strokeWidth="0.7" opacity="0.7" />
      <path d={`M${x - 6} ${y - 15}h12l-2 -3.4h-8z`} fill={CHROME} />
      <path d={`M${x - 4} ${y - 18.4}h8`} stroke="#8e9496" strokeWidth="0.6" />
      <path d={`M${x + 0.4} ${y - 18.6}q1.6 -4.6 3.6 -1.2`} stroke="#bfe8f0" strokeWidth="1" fill="none" />
      <circle cx={x + 4} cy={y - 19} r="0.7" fill="#bfe8f0" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <BeachLitter x={116} y={248} s={0.9} />
      <BeachLitter x={300} y={246} s={0.8} />
      <path d="M210 240l10 2-3 3-9-1z" fill="#9b8b74" opacity="0.9" />
      <path d="M214 244q4 -3 8 0t8 0" stroke="#5f6b4a" strokeWidth="1.1" fill="none" />
      <PerchedGull x={WHEEL.cx} y={WHEEL.cy - WHEEL.r - 1} s={1} />
      <PerchedGull x={CAR.cx} y={CAR.peak - 9} s={0.9} flip />
      <PerchedGull x={TICKET.x + TICKET.w / 2} y={TICKET.y - 16} s={0.8} />
      <PerchedGull x={250} y={RAIL_Y - 10} s={0.9} flip />
      <PerchedGull x={64} y={RAIL_Y - 10} s={0.8} />
    </g>
  );
}

function FreshYard() {
  return (
    <g>
      <path d={`M${CAR.cx} ${CAR.peak - 9}v-8`} stroke={SEA_DEEP} strokeWidth="0.6" />
      <PennantFlag x={CAR.cx} y={CAR.peak - 17} w={12} h={6} color={BEACH_CORAL} />
      <path d={`M${TICKET.x + TICKET.w / 2} ${TICKET.y - 17}v-4`} stroke={SEA_DEEP} strokeWidth="0.6" />
      <PennantFlag x={TICKET.x + TICKET.w / 2} y={TICKET.y - 21} w={8} h={4} color={SUNSET} />
      <Seagull x={182} y={60} s={1.1} flap={0.5} />
      <Seagull x={290} y={80} s={0.9} flap={0.9} />
      <Seagull x={20} y={52} s={0.8} flap={0.2} />
      <path
        d="M18 274q6-2 12 0M120 276q6-2 12 0M250 274q6-2 12 0"
        stroke={SUNSET_LIGHT}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

/**
 * Building 34 at the end of the Starlight Beach pier: the Ferris Wheel & Carousel on a timber
 * deck over the turquoise Pacific. A tall white steel Ferris wheel on its A-frame, with a lattice
 * rim, sixteen spokes and coral, turquoise, sunset and seafoam gondolas under striped bonnets,
 * turns beside an ornate carousel: a striped canopy over a scalloped CAROUSEL valance with
 * mirrors, a mirrored center column and painted horses on brass poles over a turning platform.
 * Between them stands the striped-roof ticket booth, with the ride washroom kiosk at the west end,
 * a drinking fountain on the deck and a white railing along the edge. Run-down, the water is gray
 * and overcast, the steel is rusted, gondolas are missing or hang askew, a spoke is broken, the
 * canopy is faded and torn through, horses are gone (one lies on the platform), the booth is
 * boarded with a ghost letter, the railing is broken, the planks are cracked and gulls sit
 * everywhere; restored, every rim and radial bulb on the wheel is lit, the carousel lights spin,
 * string lights swag the railing between the lamps and pennants fly over the rides.
 */
export function FerrisWheelCarousel({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <BeachBuildingSvg name="Ferris Wheel & Carousel" ids={ids} svg={svg} pier>
      <g {...until(5)}>
        <Wheel p={WORN} worn />
        <Carousel p={WORN} worn />
        <Stands p={WORN} worn />
        <BulbRow points={RIM_BULBS} lit={false} r={1.1} />
        <BulbRow points={CAR_BULBS} lit={false} r={1.1} />
      </g>
      <g {...until(3)}>
        <path d={`M${KIOSK.x + 1} ${KIOSK.y + 8}l13 7`} stroke="#b5a892" strokeWidth="3" />
      </g>

      <g {...overlay(5)}>
        <Wheel p={FRESH} />
        <Carousel p={FRESH} />
        <Stands p={FRESH} />
        <BulbRow points={RIM_BULBS} lit={false} r={1.1} />
        <BulbRow points={CAR_BULBS} lit={false} r={1.1} />
      </g>
      <g {...until(6)}>
        <Boards x={TICKET.x + 4} y={TICKET.y + 3} w={TICKET.w - 8} h={13} />
      </g>
      <g {...until(1)}>
        <Railing worn />
        {LAMPS.map((x) => (
          <BoardwalkLamp key={x} x={x} y={RAIL_Y - 2} s={0.8} worn />
        ))}
      </g>
      <g {...overlay(1)}>
        <Railing />
        {LAMPS.map((x) => (
          <BoardwalkLamp key={x} x={x} y={RAIL_Y - 2} s={0.8} lit glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        <StringLights x1={LAMPS[0]} y1={RAIL_Y - 32} x2={LAMPS[1]} y2={RAIL_Y - 32} sag={5} count={12} lit glow={glow} r={1} />
        <StringLights x1={LAMPS[1]} y1={RAIL_Y - 32} x2={LAMPS[2]} y2={RAIL_Y - 32} sag={5} count={12} lit glow={glow} r={1} />
        <StringLights x1={4} y1={RAIL_Y - 12} x2={LAMPS[0]} y2={RAIL_Y - 32} sag={2} count={4} lit glow={glow} r={1} />
        <StringLights x1={LAMPS[2]} y1={RAIL_Y - 32} x2={316} y2={RAIL_Y - 12} sag={2} count={4} lit glow={glow} r={1} />
      </g>
      <g {...overlay(3)}>
        <LitPane x={KIOSK.x + 3} y={KIOSK.y + 7} w={9} h={9} glow={glow} fill="#eef3ef" />
        <path d={`M${KIOSK.x + 3} ${KIOSK.y + 13}h9`} stroke={SEA_LIGHT} strokeWidth="1" />
        <path d={`M${KIOSK.x + 3} ${KIOSK.y + 11.5}h9`} stroke={FRESH.frame} strokeWidth="0.6" />
        <WaterPipe d={`M${KIOSK.x + 1.4} ${GROUND}v-14h3`} valve={[KIOSK.x + 1.4, 224]} />
      </g>
      <g {...overlay(4)}>
        <Fountain />
        <WaterPipe d={`M${FOUNTAIN.x} 258v-6`} />
      </g>
      <g {...layer(5)}>
        <SpeakerHorn x={CAR.cx - 22} y={CAR.eave - 8} dir={-1} s={0.46} />
        <SpeakerHorn x={CAR.cx + 22} y={CAR.eave - 8} s={0.46} />
        <SoundWaves x={CAR.cx - 30} y={CAR.eave - 8} dir={-1} s={0.36} />
        <SoundWaves x={CAR.cx + 30} y={CAR.eave - 8} s={0.36} />
      </g>
      <g {...overlay(6)}>
        <LitPane x={TICKET.x + 4} y={TICKET.y + 4} w={TICKET.w - 8} h={12} glow={glow} />
        <g fill="#6a4a3a" opacity="0.8">
          <circle cx={TICKET.x + 9} cy={TICKET.y + 9} r="1.8" />
          <path d={`M${TICKET.x + 6} ${TICKET.y + 16}q0 -4 3 -4.4q3 0.4 3 4.4z`} fill={SEA_DARK} />
          <path d={`M${TICKET.x + 6.6} ${TICKET.y + 7.6}h4.8l-0.6 -1.4h-3.6z`} fill={BROWN} />
        </g>
        <path d={`M${TICKET.x + 17} ${TICKET.y + 16}v-5`} stroke="#8e8e8a" strokeWidth="0.7" />
        <rect x={TICKET.x + 15.6} y={TICKET.y + 6.4} width="2.8" height="4.4" rx="1.2" fill="#d9d8d2" stroke="#6b6b66" strokeWidth="0.4" />
        <rect x={TICKET.x + 4} y={TICKET.y + 13} width={TICKET.w - 8} height="3" fill={BEACH_CORAL_LIGHT} opacity="0.8" />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={KIOSK.x + 7.5} y={KIOSK.y + 8.4} r={1.6} />
        <path d={`M${KIOSK.x + KIOSK.w + 2} ${GROUND}V${KIOSK.y + 22}`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={KIOSK.x + KIOSK.w + 2} y={KIOSK.y + 18} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path d={`M${CAR.cx} ${CAR.eave + 15}v4`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <AlarmBell x={CAR.cx} y={CAR.eave + 25} s={0.5} />
        <WheelLights glow={glow} />
        <CarouselLights glow={glow} />
        <FreshYard />
      </g>
    </BeachBuildingSvg>
  );
}