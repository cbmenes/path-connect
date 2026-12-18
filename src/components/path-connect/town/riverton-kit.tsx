import { useId } from "react";
import { BeachUmbrella } from "./bluebird-lake-kit";
import {
  aged,
  BRICK_RED,
  BRICK_RED_DARK,
  COBBLE,
  COTTONWOOD,
  COTTONWOOD_DARK,
  COTTONWOOD_LIGHT,
  NAVY,
  NAVY_DARK,
  NAVY_LIGHT,
  PRAIRIE,
  PRAIRIE_DARK,
  PRAIRIE_LIGHT,
  RIVER_DARK,
  RIVER_LIGHT,
  ROPE,
  ROPE_DARK,
  ROPE_LIGHT,
  STEAMBOAT,
  STEAMBOAT_SHADE,
} from "./riverton";
import {
  BRASS,
  BROWN,
  CHROME,
  CREAM,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  mix,
  SHADOW,
  svgId,
  TIRE,
  weathered,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
} from "./palette";

/**
 * Shared Riverton pieces: plains cottonwoods and prairie grass, cast-iron mooring bollards and
 * hemp rope, wharf decking, barrels, crates and cotton bales, rail track, background brick
 * warehouses, the twin-stack paddle-wheel excursion boat, bulb strings, terrace umbrella tables,
 * a boxcar, a 1950s stake truck, the co-op grain elevator, a windpump, a crossbuck and the map's
 * name pill. Every piece is placed in the caller's coordinates by its ground or waterline point.
 */

export { SANS, SERIF } from "./bluebird-lake-kit";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const BARK = "#9a8f80";
const BARK_DARK = "#7a6f62";
const LEAF_DRY = "#b7a560";
const LEAF_DRY_DARK = "#9a8748";
const IRON = "#2c333d";
const IRON_LIGHT = "#55606e";
const RUST = "#8a5a3a";
const RUST_LIGHT = "#a8744c";
const HOLE = "#5b4535";
const PLANK_WORN = "#bfae92";
const PLANK_WORN_LINE = "#9a8a72";
const BURLAP = "#d8c7a2";
const BURLAP_DARK = "#b9a57c";
const TIE = "#6e5a46";
const TIE_WORN = "#8d8070";
const RAIL = "#8e8a84";
const PLAINS_GAP = "#d8dcd6";

/**
 * A plains cottonwood: a pale, deeply furrowed trunk forking low into a broad, billowing crown.
 * `wither` thins it to a few drought-yellowed clumps on bare, broken limbs.
 */
export function Cottonwood({
  x,
  y,
  scale = 1,
  soft,
  wither = 0,
  flip,
}: {
  x: number;
  y: number;
  scale?: number;
  soft?: boolean;
  wither?: number;
  flip?: boolean;
}) {
  const w = clamp01(wither);
  const dark = w ? mix(COTTONWOOD_DARK, LEAF_DRY_DARK, w * 0.7) : COTTONWOOD_DARK;
  const main = w ? mix(COTTONWOOD, LEAF_DRY, w * 0.7) : COTTONWOOD;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={soft ? 0.74 : 1}
    >
      <ellipse cx="0" cy="0" rx="20" ry="3.6" fill={SHADOW} />
      <path
        d="M-4 0c1-7 1-13-1-19l-6-9 3-1 6 8 2-12h3l0 12 7-7 2 2-8 9c-1 6-1 11 1 17z"
        fill={BARK}
      />
      <path d="M1 -1c0-6 0-11 1-17" stroke={BARK_DARK} strokeWidth="0.8" opacity="0.6" />
      <path d="M-2 -4v-8M2 -6v-6" stroke={BARK_DARK} strokeWidth="0.5" opacity="0.5" />
      {w > 0 && (
        <g opacity={r2(w)}>
          <path
            d="M-9 -27l-8 -8M-10 -28l-2 -10M3 -32l-1 -12M3 -32l6 -9M10 -26l9 -6M10 -26l4 -9"
            stroke={BARK}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M-17 -35l-3 1" stroke={BARK} strokeWidth="1" strokeLinecap="round" />
          <ellipse cx="-14" cy="-38" rx="6" ry="4" fill={LEAF_DRY} />
          <ellipse cx="9" cy="-42" rx="6.4" ry="4.2" fill={LEAF_DRY_DARK} />
          <ellipse cx="17" cy="-33" rx="4.4" ry="3" fill={LEAF_DRY} />
          <ellipse cx="-2" cy="-47" rx="4" ry="2.6" fill={LEAF_DRY_DARK} />
        </g>
      )}
      {w < 1 && (
        <g opacity={w ? r2(1 - w) : undefined}>
          <path
            d="M-24 -30c-4-8 2-15 9-15 1-8 10-12 17-8 6-5 16-2 17 6 7 1 10 9 6 15 3 6-2 12-8 11-3 5-11 6-15 2-5 3-12 2-15-3-6 1-11-3-11-8z"
            fill={dark}
          />
          <path
            d="M-21 -32c-3-6 2-11 8-11 1-7 9-10 15-6 5-4 13-1 14 5 6 1 8 7 5 11 2 4-2 8-6 7-3 4-9 4-12 1-4 2-10 1-12-3-5 0-9-1-12-4z"
            fill={main}
          />
          {!soft && (
            <path
              d="M-15 -40q4-4 9-4M2 -46q5-2 9 1M-6 -33q4-2 8-1M12 -36q3-1 6 1"
              stroke={COTTONWOOD_LIGHT}
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
              opacity={r2(0.85 * (1 - w))}
            />
          )}
        </g>
      )}
    </g>
  );
}

