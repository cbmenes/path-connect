import type { ReactNode, SVGProps } from "react";
import type { BuildingIds } from "./building";
import {
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GRAY,
  GRAY_LIGHT,
  mix,
  SHADOW,
  TIRE,
} from "./palette";
import {
  CITY_CREAM,
  CITY_CREAM_SHADE,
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
  MEDIAN_GREEN,
  MEDIAN_GREEN_DARK,
  MIDNIGHT,
  MIDNIGHT_DARK,
  MIDNIGHT_LIGHT,
} from "./pacific-city";

/**
 * Shared Pacific City pieces: the stone-sidewalk plot for building art, fluted art-deco
 * streetlights with stepped lanterns, the city's 1950s PCC streetcars seen from the side and
 * head-on, softer background downtown high-rises with stepped crowns, department stores with
 * rooftop letters, corner cafés under striped awnings, cast-stone planters, sidewalk weeds and
 * litter, and the map's name pill. Every piece is placed in the caller's coordinates by its
 * ground point.
 */

export { SANS, SERIF } from "./bluebird-lake-kit";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const HAZE = "#e3ebf1";
const haze = (hex: string, on?: boolean) => (on ? mix(hex, HAZE, 0.38) : hex);
/** Paint `hex` grimed toward soot gray by `wear` (0 fresh, 1 fully faded). */
const fade = (hex: string, wear: number, to = "#a6a39c") => mix(hex, to, r2(0.72 * wear));

const HOLE = "#5b4f45";
const GLASS = "#cfe2ea";
const GLASS_DIM = "#8f969a";
const GLASS_DARK = "#5f676c";
const SOOT = "#7d7a74";

const SANS_STACK = "Figtree, ui-sans-serif, system-ui, sans-serif";
const SERIF_STACK = "Fraunces, Georgia, serif";

/** Neon tube colors for the downtown signs: tube and pale core. */
export const NEON_GOLD = { tube: "#ffc35a", core: "#fff4d8" } as const;
export const NEON_TEAL = { tube: "#45e0cf", core: "#e0fffb" } as const;
export const NEON_RED = { tube: "#ff5b4c", core: "#ffe2dc" } as const;
export const NEON_BLUE = { tube: "#5fb6ff", core: "#e6f4ff" } as const;

/** Art-deco gold, deep teal, marquee red, cream and midnight: the restored city's bunting. */
export const CITY_FESTIVE = [
  DECO_GOLD,
  DEEP_TEAL,
  MARQUEE_RED,
  CITY_CREAM,
  MIDNIGHT_LIGHT,
] as const;

/* ---------------------------------------------------------------------------------------------
 * Building plot
 * -------------------------------------------------------------------------------------------*/

/** Stone sidewalk in front of every building: top edge 232, curb edge 256. */
const WALK_TOP = 232;
const WALK_FRONT = 256;
const SLABS = 16;

/**
 * The svg shell for Pacific City building art: the shared `0 0 320 280` contract (glow and neon
 * defs, soft ground shadow) on a wide stone sidewalk with a granite curb and a sliver of the
 * boulevard in front. The slabs brighten from sooty gray to pale city stone as jobs land; the
 * cracked and sunken slabs, weeds in the joints and blown litter clear away with the clutter.
 */
export function CityBuildingSvg({
  name,
  ids,
  svg,
  children,
}: {
  name: string;
  ids: BuildingIds;
  svg: Omit<SVGProps<SVGSVGElement>, "children">;
  children: ReactNode;
}) {
  const t = ids.jobs / 8;
  const slab = mix("#bab4a8", CITY_STONE_LIGHT, r2(t));
  const joint = mix("#9a948a", CITY_STONE_SHADE, r2(t));
  const curb = mix("#a6a197", CITY_STONE, r2(t));
  const street = mix("#8a8781", "#6c6b69", r2(t));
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
      <ellipse cx="160" cy="266" rx="158" ry="11" fill={SHADOW} />
      <path d="M2 258H318V266Q160 274 2 266Z" fill={street} />
      <path
        d="M30 266h22M120 268h26M220 267h20"
        stroke={mix("#b9b4aa", "#f3e3a8", r2(t))}
        strokeWidth="1"
        opacity="0.6"
      />
      <path d={`M8 ${WALK_TOP}H312L318 ${WALK_FRONT}H2Z`} fill={slab} />
      <path
        d={
          Array.from({ length: SLABS - 1 }, (_, i) => {
            const u = (i + 1) / SLABS;
            return `M${r2(8 + u * 304)} ${WALK_TOP}L${r2(2 + u * 316)} ${WALK_FRONT}`;
          }).join("") + `M5 ${(WALK_TOP + WALK_FRONT) / 2}H315`
        }
        stroke={joint}
        strokeWidth="0.6"
        opacity="0.75"
      />
      <path d={`M8 ${WALK_TOP}H312`} stroke={mix(GRAY_LIGHT, "#fbf6ee", r2(t))} strokeWidth="1" />
      <rect x="2" y={WALK_FRONT} width="316" height="3.4" fill={curb} />
      <path d={`M2 ${WALK_FRONT}H318`} stroke="white" strokeWidth="0.6" opacity="0.45" />
      <g {...ids.clutter()}>
        <path
          d="M40 236l4 5-3 4 5 5M98 246l6 3 2 5M176 236l-3 6 4 3-2 6M236 240l5 4-1 5 4 3M286 246l-4 4 3 4"
          stroke={HOLE}
          strokeWidth="0.8"
          fill="none"
          opacity="0.75"
        />
        <path d="M60 245l18 0.6-1.6 9.4-17.6-0.4z" fill="#8c867c" opacity="0.7" />
        <path d="M60 245l18 0.6" stroke={HOLE} strokeWidth="0.6" opacity="0.6" />
        <SidewalkWeeds x={27} y={244} s={0.8} />
        <SidewalkWeeds x={139} y={256} s={0.7} flip />
        <SidewalkWeeds x={256} y={244} s={0.8} />
        <SidewalkWeeds x={312} y={252} s={0.7} flip />
        <CityLitter x={208} y={252} s={0.9} />
        <CityLitter x={84} y={238} s={0.7} flip />
      </g>
      {children}
    </svg>
  );
}

