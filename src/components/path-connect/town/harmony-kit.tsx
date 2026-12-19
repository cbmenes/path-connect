import type { ReactNode, SVGProps } from "react";
import type { BuildingIds } from "./building";
import { missionParapet } from "./harmony-shapes";
import {
  BROWN,
  CHROME,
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
} from "./palette";
import {
  CITRUS,
  CITRUS_DARK,
  GROVE_SOIL,
  GROVE_SOIL_DARK,
  HARMONY_SKY,
  LEMON,
  LEMON_DARK,
  MISSION_STUCCO,
  MISSION_STUCCO_DEEP,
  MISSION_STUCCO_SHADE,
  PALM,
  PALM_DARK,
  PALM_LIGHT,
  PALM_TRUNK,
  PALM_TRUNK_DARK,
  POLICE_BLUE,
  TILE_RED,
  TILE_RED_DARK,
  TILE_RED_LIGHT,
} from "./harmony";

/**
 * Shared Harmony pieces: the stucco-and-gravel plot for building art, fan palms that droop and
 * brown when the town is neglected and stand tall and lush once it is restored, orange and lemon
 * trees in irrigated grove rows, mission red-tile roofs, softer background stucco shops and
 * Spanish bungalows, the mission-style depot with its bell tower, early-1950s sedans and the
 * black-and-white patrol cruiser, civic acorn streetlights, the railroad crossing flasher, a
 * tiled plaza fountain, a flagpole and the map's name pill. Every piece is placed in the caller's
 * coordinates by its ground point.
 */

export { SANS, SERIF } from "./bluebird-lake-kit";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const rad = (deg: number) => (deg * Math.PI) / 180;

const HAZE = "#eadfcc";
const haze = (hex: string, on?: boolean) => (on ? mix(hex, HAZE, 0.38) : hex);
/** Paint `hex` sun-faded toward dusty gray by `wear` (0 fresh, 1 fully faded). */
const fade = (hex: string, wear: number, to = "#b9ae9c") => mix(hex, to, r2(0.7 * wear));

const DRY_FROND = "#a69a62";
const DEAD_FROND = "#8e7550";
const DRY_LEAF = "#a9a06c";
const DRY_LEAF_DARK = "#8c8456";
const TWIG = "#7d6448";
const HOLE = "#5b4535";
const IRON = "#3f4246";
const GLASS = "#cfe0e6";
const GLASS_DIM = "#8f968f";
const SIGNAL_RED = "#e2402f";

const SANS_STACK = "Figtree, ui-sans-serif, system-ui, sans-serif";
const SERIF_STACK = "Fraunces, Georgia, serif";

/** Neon tube colors for Harmony's signs: tube and pale core. */
export const NEON_CITRUS = { tube: "#ffa24a", core: "#fff0d8" } as const;
export const NEON_CROSS = { tube: "#ff5446", core: "#ffe1db" } as const;
export const NEON_SKY = { tube: "#6fd0ff", core: "#e8f8ff" } as const;

/** Tile red, citrus orange, palm green and sky blue: the restored town's bunting colors. */
export const HARMONY_FESTIVE = [TILE_RED, CITRUS, PALM, HARMONY_SKY, "#f6efe2"] as const;

/**
 * The svg shell for Harmony building art: the shared `0 0 320 280` contract (glow and neon defs,
 * soft ground shadow) on a sunny plot of raked decomposed granite edged with a strip of lawn.
 */