/** A clump of prairie bluestem rooted at (`x`, `y`): gold-green, or drought-dry with seed stalks. */
export function PrairieTuft({
  x,
  y,
  s = 1,
  dry,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  dry?: boolean;
  flip?: boolean;
}) {
  const a = dry ? "#c9b88a" : PRAIRIE;
  const b = dry ? "#b09a6c" : PRAIRIE_DARK;
  const c = dry ? "#ddd0a6" : PRAIRIE_LIGHT;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-6 0c-1-5-3-8-5-10 3 2 5 5 6 10zM6 0c1-6 3-9 5-11-1 4-3 7-4 11z" fill={b} />
      <path d="M-3 0c-1-6-1-10 0-14 1 4 2 9 2 14zM2 0c0-5 1-9 3-12 0 4-1 8-2 12z" fill={a} />
      <path d="M0 0c0-6 0-9 1-12 1 3 1 7 0 12z" fill={c} />
      {dry && (
        <path
          d="M-2 -10l-2-6M3 -9l2-7M-5 -6l-4-4"
          stroke="#a08c62"
          strokeWidth="0.6"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

/**
 * A cast-iron mooring bollard bolted to the wharf at (`x`, `y`): black enamel with a rounded cap.
 * `worn` rusts it, chips the cap and lets it sag in rotted timbers.
 */
export function Bollard({
  x,
  y,
  s = 1,
  worn,
  lean = 0,
}: {
  x: number;
  y: number;
  s?: number;
  worn?: boolean;
  lean?: number;
}) {
  const body = worn ? RUST : IRON;
  const light = worn ? RUST_LIGHT : IRON_LIGHT;
  const tilt = lean || (worn ? 9 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${tilt ? ` rotate(${tilt})` : ""}`}>
      <ellipse cx="0" cy="0.4" rx="5" ry="1.4" fill={SHADOW} />
      <path d="M-4.6 0h9.2l-0.8-2h-7.6z" fill={body} />
      <path d="M-2.8 -2c0.4-2.6 0.4-5 0-7.4h5.6c-0.4 2.4-0.4 4.8 0 7.4z" fill={body} />
      <ellipse cx="0" cy="-9.8" rx="4.4" ry="2.2" fill={body} />
      <ellipse cx="0" cy="-10.6" rx="3.6" ry="1.4" fill={light} />
      <path d="M-1.8 -3v-5" stroke={light} strokeWidth="0.7" opacity="0.7" />
      {worn && (
        <>
          <path d="M1.6 -9.6l1.6 1.4 0.4 -2z" fill={HOLE} opacity="0.6" />
          <path d="M-2 -5h4" stroke={GRAY} strokeWidth="0.6" opacity="0.6" />
        </>
      )}
    </g>
  );
}

/** Twisted hemp rope along `d`: a tan cord with a darker lay. */
export function Rope({ d, width = 1.6, worn }: { d: string; width?: number; worn?: boolean }) {
  return (
    <g>
      <path
        d={d}
        stroke={worn ? "#b3a283" : ROPE}
        strokeWidth={width}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={d}
        stroke={worn ? "#8f7f62" : ROPE_DARK}
        strokeWidth={r2(width * 0.7)}
        strokeDasharray={`${r2(width * 0.5)} ${r2(width * 0.9)}`}
        fill="none"
      />
    </g>
  );
}

/**
 * A mooring line swagged from (`x1`, `y1`) to (`x2`, `y2`). `frayed` parts it in the middle: two
 * loose ends hang slack with their strands unlaid.
 */
export function MooringLine({
  x1,
  y1,
  x2,
  y2,
  sag = 4,
  width = 1.4,
  frayed,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sag?: number;
  width?: number;
  frayed?: boolean;
}) {
  const mx = r2((x1 + x2) / 2);
  const my = r2((y1 + y2) / 2 + sag * 2);
  if (!frayed) return <Rope d={`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`} width={width} />;
  const ax = r2(x1 + (x2 - x1) * 0.36);
  const bx = r2(x1 + (x2 - x1) * 0.62);
  const drop = sag * 2.6 + 4;
  return (
    <g>
      <Rope
        d={`M${x1} ${y1}Q${r2(x1 + (ax - x1) * 0.6)} ${r2(y1 + drop)} ${ax} ${r2(y1 + drop + 2)}`}
        width={width}
        worn
      />
      <Rope
        d={`M${x2} ${y2}Q${r2(x2 - (x2 - bx) * 0.6)} ${r2(y2 + drop)} ${bx} ${r2(y2 + drop + 3)}`}
        width={width}
        worn
      />
      <path
        d={`M${ax} ${r2(y1 + drop + 2)}l-1 2.4M${ax} ${r2(y1 + drop + 2)}l1.2 2M${bx} ${r2(y2 + drop + 3)}l-1.2 2.2M${bx} ${r2(y2 + drop + 3)}l1 2.4`}
        stroke="#b3a283"
        strokeWidth="0.5"
        strokeLinecap="round"
      />
    </g>
  );
}

/** A flat coil of rope lying on the planks at (`x`, `y`). */
export function RopeCoil({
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
  const a = worn ? "#b3a283" : ROPE;
  const b = worn ? "#8f7f62" : ROPE_DARK;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.6" rx="8" ry="2.4" fill={SHADOW} />
      <ellipse cx="0" cy="-1.4" rx="7" ry="2.8" fill={a} />
      <ellipse cx="0" cy="-1.4" rx="5" ry="1.9" fill="none" stroke={b} strokeWidth="0.7" />
      <ellipse cx="0" cy="-1.4" rx="3" ry="1.1" fill="none" stroke={b} strokeWidth="0.7" />
      <ellipse cx="0" cy="-1.4" rx="1.2" ry="0.5" fill={b} />
      <path d="M6 -1c3 1 5 2 6 1" stroke={a} strokeWidth="1.2" strokeLinecap="round" fill="none" />
      {!worn && (
        <path
          d="M-5 -3.4q4-1.6 9 0"
          stroke={ROPE_LIGHT}
          strokeWidth="0.6"
          fill="none"
          opacity="0.8"
        />
      )}
    </g>
  );
}

/** An oak cargo barrel with iron hoops standing at (`x`, `y`); `tipped` lays it on its side. */
export function Barrel({
  x,
  y,
  s = 1,
  worn,
  tipped,
}: {
  x: number;
  y: number;
  s?: number;
  worn?: boolean;
  tipped?: boolean;
}) {
  const stave = worn ? "#a89880" : WOOD;
  const dark = worn ? "#8d7c66" : WOOD_DARK;
  const hoop = worn ? RUST : IRON;
  if (tipped) {
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx="0" cy="0.4" rx="9" ry="1.6" fill={SHADOW} />
        <path d="M-8 -1c0-4 0-7 1-9h13c1 2 1 5 1 9z" fill={stave} />
        <ellipse cx="7" cy="-5.6" rx="2" ry="4.4" fill={dark} />
        <path d="M-4 -10v9M3 -10v9" stroke={hoop} strokeWidth="1.1" />
        <path d="M-7 -6.4h13" stroke={dark} strokeWidth="0.5" opacity="0.6" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="6.6" ry="1.6" fill={SHADOW} />
      <path d="M-5 0c-1.4-4-1.4-9 0-13h10c1.4 4 1.4 9 0 13z" fill={stave} />
      <ellipse cx="0" cy="-13" rx="5" ry="1.4" fill={dark} />
      <path d="M-2.6 -13v13M2 -13v13" stroke={dark} strokeWidth="0.5" opacity="0.6" />
      <path d="M-5.4 -10.4h10.8M-5.8 -2.6h11.6" stroke={hoop} strokeWidth="1.1" />
      {!worn && <path d="M-3.6 -12v10" stroke="white" strokeWidth="0.7" opacity="0.3" />}
      {worn && <path d="M3 -8l1 3-1 2" stroke={HOLE} strokeWidth="0.6" fill="none" opacity="0.6" />}
    </g>
  );
}

/** A slatted shipping crate standing on (`x`, `y`), `w` wide and `h` tall, left edge at `x`. */
export function CargoCrate({
  x,
  y,
  w = 14,
  h = 11,
  worn,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  worn?: boolean;
}) {
  const wood = worn ? "#b3a690" : "#c79a68";
  const dark = worn ? "#9a8e79" : "#a37848";
  return (
    <g>
      <ellipse cx={r2(x + w / 2)} cy={y + 0.5} rx={r2(w * 0.6)} ry="1.6" fill={SHADOW} />
      <rect x={x} y={y - h} width={w} height={h} rx="0.6" fill={wood} />
      <path
        d={`M${x} ${r2(y - h * 0.66)}h${w}M${x} ${r2(y - h * 0.33)}h${w}`}
        stroke={dark}
        strokeWidth="0.8"
      />
      <path
        d={`M${x + 1.2} ${y - h}v${h}M${r2(x + w - 1.2)} ${y - h}v${h}`}
        stroke={dark}
        strokeWidth="1.4"
      />
      <path
        d={`M${x + 1.6} ${y - 1}L${r2(x + w - 1.6)} ${y - h + 1}`}
        stroke={dark}
        strokeWidth="1"
      />
      {worn && (
        <path
          d={`M${r2(x + w * 0.4)} ${y - h}l2 3-1.6 2`}
          stroke={HOLE}
          strokeWidth="0.7"
          fill="none"
          opacity="0.6"
        />
      )}
    </g>
  );
}

/** A burlap-wrapped cotton bale bound with steel bands, standing at (`x`, `y`). */
export function CottonBale({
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
  const cloth = worn ? "#c8bca2" : BURLAP;
  const dark = worn ? "#a89b80" : BURLAP_DARK;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="9" ry="1.8" fill={SHADOW} />
      <rect x="-8" y="-14" width="16" height="14" rx="2.4" fill={cloth} />
      <rect x="-8" y="-14" width="16" height="3" rx="1.4" fill={dark} opacity="0.5" />
      <path d="M-8 -9.6h16M-8 -4.8h16" stroke={worn ? RUST : GRAY} strokeWidth="0.9" />
      {worn ? (
        <path
          d="M2 -14c1 2 3 2 4 1M-6 -2c1-1 3-1 3 1"
          stroke={CREAM_LIGHT}
          strokeWidth="1.2"
          fill="none"
        />
      ) : (
        <path d="M-6 -12.4q5-1 11 0" stroke="white" strokeWidth="0.7" fill="none" opacity="0.5" />
      )}
    </g>
  );
}

/**
 * A wooden wharf deck from (`x`, `y`) across `w`: a plank top `depth` deep, a fascia timber and
 * tarred piles `legs` tall below. `broken` lists missing planks; `worn` grays and tips them.
 */
export function Wharf({
  x,
  y,
  w,
  depth = 8,
  legs = 10,
  worn,
  broken = [],
  plank = 4,
  water = RIVER_DARK,
}: {
  x: number;
  y: number;
  w: number;
  depth?: number;
  legs?: number;
  worn?: boolean;
  broken?: number[];
  plank?: number;
  water?: string;
}) {
  const top = worn ? PLANK_WORN : WOOD_LIGHT;
  const line = worn ? PLANK_WORN_LINE : WOOD;
  const pile = worn ? "#8d7c66" : WOOD_DARK;
  const n = Math.ceil(w / plank);
  const piles = Math.max(2, Math.round(w / 22) + 1);
  return (
    <g>
      {Array.from({ length: piles }, (_, i) => {
        const px = r2(x + 2 + (i * (w - 4)) / (piles - 1));
        const lean = worn && i % 3 === 1 ? 8 : 0;
        return (
          <g key={i} transform={lean ? `rotate(${lean} ${px} ${y + depth})` : undefined}>
            <rect x={px - 1.6} y={y + depth} width="3.2" height={legs} fill={pile} />
            <path
              d={`M${px - 1.6} ${y + depth + legs - 2.4}h3.2`}
              stroke={worn ? "#7d8a5a" : BROWN}
              strokeWidth="1.2"
            />
          </g>
        );
      })}
      <rect x={x} y={y + depth} width={w} height="2.6" fill={pile} />
      {Array.from({ length: n }, (_, i) => {
        const px = x + i * plank;
        const pw = Math.min(plank, x + w - px);
        if (broken.includes(i)) {
          return <rect key={i} x={px} y={y} width={pw} height={depth} fill={water} opacity="0.7" />;
        }
        const tilted = worn && broken.includes(i - 1);
        return (
          <rect
            key={i}
            x={r2(px + 0.2)}
            y={y}
            width={r2(pw - 0.4)}
            height={depth}
            fill={i % 3 === 1 ? mix(top, line, 0.18) : top}
            stroke={line}
            strokeWidth="0.4"
            transform={tilted ? `rotate(-8 ${px} ${y + depth})` : undefined}
          />
        );
      })}
    </g>
  );
}

/**
 * Standard-gauge track from (`x1`, `y1`) to (`x2`, `y2`): creosoted ties under two steel rails.
 * `worn` rusts the rails, rots and skews a few ties and lets weeds through the ballast.
 */
export function RailTrack({
  x1,
  y1,
  x2,
  y2,
  gauge = 7,
  worn,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  gauge?: number;
  worn?: boolean;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const half = gauge / 2;
  const tie = half + 2.6;
  const ties = Math.floor(len / 5);
  const rail = worn ? RUST : RAIL;
  let tiesD = "";
  let skewD = "";
  for (let i = 0; i <= ties; i++) {
    const cx = x1 + ux * i * 5;
    const cy = y1 + uy * i * 5;
    const skew = worn && i % 7 === 3 ? 1.6 : 0;
    const d = `M${r2(cx - nx * tie + ux * skew)} ${r2(cy - ny * tie + uy * skew)}L${r2(cx + nx * tie - ux * skew)} ${r2(cy + ny * tie - uy * skew)}`;
    if (skew) skewD += d;
    else if (!(worn && i % 11 === 6)) tiesD += d;
  }
  const railD = [-half, half]
    .map((o) => `M${r2(x1 + nx * o)} ${r2(y1 + ny * o)}L${r2(x2 + nx * o)} ${r2(y2 + ny * o)}`)
    .join("");
  return (
    <g>
      <path
        d={`M${x1} ${y1}L${x2} ${y2}`}
        stroke={worn ? "#b3a893" : "#a69a86"}
        strokeWidth={r2(tie * 2 + 2)}
        opacity="0.55"
      />
      <path d={tiesD} stroke={worn ? TIE_WORN : TIE} strokeWidth="1.8" />
      {skewD && <path d={skewD} stroke={TIE_WORN} strokeWidth="1.8" opacity="0.8" />}
      <path d={railD} stroke={worn ? "#5f4836" : "#5b5853"} strokeWidth="1.4" />
      <path d={railD} stroke={rail} strokeWidth="0.8" />
    </g>
  );
}

/**
 * A background brick warehouse on the levee, ground center (`x`, `y`), `w` by `h`: a stepped
 * parapet, two rows of arched windows, a loading door and a painted wall sign. `wear` (0–1)
 * boards the windows, knocks bricks out of the parapet and fades the sign to a ghost.
 */
export function BrickWarehouse({
  x,
  y,
  w,
  h,
  label,
  wear = 0,
  soft,
  brick = BRICK_RED,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  wear?: number;
  soft?: boolean;
  brick?: string;
}) {
  const t = clamp01(wear);
  const haze = (hex: string) => (soft ? mix(aged(hex, t), "#dfe3da", 0.32) : aged(hex, t));
  const left = r2(x - w / 2);
  const top = y - h;
  const cols = Math.max(3, Math.round(w / 16));
  const colW = w / cols;
  const fs = r2(Math.min(h * 0.13, (w * 0.84) / (label.length * 0.6)));
  const worn = t > 0.45;
  const door = Math.floor(cols / 2);
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx={r2(w * 0.55)} ry="3" fill={SHADOW} />
      <path
        d={`M${left} ${y}V${top + 6}h${r2(w * 0.3)}v-4h${r2(w * 0.4)}v4h${r2(w * 0.3)}V${y}z`}
        fill={haze(brick)}
      />
      <path
        d={`M${left - 1} ${top + 6}h${r2(w * 0.3 + 1)}v-4h${r2(w * 0.4)}v4h${r2(w * 0.3 + 1)}`}
        stroke={haze(STEAMBOAT_SHADE)}
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d={Array.from(
          { length: Math.floor(h / 4) },
          (_, i) => `M${left} ${r2(top + 8 + i * 4)}h${w}`,
        ).join("")}
        stroke={haze(BRICK_RED_DARK)}
        strokeWidth="0.4"
        opacity="0.35"
      />
      <rect
        x={r2(left + w * 0.08)}
        y={r2(top + 9)}
        width={r2(w * 0.84)}
        height={r2(fs * 1.5)}
        fill={haze(soft ? BRICK_RED_DARK : NAVY)}
        opacity={r2(0.85 - 0.5 * t)}
      />
      <text
        x={x}
        y={r2(top + 9 + fs * 1.1)}
        textAnchor="middle"
        fontSize={fs}
        fontWeight="800"
        letterSpacing="0.3"
        fill={haze(STEAMBOAT)}
        opacity={r2(1 - 0.55 * t)}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        {label}
      </text>
      {Array.from({ length: cols }, (_, c) => {
        const cx = r2(left + colW * (c + 0.5));
        const ww = r2(colW * 0.5);
        const rows = c === door ? [0] : [0, 1];
        return (
          <g key={c}>
            {rows.map((row) => {
              const wy = r2(top + 12 + fs * 1.6 + row * h * 0.3);
              const wh = r2(h * 0.2);
              const boarded = worn && (c + row) % 2 === 0;
              return (
                <g key={row}>
                  <path
                    d={`M${r2(cx - ww / 2)} ${r2(wy + wh)}V${r2(wy + ww / 2)}a${r2(ww / 2)} ${r2(ww / 2)} 0 0 1 ${ww} 0V${r2(wy + wh)}z`}
                    fill={boarded ? haze(PLANK_WORN) : haze(worn ? "#6f6a62" : "#7f95a0")}
                  />
                  {boarded ? (
                    <path
                      d={`M${r2(cx - ww / 2)} ${r2(wy + wh * 0.4)}h${ww}M${r2(cx - ww / 2)} ${r2(wy + wh * 0.75)}h${ww}`}
                      stroke={haze(PLANK_WORN_LINE)}
                      strokeWidth="0.7"
                    />
                  ) : (
                    <path
                      d={`M${cx} ${r2(wy + 1)}V${r2(wy + wh)}M${r2(cx - ww / 2)} ${r2(wy + wh * 0.55)}h${ww}`}
                      stroke={haze(STEAMBOAT_SHADE)}
                      strokeWidth="0.6"
                    />
                  )}
                  <path
                    d={`M${r2(cx - ww / 2 - 1)} ${r2(wy + wh + 0.6)}h${r2(ww + 2)}`}
                    stroke={haze(STEAMBOAT_SHADE)}
                    strokeWidth="1"
                  />
                </g>
              );
            })}
            {c === door && (
              <g>
                <rect
                  x={r2(cx - colW * 0.42)}
                  y={r2(y - h * 0.4)}
                  width={r2(colW * 0.84)}
                  height={r2(h * 0.4)}
                  fill={haze(worn ? "#8d7c66" : WOOD_DARK)}
                />
                <path
                  d={`M${r2(cx - colW * 0.42)} ${r2(y - h * 0.4)}l${r2(colW * 0.84)} ${r2(h * 0.4)}M${r2(cx + colW * 0.42)} ${r2(y - h * 0.4)}l${r2(-colW * 0.84)} ${r2(h * 0.4)}`}
                  stroke={haze(worn ? PLANK_WORN_LINE : WOOD)}
                  strokeWidth="0.8"
                />
              </g>
            )}
          </g>
        );
      })}
      {worn && (
        <g opacity={r2(Math.min(1, (t - 0.45) * 2.2))}>
          <path
            d={`M${r2(left + w * 0.64)} ${top + 2}h${r2(w * 0.08)}l-1 3h${r2(-w * 0.06)}z`}
            fill={soft ? "#dfe3da" : PLAINS_GAP}
          />
          <path
            d={`M${r2(left + w * 0.2)} ${r2(top + h * 0.5)}v${r2(h * 0.4)}M${r2(left + w * 0.78)} ${r2(top + h * 0.45)}v${r2(h * 0.45)}`}
            stroke={GRAY}
            strokeWidth="1.6"
            opacity="0.3"
          />
        </g>
      )}
    </g>
  );
}

/**
 * A paddle wheel centered on (`x`, `y`) with radius `r`: two rims, spokes and `buckets` paddles.
 * `wear` fades the paint and knocks out a few buckets.
 */
export function PaddleWheel({
  x,
  y,
  r,
  buckets = 12,
  wear = 0,
  color = BRICK_RED,
}: {
  x: number;
  y: number;
  r: number;
  buckets?: number;
  wear?: number;
  color?: string;
}) {
  const t = clamp01(wear);
  const paint = aged(color, t);
  const dark = aged(BRICK_RED_DARK, t);
  const missing = t > 0.4 ? [1, 4, 5, 9] : [];
  return (
    <g>
      {Array.from({ length: buckets }, (_, i) => {
        if (missing.includes(i)) return null;
        const a = (i / buckets) * Math.PI * 2;
        const bx = r2(x + Math.cos(a) * r * 0.82);
        const by = r2(y + Math.sin(a) * r * 0.82);
        return (
          <rect
            key={i}
            x={r2(bx - r * 0.2)}
            y={r2(by - r * 0.07)}
            width={r2(r * 0.4)}
            height={r2(r * 0.14)}
            fill={aged(WOOD, t)}
            stroke={aged(WOOD_DARK, t)}
            strokeWidth="0.4"
            transform={`rotate(${r2((a * 180) / Math.PI + 90)} ${bx} ${by})`}
          />
        );
      })}
      <circle cx={x} cy={y} r={r} fill="none" stroke={paint} strokeWidth={r2(r * 0.08)} />
      <circle
        cx={x}
        cy={y}
        r={r2(r * 0.62)}
        fill="none"
        stroke={paint}
        strokeWidth={r2(r * 0.06)}
      />
      <path
        d={Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI;
          const dx = r2(Math.cos(a) * r);
          const dy = r2(Math.sin(a) * r);
          return `M${r2(x - dx)} ${r2(y - dy)}L${r2(x + dx)} ${r2(y + dy)}`;
        }).join("")}
        stroke={paint}
        strokeWidth={r2(r * 0.06)}
      />
      <circle cx={x} cy={y} r={r2(r * 0.16)} fill={dark} />
      <circle cx={x} cy={y} r={r2(r * 0.07)} fill={aged(BRASS, t)} />
    </g>
  );
}

/**
 * A row of bare bulbs on a sagging wire from (`x1`, `y1`) to (`x2`, `y2`). Lit, warm bulbs glow;
 * dark, the sockets hang with a few bulbs gone. `torn` drops one end of the wire.
 */
export function StringLights({
  x1,
  y1,
  x2,
  y2,
  sag = 4,
  count = 8,
  lit,
  glow,
  torn,
  r = 1.3,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sag?: number;
  count?: number;
  lit: boolean;
  glow?: string;
  torn?: boolean;
  r?: number;
}) {
  const ex = torn ? r2(x2 - (x2 - x1) * 0.12) : x2;
  const ey = torn ? r2(y2 + 14) : y2;
  const cx = (x1 + ex) / 2;
  const cy = (y1 + ey) / 2 + sag * 2;
  const at = (u: number): [number, number] => [
    r2((1 - u) ** 2 * x1 + 2 * (1 - u) * u * cx + u ** 2 * ex),
    r2((1 - u) ** 2 * y1 + 2 * (1 - u) * u * cy + u ** 2 * ey),
  ];
  return (
    <g>
      <path
        d={`M${x1} ${y1}Q${r2(cx)} ${r2(cy)} ${ex} ${ey}`}
        stroke={lit ? BROWN : GRAY}
        strokeWidth="0.5"
        fill="none"
        opacity="0.8"
      />
      {Array.from({ length: count }, (_, i) => {
        const [bx, by] = at((i + 0.5) / count);
        if (!lit && i % 3 === 1) return null;
        return (
          <g key={i}>
            {lit && glow && (
              <circle cx={bx} cy={r2(by + r * 1.4)} r={r2(r * 4)} fill={`url(#${glow})`} />
            )}
            <rect
              x={r2(bx - r * 0.45)}
              y={by}
              width={r2(r * 0.9)}
              height={r2(r * 0.8)}
              fill={lit ? BROWN : "#6f6a62"}
            />
            <circle
              cx={bx}
              cy={r2(by + r * 1.5)}
              r={r}
              fill={lit ? (i % 2 ? GLOW : GLOW_SOFT) : GRAY_LIGHT}
              opacity={lit ? 1 : 0.7}
            />
            {lit && <circle cx={bx} cy={r2(by + r * 1.6)} r={r2(r * 0.5)} fill={GLOW_DEEP} />}
          </g>
        );
      })}
    </g>
  );
}

