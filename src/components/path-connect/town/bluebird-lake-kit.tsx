import {
  BIRCH,
  LAKE,
  LAKE_DARK,
  LAKE_LIGHT,
  PENNANT,
  PINE,
  PINE_DARK,
  PINE_LIGHT,
  RED_SOIL,
  RED_SOIL_DARK,
  RED_SOIL_LIGHT,
} from "./bluebird-lake";
import {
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
  TIRE,
  weathered,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
} from "./palette";

/**
 * Shared Bluebird Lake pieces: lake water, red Oklahoma soil, shortleaf pines and post oaks, paper
 * lantern strings, bunting, striped beach umbrellas, dock pilings, rowboats and sailboats, a
 * 1950s woodie station wagon and the map's name pill. Every piece is placed in the caller's
 * coordinates, by its ground or waterline point where it has one.
 */

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

export const SERIF = "Fraunces, Georgia, serif";
export const SANS = "Figtree, ui-sans-serif, system-ui, sans-serif";

const NEEDLE_DRY = "#a39a5c";
const NEEDLE_BROWN = "#a57a4a";
const OAK = "#6f8f55";
const OAK_DARK = "#557544";
const OAK_LIGHT = "#9cb57f";
const OAK_DRY = "#a59858";
const OAK_DRY_DARK = "#8a7c48";
const BARK = "#7a5a3e";
const REED = "#7a8048";
const REED_DARK = "#5f6638";
const CATTAIL = "#6b4a2e";

/** Short ripple strokes on open water, each `[x, y, width]`. */
export function Ripples({
  lines,
  color = LAKE_LIGHT,
  opacity = 0.7,
  width = 1.1,
}: {
  lines: [number, number, number][];
  color?: string;
  opacity?: number;
  width?: number;
}) {
  return (
    <path
      d={lines
        .map(([x, y, w]) => `M${x} ${y}q${r2(w / 4)} -1.6 ${r2(w / 2)} 0t${r2(w / 2)} 0`)
        .join("")}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
      opacity={opacity}
    />
  );
}