/** A tuft of dry weeds pushing up through a sidewalk joint at (`x`, `y`), about 9 tall at `s` 1. */
export function SidewalkWeeds({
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
      <path
        d="M0 0q-2-5-6-7M0 0q0-6 2-9M0 0q2-4 6-5M0 0q-3-2-7-1"
        stroke="#a08e62"
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M1 0q1-3 3-4M-1 0q-1-3-3-3" stroke="#7f8a52" strokeWidth="0.8" fill="none" />
    </g>
  );
}

/** Blown city litter at (`x`, `y`): a folded newspaper, a crushed can and a paper cup. */
export function CityLitter({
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
      <g transform="rotate(-10)">
        <rect x="-6" y="-3" width="11" height="4" fill="#e8e2d4" />
        <path d="M-5 -2h9M-5 -0.6h6" stroke="#9a9384" strokeWidth="0.45" />
        <path d="M-0.6 -3v4" stroke="#bdb5a5" strokeWidth="0.4" />
      </g>
      <rect
        x="7"
        y="-2.4"
        width="5"
        height="2.6"
        rx="0.8"
        fill="#a9a59c"
        transform="rotate(20 9 -1)"
      />
      <path d="M-12 0l0.8-3.6h3l0.8 3.6z" fill="#efe9dc" stroke="#b8ae9e" strokeWidth="0.3" />
      <path d="M-11.4 -1.8h3.2" stroke={MARQUEE_RED} strokeWidth="0.5" />
    </g>
  );
}