/**
 * A café terrace table under a fringed striped umbrella, standing at (`x`, `y`), with two
 * wire-back chairs. Lit, a bulb glows under the canopy; `worn` furls the umbrella and tips a chair.
 */
export function UmbrellaTable({
  x,
  y,
  s = 1,
  a = BRICK_RED,
  b = STEAMBOAT,
  lit,
  glow,
  worn,
}: {
  x: number;
  y: number;
  s?: number;
  a?: string;
  b?: string;
  lit?: boolean;
  glow?: string;
  worn?: boolean;
}) {
  const metal = worn ? GRAY : CHROME;
  const top = worn ? "#cfc6b6" : STEAMBOAT;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit && glow && <circle cx="0" cy="-20" r="22" fill={`url(#${glow})`} />}
      <g>
        <path d="M-13 0l1-8h5l1 8M-13.6 -8l1.6-7" stroke={metal} strokeWidth="0.9" fill="none" />
        <rect x="-14" y="-8.6" width="8.6" height="1.6" rx="0.6" fill={metal} />
      </g>
      {worn ? (
        <g transform="rotate(78 13 0)">
          <path d="M8 0l1-8h5l1 8M14.6 -8l-1.6-7" stroke={metal} strokeWidth="0.9" fill="none" />
          <rect x="7.4" y="-8.6" width="8.6" height="1.6" rx="0.6" fill={metal} />
        </g>
      ) : (
        <g>
          <path
            d="M13 0l-1-8h-5l-1 8M13.6 -8l-1.6-7"
            stroke={metal}
            strokeWidth="0.9"
            fill="none"
          />
          <rect x="5.4" y="-8.6" width="8.6" height="1.6" rx="0.6" fill={metal} />
        </g>
      )}
      <path d="M-3 0l3-9 3 9" stroke={metal} strokeWidth="1" fill="none" />
      <ellipse cx="0" cy="-9.6" rx="8" ry="1.8" fill={top} />
      <path
        d="M-8 -9.6a8 1.8 0 0 0 16 0"
        stroke={worn ? GRAY : CREAM_SHADE}
        strokeWidth="0.8"
        fill="none"
      />
      {!worn && (
        <rect x="-2" y="-12.6" width="3" height="3" rx="0.6" fill={lit ? GLOW_DEEP : NAVY_LIGHT} />
      )}
      <BeachUmbrella x={0} y={-9.4} s={0.62} a={a} b={b} furled={worn} tilt={worn ? 12 : 0} />
      {lit && (
        <g>
          <circle cx="0" cy="-27.4" r="1.6" fill={GLOW_SOFT} />
          <circle cx="0" cy="-27.2" r="0.8" fill={GLOW_DEEP} />
        </g>
      )}
    </g>
  );
}