/** Four-point sun sparkles on the water, each `[x, y, size]`. */
export function Sparkles({
  points,
  opacity = 1,
}: {
  points: [number, number, number][];
  opacity?: number;
}) {
  return (
    <g fill="white" opacity={opacity}>
      {points.map(([x, y, s]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${r2(y - 2.6 * s)}l${r2(0.7 * s)} ${r2(1.9 * s)} ${r2(1.9 * s)} ${r2(0.7 * s)}-${r2(1.9 * s)} ${r2(0.7 * s)}-${r2(0.7 * s)} ${r2(1.9 * s)}-${r2(0.7 * s)}-${r2(1.9 * s)}-${r2(1.9 * s)}-${r2(0.7 * s)} ${r2(1.9 * s)}-${r2(0.7 * s)}z`}
        />
      ))}
    </g>
  );
}

/** A worn patch of bare red Oklahoma dirt with a darker rut, pebbles and a drying crack. */
export function RedDirt({
  x,
  y,
  rx,
  ry,
  opacity = 1,
}: {
  x: number;
  y: number;
  rx: number;
  ry: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={RED_SOIL_LIGHT} opacity="0.85" />
      <ellipse
        cx={r2(x - rx * 0.18)}
        cy={r2(y + ry * 0.12)}
        rx={r2(rx * 0.62)}
        ry={r2(ry * 0.58)}
        fill={RED_SOIL}
        opacity="0.8"
      />
      <path
        d={`M${r2(x - rx * 0.5)} ${r2(y + ry * 0.1)}l${r2(rx * 0.22)} ${r2(-ry * 0.2)} ${r2(rx * 0.18)} ${r2(ry * 0.24)} ${r2(rx * 0.26)} ${r2(-ry * 0.16)}`}
        stroke={RED_SOIL_DARK}
        strokeWidth="0.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.8"
      />
      {[
        [0.4, -0.3],
        [-0.6, -0.2],
        [0.2, 0.5],
        [0.7, 0.2],
      ].map(([dx, dy]) => (
        <ellipse
          key={`${dx}-${dy}`}
          cx={r2(x + rx * dx!)}
          cy={r2(y + ry * dy!)}
          rx="1"
          ry="0.6"
          fill={CREAM_SHADE}
          opacity="0.8"
        />
      ))}
    </g>
  );
}

/**
 * A shortleaf pine: a tall straight trunk with irregular tiers of needle tufts. `wither` thins the
 * crown to a few rusty, sun-browned tufts with bare branch stubs showing.
 */
export function PineTree({
  x,
  y,
  scale = 1,
  soft,
  wither = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  soft?: boolean;
  wither?: number;
}) {
  const w = clamp01(wither);
  const dark = w ? mix(PINE_DARK, NEEDLE_DRY, w * 0.55) : PINE_DARK;
  const main = w ? mix(PINE, NEEDLE_DRY, w * 0.6) : PINE;
  const tiers: [dx: number, dy: number, rx: number, ry: number, keep: boolean][] = [
    [-1, -58, 6, 4.6, true],
    [3, -50, 8.4, 5, false],
    [-5, -44, 9, 5.4, true],
    [5, -36, 10, 5.6, true],
    [-4, -28, 10.6, 5.8, false],
    [4, -21, 9.4, 5, true],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={soft ? 0.76 : 1}>
      <ellipse cx="0" cy="0" rx="9" ry="2.4" fill={SHADOW} />
      <path d="M-1.6 0l0.6-60h2l0.6 60z" fill={BARK} />
      <path
        d="M0 -18l-7 -4M0 -26l6 -5M0 -34l-6 -6M0 -42l5 -4M0 -50l-4 -4"
        stroke={BARK}
        strokeWidth="1"
        strokeLinecap="round"
        opacity={r2(0.35 + w * 0.65)}
      />
      {tiers.map(([dx, dy, rx, ry, keep], i) => {
        const fade = keep ? 1 - w * 0.35 : 1 - w;
        if (fade <= 0.02) return null;
        const s = keep ? 1 - w * 0.3 : 1;
        return (
          <g key={i} opacity={fade < 1 ? r2(fade) : undefined}>
            <ellipse cx={dx} cy={dy + 1} rx={r2(rx * s)} ry={r2(ry * s)} fill={dark} />
            <ellipse
              cx={dx - 0.6}
              cy={dy}
              rx={r2(rx * s * 0.86)}
              ry={r2(ry * s * 0.8)}
              fill={main}
            />
          </g>
        );
      })}
      {w > 0 && (
        <g opacity={r2(w)}>
          <ellipse cx="5" cy="-36" rx="4" ry="2.4" fill={NEEDLE_BROWN} />
          <ellipse cx="-5" cy="-44" rx="3.4" ry="2" fill={NEEDLE_BROWN} />
          <path d="M0 -60l-1.4 -4M0 -60l1.6 -3" stroke={BARK} strokeWidth="0.8" />
        </g>
      )}
      {!soft && w < 1 && (
        <path
          d="M-6 -46q3-2 6-1.6M2 -38q4-2 8-1M-7 -30q4-2 8-1.4"
          stroke={PINE_LIGHT}
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
          opacity={r2(0.75 * (1 - w))}
        />
      )}
    </g>
  );
}

/**
 * A blackjack / post oak, the scrubby broad-crowned oak of the Cross Timbers. `wither` swaps the
 * full canopy for a drought-thinned crown of dry leaf clumps on bare, crooked limbs.
 */
export function PostOak({
  x,
  y,
  scale = 1,
  soft,
  wither = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  soft?: boolean;
  wither?: number;
}) {
  const w = clamp01(wither);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={soft ? 0.76 : 1}>
      <ellipse cx="0" cy="0" rx="15" ry="3.4" fill={SHADOW} />
      <path d="M-3 0c1-6 1-11 0-16h5c-1 5-1 10 1 16z" fill={BARK} />
      <path
        d="M-0.4 -14c-3-3-7-4-10-8M1 -15c3-3 6-5 8-10M0 -16c0-5 1-9-1-14"
        stroke={BARK}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      {w > 0 && (
        <g opacity={r2(w)}>
          <path
            d="M-10 -22l-5 -4M-9 -21l-2 -7M8 -25l6 -3M7 -24l1 -8M-1 -30l-4 -6M-1 -30l3 -7"
            stroke={BARK}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <ellipse cx="-12" cy="-27" rx="5" ry="3.2" fill={OAK_DRY} />
          <ellipse cx="10" cy="-30" rx="5.4" ry="3.4" fill={OAK_DRY_DARK} />
          <ellipse cx="-2" cy="-36" rx="4.4" ry="2.8" fill={OAK_DRY} />
          <ellipse cx="4" cy="-27" rx="3" ry="2" fill={OAK_DRY_DARK} />
        </g>
      )}
      {w < 1 && (
        <g opacity={w ? r2(1 - w) : undefined}>
          <path
            d="M-17 -22c-3-6 1-12 7-12 1-6 8-9 13-6 5-3 12 0 12 6 5 1 7 7 4 12-2 4-6 5-10 4-3 3-9 3-12 0-4 2-10 1-14-4z"
            fill={OAK_DARK}
          />
          <path
            d="M-15 -24c-2-5 1-9 6-9 1-5 7-7 11-5 4-2 10 0 10 5 4 1 5 5 3 8-2 3-5 4-8 3-3 2-8 2-11 0-4 1-9 0-11-2z"
            fill={OAK}
          />
          {!soft && (
            <path
              d="M-10 -31q3-3 7-3M4 -35q4-1 6 2"
              stroke={OAK_LIGHT}
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              opacity="0.8"
            />
          )}
        </g>
      )}
    </g>
  );
}

/** A clump of shoreline reeds and cattails standing in the shallows at (`x`, `y`). */
export function Reeds({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0.4" rx="7" ry="1.4" fill={REED_DARK} opacity="0.35" />
      <path
        d="M-5 0c-1-7-3-12-6-15 3 3 5 8 6 15zM4 0c1-8 3-13 7-16-3 5-4 10-5 16zM-1 0c0-8 0-13 2-18 0 6 0 12-1 18z"
        fill={REED}
      />
      <path
        d="M-3 0c-1-7-1-14-2-20M2 0c1-7 2-14 3-21M5 0c1-5 2-9 5-13"
        stroke={REED_DARK}
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="-6" y="-24" width="2.2" height="5.4" rx="1.1" fill={CATTAIL} />
      <rect x="4" y="-25.4" width="2.2" height="5.6" rx="1.1" fill={CATTAIL} />
    </g>
  );
}

const LANTERN_COLORS = [PENNANT, GOLD, LAKE_LIGHT, BIRCH] as const;

/**
 * Round paper lanterns hung along a sagging wire from (`x1`, `y1`) to (`x2`, `y2`). Lit, each
 * glows warm through its paper; dark, the paper is sun-faded. `torn` (0–1) drops lanterns from
 * the wire, leaves one hanging by its cord and the paper of the rest ripped.
 */
export function LanternString({
  x1,
  y1,
  x2,
  y2,
  sag = 8,
  count = 6,
  lit,
  glow,
  torn = 0,
  r = 3.4,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sag?: number;
  count?: number;
  lit: boolean;
  glow?: string;
  torn?: number;
  r?: number;
}) {
  const t = clamp01(torn);
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + sag * 2 * (1 + t * 0.5);
  const at = (u: number): [number, number] => [
    r2((1 - u) ** 2 * x1 + 2 * (1 - u) * u * cx + u ** 2 * x2),
    r2((1 - u) ** 2 * y1 + 2 * (1 - u) * u * cy + u ** 2 * y2),
  ];
  return (
    <g>
      <path
        d={`M${x1} ${y1}Q${r2(cx)} ${r2(cy)} ${x2} ${y2}`}
        stroke={t > 0.5 ? GRAY : BROWN}
        strokeWidth="0.6"
        fill="none"
        opacity="0.75"
      />
      {Array.from({ length: count }, (_, i) => {
        const [lx, ly] = at((i + 0.5) / count);
        const color = LANTERN_COLORS[i % LANTERN_COLORS.length]!;
        const gone = t > 0 && (i === 1 || i === count - 2);
        const dangling = t > 0 && i === Math.floor(count / 2);
        if (gone && t >= 0.99) return null;
        const drop = dangling ? r2(6 * t) : 0;
        const paper = lit ? color : weathered(color, 0.78);
        return (
          <g key={i} opacity={gone ? r2(1 - t) : undefined}>
            {lit && glow && <circle cx={lx} cy={ly + 3 + r} r={r * 3.2} fill={`url(#${glow})`} />}
            <path
              d={`M${lx} ${ly}v${r2(2 + drop)}`}
              stroke={BROWN}
              strokeWidth="0.5"
              opacity="0.8"
            />
            <g
              transform={dangling ? `rotate(${r2(28 * t)} ${lx} ${r2(ly + 2 + drop)})` : undefined}
            >
              <rect
                x={r2(lx - r * 0.45)}
                y={r2(ly + 1.4 + drop)}
                width={r2(r * 0.9)}
                height="1.2"
                rx="0.4"
                fill={lit ? BROWN : GRAY}
              />
              <ellipse cx={lx} cy={r2(ly + 2.4 + drop + r)} rx={r} ry={r2(r * 1.06)} fill={paper} />
              {lit && (
                <ellipse
                  cx={lx}
                  cy={r2(ly + 2.6 + drop + r)}
                  rx={r2(r * 0.55)}
                  ry={r2(r * 0.7)}
                  fill={GLOW_SOFT}
                  opacity={color === BIRCH ? 0.9 : 0.7}
                />
              )}
              <path
                d={`M${r2(lx - r)} ${r2(ly + 2.4 + drop + r)}h${r2(r * 2)}M${r2(lx - r * 0.86)} ${r2(ly + 2.4 + drop + r * 0.5)}h${r2(r * 1.72)}M${r2(lx - r * 0.86)} ${r2(ly + 2.4 + drop + r * 1.5)}h${r2(r * 1.72)}`}
                stroke={lit ? mix(color, BROWN, 0.25) : GRAY}
                strokeWidth="0.4"
                opacity="0.6"
              />
              {t > 0 && i % 2 === 0 && (
                <path
                  d={`M${r2(lx + r * 0.1)} ${r2(ly + 2.6 + drop + r * 0.4)}l${r2(r * 0.6)} ${r2(r * 0.5)}-${r2(r * 0.3)} ${r2(r * 0.5)}z`}
                  fill={BROWN}
                  opacity={r2(0.55 * t)}
                />
              )}
              <rect
                x={r2(lx - r * 0.35)}
                y={r2(ly + 2.6 + drop + r * 2)}
                width={r2(r * 0.7)}
                height="1"
                rx="0.4"
                fill={lit ? BROWN : GRAY}
              />
            </g>
          </g>
        );
      })}
      {t > 0 && (
        <g opacity={r2(t)}>
          <path
            d={`M${r2(x2 - 3)} ${y2 + 0.4}c1 4 0 8-2 11`}
            stroke={GRAY}
            strokeWidth="0.5"
            fill="none"
          />
        </g>
      )}
    </g>
  );
}

