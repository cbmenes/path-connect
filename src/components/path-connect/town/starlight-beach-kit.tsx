import type { ReactNode, SVGProps } from "react";
import type { BuildingIds } from "./building";
import { StationWagon } from "./bluebird-lake-kit";
import {
  BROWN,
  CHROME,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GRAY,
  GRAY_LIGHT,
  mix,
  SHADOW,
} from "./palette";
import {
  BEACH_CORAL,
  BEACH_CORAL_DARK,
  BEACH_SAND,
  BEACH_SAND_DARK,
  BEACH_SAND_LIGHT,
  BOARDWALK,
  BOARDWALK_DARK,
  BOARDWALK_LIGHT,
  DUNE_GRASS,
  DUNE_GRASS_DARK,
  OCEAN,
  OCEAN_DEEP,
  OVERCAST_SEA,
  OVERCAST_SEA_DARK,
  SEA,
  SEA_DARK,
  SEA_DEEP,
  SEASIDE_STUCCO,
  SEASIDE_STUCCO_DEEP,
  SEASIDE_STUCCO_SHADE,
  SUNSET,
} from "./starlight-beach";

/**
 * Shared Starlight Beach pieces: the sand-and-boardwalk plot for building art, cast-iron
 * boardwalk globe lamps, gulls on the wing and perched, dune grass that dries to straw when the
 * town is neglected, softer background beach cottages, salt-water taffy and snack booths, open
 * surfside pavilions, the lighthouse on the point, a lifeguard stand, a 1950s woodie wagon with
 * a surfboard on the rack and the map's name pill. Every piece is placed in the caller's
 * coordinates by its ground point.
 */

export { SANS, SERIF } from "./bluebird-lake-kit";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const HAZE = "#e8efe9";
const haze = (hex: string, on?: boolean) => (on ? mix(hex, HAZE, 0.36) : hex);
/** Paint `hex` salt-faded toward driftwood gray by `wear` (0 fresh, 1 fully faded). */
const fade = (hex: string, wear: number, to = "#b4ab9c") => mix(hex, to, r2(0.72 * wear));

const IRON = "#2f3a3c";
const HOLE = "#5b4535";
const DRIFT = "#a79c8a";
const STRAW = "#c2ad7a";
const STRAW_DARK = "#a08c5c";
const GLASS = "#cfe6e6";
const GLASS_DIM = "#8f968f";
const PLANK_WORN = "#a89a86";
const PLANK_WORN_DARK = "#8a7c68";

const SANS_STACK = "Figtree, ui-sans-serif, system-ui, sans-serif";

/** Neon tube colors for the boardwalk signs: tube and pale core. */
export const NEON_CORAL = { tube: "#ff7a62", core: "#ffe4dc" } as const;
export const NEON_SEA = { tube: "#4fe3d6", core: "#e2fffb" } as const;
export const NEON_SUNSET = { tube: "#ffb04a", core: "#fff1d6" } as const;

/** Coral, sea turquoise, sunset orange and cream: the restored boardwalk's pennant colors. */
export const BEACH_FESTIVE = [BEACH_CORAL, SEA, SUNSET, "#f6efe2"] as const;

/* ---------------------------------------------------------------------------------------------
 * Building plot
 * -------------------------------------------------------------------------------------------*/

/** Boardwalk deck in front of every building: top edge 232, front edge 256. */
const DECK_TOP = 232;
const DECK_FRONT = 256;
const SEAMS = 26;

/**
 * The svg shell for Starlight Beach building art: the shared `0 0 320 280` contract (glow and
 * neon defs, soft ground shadow) on a strip of warm sand with the boardwalk running across the
 * front. The planks warm from salt-gray to honey as jobs land; cracked and missing planks and
 * drifted sand clear away with the building's clutter.
 */