/**
 * A wooden-sided 1950s boxcar on its trucks, rail level at (`x`, `y`), 64 long. `wear` fades it
 * to a rusty hulk with its door half open and the lettering gone ghostly.
 */
export function Boxcar({
  x,
  y,
  s = 1,
  wear = 0,
  label = "RIVERTON & PLAINS",
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  label?: string;
}) {
  const t = clamp01(wear);
  const body = aged("#8a4a34", t);
  const dark = aged("#6c3826", t);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.6" rx="34" ry="2.4" fill={SHADOW} />
      {[-22, 22].map((tx) => (
        <g key={tx}>
          <rect x={tx - 9} y="-6" width="18" height="3" rx="1" fill={IRON} />
          <circle cx={tx - 5} cy="-2.6" r="2.6" fill={TIRE} />
          <circle cx={tx + 5} cy="-2.6" r="2.6" fill={TIRE} />
          <circle cx={tx - 5} cy="-2.6" r="0.9" fill={t > 0.5 ? RUST : GRAY} />
          <circle cx={tx + 5} cy="-2.6" r="0.9" fill={t > 0.5 ? RUST : GRAY} />
        </g>
      ))}
      <rect x="-32" y="-30" width="64" height="24" rx="0.8" fill={body} />
      <path d="M-33 -30.6h66" stroke={dark} strokeWidth="1.6" strokeLinecap="round" />
      <path
        d={Array.from({ length: 15 }, (_, i) => `M${-28 + i * 4} -29v22`).join("")}
        stroke={dark}
        strokeWidth="0.5"
        opacity="0.6"
      />
      <rect
        x={t > 0.5 ? -2 : -7}
        y="-28"
        width="14"
        height="21"
        fill={dark}
        stroke={mix(dark, BROWN, 0.4)}
        strokeWidth="0.6"
      />
      {t > 0.5 && <rect x="-7" y="-28" width="5" height="21" fill="#2e2620" />}
      <text
        x="-19"
        y="-19"
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="800"
        fill={STEAMBOAT}
        opacity={r2(0.9 - 0.6 * t)}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        {label.split(" ")[0]}
      </text>
      <text
        x="22"
        y="-19"
        textAnchor="middle"
        fontSize="3"
        fontWeight="700"
        fill={STEAMBOAT}
        opacity={r2(0.85 - 0.6 * t)}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        {label.split(" ").slice(1).join(" ")}
      </text>
      {t > 0 && (
        <path
          d="M-26 -28v18M14 -26v16M28 -29v20"
          stroke={RUST_LIGHT}
          strokeWidth="1.6"
          opacity={r2(0.5 * t)}
        />
      )}
    </g>
  );
}