/**
 * A string of triangular bunting flags along a sagging cord from (`x1`, `y1`) to (`x2`, `y2`).
 * `torn` (0–1) fades the cloth, rips some flags short and lets one end of the cord hang loose.
 */
export function Bunting({
  x1,
  y1,
  x2,
  y2,
  sag = 5,
  count = 8,
  size = 5,
  colors = [PENNANT, BIRCH, LAKE],
  torn = 0,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sag?: number;
  count?: number;
  size?: number;
  colors?: readonly string[];
  torn?: number;
}) {
  const t = clamp01(torn);
  const end2y = r2(y2 + t * 16);
  const end2x = r2(x2 - t * 4);
  const cx = (x1 + end2x) / 2;
  const cy = (y1 + end2y) / 2 + sag * 2;
  const at = (u: number): [number, number] => [
    r2((1 - u) ** 2 * x1 + 2 * (1 - u) * u * cx + u ** 2 * end2x),
    r2((1 - u) ** 2 * y1 + 2 * (1 - u) * u * cy + u ** 2 * end2y),
  ];
  const half = size * 0.55;
  return (
    <g>
      <path
        d={`M${x1} ${y1}Q${r2(cx)} ${r2(cy)} ${end2x} ${end2y}`}
        stroke={t > 0.5 ? GRAY : BROWN}
        strokeWidth="0.6"
        fill="none"
        opacity="0.7"
      />
      {Array.from({ length: count }, (_, i) => {
        const [fx, fy] = at((i + 0.5) / count);
        const color = colors[i % colors.length]!;
        const ripped = t > 0 && i % 3 === 1;
        const len = ripped ? r2(size * (1 - t * 0.55)) : size;
        return (
          <path
            key={i}
            d={`M${r2(fx - half)} ${fy}h${r2(half * 2)}l-${r2(half - (ripped ? half * 0.4 * t : 0))} ${len}${ripped ? `l-${r2(half * 0.4 * t)} -${r2(len * 0.3)}` : ""}z`}
            fill={t > 0 ? mix(color, weathered(color, 0.8), t) : color}
            stroke={t > 0 ? undefined : mix(color, BROWN, 0.2)}
            strokeWidth="0.3"
          />
        );
      })}
    </g>
  );
}