export function BeachBuildingSvg({
  name,
  ids,
  svg,
  pier,
  children,
}: {
  name: string;
  ids: BuildingIds;
  svg: Omit<SVGProps<SVGSVGElement>, "children">;
  /** Stand the deck on pilings over the sea instead of on the sand, for the pier rides. */
  pier?: boolean;
  children: ReactNode;
}) {
  const t = ids.jobs / 8;
  const deck = mix(PLANK_WORN, BOARDWALK, r2(t));
  const seam = mix(PLANK_WORN_DARK, BOARDWALK_DARK, r2(t));
  const fascia = mix("#7d705e", BOARDWALK_DARK, r2(t));
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      textRendering="geometricPrecision"
      aria-label={`${name}, ${ids.jobs} of 8 jobs done`}
      {...svg}
    >
      <defs>
        <radialGradient id={ids.glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <filter id={ids.neon} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      {pier ? (
        <g>
          <ellipse cx="160" cy="258" rx="158" ry="20" fill={mix(OVERCAST_SEA, OCEAN, r2(t))} />
          <ellipse
            cx="160"
            cy="262"
            rx="140"
            ry="12"
            fill={mix(OVERCAST_SEA_DARK, OCEAN_DEEP, r2(t))}
            opacity="0.5"
          />
          <path
            d="M18 268q6-2 12 0M60 274q7-2 14 0M120 270q6-2 12 0M200 274q7-2 14 0M252 268q6-2 12 0M290 262q5-2 10 0"
            stroke={t > 0.5 ? "#e4f5f1" : GRAY_LIGHT}
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
        </g>
      ) : (
        <g>
          <ellipse cx="160" cy="262" rx="156" ry="12" fill={SHADOW} />
          <ellipse cx="160" cy="250" rx="156" ry="24" fill={BEACH_SAND} />
          <path
            d="M20 266h3M46 270h2M96 272h3M214 271h2M266 268h3M292 262h2M126 268h2M184 273h3"
            stroke={BEACH_SAND_DARK}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      )}
      <path d={`M8 ${DECK_TOP}H312L318 ${DECK_FRONT}H2Z`} fill={deck} />
      <path
        d={Array.from({ length: SEAMS - 1 }, (_, i) => {
          const u = (i + 1) / SEAMS;
          return `M${r2(8 + u * 304)} ${DECK_TOP}L${r2(2 + u * 316)} ${DECK_FRONT}`;
        }).join("")}
        stroke={seam}
        strokeWidth="0.6"
        opacity="0.7"
      />
      <path
        d="M30 240h12M88 248h12M150 238h12M206 250h12M262 242h12M118 244h10M240 236h10"
        stroke={seam}
        strokeWidth="0.5"
        opacity="0.6"
      />
      <path
        d={`M8 ${DECK_TOP}H312`}
        stroke={mix(GRAY_LIGHT, BOARDWALK_LIGHT, r2(t))}
        strokeWidth="1.2"
      />
      <rect x="2" y={DECK_FRONT} width="316" height="3.2" fill={fascia} />
      {[10, 60, 110, 160, 210, 260, 310].map((px) => (
        <rect
          key={px}
          x={px - 1.6}
          y={DECK_FRONT + 3}
          width="3.2"
          height={pier ? 14 : 6}
          fill={fascia}
        />
      ))}
      <g {...ids.clutter()}>
        {[3, 9, 17, 22].map((k) => {
          const u0 = k / SEAMS;
          const u1 = (k + 1) / SEAMS;
          const y0 = k % 2 ? 238 : 244;
          const y1 = y0 + (k % 3 ? 8 : 11);
          const at = (u: number, y: number) => {
            const f = (y - DECK_TOP) / (DECK_FRONT - DECK_TOP);
            return r2(8 + u * 304 - f * (6 - 12 * u));
          };
          return (
            <path
              key={k}
              d={`M${at(u0, y0)} ${y0}L${at(u1, y0)} ${y0}L${at(u1, y1)} ${y1}L${at(u0, y1)} ${y1}Z`}
              fill="#4f4234"
              opacity="0.85"
            />
          );
        })}
        <path
          d="M64 236l4 6-2 5 3 6M196 234l-3 7 4 4-1 7M276 240l3 5-2 6M132 246l5 4"
          stroke={HOLE}
          strokeWidth="0.8"
          fill="none"
          opacity="0.7"
        />
        {!pier && (
          <path
            d="M2 252q20-8 46-2t30 2l-2 4H2zM236 250q24-6 50-1t32 3V256H236z"
            fill={BEACH_SAND}
            opacity="0.9"
          />
        )}
      </g>
      {children}
    </svg>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Boardwalk furniture
 * -------------------------------------------------------------------------------------------*/

/**
 * A cast-iron boardwalk lamp post with a milk-glass globe, ground point (`x`, `y`), about 40 tall
 * at `s` 1. Lit, the globe glows warm; `worn`, the post leans, the globe is cracked and dark.
 */
export function BoardwalkLamp({
  x,
  y,
  s = 1,
  lit,
  glow,
  worn,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  lit?: boolean;
  glow?: string;
  worn?: boolean;
  soft?: boolean;
}) {
  const iron = haze(worn ? "#5a5f5e" : IRON, soft);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${worn ? " rotate(-6)" : ""}`}>
      <ellipse cx="0" cy="0.4" rx="4.4" ry="1.2" fill={SHADOW} />
      <path d="M-3.4 0h6.8l-1.2 -4h-4.4z" fill={iron} />
      <rect x="-0.9" y="-34" width="1.8" height="30" fill={iron} />
      <path d="M-2 -14h4M-1.6 -26h3.2" stroke={iron} strokeWidth="1.2" />
      <path d="M-2.4 -34h4.8l-0.8 -1.8h-3.2z" fill={iron} />
      {lit && glow && <circle cx="0" cy="-39" r="13" fill={`url(#${glow})`} />}
      {worn ? (
        <g>
          <path d="M-3.4 -36a3.6 3.6 0 0 1 3 -4.6l1 2-1.6 1.4 2.4 1.2z" fill={GLASS_DIM} />
          <path d="M-2 -38.6l1.6 1" stroke={HOLE} strokeWidth="0.5" />
        </g>
      ) : (
        <g>
          <circle cx="0" cy="-39" r="4" fill={lit ? GLOW_SOFT : haze("#f2efe6", soft)} />
          {lit && <circle cx="0" cy="-38.4" r="2" fill={GLOW} />}
          <path
            d="M-2.2 -41a2.6 2.6 0 0 1 1.8 -1.2"
            stroke="white"
            strokeWidth="0.7"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
        </g>
      )}
      <path d="M-1 -43v-1.6h2v1.6z" fill={iron} />
    </g>
  );
}

/** A slatted boardwalk bench facing the viewer, ground point (`x`, `y`), 22 wide at `s` 1. */
export function BoardwalkBench({
  x,
  y,
  s = 1,
  worn,
}: {
  x: number;
  y: number;
  s?: number;
  worn?: boolean;
}) {
  const wood = worn ? PLANK_WORN : BOARDWALK_LIGHT;
  const dark = worn ? PLANK_WORN_DARK : BOARDWALK_DARK;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="12" ry="1.4" fill={SHADOW} />
      <path d="M-10 0v-6M10 0v-6M-9 -6v-9M9 -6v-9" stroke={IRON} strokeWidth="1.2" />
      <rect x="-11" y="-7" width="22" height="2.2" rx="0.6" fill={wood} />
      <rect x="-11" y="-15" width="22" height="2" rx="0.6" fill={wood} />
      <rect
        x="-11"
        y="-11.6"
        width="22"
        height="2"
        rx="0.6"
        fill={wood}
        transform={worn ? "rotate(6 -11 -11)" : undefined}
      />
      <path d="M-11 -4.8h22" stroke={dark} strokeWidth="0.6" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Wildlife and dunes
 * -------------------------------------------------------------------------------------------*/

/** A gull gliding at (`x`, `y`), wings spread `s` × 10 wide; `flap` lifts the wingtips. */
export function Seagull({
  x,
  y,
  s = 1,
  flap = 0,
  color = "#f7f5ef",
}: {
  x: number;
  y: number;
  s?: number;
  flap?: number;
  color?: string;
}) {
  const lift = r2(-1.4 - flap * 2.4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d={`M-5 ${lift}Q-2.6 -2.2 0 0Q2.6 -2.2 5 ${lift}Q2.6 -0.8 0 1.2Q-2.6 -0.8 -5 ${lift}Z`}
        fill={color}
      />
      <path
        d={`M-5 ${lift}Q-2.6 -2.2 0 0Q2.6 -2.2 5 ${lift}`}
        stroke="#5d6a6c"
        strokeWidth="0.55"
        strokeLinecap="round"
        fill="none"
      />
      <path d={`M-5 ${lift}l0.9 0.5M5 ${lift}l-0.9 0.5`} stroke="#2f3536" strokeWidth="0.6" />
    </g>
  );
}

/** A gull standing on a post or ledge, its feet at (`x`, `y`), 8 tall at `s` 1, facing right. */
export function PerchedGull({
  x,
  y,
  s = 1,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-0.6 0v-2M0.8 0v-2" stroke="#e39a5a" strokeWidth="0.5" />
      <path
        d="M-3.6 -3.4Q-3 -6 0 -6.2Q2.4 -6.2 3 -4.4Q2 -1.8 -1 -2Q-3 -2.2 -3.6 -3.4Z"
        fill="white"
      />
      <path d="M-3.8 -3.6Q-1.6 -5.4 1.4 -4.6Q-0.4 -2.8 -3.8 -3.6Z" fill="#a8b3b4" />
      <path d="M-4.6 -3.2l-1.6 0.6 1.8 0.2z" fill="#2f3536" />
      <circle cx="2" cy="-7.4" r="1.6" fill="white" />
      <path d="M3.4 -7.4h1.6l-1.5 0.6z" fill="#f2c14e" />
      <circle cx="2.4" cy="-7.8" r="0.3" fill="#2f3536" />
    </g>
  );
}

/**
 * A tuft of dune grass at (`x`, `y`), about 10 tall at `s` 1. `dry` bleaches it to brittle straw
 * with a couple of broken blades.
 */
export function DuneGrass({
  x,
  y,
  s = 1,
  dry,
  flip,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  dry?: boolean;
  flip?: boolean;
  soft?: boolean;
}) {
  const a = haze(dry ? STRAW : DUNE_GRASS, soft);
  const b = haze(dry ? STRAW_DARK : DUNE_GRASS_DARK, soft);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0.2" rx="5" ry="1" fill={BEACH_SAND_DARK} opacity="0.7" />
      <path
        d={
          dry
            ? "M-3 0q-1-5-4-7M-1 0q0-6 2-10M1 0q2-4 1-6l2 -1M3 0q2-3 5-4"
            : "M-3 0q-1-6-4-9M-1 0q0-7 1-11M1 0q2-6 5-9M3 0q2-3 5-4M0 0q-2-4-1-7"
        }
        stroke={a}
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={dry ? "M-2 0q-2-3-3-4M2 0q0-3 1-5" : "M-2 0q-2-4-3-6M2 0q0-4 2-7"}
        stroke={b}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Background town
 * -------------------------------------------------------------------------------------------*/

/** Scatter of lost shingles and patch boards on a worn roof or wall. */
function Patches({
  x,
  y,
  w,
  h,
  wall,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  wall: string;
}) {
  return (
    <g>
      <path
        d={`M${r2(x + w * 0.2)} ${r2(y + h * 0.3)}h${r2(w * 0.12)}v${r2(h * 0.16)}h${r2(-w * 0.12)}zM${r2(x + w * 0.66)} ${r2(y + h * 0.56)}h${r2(w * 0.1)}v${r2(h * 0.14)}h${r2(-w * 0.1)}z`}
        fill={mix(wall, "#000", 0.22)}
        opacity="0.7"
      />
      <path
        d={`M${r2(x + w * 0.42)} ${r2(y + h * 0.2)}l2 4-1 3 2 3`}
        stroke={HOLE}
        strokeWidth="0.6"
        fill="none"
        opacity="0.6"
      />
    </g>
  );
}

/**
 * A little clapboard beach cottage, ground center (`x`, `y`), `w` × `h` walls under a shingled
 * gable with a front porch. `soft` hazes it into the background; `wear` fades the paint, boards
 * a window and sags the porch.
 */
export function BeachCottage({
  x,
  y,
  w,
  h,
  wall = "#f3ead8",
  trim = SEA,
  roof = "#8f7f6c",
  wear = 0,
  soft,
  flip,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  wall?: string;
  trim?: string;
  roof?: string;
  wear?: number;
  soft?: boolean;
  flip?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.4;
  const c = (hex: string) => haze(fade(hex, t), soft);
  const left = x - w / 2;
  const ridge = r2(h * 0.62);
  const winW = r2(w * 0.2);
  const winH = r2(h * 0.4);
  return (
    <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <ellipse cx={x} cy={y + 0.6} rx={r2(w * 0.58)} ry="2" fill={SHADOW} />
      <rect x={left} y={y - h} width={w} height={h} fill={c(wall)} />
      <path
        d={Array.from({ length: Math.max(2, Math.floor(h / 3)) }, (_, i) => {
          const ly = r2(y - h + 3 + i * 3);
          return `M${left} ${ly}h${w}`;
        }).join("")}
        stroke={c(mix(wall, "#8a7a64", 0.3))}
        strokeWidth="0.4"
        opacity="0.6"
      />
      <path
        d={`M${r2(left - 3)} ${y - h + 1}L${x} ${r2(y - h - ridge)}L${r2(left + w + 3)} ${y - h + 1}Z`}
        fill={c(roof)}
      />
      <path
        d={`M${r2(left - 3)} ${y - h + 1}L${x} ${r2(y - h - ridge)}L${r2(left + w + 3)} ${y - h + 1}`}
        stroke={c(trim)}
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d={`M${r2(x - w * 0.2)} ${r2(y - h - ridge * 0.3)}h${r2(w * 0.4)}M${r2(x - w * 0.32)} ${r2(y - h - ridge * 0.05)}h${r2(w * 0.64)}`}
        stroke={c(mix(roof, "#000", 0.2))}
        strokeWidth="0.5"
        opacity="0.6"
      />
      <rect
        x={r2(left + w * 0.12)}
        y={r2(y - h * 0.78)}
        width={winW}
        height={winH}
        fill={worn ? c(GLASS_DIM) : c(GLASS)}
        stroke={c(trim)}
        strokeWidth="1"
      />
      {worn ? (
        <path
          d={`M${r2(left + w * 0.1)} ${r2(y - h * 0.7)}l${r2(winW + 2)} ${r2(winH * 0.4)}M${r2(left + w * 0.1)} ${r2(y - h * 0.48)}l${r2(winW + 2)} ${r2(-winH * 0.3)}`}
          stroke={c(PLANK_WORN)}
          strokeWidth="1.8"
        />
      ) : (
        <path
          d={`M${r2(left + w * 0.12 + winW / 2)} ${r2(y - h * 0.78)}v${winH}`}
          stroke={c(trim)}
          strokeWidth="0.6"
        />
      )}
      <rect
        x={r2(left + w * 0.62)}
        y={r2(y - h * 0.68)}
        width={r2(w * 0.18)}
        height={r2(h * 0.68)}
        fill={c(trim)}
      />
      <path
        d={`M${r2(left - 1)} ${r2(y - h * 0.34)}h${w + 2}`}
        stroke={c(BOARDWALK)}
        strokeWidth="1.4"
        transform={worn ? `rotate(3 ${left} ${y - h * 0.34})` : undefined}
      />
      <path
        d={`M${r2(left + 1)} ${r2(y - h * 0.34)}V${y}M${r2(left + w - 1)} ${r2(y - h * 0.34)}V${y}`}
        stroke={c(BOARDWALK_DARK)}
        strokeWidth="1"
      />
      {worn && <Patches x={left} y={y - h} w={w} h={h} wall={c(wall)} />}
    </g>
  );
}

/**
 * A boardwalk snack booth, ground center (`x`, `y`), `w` wide: a counter under a striped awning
 * and a painted sign board (TAFFY, HOT DOGS…). Worn, the awning is torn, the counter shuttered
 * and a letter of the sign has peeled away as a ghost `<tspan>`.
 */
export function SnackBooth({
  x,
  y,
  w = 30,
  label,
  a = BEACH_CORAL,
  b = "#fbf4e8",
  board = SEA,
  wear = 0,
  soft,
}: {
  x: number;
  y: number;
  w?: number;
  label: string;
  a?: string;
  b?: string;
  board?: string;
  wear?: number;
  soft?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.4;
  const c = (hex: string) => haze(fade(hex, t), soft);
  const h = r2(w * 0.62);
  const left = r2(x - w / 2);
  const stripes = 6;
  const sw = r2(w / stripes);
  const ghost = Math.floor(label.length / 2);
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx={r2(w * 0.56)} ry="1.8" fill={SHADOW} />
      <rect x={left} y={r2(y - h)} width={w} height={h} fill={c("#efe3cc")} />
      <rect x={left} y={r2(y - h * 0.42)} width={w} height={r2(h * 0.42)} fill={c(BOARDWALK)} />
      <path d={`M${left} ${r2(y - h * 0.42)}h${w}`} stroke={c(BOARDWALK_DARK)} strokeWidth="1.2" />
      {worn ? (
        <rect
          x={r2(left + 2)}
          y={r2(y - h * 0.92)}
          width={r2(w - 4)}
          height={r2(h * 0.48)}
          fill={c("#9a8c78")}
        />
      ) : (
        <rect
          x={r2(left + 2)}
          y={r2(y - h * 0.92)}
          width={r2(w - 4)}
          height={r2(h * 0.48)}
          fill={c("#fff4dc")}
          opacity="0.9"
        />
      )}
      {Array.from({ length: stripes }, (_, i) => {
        if (worn && i === 3) return null;
        const sx = r2(left - 2 + i * (sw + 4 / stripes));
        return (
          <path
            key={i}
            d={`M${r2(left + i * sw)} ${r2(y - h)}h${sw}l${r2(4 / stripes)} ${r2(h * 0.24)}h${r2(-sw - 4 / stripes)}z`}
            fill={c(i % 2 ? b : a)}
            transform={worn && i > 3 ? `rotate(8 ${sx} ${r2(y - h)})` : undefined}
          />
        );
      })}
      <rect
        x={r2(left + 1)}
        y={r2(y - h - w * 0.3)}
        width={w - 2}
        height={r2(w * 0.3)}
        rx="1"
        fill={c(board)}
      />
      <text
        x={x}
        y={r2(y - h - w * 0.3 + w * 0.21)}
        textAnchor="middle"
        fontSize={r2(w * 0.18)}
        fontWeight="800"
        letterSpacing="0.3"
        fill={c("#fbf4e8")}
        fontFamily={SANS_STACK}
      >
        {worn
          ? label.split("").map((ch, i) => (
              <tspan key={`${ch}-${i}`} fillOpacity={i === ghost ? 0.15 : undefined}>
                {ch}
              </tspan>
            ))
          : label}
      </text>
    </g>
  );
}

/**
 * An open-sided surfside pavilion, ground center (`x`, `y`), `w` wide: a shingled hip roof with a
 * flagstaff on slim white posts over a plank floor. Worn, the roof sags and loses shingles.
 */
export function SurfPavilion({
  x,
  y,
  w = 48,
  roof = SEA_DARK,
  wear = 0,
  soft,
}: {
  x: number;
  y: number;
  w?: number;
  roof?: string;
  wear?: number;
  soft?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.4;
  const c = (hex: string) => haze(fade(hex, t), soft);
  const left = r2(x - w / 2);
  const ph = r2(w * 0.34);
  const posts = 4;
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx={r2(w * 0.58)} ry="2" fill={SHADOW} />
      <rect x={r2(left - 2)} y={r2(y - 3)} width={w + 4} height="3" fill={c(BOARDWALK)} />
      {Array.from({ length: posts }, (_, i) => {
        const px = r2(left + 2 + (i * (w - 4)) / (posts - 1));
        return (
          <rect
            key={i}
            x={r2(px - 0.9)}
            y={r2(y - 3 - ph)}
            width="1.8"
            height={ph}
            fill={c("#f4efe4")}
          />
        );
      })}
      <path
        d={`M${r2(left + 2)} ${r2(y - 3 - ph * 0.3)}h${w - 4}`}
        stroke={c("#f4efe4")}
        strokeWidth="0.8"
      />
      <path
        d={`M${r2(left - 5)} ${r2(y - 3 - ph)}L${r2(left + w * 0.24)} ${r2(y - 3 - ph - w * 0.22)}H${r2(left + w * 0.76)}L${r2(left + w + 5)} ${r2(y - 3 - ph)}Z`}
        fill={c(roof)}
        transform={worn ? `rotate(-3 ${left} ${y - 3 - ph})` : undefined}
      />
      <path
        d={`M${r2(left - 5)} ${r2(y - 3 - ph)}H${r2(left + w + 5)}`}
        stroke={c("#f4efe4")}
        strokeWidth="1.2"
      />
      {!worn && (
        <g>
          <path d={`M${x} ${r2(y - 3 - ph - w * 0.22)}v-10`} stroke={c(IRON)} strokeWidth="0.6" />
          <path d={`M${x} ${r2(y - 13 - ph - w * 0.22)}l6 1.6-6 1.6z`} fill={c(BEACH_CORAL)} />
        </g>
      )}
      {worn && (
        <path
          d={`M${r2(left + w * 0.34)} ${r2(y - 6 - ph - w * 0.1)}h4v2h-4zM${r2(left + w * 0.6)} ${r2(y - 5 - ph - w * 0.16)}h3v2h-3z`}
          fill={c("#4f4338")}
        />
      )}
    </g>
  );
}

/**
 * The lighthouse on the point, ground center (`x`, `y`), about 70 tall at `s` 1: a white conical
 * tower with coral bands, a gallery and a black lantern, beside the keeper's cottage. Lit, the lamp
 * glows and throws two soft beams; `wear` stains the tower and darkens the lantern.
 */
export function Lighthouse({
  x,
  y,
  s = 1,
  lit,
  wear = 0,
  glow,
}: {
  x: number;
  y: number;
  s?: number;
  lit?: boolean;
  wear?: number;
  glow?: string;
}) {
  const t = clamp01(wear);
  const white = fade("#f7f4ee", t);
  const band = fade(BEACH_CORAL_DARK, t);
  const shade = fade("#dcd6cc", t);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit && (
        <g opacity="0.5">
          <path d="M3 -63L60 -76V-58Z" fill={GLOW_SOFT} opacity="0.55" />
          <path d="M-3 -63L-52 -72V-58Z" fill={GLOW_SOFT} opacity="0.35" />
        </g>
      )}
      <ellipse cx="4" cy="0.6" rx="26" ry="3" fill={SHADOW} />
      <rect x="10" y="-14" width="20" height="14" fill={fade("#f1ebdf", t)} />
      <path d="M8 -14L20 -22L32 -14Z" fill={fade(BEACH_CORAL_DARK, t)} />
      <rect
        x="13"
        y="-10"
        width="5"
        height="5"
        fill={lit ? GLOW_SOFT : t > 0.4 ? GLASS_DIM : GLASS}
      />
      <rect x="22" y="-9" width="4" height="9" fill={fade(SEA_DEEP, t)} />
      <path d="M-8 0L-5 -54H5L8 0Z" fill={white} />
      <path d="M2 0L3.6 -54H5L8 0Z" fill={shade} />
      <path d="M-6.9 -18L-6.4 -26H6.4L6.9 -18ZM-5.9 -38L-5.5 -45H5.5L5.9 -38Z" fill={band} />
      <rect x="-1.6" y="-12" width="3.2" height="12" fill={fade(SEA_DEEP, t)} />
      <rect x="-1.2" y="-32" width="2.4" height="3.6" fill={t > 0.4 ? GLASS_DIM : GLASS} />
      <rect x="-8" y="-56" width="16" height="2.4" fill={IRON} />
      <path d="M-7.4 -56v-3M7.4 -56v-3M-7.4 -58.6h14.8" stroke={IRON} strokeWidth="0.6" />
      <rect x="-4.4" y="-66" width="8.8" height="10" fill={IRON} />
      {lit && glow && <circle cx="0" cy="-61" r="16" fill={`url(#${glow})`} />}
      <rect
        x="-3.4"
        y="-65"
        width="6.8"
        height="8"
        fill={lit ? GLOW_SOFT : t > 0.4 ? "#5f6461" : "#c9dcd8"}
      />
      {lit && <circle cx="0" cy="-61" r="2.4" fill={GLOW} />}
      <path d="M-5.4 -66L0 -72L5.4 -66Z" fill={IRON} />
      <path d="M0 -72v-3" stroke={IRON} strokeWidth="0.7" />
      {t > 0.4 && (
        <path
          d="M-4 -50v12M2 -30v14M-3 -14v10"
          stroke={GRAY}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.35"
        />
      )}
    </g>
  );
}

/**
 * A white wooden lifeguard stand on the sand, ground center (`x`, `y`), about 26 tall at `s` 1,
 * with a striped sun umbrella on a mast. Worn, it lists, the umbrella is gone and a rung is broken.
 */
export function LifeguardStand({
  x,
  y,
  s = 1,
  worn,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  worn?: boolean;
  soft?: boolean;
}) {
  const wood = haze(worn ? "#c9c0b0" : "#f6f2ea", soft);
  const dark = haze(worn ? "#8f8678" : "#c9c2b4", soft);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${worn ? " rotate(4)" : ""}`}>
      <ellipse cx="0" cy="0.6" rx="10" ry="1.6" fill={SHADOW} />
      <path d="M-7 0L-4 -16M7 0L4 -16" stroke={wood} strokeWidth="1.6" />
      <path d={worn ? "M-6 -5h5M-5 -10h10" : "M-6 -5h12M-5 -10h10"} stroke={dark} strokeWidth="1" />
      <rect x="-6" y="-18" width="12" height="2.4" fill={wood} />
      <path d="M-6 -18v-5h12v5" stroke={wood} strokeWidth="1.2" fill="none" />
      {!worn && (
        <g>
          <path d="M5 -18v-14" stroke={dark} strokeWidth="0.7" />
          <path d="M-3 -31Q5 -38 13 -31Z" fill={haze(BEACH_CORAL, soft)} />
          <path
            d="M1 -34.4Q5 -36.6 9 -34.4L10.4 -32.6Q5 -34.6 -0.4 -32.6Z"
            fill={haze("#fbf4e8", soft)}
          />
        </g>
      )}
    </g>
  );
}

/**
 * A 1950s woodie wagon with a longboard on the roof rack, ground point (`x`, `y`), facing right,
 * about 70 long at `scale` 1.
 */
export function Woodie({
  x,
  y,
  scale = 1,
  flip,
  body = "#d9cfb4",
  bodyDark = "#b3a88c",
  board = BEACH_CORAL,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  body?: string;
  bodyDark?: string;
  board?: string | false;
}) {
  return (
    <g>
      <StationWagon
        x={x}
        y={y}
        scale={scale}
        flip={flip}
        body={body}
        bodyDark={bodyDark}
        canoe={false}
      />
      {board && (
        <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
          <path d="M-22 -27.6h38" stroke={CHROME} strokeWidth="0.9" />
          <path
            d="M-36 -30.4Q-34 -32.6 -24 -32.6H22Q30 -32.6 34 -30.4Q30 -28.4 22 -28.4H-24Q-34 -28.4 -36 -30.4Z"
            fill={board}
          />
          <path d="M-30 -30.4H28" stroke="white" strokeWidth="0.6" opacity="0.6" />
        </g>
      )}
    </g>
  );
}

/**
 * The map's name pill, centered on `x` with its top at `y`, turning sea turquoise once the
 * building is done. Sized from the label so the text is never squeezed.
 */
export function StarlightPill({
  x,
  y,
  label,
  done,
}: {
  x: number;
  y: number;
  label: string;
  done: boolean;
}) {
  const w = r2(label.length * 3.9 + 18);
  return (
    <g>
      <rect
        x={r2(x - w / 2)}
        y={y}
        width={w}
        height="12"
        rx="6"
        fill={done ? SEA_DARK : CREAM_LIGHT}
        stroke={done ? SEA_DEEP : CREAM_SHADE}
        strokeWidth="0.8"
        opacity="0.96"
      />
      <text
        x={x}
        y={y + 8.6}
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill={done ? CREAM_LIGHT : BROWN}
        fontFamily={SANS_STACK}
      >
        {label}
      </text>
    </g>
  );
}

/**
 * Peeling seaside stucco at (`x`, `y`): a flaked patch showing the wood lath beneath, with a few
 * loose curls of paint around it, about 14 wide at `s` 1.
 */
export function PeeledStucco({
  x,
  y,
  s = 1,
  wall = SEASIDE_STUCCO_DEEP,
}: {
  x: number;
  y: number;
  s?: number;
  wall?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0l3-2 2 1 4-2 3 3 2 0-1 4 1 3-4 2-3-1-3 2-3-3-2 0 1-4z" fill="#a89070" />
      <path
        d="M0.6 1.4l12 3M0 4l11 3M1.4 6.6l8 2"
        stroke="#7d6a52"
        strokeWidth="0.6"
        opacity="0.8"
      />
      <path
        d="M0 0l3-2 2 1 4-2 3 3 2 0-1 4 1 3-4 2-3-1-3 2-3-3-2 0 1-4z"
        stroke={wall}
        strokeWidth="0.9"
        fill="none"
      />
      <path d="M1 -0.6l3-2M9 -2.4l3 3" stroke="white" strokeWidth="0.6" opacity="0.5" />
      <path d="M15 -1l2 1-1 2zM-3 8l2 0-1 2z" fill={GRAY_LIGHT} opacity="0.8" />
    </g>
  );
}

/** Shared paint for the seaside stucco buildings. */
export const STUCCO_PAINT = {
  wall: SEASIDE_STUCCO,
  shade: SEASIDE_STUCCO_SHADE,
  deep: SEASIDE_STUCCO_DEEP,
  trim: SEA_DARK,
  accent: BEACH_CORAL,
  accentDark: BEACH_CORAL_DARK,
  frame: "#2f6f6c",
  glass: GLASS,
  sand: BEACH_SAND_LIGHT,
  drift: DRIFT,
} as const;

/**
 * Dead neon tubing spelling `text`, centered on `x`, with the letters at `ghosts` burned clean
 * away as ghost `<tspan>`s inside the one `<text>`.
 */
export function GhostNeon({
  x,
  y,
  text,
  size,
  ghosts,
  spacing = 0,
  font = SANS_STACK,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  ghosts: readonly number[];
  spacing?: number;
  font?: string;
}) {
  return (
    <text
      x={x + spacing / 2}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight="800"
      letterSpacing={spacing || undefined}
      fill="none"
      stroke={GRAY}
      strokeWidth="1.2"
      opacity="0.8"
      fontFamily={font}
    >
      {text.split("").map((ch, i) => (
        <tspan key={`${ch}-${i}`} strokeOpacity={ghosts.includes(i) ? 0.15 : undefined}>
          {ch}
        </tspan>
      ))}
    </text>
  );
}

/** A warm lit pane filling the `w` × `h` window at (`x`, `y`), with its glow behind. */
export function LitPane({
  x,
  y,
  w,
  h,
  glow,
  fill = "#f6dda4",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  glow: string;
  fill?: string;
}) {
  return (
    <g>
      <circle cx={x + w / 2} cy={y + h / 2} r={r2(Math.max(w, h) * 0.9)} fill={`url(#${glow})`} />
      <rect x={x} y={y} width={w} height={h} fill={fill} />
    </g>
  );
}

/** Little scraps of beach litter for a neglected boardwalk: a bottle, a paper cup, a newspaper. */
export function BeachLitter({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform="rotate(-70 0 0)">
        <rect x="-1.4" y="-8" width="2.8" height="7" rx="0.8" fill="#6f8f6a" opacity="0.85" />
        <rect x="-0.7" y="-10" width="1.4" height="2.4" fill="#6f8f6a" opacity="0.85" />
      </g>
      <path d="M8 0l1 -4h3l1 4z" fill="#efe9dc" stroke="#b8ae9e" strokeWidth="0.3" />
      <path d="M8.6 -2.4h3.8" stroke={BEACH_CORAL} strokeWidth="0.6" />
      <g transform="translate(-10 -1) rotate(-12)">
        <rect x="-4" y="-2" width="8" height="3" fill="#e9e3d4" />
        <path d="M-3 -1h6M-3 0h4" stroke="#a89e8c" strokeWidth="0.4" />
      </g>
    </g>
  );
}