/**
 * A 1950s stake-bed farm truck hauling cotton bales, ground point (`x`, `y`), facing right:
 * rounded fenders, a split windshield and a sun visor.
 */
export function StakeTruck({
  x,
  y,
  scale = 1,
  flip,
  body = "#4f7d6a",
  bodyDark = "#3d6354",
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  body?: string;
  bodyDark?: string;
  wear?: number;
}) {
  const t = clamp01(wear);
  const paint = aged(body, t);
  const paintDark = aged(bodyDark, t);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0.6" rx="34" ry="3.4" fill={SHADOW} />
      <rect x="-34" y="-12" width="38" height="4" fill={aged(WOOD_DARK, t)} />
      <path
        d="M-33 -12v-12M-24 -12v-12M-15 -12v-12M-6 -12v-12M3 -12v-12"
        stroke={aged(WOOD, t)}
        strokeWidth="1.6"
      />
      <path d="M-34 -24h38M-34 -18h38" stroke={aged(WOOD, t)} strokeWidth="1.2" />
      {t < 0.6 && (
        <g>
          <CottonBale x={-24} y={-12} s={0.62} worn={t > 0.3} />
          <CottonBale x={-12} y={-12} s={0.62} worn={t > 0.3} />
          <CottonBale x={-18} y={-20.6} s={0.62} worn={t > 0.3} />
        </g>
      )}
      <path d="M4 -8v-18a3 3 0 0 1 3-3h9a3 3 0 0 1 3 2l3 9h7a6 6 0 0 1 6 6v4z" fill={paint} />
      <path d="M7 -25h8.6l2.6 7.6H7z" fill={t > 0.5 ? "#8c968d" : "#bcd6d6"} />
      <path d="M11.2 -25v7.6" stroke={paint} strokeWidth="0.9" />
      <path d="M5 -29.4h14" stroke={paintDark} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22 -8c0-6 4-9 8-9s8 3 8 7v2z" fill={paintDark} />
      <path d="M2 -8c0-6 4-9 8-9s6 3 6 8z" fill={paintDark} opacity="0.6" />
      <path d="M36 -16v6" stroke={CHROME} strokeWidth="1.6" />
      <circle cx="34" cy="-15" r="1.8" fill={t > 0.5 ? GRAY_LIGHT : GLOW_SOFT} />
      <rect x="32" y="-8.6" width="6" height="2.4" rx="1" fill={t > 0.5 ? GRAY : CHROME} />
      {[-22, 29].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="-5" r="5.4" fill={TIRE} />
          <circle cx={cx} cy="-5" r="3" fill={t > 0.5 ? GRAY : CREAM} />
          <circle cx={cx} cy="-5" r="1.2" fill={t > 0.5 ? RUST : paintDark} />
        </g>
      ))}
      <path d="M-20 -8.4h-8" stroke={paintDark} strokeWidth="1" />
    </g>
  );
}

/**
 * The Riverton co-op grain elevator, ground center (`x`, `y`): a tall cribbed headhouse over a
 * row of round concrete silos, its name painted big across the top.
 */