/**
 * A 1950s fringed beach umbrella on its pole, ground point (`x`, `y`). Open, an eight-panel
 * striped canopy; `furled`, the canopy is tied shut on a leaning pole with its cloth rotted and
 * the fringe hanging in tatters.
 */
export function BeachUmbrella({
  x,
  y,
  s = 1,
  a = PENNANT,
  b = BIRCH,
  furled,
  tilt = 0,
}: {
  x: number;
  y: number;
  s?: number;
  a?: string;
  b?: string;
  furled?: boolean;
  tilt?: number;
}) {
  if (furled) {
    const fa = weathered(a, 0.7);
    const fb = weathered(b, 0.6);
    return (
      <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt || 14})`}>
        <ellipse cx="0" cy="0.4" rx="5" ry="1.2" fill={SHADOW} />
        <path d="M0 0v-34" stroke={GRAY} strokeWidth="1.4" />
        <path d="M-2.4 -32l2.4 -2.4 2.6 2.4 1 12-2 3-3 0-2-3z" fill={fa} />
        <path d="M0 -34.4l1.4 2 0.6 12-1.4 2.6z" fill={fb} />
        <path d="M-2.4 -25h5.8M-2.2 -21.6h5" stroke={BROWN} strokeWidth="0.7" opacity="0.6" />
        <path
          d="M-1.8 -18c-1 3-2 5-1 8M1.6 -18c1 3 1 6 0 9M0 -18v6"
          stroke={fa}
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M-1 -29l2 2-1 2" stroke={BROWN} strokeWidth="0.6" fill="none" opacity="0.5" />
      </g>
    );
  }
  const panels = 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${tilt ? ` rotate(${tilt})` : ""}`}>
      <ellipse cx="0" cy="0.6" rx="14" ry="2.6" fill={SHADOW} />
      <ellipse cx="-4" cy="0.4" rx="11" ry="2" fill={SHADOW} opacity="0.7" />
      <path d="M0 0v-30" stroke={CHROME} strokeWidth="1.2" />
      <path d="M0 0v-30" stroke={GRAY} strokeWidth="0.4" opacity="0.6" />
      {Array.from({ length: panels }, (_, i) => {
        const x0 = -17 + (i * 34) / panels;
        const x1 = -17 + ((i + 1) * 34) / panels;
        return (
          <path
            key={i}
            d={`M0 -34L${r2(x0)} -24Q${r2((x0 + x1) / 2)} -22.4 ${r2(x1)} -24z`}
            fill={i % 2 ? b : a}
          />
        );
      })}
      <path d="M0 -34L-17 -24" stroke={mix(a, BROWN, 0.3)} strokeWidth="0.4" opacity="0.6" />
      <path
        d="M-16.4 -24.6l-0.4 1.6M-12 -23.4l-0.2 1.6M-7.6 -23l0 1.6M-3.2 -22.6v1.6M1.2 -22.6v1.6M5.6 -23v1.6M10 -23.4l0.2 1.6M14.4 -24l0.4 1.6"
        stroke={a}
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <path
        d="M-12 -27q5-5 11-6"
        stroke="white"
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <circle cx="0" cy="-34.6" r="1" fill={GOLD} />
    </g>
  );
}