export function HarmonyBuildingSvg({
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
      <ellipse cx="160" cy="259" rx="156" ry="13" fill={SHADOW} />
      <ellipse cx="160" cy="252" rx="154" ry="24" fill="#e4cfac" />
      <path
        d="M30 236c40-8 220-8 262 0"
        stroke="#f1e2c6"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M22 262h3M48 268h2M92 271h3M214 270h2M262 266h3M290 260h2M120 266h2M180 272h3"
        stroke={GROVE_SOIL_DARK}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      {children}
    </svg>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Palms and citrus
 * -------------------------------------------------------------------------------------------*/

/** A tapered frond from the crown (`cx`, `cy`) at `deg`, `len` long, arching up then down. */
function frondPath(cx: number, cy: number, deg: number, len: number, arch: number, w: number) {
  const a = rad(deg);
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const side = Math.abs(ux);
  const tx = cx + ux * len;
  const ty = cy + uy * len + len * arch * side;
  const mx = cx + ux * len * 0.52;
  const my = cy + uy * len * 0.52 - len * 0.16 * side * (arch > 0 ? 1 : 0);
  const nx = -uy * w;
  const ny = ux * w;
  return {
    d: `M${r2(cx)} ${r2(cy)}Q${r2(mx + nx)} ${r2(my + ny)} ${r2(tx)} ${r2(ty)}Q${r2(mx - nx)} ${r2(my - ny)} ${r2(cx)} ${r2(cy)}Z`,
    rib: `M${r2(cx)} ${r2(cy)}Q${r2(mx)} ${r2(my)} ${r2(tx)} ${r2(ty)}`,
    mx,
    my,
    tx,
    ty,
  };
}

/** Fresh and neglected angle of each frond, and its length, as (fresh°, droop°, len). */
const FRONDS: [fresh: number, droop: number, len: number][] = [
  [-176, 166, 0.9],
  [-150, 146, 1],
  [-124, 124, 0.92],
  [-100, 100, 0.8],
  [-78, 82, 0.82],
  [-54, 58, 0.94],
  [-28, 36, 1],
  [-4, 18, 0.9],
  [168, 112, 0.74],
  [12, 70, 0.7],
];

/**
 * A tall California fan palm rooted at (`x`, `y`), about 84 tall at `s` 1 and `height` 1, its
 * ringed trunk curving `lean` sideways. `wear` (0–1) droops the crown, browns and thins the
 * fronds and grows a shaggy skirt of dead thatch; fresh, the crown fans out tall and lush.
 */
export function PalmTree({
  x,
  y,
  s = 1,
  height = 1,
  lean = 0,
  wear = 0,
  soft,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  height?: number;
  lean?: number;
  wear?: number;
  soft?: boolean;
  flip?: boolean;
}) {
  const t = clamp01(wear);
  const H = 84 * height;
  const L = (lean + t * 3) * (flip ? -1 : 1);
  const crownY = -H + t * 4;
  const trunk = haze(mix(PALM_TRUNK, "#a8977f", t * 0.6), soft);
  const trunkDark = haze(mix(PALM_TRUNK_DARK, "#8a7b66", t * 0.6), soft);
  const greens = [PALM, PALM_DARK, PALM_LIGHT, PALM, PALM_DARK].map((g, i) =>
    haze(mix(g, i % 2 ? DEAD_FROND : DRY_FROND, r2(t * (0.75 + (i % 3) * 0.1))), soft),
  );
  const ribColor = haze(mix(PALM_LIGHT, "#c9bb8a", t), soft);
  const qx = L * 0.3;
  const point = (u: number) => [
    r2(2 * (1 - u) * u * qx + u * u * L),
    r2(2 * (1 - u) * u * (crownY / 2) + u * u * crownY),
  ];
  const rings = Array.from(
    { length: Math.floor(H / 5) },
    (_, k) => (k + 1) / (Math.floor(H / 5) + 1),
  );
  const keep = FRONDS.filter((_, i) => t < 0.5 || i % 4 !== 3);
  const skirt = r2(H * (0.08 + 0.16 * t));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={r2(L * 0.2)} cy="0.6" rx="9" ry="2" fill={SHADOW} />
      <path
        d={`M-2.8 0Q${r2(qx - 2.2)} ${r2(crownY / 2)} ${r2(L - 1.5)} ${r2(crownY)}L${r2(L + 1.5)} ${r2(crownY)}Q${r2(qx + 2.2)} ${r2(crownY / 2)} 2.8 0Z`}
        fill={trunk}
      />
      <path
        d={`M1.6 0Q${r2(qx + 1.6)} ${r2(crownY / 2)} ${r2(L + 0.9)} ${r2(crownY)}`}
        stroke={trunkDark}
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />
      <path
        d={rings
          .map((u) => {
            const [px, py] = point(u);
            const hw = r2(2.6 - 1.2 * u);
            return `M${r2(px! - hw)} ${py}l${r2(hw * 2)} -0.8`;
          })
          .join("")}
        stroke={trunkDark}
        strokeWidth="0.6"
        opacity="0.7"
      />
      <path
        d={`M${r2(L - 3.4)} ${r2(crownY + 1)}q-1 ${r2(skirt * 0.5)} 0.6 ${skirt}l1.4 -2 1.2 3 1.2 -3 1.4 3 1.2 -2.4 1 2c1.4 -${r2(skirt * 0.5)} 0.6 -${r2(skirt * 0.8)} -0.4 -${r2(skirt + 1)}Z`}
        fill={haze(mix("#a88d63", DEAD_FROND, t), soft)}
      />
      {keep.map(([fresh, droop, len], i) => {
        const deg = r2(fresh + (droop - fresh) * t);
        const fl = 30 * len * (1 - 0.08 * t);
        const f = frondPath(L, crownY, flip ? 180 - deg : deg, fl, 0.28 + 0.5 * t, 3.4 - 0.8 * t);
        return (
          <g key={i}>
            <path d={f.d} fill={greens[i % greens.length]} />
            <path d={f.rib} stroke={ribColor} strokeWidth="0.5" fill="none" opacity="0.7" />
            {t < 0.6 && (
              <path
                d={[0.35, 0.55, 0.75]
                  .map((u) => {
                    const px = L + (f.tx - L) * u;
                    const py = crownY + (f.ty - crownY) * u;
                    return `M${r2(px)} ${r2(py)}l${r2((f.tx - L) * 0.06)} 3.2`;
                  })
                  .join("")}
                stroke={greens[(i + 1) % greens.length]}
                strokeWidth="0.8"
                opacity={r2(0.8 - t)}
              />
            )}
          </g>
        );
      })}
      {t > 0.4 && (
        <path
          d={`M${r2(L + 2)} ${r2(crownY + 2)}q3 8 1 ${r2(14 * t)}M${r2(L - 2)} ${r2(crownY + 2)}q-4 7 -2 ${r2(12 * t)}`}
          stroke={haze(DEAD_FROND, soft)}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      )}
      <circle cx={L} cy={crownY} r="2" fill={haze(mix(PALM_DARK, DEAD_FROND, t), soft)} />
    </g>
  );
}

/** Canopy lobes of a citrus tree as (dx, dy, r), and its fruit as (dx, dy). */
const CANOPY: [number, number, number][] = [
  [-7, -12, 7.4],
  [7, -12, 7.4],
  [0, -17, 8.4],
  [-3, -8, 7],
  [4, -8, 7],
];
const FRUIT: [number, number][] = [
  [-8, -14],
  [-2, -20],
  [5, -17],
  [9, -10],
  [-5, -7],
  [2, -11],
  [-10, -9],
  [7, -5],
];

/**
 * An orange or lemon tree rooted at (`x`, `y`), a dense round canopy about 26 tall at `s` 1
 * hung with fruit. `wear` thins and yellows the leaves, bares a few twigs and drops the fruit
 * onto the dry ground below.
 */
export function CitrusTree({
  x,
  y,
  s = 1,
  fruit = "orange",
  wear = 0,
  soft,
}: {
  x: number;
  y: number;
  s?: number;
  fruit?: "orange" | "lemon";
  wear?: number;
  soft?: boolean;
}) {
  const t = clamp01(wear);
  const leaf = haze(mix(PALM, DRY_LEAF, t), soft);
  const leafDark = haze(mix(PALM_DARK, DRY_LEAF_DARK, t), soft);
  const leafLight = haze(mix(PALM_LIGHT, "#c4bb86", t), soft);
  const ripe = haze(fruit === "orange" ? CITRUS : LEMON, soft);
  const ripeDark = haze(fruit === "orange" ? CITRUS_DARK : LEMON_DARK, soft);
  const shrink = 1 - 0.28 * t;
  const hanging = Math.round(FRUIT.length * (1 - t * 0.85));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.6" rx="11" ry="2.4" fill={SHADOW} />
      <path d="M-1.4 0V-7h2.8V0z" fill={haze(TWIG, soft)} />
      {CANOPY.map(([dx, dy, r], i) =>
        t > 0.55 && i === 1 ? null : (
          <circle
            key={i}
            cx={dx}
            cy={r2(dy * (0.9 + 0.1 * shrink))}
            r={r2(r * shrink)}
            fill={i < 2 ? leafDark : leaf}
          />
        ),
      )}
      <path
        d="M-9 -15c2-3 5-4 8-3M2 -21c2-1 4 0 5 1"
        stroke={leafLight}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity={r2(0.8 - 0.5 * t)}
      />
      {t > 0.4 && (
        <path
          d="M5 -8l5 -6 2 -4M5 -12l4 -1M-2 -9l-3 -6"
          stroke={haze(TWIG, soft)}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {FRUIT.slice(0, hanging).map(([dx, dy]) => (
        <g key={`${dx}-${dy}`}>
          <circle cx={dx} cy={r2(dy * (0.9 + 0.1 * shrink))} r="1.6" fill={ripe} />
          <circle
            cx={r2(dx - 0.5)}
            cy={r2(dy * (0.9 + 0.1 * shrink) - 0.5)}
            r="0.5"
            fill="white"
            opacity="0.5"
          />
        </g>
      ))}
      {t > 0.3 &&
        [-6, 3, 8].map((fx) => (
          <ellipse key={fx} cx={fx} cy="0.2" rx="1.5" ry="1" fill={mix(ripeDark, "#8a6a40", 0.5)} />
        ))}
    </g>
  );
}

/**
 * A block of grove rows with its first tree at (`x`, `y`): `cols` × `rows` citrus trees on a
 * diagonal offset, each row stepping back up the slope by `dy`, with irrigation furrows between
 * them. `wear` dries the furrows and the trees.
 */
export function CitrusGrove({
  x,
  y,
  cols,
  rows,
  dx = 22,
  dy = 14,
  s = 0.8,
  fruit = "orange",
  wear = 0,
  soft,
  flip,
}: {
  x: number;
  y: number;
  cols: number;
  rows: number;
  dx?: number;
  dy?: number;
  s?: number;
  fruit?: "orange" | "lemon";
  wear?: number;
  soft?: boolean;
  flip?: boolean;
}) {
  const t = clamp01(wear);
  const dir = flip ? -1 : 1;
  const span = (cols - 1) * dx;
  const furrow = haze(mix("#9fb6c2", GROVE_SOIL_DARK, t), soft);
  const trees: { k: string; tx: number; ty: number }[] = [];
  for (let r = rows - 1; r >= 0; r--) {
    for (let c = 0; c < cols; c++) {
      trees.push({
        k: `${r}-${c}`,
        tx: r2(x + dir * (c * dx + (r % 2) * dx * 0.5)),
        ty: r2(y - r * dy),
      });
    }
  }
  return (
    <g>
      <path
        d={`M${r2(x - dir * 10)} ${y + 4}L${r2(x + dir * (span + dx * 0.5 + 10))} ${y + 4}L${r2(x + dir * (span + dx * 0.5 + 10))} ${r2(y - (rows - 1) * dy - 8)}L${r2(x - dir * 10)} ${r2(y - (rows - 1) * dy - 8)}Z`}
        fill={haze(mix("#b9946a", GROVE_SOIL, 0.3 + 0.6 * t), soft)}
        opacity="0.55"
      />
      {Array.from({ length: rows }, (_, r) => (
        <path
          key={r}
          d={`M${r2(x - dir * 8)} ${r2(y - r * dy + 3)}H${r2(x + dir * (span + dx * 0.5 + 8))}`}
          stroke={furrow}
          strokeWidth="1"
          strokeDasharray={t > 0.5 ? "6 5 2 8" : undefined}
          opacity="0.75"
        />
      ))}
      {trees.map(({ k, tx, ty }) => (
        <CitrusTree key={k} x={tx} y={ty} s={s} fruit={fruit} wear={t} soft={soft} />
      ))}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Mission stucco and tile
 * -------------------------------------------------------------------------------------------*/

/**
 * A mission red-tile roof seen from the street: a band from (`x1`, `y`) to (`x2`, `y`) at the
 * eave rising `h` with its ends pulled in by `inset`, ribbed by rows of barrel tiles and edged
 * with a scalloped eave. `broken` slips and drops a few tiles.
 */
export function TileRoof({
  x1,
  x2,
  y,
  h,
  inset = 0,
  broken,
  wear = 0,
  soft,
  pitch = 3.4,
}: {
  x1: number;
  x2: number;
  y: number;
  h: number;
  inset?: number;
  broken?: boolean;
  wear?: number;
  soft?: boolean;
  pitch?: number;
}) {
  const t = clamp01(wear);
  const tile = haze(fade(TILE_RED, t), soft);
  const dark = haze(fade(TILE_RED_DARK, t), soft);
  const light = haze(fade(TILE_RED_LIGHT, t), soft);
  const w = x2 - x1;
  const n = Math.max(2, Math.floor(w / pitch));
  const step = w / n;
  const top = y - h;
  const ribs = Array.from({ length: n + 1 }, (_, i) => {
    const bx = x1 + i * step;
    const tx = x1 + inset + i * ((w - 2 * inset) / n);
    return `M${r2(bx)} ${y}L${r2(tx)} ${r2(top)}`;
  }).join("");
  const scallops = Array.from({ length: n }, (_, i) => {
    const bx = x1 + i * step;
    return `M${r2(bx)} ${y}a${r2(step / 2)} ${r2(step * 0.42)} 0 0 0 ${r2(step)} 0`;
  }).join("");
  return (
    <g>
      <path
        d={`M${x1} ${y}L${r2(x1 + inset)} ${r2(top)}H${r2(x2 - inset)}L${x2} ${y}Z`}
        fill={tile}
      />
      <path d={ribs} stroke={dark} strokeWidth={r2(Math.min(1, step * 0.3))} opacity="0.55" />
      {h > 6 &&
        Array.from({ length: Math.floor(h / 4) }, (_, k) => {
          const yy = r2(top + (k + 1) * (h / (Math.floor(h / 4) + 1)));
          const f = (yy - top) / h;
          return (
            <path
              key={k}
              d={`M${r2(x1 + inset * (1 - f))} ${yy}H${r2(x2 - inset * (1 - f))}`}
              stroke={dark}
              strokeWidth="0.5"
              opacity="0.4"
            />
          );
        })}
      <path
        d={`M${r2(x1 + inset)} ${r2(top + 0.6)}H${r2(x2 - inset)}`}
        stroke={light}
        strokeWidth="1"
      />
      <path d={scallops} fill={dark} />
      {broken && (
        <g>
          <path
            d={`M${r2(x1 + w * 0.22)} ${r2(top + h * 0.3)}h${r2(step * 2.4)}l-1 ${r2(h * 0.34)}h-${r2(step * 2.2)}zM${r2(x1 + w * 0.66)} ${r2(top + h * 0.5)}h${r2(step * 1.6)}l-0.6 ${r2(h * 0.4)}h-${r2(step * 1.6)}z`}
            fill={HOLE}
            opacity="0.7"
          />
          <path
            d={`M${r2(x1 + w * 0.44)} ${y + 1}l${r2(step)} 3`}
            stroke={tile}
            strokeWidth={r2(step * 0.9)}
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
}

/** Soft stucco cracks: a few branching hairlines around (`x`, `y`) scaled by `s`. */
export function StuccoCracks({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 0l3 5-2 4 3 6M3 5l4 1M1 9l-3 3"
      stroke={HOLE}
      strokeWidth="0.7"
      fill="none"
      opacity="0.55"
    />
  );
}

/** A sign word with one sun-bleached letter (`ghost`) left as a pale ghost inside one `<text>`. */
function GhostWord({ text, ghost }: { text: string; ghost: number }) {
  return (
    <>
      {text.slice(0, ghost)}
      <tspan fillOpacity="0.18">{text[ghost]}</tspan>
      {text.slice(ghost + 1)}
    </>
  );
}

/**
 * A softer background storefront: a stucco shop front `w` wide and `h` tall with ground center
 * (`x`, `y`), topped by a curving mission parapet, a flat coping or a short tile pent roof, two
 * display windows around a recessed door under a striped awning, and a painted name board.
 * `wear` cracks and fades the stucco, boards the windows, tears the awning and tilts the sign.
 */
export function MissionShop({
  x,
  y,
  w,
  h,
  wear = 0,
  soft = true,
  label,
  wall = MISSION_STUCCO,
  awning = CITRUS,
  top = "mission",
  flip,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  wear?: number;
  soft?: boolean;
  label?: string;
  wall?: string;
  awning?: string;
  top?: "mission" | "flat" | "tile";
  flip?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.35;
  const stucco = haze(fade(wall, t), soft);
  const shade = haze(fade(MISSION_STUCCO_SHADE, t), soft);
  const deep = haze(fade(MISSION_STUCCO_DEEP, t), soft);
  const stripe = haze(fade(awning, t), soft);
  const trim = haze(fade(TILE_RED_DARK, t), soft);
  const glass = haze(worn ? GLASS_DIM : GLASS, soft);
  const x0 = x - w / 2;
  const yTop = y - h;
  const winW = r2(w * 0.3);
  const winH = r2(h * 0.38);
  const winY = r2(y - winH - 3);
  const doorW = r2(w * 0.16);
  const awY = r2(winY - 4);
  return (
    <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <ellipse cx={x} cy={y + 0.6} rx={r2(w * 0.56)} ry="2.4" fill={SHADOW} />
      {top === "mission" && <path d={missionParapet(x, yTop, w, h * 0.42)} fill={stucco} />}
      {top === "mission" && (
        <path
          d={missionParapet(x, yTop, w, h * 0.42)}
          stroke={shade}
          strokeWidth="1.2"
          fill="none"
        />
      )}
      <rect x={x0} y={yTop} width={w} height={h} fill={stucco} />
      <rect x={x0} y={yTop} width="3" height={h} fill={shade} opacity="0.8" />
      {top === "flat" && (
        <rect x={x0 - 1.4} y={yTop - 2.4} width={w + 2.8} height="3.2" fill={shade} />
      )}
      {top === "tile" && (
        <TileRoof
          x1={x0 - 2}
          x2={x0 + w + 2}
          y={yTop + 4}
          h={6}
          inset={1}
          wear={t}
          soft={soft}
          broken={worn}
        />
      )}
      {label && (
        <g transform={worn ? `rotate(-5 ${r2(x0 + w * 0.2)} ${r2(yTop + h * 0.18)})` : undefined}>
          <rect
            x={r2(x0 + w * 0.12)}
            y={r2(yTop + h * 0.1)}
            width={r2(w * 0.76)}
            height={r2(h * 0.16)}
            rx="1"
            fill={haze(worn ? "#d9cdb8" : CREAM_LIGHT, soft)}
            stroke={trim}
            strokeWidth="0.6"
          />
          <text
            x={x}
            y={r2(yTop + h * 0.1 + h * 0.16 * 0.74)}
            textAnchor="middle"
            fontSize={r2(Math.min(h * 0.12, (w * 0.7) / (label.length * 0.62)))}
            fontWeight="800"
            letterSpacing="0.3"
            fill={trim}
            fontFamily={SANS_STACK}
            transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}
          >
            {worn ? <GhostWord text={label} ghost={Math.min(1, label.length - 1)} /> : label}
          </text>
        </g>
      )}
      {[x0 + w * 0.08, x0 + w * 0.62].map((wx) => (
        <g key={wx}>
          <rect x={r2(wx)} y={winY} width={winW} height={winH} fill={glass} />
          <path
            d={`M${r2(wx + winW / 2)} ${winY}v${winH}`}
            stroke={deep}
            strokeWidth="0.6"
            opacity="0.8"
          />
          <rect
            x={r2(wx - 0.6)}
            y={r2(winY + winH)}
            width={r2(winW + 1.2)}
            height="1.4"
            fill={deep}
          />
        </g>
      ))}
      <rect
        x={r2(x - doorW / 2)}
        y={r2(y - h * 0.5)}
        width={doorW}
        height={r2(h * 0.5)}
        fill={trim}
      />
      <rect
        x={r2(x - doorW / 2 + 1)}
        y={r2(y - h * 0.5 + 1.4)}
        width={r2(doorW - 2)}
        height={r2(h * 0.18)}
        fill={glass}
        opacity="0.9"
      />
      <path
        d={`M${r2(x0 + w * 0.04)} ${awY}h${r2(w * 0.92)}l-2 5h-${r2(w * 0.92 - 4)}z`}
        fill={stripe}
      />
      <path
        d={Array.from({ length: Math.floor(w / 5) }, (_, i) => {
          const sx = r2(x0 + w * 0.06 + i * 5);
          return `M${sx} ${awY}l-0.4 5`;
        }).join("")}
        stroke={haze(CREAM_LIGHT, soft)}
        strokeWidth="1.6"
        opacity={worn ? 0.4 : 0.85}
      />
      {worn && (
        <g>
          {[x0 + w * 0.08, x0 + w * 0.62].map((wx, i) => (
            <g key={wx}>
              <rect
                x={r2(wx - 1)}
                y={r2(winY + winH * (i ? 0.2 : 0.3))}
                width={r2(winW + 2)}
                height="2.4"
                fill="#b5a892"
                transform={`rotate(${i ? 8 : -10} ${r2(wx + winW / 2)} ${r2(winY + winH / 2)})`}
              />
              <rect
                x={r2(wx - 1)}
                y={r2(winY + winH * 0.66)}
                width={r2(winW + 2)}
                height="2.4"
                fill="#a99c86"
                transform={`rotate(${i ? -7 : 9} ${r2(wx + winW / 2)} ${r2(winY + winH / 2)})`}
              />
            </g>
          ))}
          <path
            d={`M${r2(x0 + w * 0.7)} ${r2(awY + 5)}l2 6M${r2(x0 + w * 0.82)} ${r2(awY + 4)}l1 8`}
            stroke={stripe}
            strokeWidth="1.6"
          />
          <StuccoCracks x={r2(x0 + w * 0.82)} y={r2(yTop + h * 0.3)} s={0.7} />
          <StuccoCracks x={r2(x0 + w * 0.2)} y={r2(yTop + 2)} s={0.6} />
          <path
            d={`M${r2(x0 + w * 0.4)} ${r2(yTop + h * 0.32)}h${r2(w * 0.12)}v${r2(h * 0.08)}h-${r2(w * 0.12)}z`}
            fill={deep}
            opacity="0.8"
          />
        </g>
      )}
    </g>
  );
}

/**
 * A softer background Spanish bungalow `w` wide with ground center (`x`, `y`): a low stucco
 * cottage under a red-tile gable, an arched picture window, a plank door and a chimney. `wear`
 * fades it, boards the window and drops tiles.
 */
export function StuccoBungalow({
  x,
  y,
  w,
  h,
  wear = 0,
  soft = true,
  wall = MISSION_STUCCO,
  door = PALM_DARK,
  flip,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  wear?: number;
  soft?: boolean;
  wall?: string;
  door?: string;
  flip?: boolean;
}) {
  const t = clamp01(wear);
  const worn = t > 0.35;
  const stucco = haze(fade(wall, t), soft);
  const shade = haze(fade(MISSION_STUCCO_SHADE, t), soft);
  const glass = haze(worn ? GLASS_DIM : GLASS, soft);
  const x0 = x - w / 2;
  const eave = y - h;
  const ww = r2(w * 0.34);
  const wx = r2(x0 + w * 0.14);
  const wh = r2(h * 0.5);
  return (
    <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <ellipse cx={x} cy={y + 0.6} rx={r2(w * 0.58)} ry="2.4" fill={SHADOW} />
      <rect
        x={r2(x0 + w * 0.72)}
        y={r2(eave - h * 0.62)}
        width={r2(w * 0.09)}
        height={r2(h * 0.7)}
        fill={shade}
      />
      <rect x={x0} y={eave} width={w} height={h} fill={stucco} />
      <rect x={x0} y={eave} width="2.4" height={h} fill={shade} />
      <TileRoof
        x1={r2(x0 - 3)}
        x2={r2(x0 + w + 3)}
        y={eave + 1}
        h={r2(h * 0.5)}
        inset={r2(w * 0.3)}
        wear={t}
        soft={soft}
        broken={worn}
      />
      <path
        d={`M${wx} ${r2(y - 4)}V${r2(y - 4 - wh + ww / 2)}a${r2(ww / 2)} ${r2(ww / 2)} 0 0 1 ${ww} 0V${r2(y - 4)}Z`}
        fill={glass}
      />
      <path
        d={`M${r2(wx + ww / 2)} ${r2(y - 4)}V${r2(y - 4 - wh)}M${wx} ${r2(y - 4 - wh * 0.45)}h${ww}`}
        stroke={shade}
        strokeWidth="0.6"
      />
      <rect x={r2(wx - 1)} y={r2(y - 4)} width={r2(ww + 2)} height="1.4" fill={shade} />
      <path
        d={`M${r2(x0 + w * 0.62)} ${y}V${r2(y - h * 0.62)}a${r2(w * 0.08)} ${r2(w * 0.08)} 0 0 1 ${r2(w * 0.16)} 0V${y}Z`}
        fill={haze(fade(door, t), soft)}
      />
      {worn && (
        <g>
          <path
            d={`M${r2(wx - 1)} ${r2(y - 4 - wh * 0.7)}l${r2(ww + 2)} ${r2(wh * 0.3)}M${r2(wx - 1)} ${r2(y - 6)}l${r2(ww + 2)} -${r2(wh * 0.34)}`}
            stroke="#a99c86"
            strokeWidth="2.2"
          />
          <StuccoCracks x={r2(x0 + w * 0.56)} y={r2(eave + 2)} s={0.6} />
        </g>
      )}
    </g>
  );
}

/**
 * Harmony's landmark: the mission-style Santa Fe depot by the tracks, a long stucco station with
 * an arched arcade under a red-tile roof, a curving mission gable over the HARMONY board, and a
 * tall bell tower with an arched belfry, a station clock and a tiled cap. Ground center
 * (`x`, `y`), about 150 wide and 112 tall at `s` 1, the tower on the `tower` side. `wear` cracks
 * and fades it, boards the arches, drops tiles and ghosts a letter; `lit` warms the arcade
 * lamps, the waiting-room windows and the clock face.
 */
export function DepotTower({
  x,
  y,
  s = 1,
  wear = 0,
  lit,
  glow,
  tower = 1,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  lit?: boolean;
  glow?: string;
  tower?: 1 | -1;
}) {
  const t = clamp01(wear);
  const worn = t > 0.35;
  const stucco = fade(MISSION_STUCCO, t);
  const shade = fade(MISSION_STUCCO_SHADE, t);
  const deep = fade(MISSION_STUCCO_DEEP, t);
  const red = fade(TILE_RED, t);
  const redDark = fade(TILE_RED_DARK, t);
  const tx = tower * 52;
  const ARCH = [-56, -36, -16, 4, 24];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="1" rx="80" ry="5" fill={SHADOW} />
      <rect x="-74" y="-40" width="148" height="40" fill={stucco} />
      <rect x="-74" y="-40" width="148" height="4" fill={shade} />
      <rect x="-74" y="-4" width="148" height="4" fill={deep} />
      <TileRoof x1={-80} x2={80} y={-38} h={14} inset={20} wear={t} broken={worn} />
      <path d={missionParapet(-14, -50, 50, 26)} fill={stucco} />
      <path d={missionParapet(-14, -50, 50, 26)} stroke={shade} strokeWidth="1.2" fill="none" />
      <circle cx="-14" cy="-66" r="3.4" fill={shade} />
      <circle cx="-14" cy="-66" r="2" fill={lit ? GLOW_SOFT : fade("#7d786e", 0)} opacity="0.9" />
      <rect
        x="-36"
        y="-60"
        width="44"
        height="9"
        rx="1"
        fill={fade(CREAM_LIGHT, t)}
        stroke={redDark}
        strokeWidth="0.6"
      />
      <text
        x="-14"
        y="-53.4"
        textAnchor="middle"
        fontSize="6.6"
        fontWeight="800"
        letterSpacing="1"
        fill={redDark}
        fontFamily={SERIF_STACK}
      >
        {worn ? <GhostWord text="HARMONY" ghost={3} /> : "HARMONY"}
      </text>

      {ARCH.map((ax, i) => (
        <g key={ax}>
          <path
            d={`M${ax} -2V-22a8 8 0 0 1 16 0V-2Z`}
            fill={lit && i % 2 === 1 ? "#f4dca8" : worn ? "#6f6255" : "#86705a"}
          />
          <path d={`M${ax} -22a8 8 0 0 1 16 0`} stroke={shade} strokeWidth="1.2" fill="none" />
          {worn && i % 2 === 0 && (
            <path d={`M${ax - 1} -18l18 6M${ax - 1} -8l18 -5`} stroke="#a99c86" strokeWidth="2.4" />
          )}
          {lit && (
            <g>
              {glow && <circle cx={ax + 8} cy="-26" r="10" fill={`url(#${glow})`} />}
              <circle cx={ax + 8} cy="-26.6" r="1.4" fill={GLOW_SOFT} />
            </g>
          )}
        </g>
      ))}

      <g transform={`translate(${tx} 0)`}>
        <rect x="-11" y="-104" width="22" height="104" fill={stucco} />
        <rect x="-11" y="-104" width="3" height="104" fill={shade} />
        <rect x="-13" y="-58" width="26" height="3" fill={shade} />
        <rect x="-13" y="-86" width="26" height="3" fill={shade} />
        <path d="M-6 -60V-70a6 6 0 0 1 12 0V-60Z" fill={lit ? "#f4dca8" : "#7a6656"} />
        <circle
          cx="0"
          cy="-48"
          r="5.4"
          fill={lit ? GLOW_SOFT : fade(CREAM_LIGHT, t)}
          stroke={redDark}
          strokeWidth="0.8"
        />
        <path
          d={worn ? "M0 -48l-2.6 2.4M0 -48v-3.4" : "M0 -48v-4M0 -48l2.6 1.4"}
          stroke={BROWN}
          strokeWidth="0.7"
          strokeLinecap="round"
        />
        <path d="M-7 -86V-96a7 7 0 0 1 14 0V-86Z" fill="#5e4e42" />
        {!worn || t < 0.8 ? (
          <path d="M-2.6 -93h5.2l1 4.4h-7.2z" fill={worn ? "#9a8a6c" : GOLD} />
        ) : null}
        <path d="M-7 -96a7 7 0 0 1 14 0" stroke={shade} strokeWidth="1" fill="none" />
        <TileRoof x1={-15} x2={15} y={-103} h={14} inset={13} wear={t} broken={worn} pitch={2.4} />
        <circle cx="0" cy="-119" r="2" fill={red} />
        <path d="M0 -121v-7" stroke={IRON} strokeWidth="0.8" />
        <path
          d={worn ? "M0 -126l3.4 1.6-0.6 1.4z" : "M0 -127.4h5l-1.4 1.4 1.4 1.4h-5z"}
          fill={IRON}
        />
        {worn && <StuccoCracks x={-4} y={-78} s={0.8} />}
      </g>
      {worn && (
        <g>
          <StuccoCracks x={-62} y={-36} s={0.9} />
          <StuccoCracks x={30} y={-34} s={0.8} />
          <path d="M-44 -34h10v6h-10zM10 -32h8v5h-8z" fill={deep} opacity="0.8" />
        </g>
      )}
      <rect x="-80" y="-1" width="160" height="2.4" fill={redDark} opacity="0.5" />
      {lit && glow && <circle cx={tx} cy="-48" r="12" fill={`url(#${glow})`} />}
      <path d="M-74 0H74" stroke={red} strokeWidth="0.6" opacity="0.4" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Period cars
 * -------------------------------------------------------------------------------------------*/

const SEDAN_BODY =
  "M-34 -5.6Q-35.4 -13.6 -27 -14.6L-17 -15.6Q-12.6 -24.6 -2.6 -25.4H9.4Q17.6 -24.8 21.6 -15.8L29.6 -14.8Q36 -13.8 35 -5.6Z";
const SEDAN_GLASS = "M-13.6 -16Q-10.4 -23 -2.6 -23.6H9Q15.6 -23 18.4 -16Z";

function Wheel({ cx, flat }: { cx: number; flat?: boolean }) {
  return (
    <g>
      <ellipse cx={cx} cy={flat ? -3.8 : -4.8} rx="5.4" ry={flat ? 4.2 : 5} fill={TIRE} />
      <circle cx={cx} cy={flat ? -3.8 : -4.8} r="3.2" fill={flat ? GRAY_LIGHT : "#f4f1ea"} />
      <circle cx={cx} cy={flat ? -3.8 : -4.8} r="1.8" fill={flat ? GRAY : CHROME} />
    </g>
  );
}

/**
 * A rounded early-1950s four-door sedan, two-tone, ground point (`x`, `y`), facing right, about
 * 70 long at `scale` 1. `wear` fades it to a dusty, flat-tired hulk.
 */
export function PeriodSedan({
  x,
  y,
  scale = 1,
  flip,
  body = HARMONY_SKY,
  top = CREAM_LIGHT,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  body?: string;
  top?: string;
  wear?: number;
}) {
  const t = clamp01(wear);
  const paint = fade(body, t);
  const roof = fade(top, t);
  const worn = t > 0.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0.4" rx="36" ry="2.8" fill={SHADOW} />
      <path d={SEDAN_BODY} fill={paint} />
      <path d="M-17 -15.6Q-12.6 -24.6 -2.6 -25.4H9.4Q17.6 -24.8 21.6 -15.8Z" fill={roof} />
      <path d={SEDAN_GLASS} fill={worn ? GLASS_DIM : "#bcd3dc"} />
      <path d="M3.4 -23.6V-16" stroke={roof} strokeWidth="1.4" />
      <path d="M-33 -10.4H34" stroke={worn ? GRAY : CHROME} strokeWidth="0.9" />
      <path d="M-2 -15.4V-6M-24 -14V-7" stroke={mix(paint, "#000", 0.25)} strokeWidth="0.6" />
      <rect x="-36" y="-7.4" width="5" height="2.8" rx="1.2" fill={worn ? GRAY : CHROME} />
      <rect x="31.4" y="-7.4" width="5" height="2.8" rx="1.2" fill={worn ? GRAY : CHROME} />
      <circle cx="33" cy="-11.6" r="1.6" fill={worn ? GRAY_LIGHT : "#fff6d8"} />
      <rect x="-34.6" y="-12.6" width="1.6" height="2.6" rx="0.6" fill={worn ? GRAY : "#c9503f"} />
      <Wheel cx={-21} flat={worn} />
      <Wheel cx={21} />
      {worn && (
        <path
          d="M-28 -10h6M8 -20l4 2M-8 -9l3 2"
          stroke="#a89880"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.6"
        />
      )}
    </g>
  );
}

/**
 * A 1950s black-and-white patrol cruiser: black fenders, hood and trunk, white doors and roof,
 * POLICE on the door, a red gumball light on the roof and a chrome siren on the fender. Ground
 * point (`x`, `y`), facing right, about 70 long at `scale` 1; `lit` turns the roof light on.
 */
export function PatrolCruiser({
  x,
  y,
  scale = 1,
  flip,
  lit,
  glow,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  lit?: boolean;
  glow?: string;
}) {
  const BLACK = "#1f2327";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0.4" rx="36" ry="2.8" fill={SHADOW} />
      {lit && glow && <circle cx="3" cy="-30" r="16" fill={`url(#${glow})`} />}
      <path d={SEDAN_BODY} fill={BLACK} />
      <path d="M-17 -15.6Q-12.6 -24.6 -2.6 -25.4H9.4Q17.6 -24.8 21.6 -15.8Z" fill="#f6f4ef" />
      <path d="M-15.4 -15.6H20V-6.4H-15.4Z" fill="#f6f4ef" />
      <path d={SEDAN_GLASS} fill="#bcd3dc" />
      <path d="M3.4 -23.6V-16" stroke="#f6f4ef" strokeWidth="1.4" />
      <path d="M2.6 -15.4V-6.6" stroke="#9a9a96" strokeWidth="0.6" />
      <path d="M-33 -10.4H-15.6M20.2 -10.4H34" stroke={CHROME} strokeWidth="0.9" />
      <text
        x="-6.4"
        y="-8.6"
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="800"
        letterSpacing="0.2"
        fill={BLACK}
        fontFamily={SANS_STACK}
        transform={flip ? "translate(-12.8 0) scale(-1 1)" : undefined}
      >
        POLICE
      </text>
      <path d="M8.4 -14.6l2.4 1.2-2.4 1.2-2.4-1.2z" fill={GOLD} />
      <rect x="-36" y="-7.4" width="5" height="2.8" rx="1.2" fill={CHROME} />
      <rect x="31.4" y="-7.4" width="5" height="2.8" rx="1.2" fill={CHROME} />
      <circle cx="33" cy="-11.6" r="1.6" fill="#fff6d8" />
      <path d="M26 -15.2h4.4l0.8 -2.6h-4.6z" fill={CHROME} />
      <circle cx="31" cy="-16.6" r="1.4" fill={CHROME} />
      <rect x="1.2" y="-27.6" width="3.6" height="2.2" rx="0.6" fill={CHROME} />
      <path d="M0.8 -27.4a2.2 2.6 0 0 1 4.4 0z" fill={lit ? SIGNAL_RED : "#8a3a30"} />
      {lit && <circle cx="3" cy="-28.4" r="1" fill="#ffd4cc" />}
      <path d="M-10.6 -16.2l-2.4 -1.6h-2" stroke={CHROME} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M-36 -10l1 -2" stroke={BLACK} strokeWidth="0.8" />
      <Wheel cx={-21} />
      <Wheel cx={21} />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Street furniture
 * -------------------------------------------------------------------------------------------*/

/**
 * A cast-iron civic streetlight on a fluted post with twin acorn globes on a scrolled crossarm,
 * ground point (`x`, `y`), about 46 tall at `s` 1. `worn` breaks a globe and leans the post.
 */
export function CivicStreetlight({
  x,
  y,
  s = 1,
  lit,
  glow,
  lean = 0,
  worn,
}: {
  x: number;
  y: number;
  s?: number;
  lit?: boolean;
  glow?: string;
  lean?: number;
  worn?: boolean;
}) {
  const metal = worn ? "#7a776f" : "#2f3a36";
  const globe = lit ? GLOW_SOFT : worn ? "#c9c4b8" : "#ece6d8";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${lean ? ` rotate(${lean})` : ""}`}>
      <ellipse cx="0" cy="0.4" rx="4" ry="1.2" fill={SHADOW} />
      {lit && glow && (
        <>
          <circle cx="-7" cy="-40" r="12" fill={`url(#${glow})`} />
          <circle cx="7" cy="-40" r="12" fill={`url(#${glow})`} />
        </>
      )}
      <path d="M-3 0h6l-1 -6h-4z" fill={metal} />
      <path d="M-1.2 -6V-40h2.4V-6z" fill={metal} />
      <path d="M-0.4 -8V-38" stroke="white" strokeWidth="0.4" opacity="0.3" />
      <path
        d="M0 -38c-3 0-6-1-7 1M0 -38c3 0 6-1 7 1"
        stroke={metal}
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M-2 -36q2 3 4 0" stroke={metal} strokeWidth="0.8" fill="none" />
      {[-7, 7].map((gx) =>
        worn && gx === 7 ? (
          <path key={gx} d={`M${gx - 2} -37.6h4l-0.6 -2.4h-2.8z`} fill={metal} />
        ) : (
          <g key={gx}>
            <rect x={gx - 1.6} y="-37.6" width="3.2" height="1.4" fill={metal} />
            <path
              d={`M${gx} -46.6c-3 0-3.6 3.6-3.2 5.4 0.4 1.6 1.6 3.4 3.2 3.4s2.8-1.8 3.2-3.4c0.4-1.8-0.2-5.4-3.2-5.4z`}
              fill={globe}
            />
            <path d={`M${gx - 1.4} -47.4h2.8l-0.6 -1.6h-1.6z`} fill={metal} />
          </g>
        ),
      )}
      <path d="M0 -40v-4" stroke={metal} strokeWidth="1" />
      <circle cx="0" cy="-45" r="1.2" fill={metal} />
    </g>
  );
}

/**
 * A 1950s railroad crossing signal on its post, ground point (`x`, `y`), about 40 tall at `s` 1:
 * a white crossbuck over twin red flasher lamps under hoods and a round alarm bell. `lit` fires
 * one flasher; `worn` dulls and leans it with a cracked board.
 */
export function RailroadCrossing({
  x,
  y,
  s = 1,
  lit,
  glow,
  worn,
}: {
  x: number;
  y: number;
  s?: number;
  lit?: boolean;
  glow?: string;
  worn?: boolean;
}) {
  const board = worn ? GRAY_LIGHT : "#f6f4ef";
  const edge = worn ? GRAY : "#2a2a2a";
  const metal = worn ? "#7d786e" : "#3a3d40";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${worn ? " rotate(6)" : ""}`}>
      <ellipse cx="0" cy="0.4" rx="5" ry="1.4" fill={SHADOW} />
      <rect x="-1" y="-40" width="2" height="40" fill={worn ? GRAY : "#f0eee8"} />
      <path
        d="M-1 -10h2M-1 -14h2M-1 -6h2"
        stroke="#2a2a2a"
        strokeWidth="1.4"
        opacity={worn ? 0.3 : 0.8}
      />
      {[-38, 38].map((a) => (
        <g key={a} transform={`rotate(${a} 0 -34)`}>
          <rect
            x="-13"
            y="-36.2"
            width="26"
            height="4.4"
            fill={board}
            stroke={edge}
            strokeWidth="0.6"
          />
        </g>
      ))}
      {worn && <path d="M4 -38l3 3" stroke={HOLE} strokeWidth="0.6" />}
      <path d="M-9 -22H9" stroke={metal} strokeWidth="1.2" />
      {[-7, 7].map((lx, i) => {
        const on = lit && i === 0;
        return (
          <g key={lx}>
            {on && glow && <circle cx={lx} cy="-22" r="10" fill={`url(#${glow})`} />}
            {on && <circle cx={lx} cy="-22" r="5" fill={SIGNAL_RED} opacity="0.35" />}
            <circle cx={lx} cy="-22" r="3.2" fill="#202224" />
            <circle cx={lx} cy="-22" r="2.2" fill={on ? "#ff6a50" : worn ? "#7a5048" : "#9a3a30"} />
            <path
              d={`M${lx - 3.6} -24.6a3.6 3.6 0 0 1 7.2 0`}
              stroke="#202224"
              strokeWidth="1.2"
              fill="none"
            />
          </g>
        );
      })}
      <circle cx="0" cy="-41.6" r="2.6" fill={worn ? "#8a7f6c" : GOLD} />
    </g>
  );
}

/**
 * The courthouse square's tiled fountain: an octagonal basin banded in Spanish tile with a
 * pedestal bowl, ground center (`x`, `y`), about 40 wide at `s` 1. `wear` dries it out to a
 * cracked, leaf-littered basin; fresh, water arcs from the bowl into a sky-blue pool.
 */
export function TiledFountain({
  x,
  y,
  s = 1,
  wear = 0,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
}) {
  const t = clamp01(wear);
  const dry = t > 0.45;
  const stucco = fade(MISSION_STUCCO, t);
  const shade = fade(MISSION_STUCCO_SHADE, t);
  const tileBand = fade("#3f7aa8", t);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="1" rx="23" ry="4" fill={SHADOW} />
      <path d="M-20 0V-7L-14 -11H14L20 -7V0Z" fill={stucco} />
      <path d="M-20 -4.4H20" stroke={tileBand} strokeWidth="2.2" strokeDasharray="2.4 1.2" />
      <path d="M-20 -7L-14 -11H14L20 -7Z" fill={dry ? "#bfb29c" : "#7cb6d4"} />
      {!dry && <path d="M-12 -9h8M4 -8.4h7" stroke="white" strokeWidth="0.6" opacity="0.7" />}
      <path d="M-2 -9V-20h4V-9Z" fill={shade} />
      <path d="M-8 -20h16l-3 3h-10z" fill={stucco} />
      <path d="M-8 -20h16" stroke={tileBand} strokeWidth="1" />
      <circle cx="0" cy="-23" r="2" fill={shade} />
      {dry ? (
        <g>
          <path d="M-14 -8l4 2 3-2M6 -9l3 2 4-1" stroke={HOLE} strokeWidth="0.6" fill="none" />
          <path d="M-6 -8.6l1.4-0.6 0.6 1zM9 -7.6l1-1 1 0.8z" fill="#9a7f52" />
          <StuccoCracks x={10} y={-6} s={0.5} />
        </g>
      ) : (
        <path
          d="M0 -25q-6-4-10 6M0 -25q6-4 10 6M0 -25v-5"
          stroke="#cfe8f4"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
      )}
    </g>
  );
}

/** A flagpole on a stepped base, ground point (`x`, `y`), `h` tall; `worn` leaves it bare. */
export function Flagpole({
  x,
  y,
  h = 60,
  s = 1,
  worn,
}: {
  x: number;
  y: number;
  h?: number;
  s?: number;
  worn?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="5" ry="1.4" fill={SHADOW} />
      <path d="M-4 0v-2h8v2zM-2.6 -2v-2h5.2v2z" fill={MISSION_STUCCO_SHADE} />
      <path d={`M-0.7 -4V-${h}h1.4V-4z`} fill={worn ? GRAY : CHROME} />
      <circle cx="0" cy={-h - 1} r="1.4" fill={worn ? GRAY : GOLD} />
      {worn ? (
        <path
          d={`M0.8 -${h - 2}q2 ${r2(h * 0.3)} 0 ${r2(h * 0.6)}`}
          stroke={GRAY_LIGHT}
          strokeWidth="0.4"
          fill="none"
        />
      ) : (
        <g>
          <path d={`M0.8 -${h - 1}h17v10.4h-17z`} fill="#f6f4ef" />
          {[0, 1, 2, 3, 4, 5].map((k) =>
            k % 2 === 0 ? (
              <rect
                key={k}
                x="0.8"
                y={r2(-h + 1 + k * 1.6)}
                width="17"
                height="1.6"
                fill="#b8372e"
              />
            ) : null,
          )}
          <rect x="0.8" y={-h + 1} width="7" height="5.6" fill={POLICE_BLUE} />
        </g>
      )}
    </g>
  );
}

/**
 * The map's name pill, centered on `x` with its top at `y`, turning palm green once the building
 * is done. Sized from the label so the text is never squeezed.
 */
export function HarmonyPill({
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
        fill={done ? PALM_DARK : CREAM_LIGHT}
        stroke={done ? "#365a35" : CREAM_SHADE}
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

/** A dry clump of desert weeds for neglected lots, ground point (`x`, `y`). */
export function DryWeeds({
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
    <path
      transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}
      d="M0 0q-3-6-7-8M0 0q-1-7 1-11M0 0q2-5 6-7M0 0q4-3 8-3M0 0q-4-2-9-1"
      stroke="#a8956c"
      strokeWidth="1"
      strokeLinecap="round"
      fill="none"
    />
  );
}

/** A small round lawn shrub or oleander, ground point (`x`, `y`); `dry` browns it. */
export function Oleander({
  x,
  y,
  s = 1,
  dry,
  bloom,
}: {
  x: number;
  y: number;
  s?: number;
  dry?: boolean;
  bloom?: boolean;
}) {
  const leaf = dry ? DRY_LEAF : PALM;
  const leafDark = dry ? DRY_LEAF_DARK : PALM_DARK;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="8" ry="1.8" fill={SHADOW} />
      <circle cx="-4" cy="-4" r="4.4" fill={leafDark} />
      <circle cx="4" cy="-4" r="4.4" fill={leafDark} />
      <circle cx="0" cy="-7" r="5" fill={leaf} />
      {bloom &&
        [
          [-4, -7],
          [2, -10],
          [5, -5],
          [-1, -4],
        ].map(([bx, by]) => <circle key={`${bx}-${by}`} cx={bx} cy={by} r="1.1" fill="#f2a0b0" />)}
    </g>
  );
}