export function GrainElevator({
  x,
  y,
  s = 1,
  wear = 0,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  soft?: boolean;
}) {
  const t = clamp01(wear);
  const haze = (hex: string) => (soft ? mix(aged(hex, t), "#dfe6e6", 0.36) : aged(hex, t));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.6" rx="34" ry="3" fill={SHADOW} />
      {[-24, -12, 0, 12].map((sx) => (
        <g key={sx}>
          <rect x={sx - 6} y="-52" width="12" height="52" fill={haze("#e6dfd2")} />
          <path d={`M${sx + 4} -52v52`} stroke={haze("#cbc2b2")} strokeWidth="2.4" />
          <ellipse cx={sx} cy="-52" rx="6" ry="1.6" fill={haze("#d6cdbd")} />
        </g>
      ))}
      <rect x="18" y="-82" width="20" height="82" fill={haze("#d9d0bf")} />
      <path d="M18 -82l10-10 10 10z" fill={haze("#b9ae9a")} />
      <rect x="22" y="-92" width="12" height="10" fill={haze("#cfc4b1")} />
      <path d="M22 -92l6-5 6 5z" fill={haze("#a99e8a")} />
      <rect x="-30" y="-60" width="48" height="8" fill={haze("#cfc4b1")} />
      <text
        x="-6"
        y="-42"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="800"
        letterSpacing="0.3"
        fill={haze(NAVY)}
        opacity={r2(0.9 - 0.5 * t)}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        CO-OP
      </text>
      <path d="M38 -70l14 30" stroke={haze(GRAY)} strokeWidth="1.4" />
      {t > 0.4 && <path d="M20 -78h8v6h-8z" fill={haze(HOLE)} opacity="0.5" />}
    </g>
  );
}

/** A steel-tower windpump, ground center (`x`, `y`): fan wheel, tail vane and the stock tank. */
export function Windmill({
  x,
  y,
  s = 1,
  wear = 0,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  soft?: boolean;
}) {
  const t = clamp01(wear);
  const steel = soft ? mix(aged(GRAY, t), "#dfe6e6", 0.3) : aged("#8a8780", t);
  const missing = t > 0.4 ? [2, 3, 9] : [];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={soft ? 0.8 : 1}>
      <ellipse cx="0" cy="0.4" rx="10" ry="1.8" fill={SHADOW} />
      <path
        d="M-8 0L-1 -44M8 0L1 -44M-6 -12h12M-4.4 -24h8.8M-3 -34h6M-6 -12l10.4-12M6 -12l-9 -12"
        stroke={steel}
        strokeWidth="0.9"
        fill="none"
      />
      <g transform={t > 0.4 ? "rotate(20 0 -48)" : undefined}>
        {Array.from({ length: 12 }, (_, i) => {
          if (missing.includes(i)) return null;
          const a = (i / 12) * Math.PI * 2;
          return (
            <path
              key={i}
              d={`M${r2(Math.cos(a) * 3)} ${r2(-48 + Math.sin(a) * 3)}L${r2(Math.cos(a) * 10)} ${r2(-48 + Math.sin(a) * 10)}`}
              stroke={steel}
              strokeWidth="2"
            />
          );
        })}
        <circle cx="0" cy="-48" r="1.6" fill={steel} />
      </g>
      <path d="M1 -48h12l2-4v8l-2-4" fill={steel} stroke={steel} strokeWidth="0.8" />
      <rect x="10" y="-6" width="18" height="6" rx="1" fill={aged("#9aa09a", t)} />
      <ellipse cx="19" cy="-6" rx="9" ry="1.4" fill={t > 0.5 ? "#a89e88" : "#7f9aa3"} />
    </g>
  );
}

/** A white railroad crossbuck on its post, ground point (`x`, `y`). */
export function Crossbuck({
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
  const board = worn ? GRAY_LIGHT : STEAMBOAT;
  const ink = worn ? GRAY : "#2a2a2a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${worn ? " rotate(7)" : ""}`}>
      <ellipse cx="0" cy="0.4" rx="4" ry="1.2" fill={SHADOW} />
      <rect x="-0.9" y="-30" width="1.8" height="30" fill={worn ? GRAY : STEAMBOAT_SHADE} />
      {[-36, 36].map((a) => (
        <g key={a} transform={`rotate(${a} 0 -26)`}>
          <rect
            x="-15"
            y="-28"
            width="30"
            height="4.4"
            rx="0.6"
            fill={board}
            stroke={ink}
            strokeWidth="0.4"
          />
          <text
            x="0"
            y="-24.7"
            textAnchor="middle"
            fontSize="2.9"
            fontWeight="800"
            letterSpacing="0.15"
            fill={ink}
            fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
          >
            {a < 0 ? "RAILROAD" : "CROSSING"}
          </text>
        </g>
      ))}
    </g>
  );
}

/** A `<pattern>` of running-bond river cobbles; drop it in `<defs>` and fill with `url(#id)`. */
export function CobblePattern({ id, worn }: { id: string; worn?: boolean }) {
  const stone = worn ? "#b1a690" : COBBLE;
  const lit = worn ? "#c3b9a4" : "#d2c6b1";
  const grout = worn ? "#8a8070" : "#988a74";
  return (
    <pattern id={id} width="9" height="6" patternUnits="userSpaceOnUse">
      <rect width="9" height="6" fill={grout} />
      {[
        [0.4, 0.4, 3.8],
        [4.8, 0.4, 3.8],
        [-2, 3.4, 3.8],
        [2.4, 3.4, 3.8],
        [6.8, 3.4, 3.8],
      ].map(([sx, sy, sw]) => (
        <g key={`${sx}-${sy}`}>
          <rect x={sx} y={sy} width={sw} height="2.3" rx="1" fill={stone} />
          <path d={`M${sx! + 0.8} ${sy! + 0.6}h${sw! - 1.8}`} stroke={lit} strokeWidth="0.5" />
        </g>
      ))}
    </pattern>
  );
}

/** A cobbled area filling the outline `d`. */
export function CobbleRows({ d, worn }: { d: string; worn?: boolean }) {
  const id = svgId(useId());
  return (
    <g>
      <defs>
        <CobblePattern id={id} worn={worn} />
      </defs>
      <path d={d} fill={`url(#${id})`} />
    </g>
  );
}

/**
 * The twin-stack paddle-wheel excursion boat, waterline center (`x`, `y`), bow to the left and
 * the stern wheel on the right, about 200 long and 120 tall to the stack crowns. Three white
 * decks with navy trim, a pilothouse, twin black stacks with feathered brass crowns and a
 * brick-red stern wheel. `lit` strings bulbs from the jackstaff over the stacks to the stern and
 * lights the cabins; `wear` (0–1) peels, rusts and lists it with a stack askew and buckets gone.
 */