/** A tarred wooden dock piling standing in the water, its waterline at (`x`, `y`). */
export function Piling({
  x,
  y,
  h = 12,
  lean = 0,
  worn,
}: {
  x: number;
  y: number;
  h?: number;
  lean?: number;
  worn?: boolean;
}) {
  const wood = worn ? "#8d7c66" : WOOD_DARK;
  return (
    <g transform={lean ? `rotate(${lean} ${x} ${y})` : undefined}>
      <ellipse cx={x} cy={y + 0.4} rx="3.2" ry="1" fill={LAKE_DARK} opacity="0.45" />
      <rect x={x - 1.5} y={y - h} width="3" height={h + 1} rx="0.6" fill={wood} />
      <ellipse cx={x} cy={y - h} rx="1.5" ry="0.6" fill={worn ? GRAY : WOOD_LIGHT} />
      <path d={`M${x - 1.5} ${y - 2}h3`} stroke={worn ? "#7d8a5a" : BROWN} strokeWidth="1.2" />
    </g>
  );
}

/**
 * A wooden plank deck seen from above at a low angle, from (`x`, `y`) across `w` and `depth`
 * deep. `broken` lists plank indexes that are missing (`worn` also tilts the next one).
 */
export function DockDeck({
  x,
  y,
  w,
  depth = 8,
  worn,
  broken = [],
  plank = 4,
}: {
  x: number;
  y: number;
  w: number;
  depth?: number;
  worn?: boolean;
  broken?: number[];
  plank?: number;
}) {
  const top = worn ? "#bfae92" : WOOD_LIGHT;
  const line = worn ? "#9a8a72" : WOOD;
  const n = Math.ceil(w / plank);
  return (
    <g>
      <rect x={x} y={y + depth} width={w} height="2.4" fill={worn ? "#8d7c66" : WOOD_DARK} />
      {Array.from({ length: n }, (_, i) => {
        const px = x + i * plank;
        const pw = Math.min(plank, x + w - px);
        if (broken.includes(i)) {
          return (
            <rect key={i} x={px} y={y} width={pw} height={depth} fill={LAKE_DARK} opacity="0.55" />
          );
        }
        const tilted = worn && broken.includes(i - 1);
        return (
          <rect
            key={i}
            x={px + 0.2}
            y={y}
            width={pw - 0.4}
            height={depth}
            fill={i % 3 === 1 ? mix(top, line, 0.18) : top}
            stroke={line}
            strokeWidth="0.4"
            transform={tilted ? `rotate(-9 ${px} ${y + depth})` : undefined}
          />
        );
      })}
    </g>
  );
}

const BOAT_GREEN = "#4f7d6a";