/** Hairline cracks across weathered stone at (`x`, `y`), about 14 across at `s` 1. */
export function StoneCracks({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M0 0l3 4-1 3 4 3 1 4M3 4l4-1 3 2M2 7l-3 2"
        stroke={HOLE}
        strokeWidth="0.7"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
      <path d="M6 10l1.6 0.6-0.6 1.6z" fill={HOLE} opacity="0.5" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Street furniture
 * -------------------------------------------------------------------------------------------*/

/** One stepped deco lantern hung at (`cx`, `cy`), its glass 6 tall. */
function DecoLantern({
  cx,
  cy,
  lit,
  glow,
  worn,
  iron,
  gold,
  soft,
}: {
  cx: number;
  cy: number;
  lit?: boolean;
  glow?: string;
  worn?: boolean;
  iron: string;
  gold: string;
  soft?: boolean;
}) {
  return (
    <g>
      {lit && glow && <circle cx={cx} cy={cy} r="13" fill={`url(#${glow})`} />}
      <path
        d={`M${cx - 2.4} ${cy + 3.4}h4.8l0.9 -6.6h-6.6z`}
        fill={lit ? GLOW_SOFT : worn ? GLASS_DARK : haze("#eef0ec", soft)}
      />
      {lit && <ellipse cx={cx} cy={cy + 0.4} rx="1.4" ry="2.2" fill={GLOW} />}
      {worn && (
        <path
          d={`M${cx - 1.6} ${cy - 2.6}l1.4 2.2 -0.8 1.6 1.4 1.6`}
          stroke={GRAY_LIGHT}
          strokeWidth="0.45"
          fill="none"
        />
      )}
      <path d={`M${cx - 2.4} ${cy + 1}h4.8`} stroke={gold} strokeWidth="0.5" opacity="0.8" />
      <path d={`M${cx - 4} ${cy - 3.2}h8l-1.6 -1.8h-4.8z`} fill={iron} />
      <path d={`M${cx - 2.6} ${cy + 3.4}h5.2v1h-5.2z`} fill={iron} />
      <path d={`M${cx} ${cy - 5}v-1.6`} stroke={gold} strokeWidth="0.8" />
      <circle cx={cx} cy={cy - 7} r="0.8" fill={gold} />
    </g>
  );
}

/**
 * A fluted art-deco streetlight, ground point (`x`, `y`), about 50 tall at `s` 1: a stepped
 * cast base, a slim midnight-blue standard with gold bands and a stepped lantern on top (or two
 * on a scrolled arm with `twin`). Lit, the glass glows warm; `worn`, the post leans, the glass is
 * cracked and dark and the gold bands are tarnished.
 */
export function DecoStreetlight({
  x,
  y,
  s = 1,
  lit,
  glow,
  worn,
  soft,
  twin,
}: {
  x: number;
  y: number;
  s?: number;
  lit?: boolean;
  glow?: string;
  worn?: boolean;
  soft?: boolean;
  twin?: boolean;
}) {
  const iron = haze(worn ? "#686b6c" : MIDNIGHT_DARK, soft);
  const ironLight = haze(worn ? "#8a8c8b" : MIDNIGHT_LIGHT, soft);
  const gold = haze(worn ? "#9c937e" : DECO_GOLD, soft);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${worn ? " rotate(-5)" : ""}`}>
      <ellipse cx="0" cy="0.4" rx="5.4" ry="1.4" fill={SHADOW} />
      <path
        d="M-4 0h8l-0.8-2.6h-6.4zM-3 -2.6h6l-0.6-3h-4.8zM-2 -5.6h4l-0.4-2.4h-3.2z"
        fill={iron}
      />
      <path d="M-3 -2.6h6" stroke={gold} strokeWidth="0.6" />
      <rect x="-1" y="-42" width="2" height="34" fill={iron} />
      <path d="M-0.3 -40v30" stroke={ironLight} strokeWidth="0.5" opacity="0.8" />
      <path d="M-1.8 -14h3.6M-1.6 -30h3.2M-1.4 -32h2.8" stroke={gold} strokeWidth="0.8" />
      {twin ? (
        <g>
          <path
            d="M0 -42Q-3 -46 -8 -45M0 -42Q3 -46 8 -45M-4 -44.6q0 2 -2 2M4 -44.6q0 2 2 2"
            stroke={iron}
            strokeWidth="1"
            fill="none"
          />
          <DecoLantern
            cx={-8}
            cy={-39}
            lit={lit}
            glow={glow}
            worn={worn}
            iron={iron}
            gold={gold}
            soft={soft}
          />
          <DecoLantern
            cx={8}
            cy={-39}
            lit={lit}
            glow={glow}
            worn={worn}
            iron={iron}
            gold={gold}
            soft={soft}
          />
          <path d="M0 -42v-4" stroke={gold} strokeWidth="0.9" />
          <circle cx="0" cy="-47" r="1" fill={gold} />
        </g>
      ) : (
        <DecoLantern
          cx={0}
          cy={-46.4}
          lit={lit}
          glow={glow}
          worn={worn}
          iron={iron}
          gold={gold}
          soft={soft}
        />
      )}
    </g>
  );
}

/**
 * A cast-stone urn planter at (`x`, `y`), about 14 tall at `s` 1, with a clipped boxwood ball
 * and a spray of bird-of-paradise. `dry` leaves bare sticks and a chipped rim.
 */
export function DecoPlanter({
  x,
  y,
  s = 1,
  dry,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  dry?: boolean;
  soft?: boolean;
}) {
  const stone = haze(dry ? "#b3ada2" : CITY_STONE, soft);
  const stoneDark = haze(dry ? "#958f84" : CITY_STONE_DEEP, soft);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="6" ry="1.4" fill={SHADOW} />
      <path d="M-3.6 0h7.2l-1 -2h-5.2zM-2.2 -2h4.4l1.8 -5h-8z" fill={stone} />
      <path d="M-5 -7h10v-1.6h-10z" fill={stoneDark} />
      <path d="M-4 -6.4h8" stroke={dry ? GRAY : DECO_GOLD} strokeWidth="0.5" opacity="0.8" />
      {dry ? (
        <g>
          <path d="M3 -8.6l1.6 -0.6 0.4 0.6z" fill={HOLE} opacity="0.5" />
          <path
            d="M-2 -8.6l-2 -5M0 -8.6v-7l2 -2M1.6 -8.6l3 -4"
            stroke="#8f7a58"
            strokeWidth="0.7"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        <g>
          <circle cx="0" cy="-12.4" r="4.2" fill={haze(MEDIAN_GREEN_DARK, soft)} />
          <circle cx="-1" cy="-13.4" r="2.8" fill={haze(MEDIAN_GREEN, soft)} />
          <path
            d="M2.4 -14l3.6 -3.4M-2.6 -14.6l-2.8 -3.4"
            stroke={haze(MEDIAN_GREEN_DARK, soft)}
            strokeWidth="0.7"
          />
          <path d="M6 -17.4l2.6 -1 -1.4 2.4zM-5.4 -18l-2.4 -1.2 1 2.4z" fill="#f08a3c" />
          <path d="M6 -17.4l1.6 -2M-5.4 -18l-1 -2.2" stroke="#5f7fd0" strokeWidth="0.6" />
        </g>
      )}
    </g>
  );
}

/**
 * A round two-tier stone fountain, ground center (`x`, `y`), about 44 wide and 30 tall at `s` 1,
 * with a gold band on the lower basin and a fluted pedestal. Running, the jets arc into both
 * basins and `lit` adds a warm underwater glow; dry, the basins are stained, cracked and leafy.
 */
export function DecoFountain({
  x,
  y,
  s = 1,
  dry,
  lit,
  glow,
}: {
  x: number;
  y: number;
  s?: number;
  dry?: boolean;
  lit?: boolean;
  glow?: string;
}) {
  const stone = dry ? "#b5afa4" : CITY_STONE_LIGHT;
  const shade = dry ? "#9b958a" : CITY_STONE_SHADE;
  const water = dry ? "#a59f92" : "#6fc3ec";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.6" rx="24" ry="3.4" fill={SHADOW} />
      {lit && glow && <ellipse cx="0" cy="-8" rx="26" ry="12" fill={`url(#${glow})`} />}
      <path d="M-22 0V-7H22V0Z" fill={stone} />
      <path d="M-22 -3.4H22" stroke={dry ? GRAY : DECO_GOLD} strokeWidth="1.2" />
      <ellipse cx="0" cy="-7" rx="22" ry="3.2" fill={shade} />
      <ellipse cx="0" cy="-7" rx="19.6" ry="2.4" fill={water} />
      <path d="M-3 -8V-20H3V-8Z" fill={stone} />
      <path d="M-1.4 -9v-10M1.4 -9v-10" stroke={shade} strokeWidth="0.6" />
      <path d="M-10 -20Q0 -16 10 -20L8 -23H-8Z" fill={stone} />
      <ellipse cx="0" cy="-23" rx="8" ry="1.6" fill={water} />
      <path d="M-1.6 -23v-4h3.2v4z" fill={shade} />
      <circle cx="0" cy="-27.6" r="1.6" fill={dry ? GRAY : DECO_GOLD} />
      {dry ? (
        <g>
          <path d="M-14 -7l3 1 2 -1M6 -6.6l4 0.4" stroke={HOLE} strokeWidth="0.6" fill="none" />
          <path d="M-8 -7.4l1.4 -0.6 0.8 0.8zM12 -7l1.2 -0.8 0.6 1z" fill="#9a7f52" />
          <path d="M-18 -2l2 4M14 -4l3 3" stroke={HOLE} strokeWidth="0.6" opacity="0.7" />
        </g>
      ) : (
        <g>
          <path
            d="M0 -28q-7 -6 -9 4.6M0 -28q7 -6 9 4.6M0 -28v-4M-8 -22q-6 2 -9 14M8 -22q6 2 9 14"
            stroke="#d6efff"
            strokeWidth="0.9"
            strokeLinecap="round"
            fill="none"
            opacity="0.95"
          />
          <path d="M-12 -7.4h4M6 -7h5M-2 -6.6h3" stroke="white" strokeWidth="0.6" opacity="0.8" />
        </g>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Streetcars
 * -------------------------------------------------------------------------------------------*/

/** Pacific City Transit livery: a deep teal skirt, cream window band, gold belt and dark roof. */
const CAR_BODY = DEEP_TEAL;
const CAR_BAND = "#f3e8cf";
const CAR_ROOF = "#5b6b6a";

/**
 * A 1950s PCC streetcar seen from the side, rail point (`x`, `y`) under its middle, facing right,
 * about 76 long at `s` 1, with its trolley pole trailing up to the overhead wire at `y - 44`.
 * `lit` warms the windows and headlamp; `wear` fades the livery, breaks a window, rusts the skirt
 * and drops the pole to the roof hook.
 */
export function Streetcar({
  x,
  y,
  s = 1,
  flip,
  body = CAR_BODY,
  band = CAR_BAND,
  route = "8",
  lit,
  wear = 0,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  body?: string;
  band?: string;
  route?: string;
  lit?: boolean;
  wear?: number;
  soft?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.4;
  const c = (hex: string) => haze(fade(hex, t), soft);
  const shell =
    "M-36 -6V-17Q-36 -24 -29 -25.4H29Q36 -24 36 -17V-6Q36 -4.4 34.4 -4.4H-34.4Q-36 -4.4 -36 -6Z";
  const windows = [-28.6, -21.6, -14.6, -7.6, 4.6, 11.6, 18.6];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0.4" rx="38" ry="2.4" fill={SHADOW} />
      {[-21, 21].map((tx) => (
        <g key={tx}>
          <rect x={tx - 8} y="-5" width="16" height="3.6" rx="1" fill={c("#3b3a38")} />
          <circle cx={tx - 4.4} cy="-1.6" r="1.8" fill={TIRE} />
          <circle cx={tx + 4.4} cy="-1.6" r="1.8" fill={TIRE} />
          <circle cx={tx - 4.4} cy="-1.6" r="0.6" fill={c(CHROME)} />
          <circle cx={tx + 4.4} cy="-1.6" r="0.6" fill={c(CHROME)} />
        </g>
      ))}
      <path d={shell} fill={c(body)} />
      <path d="M-35.4 -21.6H35.4V-12.6H-35.4Z" fill={c(band)} />
      <path
        d="M-29 -25.4Q0 -28.6 29 -25.4Q33 -24.6 35 -21.6H-35Q-33 -24.6 -29 -25.4Z"
        fill={c(CAR_ROOF)}
      />
      <path d="M-35.6 -12.2H35.6" stroke={c(DECO_GOLD)} strokeWidth="1" />
      <path d="M-35.6 -8.4H35.6" stroke={c(DECO_GOLD)} strokeWidth="0.5" opacity="0.8" />
      {windows.map((wx, i) => (
        <rect
          key={wx}
          x={wx}
          y="-20.4"
          width="5.6"
          height="6.4"
          rx="0.8"
          fill={lit ? "#f8e2ae" : worn && i === 2 ? GLASS_DARK : c(worn ? GLASS_DIM : GLASS)}
        />
      ))}
      {worn && (
        <path
          d="M-14.6 -20.4l3 3.4 -1.4 1.6 2.6 1.4"
          stroke={GRAY_LIGHT}
          strokeWidth="0.4"
          fill="none"
        />
      )}
      <path d="M-1.4 -20.6h4.6v14.8h-4.6z" fill={c(mix(body, "#000", 0.18))} />
      <path d="M-1 -20h3.8v7h-3.8z" fill={lit ? "#f4d79a" : c(GLASS_DIM)} />
      <path d="M0.9 -20v14" stroke={c(mix(body, "#000", 0.3))} strokeWidth="0.4" />
      <path
        d="M26.4 -21h5.4l2.4 2.4V-13H26.4Z"
        fill={lit ? "#f8e2ae" : c(worn ? GLASS_DIM : GLASS)}
      />
      <path d="M-34.6 -21l2.4 -0.4V-13H-35.4V-17Q-35.4 -19.6 -34.6 -21Z" fill={c(GLASS_DIM)} />
      <rect x="23" y="-24.8" width="9" height="2.6" rx="0.6" fill={c(MIDNIGHT_DARK)} />
      <text
        x="27.5"
        y="-22.7"
        textAnchor="middle"
        fontSize="2.2"
        fontWeight="800"
        fill={lit ? GLOW_SOFT : c(CITY_CREAM)}
        fontFamily={SANS_STACK}
      >
        {route} OCEAN
      </text>
      <circle cx="35.2" cy="-9.4" r="1.2" fill={lit ? GLOW_SOFT : c(CHROME)} />
      {lit && <path d="M36 -9.4l10 -3v6z" fill={GLOW_SOFT} opacity="0.4" />}
      <path d="M-36 -5.2h72" stroke={c(CHROME)} strokeWidth="0.8" />
      {worn ? (
        <g>
          <path d="M-18 -26.6L14 -27.2" stroke={c("#3b3a38")} strokeWidth="0.9" />
          <path
            d="M-26 -8v3M-6 -9v4M16 -8v3"
            stroke="#8a5a3a"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      ) : (
        <g>
          <path d="M-16 -26.8L-32 -44" stroke={c("#3b3a38")} strokeWidth="0.9" />
          <circle cx="-32" cy="-44" r="0.9" fill={c("#3b3a38")} />
        </g>
      )}
      <path d="M-18 -27h4v-1.2h-4z" fill={c("#3b3a38")} />
    </g>
  );
}

/**
 * The same PCC streetcar seen head-on, rail point (`x`, `y`), about 24 wide at `s` 1, coming
 * down the boulevard toward the viewer: the rounded nose, the three-pane windscreen under the
 * route sign, a single headlamp and the trolley pole up to the wire. `rear` turns it to show the
 * tail going away; `wear` fades it and drops the pole.
 */
export function StreetcarFront({
  x,
  y,
  s = 1,
  body = CAR_BODY,
  band = CAR_BAND,
  route = "8",
  lit,
  rear,
  wear = 0,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  body?: string;
  band?: string;
  route?: string;
  lit?: boolean;
  rear?: boolean;
  wear?: number;
  soft?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.4;
  const c = (hex: string) => haze(fade(hex, t), soft);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="14" ry="2" fill={SHADOW} />
      {lit && !rear && <path d="M-4 -6L-12 10H12L4 -6Z" fill={GLOW_SOFT} opacity="0.28" />}
      <path d="M-9 -1.4h4v-3h-4zM5 -1.4h4v-3h-4z" fill={TIRE} />
      <path
        d="M-12 -4.4V-20Q-12 -27 -6 -28H6Q12 -27 12 -20V-4.4Q12 -3 10.6 -3H-10.6Q-12 -3 -12 -4.4Z"
        fill={c(body)}
      />
      <path d="M-12 -21.6H12V-13H-12Z" fill={c(band)} />
      <path d="M-6 -28H6Q11 -27.2 11.8 -21.6H-11.8Q-11 -27.2 -6 -28Z" fill={c(CAR_ROOF)} />
      <path d="M-12 -12.6H12" stroke={c(DECO_GOLD)} strokeWidth="0.9" />
      <path
        d="M-9.6 -20.6H9.6V-14H-9.6Z"
        fill={lit && rear ? "#f8e2ae" : c(worn ? GLASS_DIM : GLASS)}
      />
      <path
        d="M-3.2 -20.6V-14M3.2 -20.6V-14"
        stroke={c(mix(body, "#000", 0.3))}
        strokeWidth="0.7"
      />
      {worn && (
        <path d="M3.6 -20l2 3 -1 1.4 2 2" stroke={GRAY_LIGHT} strokeWidth="0.4" fill="none" />
      )}
      <rect x="-5" y="-26.4" width="10" height="3" rx="0.6" fill={c(MIDNIGHT_DARK)} />
      <text
        x="0"
        y="-24"
        textAnchor="middle"
        fontSize="2.3"
        fontWeight="800"
        fill={lit ? GLOW_SOFT : c(CITY_CREAM)}
        fontFamily={SANS_STACK}
      >
        {route} OCEAN
      </text>
      {rear ? (
        <path d="M-8 -9h3M5 -9h3" stroke={lit ? "#ff6a50" : c("#9a5a4a")} strokeWidth="1.6" />
      ) : (
        <g>
          <circle cx="0" cy="-8.6" r="1.8" fill={lit ? GLOW_SOFT : c(CHROME)} />
          {lit && <circle cx="0" cy="-8.6" r="0.9" fill={GLOW} />}
          <path d="M-9 -9.6h2.4M6.6 -9.6h2.4" stroke={c(CHROME)} strokeWidth="1" />
        </g>
      )}
      <path d="M-12 -4.6H12" stroke={c(CHROME)} strokeWidth="1" />
      <path d="M-5 -6.6h10" stroke={c(DECO_GOLD)} strokeWidth="0.5" opacity="0.8" />
      {worn ? (
        <path d="M-2 -28.6L8 -29.4" stroke={c("#3b3a38")} strokeWidth="0.8" />
      ) : (
        <g>
          <path d="M0 -28L-3 -44" stroke={c("#3b3a38")} strokeWidth="0.8" />
          <circle cx="-3" cy="-44" r="0.8" fill={c("#3b3a38")} />
        </g>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Background downtown
 * -------------------------------------------------------------------------------------------*/

/** Window `i` of `n` lights when the town's light share passes its slot; scattered, not rowed. */
const litAt = (i: number, n: number, share: number) => ((i * 37) % n) / n < share;

/**
 * A downtown art-deco high-rise, ground center (`x`, `y`), `w` × `h` shaft under a crown: `step`
 * setbacks, a `spire` mast over the setbacks, or a `fin` pylon with a beacon. Vertical piers run
 * the full height with recessed window strips over spandrels; `lit` (0–1) is the share of
 * windows aglow, `soft` hazes it into the background and `wear` grimes it, darkens and breaks
 * windows and kills the beacon.
 */
export function DecoTower({
  x,
  y,
  w,
  h,
  wall = CITY_STONE,
  spandrel = DEEP_TEAL,
  crown = "step",
  lit = 0,
  wear = 0,
  soft,
  beacon,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  wall?: string;
  spandrel?: string;
  crown?: "step" | "spire" | "fin";
  lit?: number;
  wear?: number;
  soft?: boolean;
  beacon?: string;
}) {
  const t = clamp01(wear);
  const worn = t > 0.4;
  const c = (hex: string) => haze(fade(hex, t), soft);
  const left = r2(x - w / 2);
  const top = r2(y - h);
  const cols = Math.max(2, Math.round(w / 7));
  const pitch = r2(w / cols);
  const slot = r2(pitch * 0.52);
  const rows = Math.max(3, Math.floor((h - 12) / 6));
  const s1 = r2(w * 0.74);
  const s2 = r2(w * 0.48);
  const c1 = r2(Math.min(10, h * 0.07));
  const c2 = r2(Math.min(9, h * 0.06));
  let n = 0;
  const total = cols * rows;
  return (
    <g>
      <rect x={left} y={top} width={w} height={h} fill={c(wall)} />
      {crown !== "fin" && (
        <g>
          <rect x={r2(x - s1 / 2)} y={r2(top - c1)} width={s1} height={c1} fill={c(wall)} />
          <rect x={r2(x - s2 / 2)} y={r2(top - c1 - c2)} width={s2} height={c2} fill={c(wall)} />
          <path
            d={`M${left} ${top}h${w}M${r2(x - s1 / 2)} ${r2(top - c1)}h${s1}M${r2(x - s2 / 2)} ${r2(top - c1 - c2)}h${s2}`}
            stroke={c(DECO_GOLD)}
            strokeWidth="0.8"
          />
        </g>
      )}
      {crown === "spire" && (
        <g>
          <path
            d={`M${r2(x - 2)} ${r2(top - c1 - c2)}L${x} ${r2(top - c1 - c2 - h * 0.18)}L${r2(x + 2)} ${r2(top - c1 - c2)}Z`}
            fill={c(DECO_GOLD_DARK)}
          />
          <path
            d={`M${x} ${r2(top - c1 - c2)}V${r2(top - c1 - c2 - h * 0.18)}`}
            stroke={c(DECO_GOLD_LIGHT)}
            strokeWidth="0.4"
          />
        </g>
      )}
      {crown === "fin" && (
        <g>
          <path
            d={`M${r2(x - 3)} ${top}V${r2(top - h * 0.14)}Q${x} ${r2(top - h * 0.18)} ${r2(x + 3)} ${r2(top - h * 0.14)}V${top}Z`}
            fill={c(wall)}
          />
          <path d={`M${x} ${r2(top - h * 0.15)}V${top}`} stroke={c(spandrel)} strokeWidth="1.4" />
          <path d={`M${left} ${top}h${w}`} stroke={c(DECO_GOLD)} strokeWidth="0.8" />
        </g>
      )}
      {beacon && !worn && (
        <circle
          cx={x}
          cy={r2(
            top - (crown === "fin" ? h * 0.18 : c1 + c2 + (crown === "spire" ? h * 0.18 : 0)) - 1,
          )}
          r="1.3"
          fill={beacon}
        />
      )}
      {Array.from({ length: cols }, (_, k) => {
        const sx = r2(left + k * pitch + (pitch - slot) / 2);
        return (
          <g key={k}>
            <rect x={sx} y={r2(top + 4)} width={slot} height={r2(h - 14)} fill={c(spandrel)} />
            {Array.from({ length: rows }, (_, j) => {
              const i = n++;
              const on = litAt(i, total, lit);
              const broken = worn && (i * 13) % 11 === 0;
              return (
                <rect
                  key={j}
                  x={r2(sx + 0.5)}
                  y={r2(top + 5 + j * 6)}
                  width={r2(slot - 1)}
                  height="3.4"
                  fill={
                    on
                      ? soft
                        ? "#f6e2b4"
                        : "#f8dea0"
                      : broken
                        ? GLASS_DARK
                        : c(worn ? GLASS_DIM : "#bcd0da")
                  }
                />
              );
            })}
          </g>
        );
      })}
      <rect
        x={r2(left + w * 0.76)}
        y={top}
        width={r2(w * 0.24)}
        height={h}
        fill={c(CITY_STONE_DEEP)}
        opacity="0.35"
      />
      <rect x={left} y={r2(y - 9)} width={w} height="9" fill={c(CITY_STONE_SHADE)} />
      <path d={`M${left} ${r2(y - 9)}h${w}`} stroke={c(DECO_GOLD)} strokeWidth="0.7" />
      {Array.from({ length: Math.max(1, Math.floor(w / 12)) }, (_, k) => {
        const bw = r2((w - 4) / Math.max(1, Math.floor(w / 12)) - 3);
        return (
          <rect
            key={k}
            x={r2(left + 3.5 + k * (bw + 3))}
            y={r2(y - 7)}
            width={bw}
            height="6"
            fill={lit > 0.5 ? "#f4d99c" : c(worn ? GLASS_DIM : GLASS)}
          />
        );
      })}
      {worn && (
        <path
          d={`M${r2(left + w * 0.2)} ${r2(top + 6)}v${r2(h * 0.4)}M${r2(left + w * 0.62)} ${r2(top + 10)}v${r2(h * 0.3)}`}
          stroke={SOOT}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.4"
        />
      )}
    </g>
  );
}

/**
 * A downtown department store, ground center (`x`, `y`), `w` × `h`: stone walls over a gold
 * cornice band, long ribbon windows on each floor, display windows under a run of awnings and
 * the store's name in rooftop letters on a steel frame. Worn, the awnings are torn away, the
 * display windows are papered over and one rooftop letter has fallen as a ghost `<tspan>`.
 */
export function DepartmentStore({
  x,
  y,
  w,
  h,
  name,
  wall = CITY_CREAM,
  trim = DEEP_TEAL,
  awning = MARQUEE_RED,
  wear = 0,
  lit,
  soft,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  wall?: string;
  trim?: string;
  awning?: string;
  wear?: number;
  lit?: boolean;
  soft?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.4;
  const c = (hex: string) => haze(fade(hex, t), soft);
  const left = r2(x - w / 2);
  const top = r2(y - h);
  const floors = Math.max(2, Math.floor((h - 16) / 9));
  const ghost = Math.floor(name.length / 2);
  const size = r2(Math.min(9, (w * 1.3) / name.length));
  const letters = r2(name.length * size * 0.7);
  return (
    <g>
      <rect x={left} y={top} width={w} height={h} fill={c(wall)} />
      <rect x={r2(left - 1)} y={top} width={w + 2} height="2.6" fill={c(trim)} />
      <path d={`M${left} ${r2(top + 4)}h${w}`} stroke={c(DECO_GOLD)} strokeWidth="1" />
      {Array.from({ length: floors }, (_, f) => (
        <g key={f}>
          <rect
            x={r2(left + 4)}
            y={r2(top + 7 + f * 9)}
            width={w - 8}
            height="4.6"
            fill={lit && (f + Math.round(x)) % 3 !== 1 ? "#f6dda2" : c(worn ? GLASS_DIM : GLASS)}
          />
          <path
            d={Array.from(
              { length: Math.floor((w - 8) / 6) },
              (_, k) => `M${r2(left + 4 + (k + 1) * 6)} ${r2(top + 7 + f * 9)}v4.6`,
            ).join("")}
            stroke={c(wall)}
            strokeWidth="0.8"
          />
        </g>
      ))}
      <rect
        x={r2(left + w * 0.8)}
        y={top}
        width={r2(w * 0.2)}
        height={h}
        fill={c(CITY_STONE_DEEP)}
        opacity="0.28"
      />
      <rect x={left} y={r2(y - 14)} width={w} height="14" fill={c(CITY_STONE)} />
      <rect
        x={r2(left + 3)}
        y={r2(y - 11)}
        width={w - 6}
        height="10"
        fill={lit ? "#f6dda2" : c(worn ? "#c9c1b0" : GLASS)}
      />
      {worn && (
        <path
          d={`M${r2(left + 6)} ${r2(y - 10)}h${r2(w * 0.3)}v8h-${r2(w * 0.3)}zM${r2(left + w * 0.56)} ${r2(y - 10)}h${r2(w * 0.3)}v8h-${r2(w * 0.3)}z`}
          fill="#e6dcc6"
          opacity="0.9"
        />
      )}
      <path
        d={Array.from(
          { length: Math.floor((w - 6) / 10) },
          (_, k) => `M${r2(left + 3 + (k + 1) * 10)} ${r2(y - 11)}v10`,
        ).join("")}
        stroke={c(trim)}
        strokeWidth="0.8"
      />
      {!worn &&
        Array.from({ length: Math.floor((w - 6) / 10) + 1 }, (_, k) => (
          <path
            key={k}
            d={`M${r2(left + 3 + k * 10)} ${r2(y - 13)}h9.4l1 3.4h-11.4z`}
            fill={c(k % 2 ? CITY_CREAM : awning)}
          />
        ))}
      <path
        d={`M${r2(x - letters / 2 - 2)} ${top}v-3M${r2(x + letters / 2 + 2)} ${top}v-3M${r2(x - letters / 2 - 3)} ${r2(top - 2.6)}h${r2(letters + 6)}`}
        stroke={c(MIDNIGHT_LIGHT)}
        strokeWidth="0.7"
      />
      <text
        x={x}
        y={r2(top - 3.4)}
        textAnchor="middle"
        fontSize={size}
        fontWeight="800"
        letterSpacing="0.4"
        fill={lit ? "#ffd27a" : c(worn ? "#9b968c" : trim)}
        fontFamily={SERIF_STACK}
        transform={worn ? `rotate(2 ${x} ${r2(top - 4)})` : undefined}
      >
        {worn
          ? name.split("").map((ch, i) => (
              <tspan key={`${ch}-${i}`} fillOpacity={i === ghost ? 0.15 : undefined}>
                {ch}
              </tspan>
            ))
          : name}
      </text>
      {worn && (
        <path
          d={`M${r2(left + w * 0.3)} ${r2(top + 6)}v${r2(h * 0.5)}`}
          stroke={SOOT}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.35"
        />
      )}
    </g>
  );
}

/**
 * A two-story corner café, ground center (`x`, `y`), `w` wide with a rounded Streamline corner,
 * a striped awning over the big windows and a blade sign (`label`) on the corner. `flip` puts the
 * corner on the left. Worn, the awning frame is bare, a window is boarded and a letter of the
 * sign is a ghost `<tspan>`.
 */
export function CornerCafe({
  x,
  y,
  w = 40,
  label = "CAFE",
  wall = "#f1e2c8",
  trim = DEEP_TEAL,
  awning = MARQUEE_RED,
  wear = 0,
  lit,
  soft,
  flip,
}: {
  x: number;
  y: number;
  w?: number;
  label?: string;
  wall?: string;
  trim?: string;
  awning?: string;
  wear?: number;
  lit?: boolean;
  soft?: boolean;
  flip?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.4;
  const c = (hex: string) => haze(fade(hex, t), soft);
  const h = r2(w * 0.62);
  const left = r2(x - w / 2);
  const ghost = Math.min(label.length - 1, 1);
  return (
    <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <ellipse cx={x} cy={y + 0.6} rx={r2(w * 0.56)} ry="1.8" fill={SHADOW} />
      <path
        d={`M${left} ${y}V${r2(y - h)}H${r2(left + w - 8)}Q${r2(left + w)} ${r2(y - h)} ${r2(left + w)} ${r2(y - h + 8)}V${y}Z`}
        fill={c(wall)}
      />
      <path
        d={`M${left} ${r2(y - h + 2)}H${r2(left + w - 7)}`}
        stroke={c(trim)}
        strokeWidth="1.4"
      />
      <path d={`M${left} ${r2(y - h * 0.5)}H${r2(left + w)}`} stroke={c(trim)} strokeWidth="1" />
      {[0.12, 0.42].map((f) => (
        <rect
          key={f}
          x={r2(left + w * f)}
          y={r2(y - h * 0.86)}
          width={r2(w * 0.22)}
          height={r2(h * 0.26)}
          fill={lit ? "#f6dda2" : c(worn ? GLASS_DIM : GLASS)}
        />
      ))}
      <rect
        x={r2(left + w * 0.72)}
        y={r2(y - h * 0.86)}
        width={r2(w * 0.2)}
        height={r2(h * 0.26)}
        rx="1.4"
        fill={lit ? "#f6dda2" : c(worn ? GLASS_DIM : GLASS)}
      />
      <rect
        x={r2(left + w * 0.06)}
        y={r2(y - h * 0.4)}
        width={r2(w * 0.6)}
        height={r2(h * 0.34)}
        fill={lit ? "#f8e2ae" : c(worn ? GLASS_DIM : GLASS)}
      />
      {worn && (
        <path
          d={`M${r2(left + w * 0.04)} ${r2(y - h * 0.34)}l${r2(w * 0.64)} ${r2(h * 0.18)}M${r2(left + w * 0.04)} ${r2(y - h * 0.14)}l${r2(w * 0.64)} ${r2(-h * 0.14)}`}
          stroke="#a99c86"
          strokeWidth="2"
        />
      )}
      <rect
        x={r2(left + w * 0.74)}
        y={r2(y - h * 0.4)}
        width={r2(w * 0.16)}
        height={r2(h * 0.4)}
        fill={c(trim)}
      />
      {worn ? (
        <path
          d={`M${r2(left + w * 0.02)} ${r2(y - h * 0.46)}l${r2(w * 0.7)} 0l2 4`}
          stroke={c("#5f5a52")}
          strokeWidth="0.7"
          fill="none"
        />
      ) : (
        Array.from({ length: 6 }, (_, k) => {
          const sw = r2((w * 0.72) / 6);
          return (
            <path
              key={k}
              d={`M${r2(left + w * 0.02 + k * sw)} ${r2(y - h * 0.48)}h${sw}l1 ${r2(h * 0.14)}h-${sw}z`}
              fill={c(k % 2 ? "#fbf4e8" : awning)}
            />
          );
        })
      )}
      <rect
        x={r2(left + w - 4)}
        y={r2(y - h - 6)}
        width="7"
        height={r2(label.length * 4.6 + 4)}
        rx="1.4"
        fill={c(trim)}
        transform={worn ? `rotate(4 ${r2(left + w)} ${r2(y - h - 6)})` : undefined}
      />
      <text
        x={r2(left + w - 0.5)}
        y={r2(y - h - 1)}
        textAnchor="middle"
        fontSize="4.4"
        fontWeight="800"
        fill={lit ? "#ffd98a" : c(CITY_CREAM)}
        fontFamily={SANS_STACK}
        transform={flip ? `translate(${r2(2 * (left + w - 0.5))} 0) scale(-1 1)` : undefined}
      >
        {label.split("").map((ch, i) => (
          <tspan
            key={`${ch}-${i}`}
            x={r2(left + w - 0.5)}
            dy={i ? 4.6 : 0}
            fillOpacity={worn && i === ghost ? 0.15 : undefined}
          >
            {ch}
          </tspan>
        ))}
      </text>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Map pieces
 * -------------------------------------------------------------------------------------------*/

/**
 * The map's name pill, centered on `x` with its top at `y`, turning deep teal edged in deco gold
 * once the building is done. Sized from the label so the text is never squeezed.
 */
export function CityPill({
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
        fill={done ? DEEP_TEAL : CREAM_LIGHT}
        stroke={done ? DECO_GOLD : CITY_CREAM_SHADE}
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

/* ---------------------------------------------------------------------------------------------
 * Lettering and trim
 * -------------------------------------------------------------------------------------------*/

/**
 * Painted or cast letters spelling `text` in one `<text>` centered on `x`, the letters at
 * `ghosts` fallen away and left as faint `<tspan>` ghosts.
 */
export function GhostLetters({
  x,
  y,
  text,
  size,
  fill,
  ghosts = [],
  spacing = 0,
  font = SERIF_STACK,
  weight = 800,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  fill: string;
  ghosts?: readonly number[];
  spacing?: number;
  font?: string;
  weight?: number;
}) {
  return (
    <text
      x={x + spacing / 2}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight={weight}
      letterSpacing={spacing || undefined}
      fill={fill}
      fontFamily={font}
    >
      {text.split("").map((ch, i) => (
        <tspan key={`${ch}-${i}`} fillOpacity={ghosts.includes(i) ? 0.12 : undefined}>
          {ch}
        </tspan>
      ))}
    </text>
  );
}

/**
 * Dead, dusty neon tubing spelling `text` in one `<text>` centered on `x`, the letters at
 * `ghosts` burned clean away as ghost `<tspan>`s.
 */
export function GhostNeon({
  x,
  y,
  text,
  size,
  ghosts,
  spacing = 0,
  font = SERIF_STACK,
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
      opacity="0.82"
      fontFamily={font}
    >
      {text.split("").map((ch, i) => (
        <tspan key={`${ch}-${i}`} strokeOpacity={ghosts.includes(i) ? 0.14 : undefined}>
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
  fill = "#f8e2ae",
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
      <circle
        cx={r2(x + w / 2)}
        cy={r2(y + h / 2)}
        r={r2(Math.max(w, h) * 0.9)}
        fill={`url(#${glow})`}
      />
      <rect x={x} y={y} width={w} height={h} fill={fill} />
    </g>
  );
}

/** A run of deco chevrons, the zigzag frieze, along (`x`, `y`) for `w`, each `step` wide. */
export function Chevrons({
  x,
  y,
  w,
  color,
  step = 6,
  width = 0.8,
}: {
  x: number;
  y: number;
  w: number;
  color: string;
  step?: number;
  width?: number;
}) {
  const n = Math.floor(w / step);
  const d = Array.from(
    { length: n },
    (_, i) => `M${r2(x + i * step)} ${y}l${r2(step / 2)} -2.4l${r2(step / 2)} 2.4`,
  ).join("");
  return <path d={d} stroke={color} strokeWidth={width} fill="none" />;
}

/**
 * A cast-stone park bench with a deep-teal slatted back, seat center (`x`, `y` on the ground),
 * about 22 wide at `s` 1. `worn`, the stone is sooty and a back slat is split and missing.
 */
export function CityBench({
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
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="11" ry="1.4" fill={SHADOW} />
      <path d="M-9 0v-5h3v5zM6 0v-5h3v5z" fill={worn ? "#9f9a90" : CITY_STONE_SHADE} />
      <rect
        x="-11"
        y="-7"
        width="22"
        height="2.4"
        rx="0.8"
        fill={worn ? "#b1aca2" : CITY_STONE_LIGHT}
      />
      <path d="M-9 -7v-6M9 -7v-6" stroke={worn ? "#6f6c66" : MIDNIGHT_DARK} strokeWidth="1" />
      <rect x="-10" y="-13" width="20" height="2" rx="0.6" fill={worn ? "#8a7d6c" : DEEP_TEAL} />
      {worn ? (
        <path d="M-10 -10h9M3 -10l7 1.4" stroke="#8a7d6c" strokeWidth="1.6" />
      ) : (
        <rect x="-10" y="-10.4" width="20" height="2" rx="0.6" fill={DEEP_TEAL_LIGHT} />
      )}
    </g>
  );
}

/** Shared paint for the Pacific City stone-and-deco buildings. */
export const DECO_PAINT = {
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
  midnightDark: MIDNIGHT_DARK,
  red: MARQUEE_RED,
  glass: GLASS,
} as const;

export { GLASS as DECO_GLASS, GLASS_DIM as DECO_GLASS_DIM, GLASS_DARK as DECO_GLASS_DARK };