export function Paddlewheeler({
  x,
  y,
  s = 1,
  wear = 0,
  lit,
  glow,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  lit?: boolean;
  glow?: string;
  flip?: boolean;
}) {
  const clip = svgId(useId());
  const t = clamp01(wear);
  const white = aged(STEAMBOAT, t);
  const shade = aged(STEAMBOAT_SHADE, t);
  const navy = aged(NAVY, t);
  const stack = t > 0 ? mix("#26292e", RUST, t * 0.6) : "#26292e";
  const crown = aged(GOLD, t);
  const glass = lit ? GLOW_SOFT : t > 0.5 ? "#6f6a62" : "#8fa8b4";
  const windows = (x0: number, x1: number, wy: number, h: number, step: number) =>
    Array.from({ length: Math.floor((x1 - x0) / step) }, (_, i) => {
      const wx = x0 + i * step;
      const boarded = t > 0.5 && i % 3 === 1;
      return (
        <rect
          key={wx}
          x={wx}
          y={wy}
          width={step - 3}
          height={h}
          rx="0.6"
          fill={boarded ? PLANK_WORN : glass}
          stroke={navy}
          strokeWidth="0.6"
        />
      );
    });
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${t > 0 ? ` rotate(${r2(-1.6 * t)})` : ""}`}
    >
      <defs>
        <clipPath id={clip}>
          <rect x="60" y="-60" width="60" height="61" />
        </clipPath>
      </defs>
      {lit && glow && (
        <g>
          <ellipse cx="-4" cy="-30" rx="96" ry="34" fill={`url(#${glow})`} opacity="0.7" />
        </g>
      )}
      <path
        d="M-98 1c30 3 160 3 200 0"
        stroke={RIVER_LIGHT}
        strokeWidth="1.6"
        opacity={r2(0.7 - 0.5 * t)}
        fill="none"
      />

      <path d="M66 -24H98M66 -18H98" stroke={aged(WOOD_DARK, t)} strokeWidth="2.4" />
      <g clipPath={`url(#${clip})`}>
        <PaddleWheel x={86} y={-18} r={20} buckets={14} wear={t} />
      </g>
      <path d="M60 -21h26" stroke={IRON} strokeWidth="1.2" />

      <path d="M-100 -13h166l4 9-6 4H-86z" fill={white} />
      <path d="M-86 0H64l6-4H-90z" fill={navy} opacity="0.9" />
      <path d="M-100 -13h166" stroke={navy} strokeWidth="1.4" />
      <path d="M-96 -9h160" stroke={shade} strokeWidth="0.8" />

      <rect x="-74" y="-29" width="134" height="16" fill={shade} />
      {windows(-70, 56, -26, 8, 9)}
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={-82 + i * 12} y="-30" width="1.6" height="17" fill={white} />
      ))}
      <path d="M-84 -18h148" stroke={white} strokeWidth="1" />
      <path
        d={Array.from({ length: 49 }, (_, i) => `M${-83 + i * 3} -18v5`).join("")}
        stroke={white}
        strokeWidth="0.6"
        opacity="0.9"
      />

      <rect x="-86" y="-32.4" width="154" height="3.4" fill={white} />
      <rect
        x="-86"
        y="-32.4"
        width="154"
        height="3.4"
        fill="none"
        stroke={navy}
        strokeWidth="0.6"
      />
      <text
        x="-8"
        y="-29.6"
        textAnchor="middle"
        fontSize="2.8"
        fontWeight="800"
        letterSpacing="0.4"
        fill={navy}
        fontFamily="Fraunces, Georgia, serif"
      >
        PRAIRIE BELLE
      </text>

      <rect x="-62" y="-46" width="110" height="13.6" fill={shade} />
      {windows(-58, 44, -43.4, 7, 8)}
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={-70 + i * 12.4} y="-48" width="1.4" height="15.6" fill={white} />
      ))}
      <path d="M-72 -38h126" stroke={white} strokeWidth="0.9" />
      <rect x="-74" y="-49.4" width="132" height="3" fill={white} />
      <path d="M-74 -49.4h132" stroke={navy} strokeWidth="0.6" />

      <rect x="-40" y="-58" width="54" height="8.6" fill={shade} />
      {windows(-37, 12, -56.4, 5, 7)}
      <rect x="-44" y="-60.4" width="62" height="2.4" fill={white} />

      <rect x="-30" y="-72" width="22" height="12" fill={white} />
      <rect x="-28" y="-70" width="18" height="6" fill={glass} stroke={navy} strokeWidth="0.6" />
      <path d="M-22 -70v6M-16 -70v6" stroke={navy} strokeWidth="0.6" />
      <path d="M-33 -72h28l-3-3h-22z" fill={navy} />
      <circle cx="-19" cy="-76.4" r="1.4" fill={crown} />

      {[
        [-58, t > 0.4 ? -5 : 0],
        [-46, 0],
      ].map(([sx, lean]) => (
        <g key={sx} transform={lean ? `rotate(${lean} ${sx} -50)` : undefined}>
          <rect x={sx! - 3} y="-112" width="6" height="62" fill={stack} />
          <path
            d={`M${sx! - 1.6} -110v58`}
            stroke="white"
            strokeWidth="0.8"
            opacity={r2(0.3 - 0.2 * t)}
          />
          <path
            d={`M${sx! - 5} -112l1-6 1.4 3 1.2-4 1.4 4 1.4-4 1.2 4 1.4-3 1 6z`}
            fill={sx === -58 && t > 0.4 ? weathered(GOLD, 0.8) : crown}
          />
          <rect x={sx! - 4} y="-112" width="8" height="2" fill={stack} />
        </g>
      ))}
      <path d="M-58 -92h12" stroke={IRON} strokeWidth="0.9" />
      <path
        d="M-52 -95.6l0.9 2.2 2.4 0.1-1.9 1.5 0.7 2.3-2.1-1.4-2.1 1.4 0.7-2.3-1.9-1.5 2.4-0.1z"
        fill={crown}
      />

      <path d="M-98 -13v-18" stroke={aged(WOOD_DARK, t)} strokeWidth="1" />
      <path d="M-98 -31l8 2.4-8 2.4z" fill={aged(BRICK_RED, t)} />
      <path d="M64 -32.4v-16" stroke={aged(WOOD_DARK, t)} strokeWidth="1" />
      <g transform="translate(64 -48.4)">
        <rect x="0" y="0" width="10" height="6" fill={aged(STEAMBOAT, t)} />
        <path d="M0 0.9h10M0 2.6h10M0 4.3h10" stroke={aged(BRICK_RED, t)} strokeWidth="0.85" />
        <rect x="0" y="0" width="4.4" height="3.4" fill={aged(NAVY, t)} />
      </g>

      {t > 0 && (
        <g opacity={r2(t)}>
          <path
            d="M-80 -12v8M-40 -12v10M10 -12v9M44 -12v8M-60 -44v10M0 -44v10M30 -44v9"
            stroke={RUST_LIGHT}
            strokeWidth="1.4"
            opacity="0.55"
          />
          <path d="M-70 -10c4-1 7 0 8 2l-5 2zM20 -7c4 0 6 1 7 3l-5 1z" fill={GRAY_LIGHT} />
          <path d="M-20 -18h10v5h-10zM30 -38h8v-0.1" fill={HOLE} opacity="0.6" />
        </g>
      )}

      {lit && (
        <g>
          <StringLights
            x1={-98}
            y1={-31}
            x2={-58}
            y2={-108}
            sag={-3}
            count={7}
            lit
            glow={glow}
            r={1.1}
          />
          <StringLights
            x1={-46}
            y1={-108}
            x2={64}
            y2={-48}
            sag={-4}
            count={13}
            lit
            glow={glow}
            r={1.1}
          />
          <StringLights x1={-98} y1={-13.4} x2={66} y2={-13.4} sag={0.6} count={20} lit r={0.9} />
          <StringLights x1={-74} y1={-49} x2={58} y2={-49} sag={0.6} count={15} lit r={0.9} />
        </g>
      )}
    </g>
  );
}

/**
 * The map's name pill, centered on `x` with its top at `y`, in Riverton navy once the building is
 * done. The width is measured from the label at the pill's own font size so the text never
 * gets squeezed.
 */