/**
 * A lapstrake wooden rowboat at its waterline (`x`, `y`), bow to the right. `beached` sets it on
 * the sand tipped on its side, its paint peeling and an oar snapped; otherwise it floats with its
 * oars shipped and a reflection in the water.
 */
export function Rowboat({
  x,
  y,
  s = 1,
  flip,
  color = BOAT_GREEN,
  beached,
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  color?: string;
  beached?: boolean;
}) {
  const hull = beached ? weathered(color, 0.72) : color;
  const rim = beached ? "#bfae92" : BIRCH;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${beached ? " rotate(-12)" : ""}`}
    >
      {beached ? (
        <ellipse cx="0" cy="1" rx="20" ry="2.6" fill={SHADOW} />
      ) : (
        <path d="M-16 1h34" stroke={LAKE_LIGHT} strokeWidth="1.4" opacity="0.7" />
      )}
      <path d="M-17 -6h36c-2 4-7 7-13 7h-18c-3 0-5-3-5-7z" fill={hull} />
      <path d="M-15.6 -3h32.6" stroke={mix(hull, BROWN, 0.35)} strokeWidth="0.7" opacity="0.7" />
      <path d="M-17.4 -6.6h37" stroke={rim} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M-12 -6.4v-1.4M-2 -6.4v-1.6M8 -6.4v-1.6" stroke={WOOD_DARK} strokeWidth="1.2" />
      {beached ? (
        <g>
          <path
            d="M-10 -4l3 1-1 2zM4 -3l4 1-2 1.6zM12 -5l2 2-2 1z"
            fill={WOOD_LIGHT}
            opacity="0.85"
          />
          <path d="M-14 3l14 -1" stroke={WOOD} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M2 2l5 0.6 3 -1.4" stroke={WOOD} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M-6 -2l4 -1M6 -1.4l3 1" stroke={BROWN} strokeWidth="0.6" opacity="0.6" />
        </g>
      ) : (
        <g>
          <path d="M-8 -7l-10 -4M6 -7l12 -3" stroke={WOOD} strokeWidth="1" strokeLinecap="round" />
          <path
            d="M-21 -12l4 1.6M17 -10.6l4 -0.8"
            stroke={WOOD}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M-10 -5.4h24" stroke="white" strokeWidth="0.6" opacity="0.4" />
          <path
            d="M-12 3h26M-6 5h16"
            stroke={mix(color, LAKE, 0.6)}
            strokeWidth="1"
            opacity="0.45"
          />
        </g>
      )}
    </g>
  );
}

/**
 * A gaff-free 1950s sloop at its waterline (`x`, `y`): a birch-white hull, mast and boom, and a
 * mainsail and jib striped in `a` / `b`. `worn` heels it over at a mooring with a peeling hull,
 * the main torn and slack and the jib furled in a tangle.
 */
export function Sailboat({
  x,
  y,
  s = 1,
  a = PENNANT,
  b = BIRCH,
  worn = 0,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  a?: string;
  b?: string;
  /** 0–1: from gleaming and under way to weathered, tilted and tattered. */
  worn?: number;
  flip?: boolean;
}) {
  const w = clamp01(worn);
  const sa = w ? mix(a, weathered(a, 0.8), w) : a;
  const sb = w ? mix(b, weathered(b, 0.7), w) : b;
  const hull = w ? mix(BIRCH, "#c9bfae", w) : BIRCH;
  const top = -46;
  const boom = -7;
  const bw = 26;
  const stripes = 6;
  const sailX = (yy: number) => (bw * (yy - top)) / (boom - top);
  const bands = Array.from({ length: stripes }, (_, i) => {
    const y0 = top + ((boom - top) * i) / stripes;
    const y1 = top + ((boom - top) * (i + 1)) / stripes;
    return `M1 ${r2(y0)}L${r2(1 + sailX(y0))} ${r2(y0)}L${r2(1 + sailX(y1))} ${r2(y1)}L1 ${r2(y1)}z`;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${r2(-4 + w * 15)})`}>
      <path
        d="M-22 2c10 2 34 2 44 0"
        stroke={LAKE_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity={r2(0.8 * (1 - w))}
        fill="none"
      />
      <path
        d="M-20 4h40M-14 7h28"
        stroke={mix(sa, LAKE, 0.55)}
        strokeWidth="1.4"
        opacity={r2(0.4 * (1 - w))}
      />
      <path d="M-22 -6h44l-5 7h-34z" fill={hull} />
      <path d="M-21 -4.4h42" stroke={LAKE_DARK} strokeWidth="1.2" opacity="0.8" />
      <path d="M-18 0h36" stroke={mix(hull, BROWN, 0.2)} strokeWidth="0.6" opacity="0.6" />
      <rect x="-0.9" y={top - 2} width="1.8" height={-top - 4} fill={WOOD_DARK} />
      <path
        d={`M1 ${boom + 0.6}h${bw + 1}`}
        stroke={WOOD_DARK}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {w < 1 && (
        <g opacity={w ? r2(1 - w) : undefined}>
          <path d={`M1 ${top}L${1 + bw} ${boom}H1z`} fill={sb} />
          {bands.map((d, i) => (i % 2 ? null : <path key={i} d={d} fill={sa} />))}
          <path
            d={`M1 ${top}Q${r2(bw * 0.4)} ${r2((top + boom) / 2)} ${1 + bw} ${boom}`}
            stroke="white"
            strokeWidth="0.6"
            fill="none"
            opacity="0.6"
          />
          <path d={`M-1 ${top + 3}L-17 -6.4H-1z`} fill={sb} />
          <path d={`M-1 ${top + 12}L-12.6 -15.4H-1z`} fill={sa} opacity="0.95" />
          <path d={`M0 ${top - 2}l6 2.4-6 2.4z`} fill={a} />
        </g>
      )}
      {w > 0 && (
        <g opacity={r2(w)}>
          <path d={`M1 ${top + 4}c6 8 9 16 8 24 4 2 6 5 7 ${r2(boom - top - 34)}H1z`} fill={sb} />
          <path d={`M1 ${top + 12}c4 4 6 8 6 12H1z`} fill={sa} />
          <path d={`M1 ${top + 28}c4 1 8 4 10 ${r2(boom - top - 30)}H1z`} fill={sa} />
          <path
            d={`M9 ${top + 24}l4 3-2 3 3 2`}
            stroke={BROWN}
            strokeWidth="0.7"
            fill="none"
            opacity="0.7"
          />
          <path d="M-1 -30c-4 6-6 14-6 22 2 1 4 1 6 0z" fill={sb} />
          <path d="M-2 -26l-3 6M-2 -18l-4 4" stroke={GRAY} strokeWidth="0.6" opacity="0.8" />
          <path d={`M0 ${top - 2}l4 4-1 1-3-3z`} fill={sa} />
          <path d="M-12 -2l4 1-1 2zM8 -3l5 1-2 2z" fill="#a89e8c" />
          <path d="M-16 -1h6M4 -1l6 0.4" stroke={GRAY} strokeWidth="0.8" />
        </g>
      )}
    </g>
  );
}