export function RivertonPill({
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
        fill={done ? NAVY : CREAM_LIGHT}
        stroke={done ? NAVY_DARK : CREAM_SHADE}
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
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

/** Brick red, steamboat white, navy and rope tan: the restored town's bunting colors. */
export const RIVERTON_FESTIVE = [BRICK_RED, STEAMBOAT, NAVY, ROPE] as const;

/**
 * The PRAIRIE BELLE seen from above for a north–south river, hull center (`x`, `y`) with the bow
 * upriver and the brick-red stern wheel downriver, about 26 wide and 104 long at `s` 1. `lit`
 * strings bulbs around the texas deck and glows the cabins; `wear` (0–1) peels, rusts and lists
 * it, boards the windows and strips the wheel.
 */
export function PaddlewheelerTop({
  x,
  y,
  s = 1,
  wear = 0,
  lit,
  glow,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  lit?: boolean;
  glow?: string;
}) {
  const t = clamp01(wear);
  const white = aged(STEAMBOAT, t);
  const shade = aged(STEAMBOAT_SHADE, t);
  const navy = aged(NAVY, t);
  const crown = aged(GOLD, t);
  const stack = t > 0 ? mix(IRON, RUST, t * 0.6) : IRON;
  const glass = lit ? GLOW_SOFT : t > 0.5 ? "#6f6a62" : "#8fa8b4";
  const hull = "M0 -52C9 -48 13 -38 13 -26V40H-13V-26C-13 -38 -9 -48 0 -52Z";
  const windows = Array.from({ length: 15 }, (_, i) => -26 + i * 4.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${t > 0 ? ` rotate(${r2(3 * t)})` : ""}`}>
      {lit && glow && (
        <ellipse cx="0" cy="-4" rx="26" ry="62" fill={`url(#${glow})`} opacity="0.6" />
      )}
      <ellipse cx="1.6" cy="2" rx="15" ry="54" fill={SHADOW} opacity="0.5" />
      <path d={hull} fill={white} stroke={navy} strokeWidth="1.2" />
      <path
        d="M0 -48.4C7.4 -45 10.6 -36.6 10.6 -26V38"
        stroke={navy}
        strokeWidth="0.5"
        strokeDasharray="0.8 1.2"
        fill="none"
      />
      <path
        d="M0 -48.4C-7.4 -45 -10.6 -36.6 -10.6 -26V38"
        stroke={navy}
        strokeWidth="0.5"
        strokeDasharray="0.8 1.2"
        fill="none"
      />
      <rect x="-9.4" y="-32" width="18.8" height="68" rx="1.6" fill={shade} />
      {windows.map((wy, i) => {
        const boarded = t > 0.5 && i % 3 === 1;
        return (
          <g key={wy}>
            <rect x="-9.4" y={wy} width="1.6" height="2.8" fill={boarded ? PLANK_WORN : glass} />
            <rect x="7.8" y={wy} width="1.6" height="2.8" fill={boarded ? PLANK_WORN : glass} />
          </g>
        );
      })}
      <rect x="-7" y="-22" width="14" height="50" rx="1.2" fill={white} />
      <path d="M-7 -22h14M-7 28h14" stroke={navy} strokeWidth="0.6" />
      <rect x="-4.6" y="-28" width="9.2" height="8" rx="0.8" fill={navy} />
      <path d="M-3 -24h6" stroke={glass} strokeWidth="1.4" />
      <circle cx="0" cy="-28.6" r="1" fill={crown} />
      {[-4.4, 4.4].map((sx, i) => (
        <g key={sx} transform={t > 0.4 && i === 0 ? "translate(-0.8 1)" : undefined}>
          <circle cx={sx} cy="-12" r="3.6" fill="none" stroke={crown} strokeWidth="1" />
          <circle cx={sx} cy="-12" r="2.6" fill={stack} />
          <circle cx={sx} cy="-12" r="1.2" fill="#14171c" />
        </g>
      ))}
      <path d="M0 -52v-6" stroke={aged(WOOD_DARK, t)} strokeWidth="0.9" />
      <path d="M0 -58l4 1.4-4 1.4z" fill={aged(BRICK_RED, t)} />
      <rect x="-11.4" y="40" width="22.8" height="11" rx="1" fill={aged(BRICK_RED_DARK, t)} />
      {Array.from({ length: 6 }, (_, i) => 41.6 + i * 1.7)
        .filter((_, i) => !(t > 0.5 && (i === 1 || i === 4)))
        .map((wy) => (
          <path key={wy} d={`M-10.4 ${wy}h20.8`} stroke={aged(BRICK_RED, t)} strokeWidth="0.9" />
        ))}
      <path d="M-13 40h26" stroke={navy} strokeWidth="1.2" />
      {t > 0.3 && (
        <g opacity={r2(t)}>
          <path d="M-12 -6c1 4 0 8 1 12M12 10c-1 4 0 7-1 10" stroke={RUST} strokeWidth="1" />
          <path d="M-3 4h5l-1 3h-4z" fill={HOLE} opacity="0.7" />
        </g>
      )}
      {lit && (
        <g>
          {Array.from({ length: 12 }, (_, i) => {
            const side = i < 6 ? -1 : 1;
            const k = i % 6;
            return <circle key={i} cx={side * 8.6} cy={-20 + k * 9.4} r="0.8" fill={GOLD} />;
          })}
        </g>
      )}
    </g>
  );
}

/**
 * A diesel towboat pushing a cotton barge upriver, seen from above: the barge's bow at (`x`,
 * `y` - 34) and the towboat's stern at (`x`, `y` + 26). `derelict` is a half-sunk, listing hulk
 * with the towboat gone.
 */
export function TowedBargeTop({
  x,
  y,
  s = 1,
  derelict,
  water = RIVER_DARK,
}: {
  x: number;
  y: number;
  s?: number;
  derelict?: boolean;
  water?: string;
}) {
  if (derelict) {
    return (
      <g transform={`translate(${x} ${y}) scale(${s}) rotate(-9)`}>
        <path d="M-9 -32h18v40H-9z" fill="#6e5a48" />
        <path d="M-9 -2h18v10H-9z" fill={water} opacity="0.85" />
        <path d="M-7 -30h14M-7 -20h14M-7 -10h14" stroke="#5a4a3c" strokeWidth="1" />
        <path d="M-12 -1c6 2 18 2 24 0" stroke={water} strokeWidth="2" opacity="0.8" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 -34h20v44h-20z" fill="#5d5650" />
      <path d="M-10 -34h20" stroke={ROPE} strokeWidth="1" />
      {[-28, -18, -8, 2].map((by) =>
        [-4.6, 4.6].map((bx) => (
          <rect
            key={`${bx}${by}`}
            x={bx - 3.6}
            y={by}
            width="7.2"
            height="7.4"
            rx="1"
            fill={BURLAP}
            stroke={BURLAP_DARK}
            strokeWidth="0.6"
          />
        )),
      )}
      <path
        d="M-7 12h14l2 4v8c0 2-2 3-4 3h-10c-2 0-4-1-4-3v-8z"
        fill={STEAMBOAT}
        stroke={NAVY}
        strokeWidth="0.8"
      />
      <rect x="-4" y="14" width="8" height="6" rx="0.6" fill={NAVY} />
      <path d="M-2.6 16h5.2" stroke="#8fa8b4" strokeWidth="1.2" />
      <circle cx="0" cy="23" r="1.6" fill={IRON} />
      <path d="M-9 11h18" stroke={IRON} strokeWidth="1.4" />
    </g>
  );
}

/** A small skiff seen from above, bow up at (`x`, `y` - 9); `oars` lays the oars out. */
export function SkiffTop({
  x,
  y,
  s = 1,
  color = BRICK_RED,
  oars,
  beached,
}: {
  x: number;
  y: number;
  s?: number;
  color?: string;
  oars?: boolean;
  beached?: boolean;
}) {
  const paint = beached ? "#8f857a" : color;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${beached ? " rotate(24)" : ""}`}>
      <ellipse cx="1" cy="1" rx="4.6" ry="10" fill={SHADOW} opacity="0.45" />
      <path d="M0 -10C4 -7 4.6 -2 4.4 3 4.2 7 3 9 0 9s-4.2-2-4.4-6C-4.6-2-4-7 0-10z" fill={paint} />
      <path
        d="M0 -7.6C2.6 -5.4 3 -1.6 2.8 3 2.6 6 1.6 7 0 7s-2.6-1-2.8-4C-3-1.6-2.6-5.4 0-7.6z"
        fill={beached ? "#a89a86" : WOOD_LIGHT}
      />
      <path d="M-2.8 -2h5.6M-2.8 3.4h5.6" stroke={WOOD_DARK} strokeWidth="0.9" />
      {oars && (
        <path
          d="M-2 0.6l-7 3M2 0.6l7 3"
          stroke={WOOD_DARK}
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}