/**
 * A 1950s four-door "woodie" station wagon with whitewalls, birch-and-maple side panels and a red
 * canoe on its roof rack, ground point (`x`, `y`), facing right.
 */
export function StationWagon({
  x,
  y,
  scale = 1,
  flip,
  body = "#c99a5c",
  bodyDark = "#a77c45",
  canoe = PENNANT,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  body?: string;
  bodyDark?: string;
  canoe?: string | false;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0.6" rx="34" ry="3.4" fill={SHADOW} />
      {canoe && (
        <g>
          <path d="M-24 -26.4h40" stroke={GRAY} strokeWidth="1" />
          <path d="M-20 -26v-1.6M10 -26v-1.6" stroke={GRAY} strokeWidth="1.2" />
          <path d="M-30 -31c6 2 44 2 52 0l-3 3c-12 2-34 2-46 0z" fill={canoe} />
          <path d="M-28 -30.6c8 1.4 40 1.4 48 0" stroke="white" strokeWidth="0.6" opacity="0.5" />
        </g>
      )}
      <path
        d="M-33 -6v-8c0-3 2-5 5-5h6l4-6c1-1.4 2.6-2 4-2h30c2 0 3 0.6 4 2l5 6h5c4 0 6 2.4 6 5.4v7.6z"
        fill={body}
      />
      <path d="M-22 -19l4-6c1-1.4 2.6-2 4-2h30c2 0 3 0.6 4 2l5 6z" fill={CREAM} />
      <path
        d="M-19 -19.6l3.4-4.6c0.6-0.8 1.4-1.2 2.4-1.2h6v5.8zM-5 -19.6v-5.8h9v5.8zM6.4 -19.6v-5.8h8c1 0 2 0.4 2.6 1.4l3.4 4.4z"
        fill="#bcd6e0"
      />
      <path d="M-30 -16.6h46v8.6h-46z" fill={WOOD_LIGHT} />
      <path
        d="M-30 -16.6h46v8.6h-46zM-16 -16.6v8.6M-2 -16.6v8.6"
        stroke={WOOD_DARK}
        strokeWidth="1.1"
        fill="none"
      />
      <path
        d="M-27.6 -14.4h11.6v4.4h-11.6zM-13.6 -14.4h11.6v4.4h-11.6zM0.4 -14.4h13.6v4.4h-13.6z"
        fill={WOOD}
        opacity="0.75"
      />
      <path
        d="M17 -12h12l4-2"
        stroke={CHROME}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M32 -13v7h-7l-2-7z" fill={bodyDark} opacity="0.5" />
      <circle cx="31" cy="-14.6" r="1.8" fill={GLOW_SOFT} />
      <rect x="28" y="-8" width="8" height="2.6" rx="1.2" fill={CHROME} />
      <rect x="-36" y="-8" width="6" height="2.6" rx="1.2" fill={CHROME} />
      <path d="M-28 -18.4h10" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.45" />
      {[-19, 20].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 7.4} -6a7.4 6.6 0 0 1 14.8 0z`} fill={bodyDark} />
          <circle cx={cx} cy="-5" r="5.4" fill={TIRE} />
          <circle cx={cx} cy="-5" r="3.4" fill={CREAM_LIGHT} />
          <circle cx={cx} cy="-5" r="1.8" fill={CHROME} />
        </g>
      ))}
    </g>
  );
}

/** A small swallowtail pennant flying right from the top of a pole at (`x`, `y`). */
export function PennantFlag({
  x,
  y,
  w = 12,
  h = 6,
  color = PENNANT,
  worn,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  color?: string;
  worn?: boolean;
}) {
  return worn ? (
    <path
      d={`M${x} ${y}l${r2(w * 0.24)} ${r2(h * 0.9)} ${r2(-w * 0.08)} ${r2(h * 0.7)} ${r2(-w * 0.18)} ${r2(-h * 0.3)}z`}
      fill={weathered(color, 0.75)}
    />
  ) : (
    <g>
      <path
        d={`M${x} ${y}c${r2(w * 0.4)} ${r2(-h * 0.1)} ${r2(w * 0.7)} ${r2(h * 0.3)} ${w} ${r2(h * 0.5)}c${r2(-w * 0.3)} ${r2(h * 0.2)} ${r2(-w * 0.6)} ${r2(h * 0.6)} ${-w} ${r2(h * 0.5)}z`}
        fill={color}
      />
      <path
        d={`M${x} ${r2(y + h * 0.2)}c${r2(w * 0.3)} 0 ${r2(w * 0.6)} ${r2(h * 0.2)} ${r2(w * 0.8)} ${r2(h * 0.3)}`}
        stroke="white"
        strokeWidth="0.5"
        fill="none"
        opacity="0.5"
      />
    </g>
  );
}

/**
 * A row of bare-bulb sockets along `points`. Lit: warm bulbs with a soft halo; dark: empty
 * sockets with a few broken or missing bulbs.
 */
export function BulbRow({
  points,
  lit,
  glow,
  r = 1.6,
}: {
  points: [number, number][];
  lit: boolean;
  glow?: string;
  r?: number;
}) {
  return (
    <g>
      {points.map(([bx, by], i) => (
        <g key={`${bx}-${by}`}>
          {lit && glow && <circle cx={bx} cy={by + r} r={r * 4.2} fill={`url(#${glow})`} />}
          <rect
            x={r2(bx - r * 0.6)}
            y={r2(by - r * 0.4)}
            width={r2(r * 1.2)}
            height={r2(r * 0.9)}
            rx="0.3"
            fill={lit ? BROWN : "#6f6a62"}
          />
          {lit ? (
            <g>
              <circle cx={bx} cy={r2(by + r * 1.2)} r={r} fill={GLOW_SOFT} />
              <circle
                cx={bx}
                cy={r2(by + r * 1.3)}
                r={r2(r * 0.55)}
                fill={i % 2 ? GLOW : GLOW_DEEP}
              />
            </g>
          ) : i % 4 === 1 ? null : (
            <circle
              cx={bx}
              cy={r2(by + r * 1.2)}
              r={r2(r * (i % 4 === 3 ? 0.7 : 0.9))}
              fill={i % 4 === 3 ? "#6f6a62" : GRAY_LIGHT}
              opacity="0.8"
            />
          )}
        </g>
      ))}
    </g>
  );
}

/**
 * The map's name pill, centered on `x` with its top at `y`. The width is measured from the label
 * at the pill's own font size, so the text keeps its natural spacing and never gets squeezed.
 */
export function NamePill({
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
        fill={done ? LAKE_DARK : CREAM_LIGHT}
        stroke={done ? mix(LAKE_DARK, BROWN, 0.4) : CREAM_SHADE}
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
        fontFamily={SANS}
      >
        {label}
      </text>
    </g>
  );
}

/** Pennant red, birch, lake blue and gold: the restored town's flags and bunting. */
export const FESTIVE = [PENNANT, BIRCH, LAKE, GOLD] as const;
