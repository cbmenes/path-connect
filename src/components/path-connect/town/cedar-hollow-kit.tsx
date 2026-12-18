import {
  CEDAR,
  CEDAR_DARK,
  CEDAR_LIGHT,
  EVERGREEN,
  EVERGREEN_DARK,
  EVERGREEN_LIGHT,
  MILLSTONE,
  MILLSTONE_DARK,
  MILLSTONE_LIGHT,
} from "./cedar-hollow";
import { GlowSpot, Pendant } from "./parts";
import {
  BRICK,
  BRICK_DARK,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GOLD_DARK,
  GRAY,
  GRAY_LIGHT,
  mix,
  SAGE,
  SAGE_DARK,
  SAGE_LIGHT,
  SHADOW,
  WOOD_DARK,
} from "./palette";

const WITHER = "#9a915f";
const WITHER_DARK = "#857a4e";

/**
 * Shared Cedar Hollow pieces: cedar shingles, Ozark fieldstone, the hill cedars and oaks, the
 * mill's water wheel, and the neglect details (scrub, vines, torn roofing, broken panes) the
 * run-down town wears. Every piece is placed in the caller's coordinates.
 */

/** Staggered cedar-shingle courses over a solid fill; every course has its own butt line. */
export function CedarShingles({
  x,
  y,
  w,
  h,
  color = CEDAR_DARK,
  course = 6,
  opacity = 0.5,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color?: string;
  course?: number;
  opacity?: number;
}) {
  let d = "";
  let row = 0;
  for (let cy = y + course; cy <= y + h + 0.01; cy += course, row++) {
    d += `M${x} ${cy}h${w}`;
    for (let i = 0, bx = x + (row % 2 ? 2.4 : 4.6); bx < x + w; i++) {
      d += `M${bx} ${cy - course}v${course}`;
      bx += 4.2 + ((i * 7 + row * 3) % 4) * 0.9;
    }
  }
  return <path d={d} stroke={color} strokeWidth="0.8" opacity={opacity} fill="none" />;
}

/**
 * Ozark fieldstone: rounded, irregular stones in rough courses with mortar showing between. The
 * pattern is fixed by the rectangle, so the worn and fresh copies line up exactly.
 */
export function Fieldstone({
  x,
  y,
  w,
  h,
  stone = MILLSTONE_LIGHT,
  mortar = MILLSTONE,
  shade = MILLSTONE_DARK,
  course = 7,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  stone?: string;
  mortar?: string;
  shade?: string;
  course?: number;
}) {
  const stones: { x: number; y: number; w: number; h: number }[] = [];
  let row = 0;
  for (let sy = y; sy < y + h - 1; sy += course, row++) {
    const rh = Math.min(course, y + h - sy);
    let sx = x + (row % 2 ? -3 : 0);
    let i = 0;
    while (sx < x + w) {
      const sw = 7 + ((i * 5 + row * 3) % 5) * 1.6;
      const left = Math.max(x, sx);
      const right = Math.min(x + w, sx + sw);
      if (right - left > 1.4)
        stones.push({ x: left + 0.5, y: sy + 0.5, w: right - left - 1, h: rh - 1 });
      sx += sw;
      i++;
    }
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={mortar} />
      {stones.map((s) => (
        <g key={`${s.x}-${s.y}`}>
          <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={Math.min(2.4, s.h / 2)} fill={stone} />
          <rect
            x={s.x}
            y={s.y + s.h * 0.62}
            width={s.w}
            height={s.h * 0.38}
            rx={Math.min(1.6, s.h / 3)}
            fill={shade}
            opacity="0.35"
          />
        </g>
      ))}
    </g>
  );
}

const r2 = (n: number) => +n.toFixed(2);

const SCRUB_BASE = "#8c8a5c";
const SCRUB_DRY = "#b8a676";
const SCRUB_STEM = "#7d6f4c";
const SCRUB_SEED = "#d3bf8c";
const VINE = "#6f7448";
const VINE_LEAF = "#8a8f5a";
const VINE_LEAF_DRY = "#a39c68";
const HOLE = "#5b4535";
const LATH = "#a68c66";
const LOOSE_SHINGLE = "#a07a55";
const BROKEN_GLASS = "#3f3b36";

/** A scrubby tuft of dry Ozark weeds and seed stalks rooted at (`x`, `y`), about 15 tall. */
export function ScrubTuft({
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
      <path d="M-7 0.4c0-3.6 3-5.6 7-5.6s7 2 7 5.6z" fill={SCRUB_BASE} />
      <path
        d="M-5 0c-1-5-3-8-6-10 2 3 3 6 3 10zM5 0c1-6 3-9 6-11-1 4-2 7-3 11zM-1 0c0-6 1-10 3-13 0 4 0 9-1 13z"
        fill={SCRUB_DRY}
      />
      <path
        d="M-2 -4l-3-9M2 -3l2-11M4 -4l5-6"
        stroke={SCRUB_STEM}
        strokeWidth="0.7"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="-5" cy="-13.4" r="1.1" fill={SCRUB_SEED} />
      <circle cx="4" cy="-14.4" r="1.1" fill={SCRUB_SEED} />
      <circle cx="9" cy="-10.4" r="0.9" fill={SCRUB_SEED} />
    </g>
  );
}

/** A creeping vine climbing `h` up a wall from (`x`, `y`), with a weed tuft at its root. */
export function Overgrowth({ x, y, h, flip }: { x: number; y: number; h: number; flip?: boolean }) {
  const dir = flip ? -1 : 1;
  const n = Math.max(3, Math.round(h / 7));
  const pts = Array.from(
    { length: n + 1 },
    (_, i) => [r2(x + dir * Math.sin(i * 1.3) * 3), r2(y - (i * h) / n)] as const,
  );
  return (
    <g>
      <path
        d={pts.map(([px, py], i) => `${i ? "L" : "M"}${px} ${py}`).join("")}
        stroke={VINE}
        strokeWidth="1"
        strokeLinejoin="round"
        fill="none"
      />
      {pts.slice(1).map(([px, py], i) => {
        const lx = r2(px + (i % 2 ? -2.6 : 2.6));
        return (
          <ellipse
            key={i}
            cx={lx}
            cy={py}
            rx="2.6"
            ry="1.5"
            fill={i % 3 ? VINE_LEAF : VINE_LEAF_DRY}
            transform={`rotate(${i % 2 ? 30 : -30} ${lx} ${py})`}
          />
        );
      })}
      <ScrubTuft x={x} y={y} s={0.7} flip={flip} />
    </g>
  );
}

/** A torn-out patch of roofing: dark sheathing, a strip of bare lath and one loose shingle. */
export function MissingShingles({
  x,
  y,
  w,
  h,
  angle = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  angle?: number;
}) {
  return (
    <g transform={angle ? `rotate(${angle} ${r2(x + w / 2)} ${r2(y + h / 2)})` : undefined}>
      <path
        d={`M${x} ${y + 1}l${r2(w * 0.25)} -1 ${r2(w * 0.2)} 1.4 ${r2(w * 0.3)} -1.2 ${r2(w * 0.25)} 0.8V${y + h}l-${r2(w * 0.3)} -1.2 -${r2(w * 0.4)} 1 -${r2(w * 0.3)} -0.6z`}
        fill={HOLE}
      />
      <path
        d={`M${x + 1} ${r2(y + h * 0.5)}h${r2(w - 2)}`}
        stroke={LATH}
        strokeWidth="0.7"
        opacity="0.8"
      />
      <rect
        x={r2(x + w * 0.6)}
        y={y + h - 1}
        width={r2(Math.min(3.4, w * 0.18))}
        height={r2(h * 0.9)}
        rx="0.4"
        fill={LOOSE_SHINGLE}
        transform={`rotate(24 ${r2(x + w * 0.6)} ${y + h - 1})`}
      />
    </g>
  );
}

/** A broken-out corner of a window pane with cracks running across the rest of the glass. */
export function CrackedPane({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const px = r2(x + w * 0.55);
  const py = r2(y + h * 0.45);
  return (
    <g>
      <path
        d={`M${x} ${y}h${r2(w * 0.55)}l-${r2(w * 0.18)} ${r2(h * 0.3)} ${r2(w * 0.12)} ${r2(h * 0.12)} -${r2(w * 0.3)} ${r2(h * 0.25)}L${x} ${r2(y + h * 0.8)}z`}
        fill={BROKEN_GLASS}
        opacity="0.85"
      />
      <path
        d={`M${px} ${py}L${x + w} ${r2(y + h * 0.2)}M${px} ${py}L${r2(x + w * 0.9)} ${y + h}M${px} ${py}L${r2(x + w * 0.42)} ${y + h}`}
        stroke="white"
        strokeWidth="0.6"
        opacity="0.55"
      />
    </g>
  );
}

const DUSTY_DARK = "#6f6e55";
const DUSTY = "#8f8c68";
const DUSTY_BROWN = "#9a7d55";

/** An eastern red cedar: the Ozark hills' narrow, layered evergreen. */
export function CedarTree({
  x,
  y,
  scale = 1,
  soft,
  dusty = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  /** Background trees are drawn hazier and without the highlight. */
  soft?: boolean;
  /** 0–1: how dull, dusty and browned the needles are on a neglected hillside. */
  dusty?: number;
}) {
  const d = Math.max(0, Math.min(1, dusty));
  const dark = d ? mix(EVERGREEN_DARK, DUSTY_DARK, d * 0.6) : EVERGREEN_DARK;
  const main = d ? mix(EVERGREEN, DUSTY, d * 0.6) : EVERGREEN;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={soft ? 0.78 : 1}>
      <ellipse cx="0" cy="0" rx="9" ry="2.6" fill={SHADOW} />
      <rect x="-1.6" y="-8" width="3.2" height="8" fill={CEDAR_DARK} />
      <path d="M0 -50c-5 8-9 18-11 28-1 6 0 11 1 14h20c1-3 2-8 1-14-2-10-6-20-11-28z" fill={dark} />
      <path d="M0 -50c-4 8-7 17-8 26 0 5 1 9 2 12h12c1-3 2-7 1-12-1-9-3-18-7-26z" fill={main} />
      <path
        d="M-8 -14c4 2 9 2 15 0M-6 -26c3 1.6 7 1.6 11 0M-4 -37c2 1 5 1 7 0"
        stroke={dark}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {d > 0 && (
        <g opacity={r2(d)}>
          <path d="M-9 -12c2-4 4-6 7-7l-1 7zM5 -24c2 0 4 2 5 5l-5 0z" fill={DUSTY_BROWN} />
          <path
            d="M-2 -10l-6 -4M1 -30l5 -3"
            stroke={WOOD_DARK}
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </g>
      )}
      {!soft && d < 1 && (
        <path
          d="M-2 -44c-2 5-4 11-5 17"
          stroke={EVERGREEN_LIGHT}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity={r2(0.7 * (1 - d))}
        />
      )}
    </g>
  );
}

const OAK: Record<"green" | "gold" | "sage", [string, string, string]> = {
  green: [SAGE, SAGE_DARK, SAGE_LIGHT],
  gold: [GOLD, GOLD_DARK, "#f4dba3"],
  sage: ["#8fa77c", "#738c63", "#b9c9a6"],
};

/** A round Ozark white oak; `soft` for the wooded slopes behind the town. */
export function OakTree({
  x,
  y,
  scale = 1,
  tone = "green",
  soft,
  wither = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  tone?: keyof typeof OAK;
  soft?: boolean;
  /** 0–1: from a full canopy to a half-bare, drought-thinned crown with branches showing. */
  wither?: number;
}) {
  const [main, dark, light] = OAK[tone];
  const w = Math.max(0, Math.min(1, wither));
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={soft ? 0.78 : 1}>
      <ellipse cx="0" cy="0" rx="14" ry="3.4" fill={SHADOW} />
      <path d="M-2.6 0l0.8-18h3.6l0.8 18z" fill={WOOD_DARK} />
      <path
        d="M0 -12l-6-5M0.6 -15l5-4"
        stroke={WOOD_DARK}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {w > 0 && (
        <g opacity={r2(w)}>
          <path
            d="M-0.6 -17l-9-13M-6 -26l-7-3M-5 -24l-1-10M0 -18l1-22M0.6 -30l-6-8M0.8 -27l5-9M1 -18l11-13M8 -27l7-2M7 -28l1-8"
            stroke={BROWN}
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="-10" cy="-29" rx="5.6" ry="3.6" fill={WITHER} />
          <ellipse cx="5" cy="-36" rx="6.4" ry="4" fill={WITHER} />
          <ellipse cx="11" cy="-28" rx="4.4" ry="3" fill={WITHER_DARK} />
          <ellipse cx="-3" cy="-39" rx="4" ry="2.6" fill={WITHER_DARK} />
          <path
            d="M-14 -22l1 1M14 -20l-1 1.4M-6 -14l0.6 1.2"
            stroke={WITHER}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      )}
      {w < 1 && (
        <g opacity={w ? r2(1 - w) : undefined}>
          <ellipse cx="-8" cy="-24" rx="10" ry="8.6" fill={dark} />
          <ellipse cx="8" cy="-23" rx="10" ry="8.6" fill={dark} />
          <ellipse cx="0" cy="-31" rx="13" ry="10.4" fill={main} />
          <ellipse cx="-9" cy="-26" rx="8" ry="7" fill={main} />
          <ellipse cx="9" cy="-25.6" rx="7.6" ry="6.8" fill={main} />
          {!soft && (
            <path
              d="M-8 -34a11 9 0 0 1 7-5"
              stroke={light}
              strokeWidth="1.8"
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

const SPOKE_SKEW = [0.12, -0.08, 0.2, 0.04, -0.14, 0.1, 0.02, -0.1];
const SPLINTERED = [5, 11, 15];
const WHEEL_MOSS = "#7d8a5a";

/**
 * An overshot mill wheel of radius `r` centered on (`x`, `y`). `turning` spins it slowly (CSS, so
 * reduced-motion users get a still wheel); `broken` is the neglected wheel: missing and splintered
 * paddles, crooked and snapped spokes, moss on the rim and a cobweb in the hub.
 */
export function WaterWheel({
  x,
  y,
  r,
  turning,
  broken,
  wood = CEDAR,
  woodDark = CEDAR_DARK,
}: {
  x: number;
  y: number;
  r: number;
  turning?: boolean;
  broken?: boolean;
  wood?: string;
  woodDark?: string;
}) {
  const paddles = 16;
  const missing = broken ? [2, 3, 9, 13] : [];
  return (
    <g transform={`translate(${x} ${y})`}>
      {turning && (
        <style>{`@keyframes pc-cedar-wheel{to{transform:rotate(360deg)}}.pc-cedar-wheel{animation:pc-cedar-wheel 18s linear infinite;transform-box:view-box;transform-origin:0 0}@media (prefers-reduced-motion:reduce){.pc-cedar-wheel{animation:none}}`}</style>
      )}
      <g className={turning ? "pc-cedar-wheel" : undefined}>
        <circle r={r} fill="none" stroke={woodDark} strokeWidth={r * 0.16} />
        <circle r={r * 0.92} fill="none" stroke={wood} strokeWidth={r * 0.06} />
        <circle r={r * 0.62} fill="none" stroke={wood} strokeWidth={r * 0.06} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4 + (broken ? SPOKE_SKEW[i]! : 0);
          const len = broken && i === 5 ? 0.5 : 0.94;
          const end = `${r2(Math.cos(a) * r * len)} ${r2(Math.sin(a) * r * len)}`;
          const kink =
            broken && i === 2
              ? `M0 0L${r2(Math.cos(a + 0.16) * r * 0.5)} ${r2(Math.sin(a + 0.16) * r * 0.5)}L${r2(Math.cos(a) * r * 0.94)} ${r2(Math.sin(a) * r * 0.94)}`
              : `M0 0L${end}`;
          return (
            <g key={`spoke-${i}`}>
              <path
                d={kink}
                stroke={wood}
                strokeWidth={r * 0.07}
                strokeLinecap="round"
                fill="none"
              />
              {broken && i === 5 && (
                <path
                  d={`M${end}l${r2(r * 0.06)} ${r2(r * 0.08)}M${end}l${r2(-r * 0.07)} ${r2(r * 0.05)}`}
                  stroke={wood}
                  strokeWidth={r * 0.04}
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        })}
        {Array.from({ length: paddles }, (_, i) => {
          if (missing.includes(i)) return null;
          const deg = (i * 360) / paddles;
          if (broken && SPLINTERED.includes(i))
            return (
              <path
                key={`paddle-${i}`}
                d={`M${r2(r * 0.9)} ${r2(-r * 0.07)}h${r2(r * 0.12)}l${r2(r * 0.04)} ${r2(r * 0.04)}-${r2(r * 0.05)} ${r2(r * 0.03)}${r2(r * 0.03)} ${r2(r * 0.04)}H${r2(r * 0.9)}z`}
                fill={wood}
                transform={`rotate(${deg})`}
              />
            );
          return (
            <rect
              key={`paddle-${i}`}
              x={r * 0.9}
              y={-r * 0.07}
              width={r * 0.26}
              height={r * 0.14}
              rx={r * 0.03}
              fill={i % 2 ? wood : CEDAR_LIGHT}
              transform={`rotate(${deg + (broken && i === 6 ? 18 : 0)})`}
            />
          );
        })}
        {broken && (
          <g>
            <path
              d={`M${r2(-r * 0.96)} ${r2(r * 0.26)}A${r} ${r} 0 0 0 ${r2(-r * 0.5)} ${r2(r * 0.86)}M${r2(r * 0.7)} ${r2(r * 0.7)}A${r} ${r} 0 0 0 ${r2(r * 0.96)} ${r2(r * 0.26)}M${r2(-r * 0.3)} ${r2(-r * 0.95)}A${r} ${r} 0 0 0 ${r2(-r * 0.6)} ${r2(-r * 0.8)}`}
              stroke={WHEEL_MOSS}
              strokeWidth={r2(r * 0.14)}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M${r2(r * 0.18)} ${r2(r * 0.06)}A${r * 0.6} ${r * 0.6} 0 0 1 ${r2(r * 0.1)} ${r2(r * 0.6)}`}
              stroke={WHEEL_MOSS}
              strokeWidth={r2(r * 0.06)}
              strokeLinecap="round"
              fill="none"
            />
            <g stroke="white" strokeWidth={r2(Math.max(0.3, r * 0.012))} fill="none" opacity="0.7">
              <path
                d={`M0 0L${r2(-r * 0.62)} ${r2(-r * 0.3)}M0 0L${r2(-r * 0.36)} ${r2(-r * 0.58)}M0 0L${r2(-r * 0.6)} ${r2(-r * 0.56)}`}
              />
              {[0.22, 0.38, 0.52].map((f) => (
                <path
                  key={f}
                  d={`M${r2(-r * f)} ${r2(-r * f * 0.48)}Q${r2(-r * f * 0.82)} ${r2(-r * f * 0.66)} ${r2(-r * f * 0.6)} ${r2(-r * f * 0.94)}`}
                />
              ))}
            </g>
          </g>
        )}
      </g>
      <circle r={r * 0.16} fill={woodDark} />
      <circle r={r * 0.08} fill={BROWN} />
    </g>
  );
}

const OLD_GLORY_BLUE = "#3f5f86";
const BARE_WOOD = "#b49a74";
const BARE_WOOD_DARK = "#8f7556";
const RUST = "#9a6a48";

/** A 1950s flag: red and cream stripes with a blue canton, flying from (`x`, `y`). */
export function Flag({ x, y, w = 26 }: { x: number; y: number; w?: number }) {
  const h = r2(w * 0.58);
  const wave = (top: number, depth: number) =>
    `M${x} ${r2(top)}c${r2(w * 0.3)} -2 ${r2(w * 0.6)} 2 ${w} 0v${r2(depth)}c-${r2(w * 0.4)} 2-${r2(w * 0.7)}-2-${w} 0z`;
  return (
    <g>
      <path d={wave(y, h)} fill={CREAM_LIGHT} />
      {Array.from({ length: 4 }, (_, i) => (
        <path key={i} d={wave(y + (i * 2 * h) / 7, h / 7)} fill={BRICK} />
      ))}
      <path d={wave(y + h - 0.8, 1.2)} fill={BRICK_DARK} opacity="0.4" />
      <rect x={x} y={y} width={r2(w * 0.42)} height={r2(h * 0.56)} fill={OLD_GLORY_BLUE} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={r2(x + 1.8 + c * w * 0.13)}
            cy={r2(y + 1.8 + r * h * 0.17)}
            r="0.6"
            fill={CREAM_LIGHT}
          />
        )),
      )}
      <path
        d={`M${r2(x + w * 0.5)} ${y + 1}c2 4 2 ${r2(h * 0.6)} 0 ${r2(h * 0.86)}`}
        stroke="white"
        strokeWidth="1"
        fill="none"
        opacity="0.25"
      />
    </g>
  );
}

/**
 * A flagpole standing at (`x`, `base`) and topping out at `top`. Worn: a tarnished, leaning-ready
 * bare pole with its halyard snapped and dangling, and a cracked base block.
 */
export function Flagpole({
  x,
  top,
  base = 236,
  worn,
}: {
  x: number;
  top: number;
  base?: number;
  worn?: boolean;
}) {
  const metal = worn ? GRAY : CHROME;
  return (
    <g>
      <ellipse cx={x} cy={base + 0.6} rx="8" ry="1.8" fill={SHADOW} />
      <rect
        x={x - 6}
        y={base - 7}
        width="12"
        height="7"
        rx="1"
        fill={worn ? GRAY_LIGHT : CREAM_SHADE}
      />
      <rect
        x={x - 4}
        y={base - 9}
        width="8"
        height="2.4"
        rx="0.8"
        fill={worn ? GRAY : CREAM_LIGHT}
      />
      <rect x={x - 1.1} y={top} width="2.2" height={base - top - 9} fill={metal} />
      <path
        d={`M${x - 0.4} ${top + 2}V${base - 10}`}
        stroke="white"
        strokeWidth="0.6"
        opacity={worn ? 0.15 : 0.7}
      />
      <circle cx={x} cy={top - 1.6} r="2.2" fill={worn ? "#8f8a6e" : GOLD} />
      {!worn && <circle cx={x - 0.7} cy={top - 2.3} r="0.7" fill="white" opacity="0.7" />}
      <rect x={x + 1} y={base - 26} width="2.4" height="1.4" rx="0.5" fill={metal} />
      {worn ? (
        <>
          <path
            d={`M${x + 1.4} ${top + 2}c3 18 5 30 3 44 -1 6 2 10 5 14`}
            stroke={GRAY_LIGHT}
            strokeWidth="0.6"
            fill="none"
          />
          <path
            d={`M${x - 3} ${base - 7}l2 3-1 4M${x + 4} ${base - 6}l-2 3`}
            stroke={GRAY}
            strokeWidth="0.8"
            fill="none"
          />
          <rect
            x={x - 1.1}
            y={r2(top + (base - top) * 0.3)}
            width="2.2"
            height="6"
            fill={RUST}
            opacity="0.5"
          />
        </>
      ) : (
        <path
          d={`M${x + 1.4} ${top + 2}V${base - 26}`}
          stroke={CREAM_LIGHT}
          strokeWidth="0.5"
          fill="none"
        />
      )}
    </g>
  );
}

/** Warm light filling a window from inside; translucent so the room details still read. */
export function WindowGlow({
  x,
  y,
  w,
  h,
  glow,
  pendants = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  glow: string;
  pendants?: number;
}) {
  return (
    <g>
      <GlowSpot cx={x + w / 2} cy={y + h / 2} r={Math.max(w, h) * 0.75} glow={glow} />
      <rect x={x} y={y} width={w} height={h} fill={GLOW_SOFT} opacity="0.42" />
      <rect x={x} y={y + h * 0.6} width={w} height={h * 0.4} fill={GLOW_DEEP} opacity="0.22" />
      {Array.from({ length: pendants }, (_, i) => (
        <Pendant key={i} x={r2(x + ((i + 1) * w) / (pendants + 1))} y={y} len={3} lit />
      ))}
    </g>
  );
}

/** A slatted cedar park bench standing on (`x`, `y`). */
export function Bench({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="14" ry="2" fill={SHADOW} />
      <rect x={x - 12} y={y - 13} width="24" height="2.6" rx="1" fill={CEDAR} />
      <rect x={x - 12} y={y - 10} width="24" height="2.4" rx="1" fill={CEDAR_LIGHT} />
      <rect x={x - 13} y={y - 6.4} width="26" height="2.6" rx="1" fill={CEDAR_LIGHT} />
      <path
        d={`M${x - 10} ${y - 3.8}v3.8M${x + 10} ${y - 3.8}v3.8M${x - 10} ${y - 10.4}v4M${x + 10} ${y - 10.4}v4`}
        stroke={BROWN}
        strokeWidth="1.4"
      />
      <path d={`M${x - 11} ${y - 5.8}h22`} stroke="white" strokeWidth="0.6" opacity="0.4" />
    </g>
  );
}

/** Flaked-off paint: patches of bare gray-brown wood, each `[x, y, size]`, with lifted edges. */
export function ChippedPaint({ spots }: { spots: [number, number, number][] }) {
  return (
    <g>
      {spots.map(([x, y, s]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 0c2-2 5-1 7 0 1 2 0 3 2 4-2 2-5 1-7 2-2-1-3-3-2-6z" fill={BARE_WOOD} />
          <path d="M1 1.4h6M2 3.6h5" stroke={BARE_WOOD_DARK} strokeWidth="0.5" opacity="0.7" />
          <path d="M0 0c2-2 5-1 7 0" stroke="white" strokeWidth="0.5" fill="none" opacity="0.6" />
        </g>
      ))}
    </g>
  );
}

/**
 * A rain gutter along an eave from `x` across `w` at `y`, drawn bowed down by `sag` in the middle,
 * one bracket gone and the downspout at `spout` hanging off the wall.
 */
export function SaggingGutter({
  x,
  y,
  w,
  sag,
  spout,
  color = GRAY,
}: {
  x: number;
  y: number;
  w: number;
  sag: number;
  spout?: number;
  color?: string;
}) {
  return (
    <g>
      <path
        d={`M${x} ${y}Q${r2(x + w * 0.55)} ${r2(y + sag * 2)} ${x + w} ${r2(y + sag * 0.4)}`}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${x} ${y - 1}Q${r2(x + w * 0.55)} ${r2(y + sag * 2 - 1)} ${x + w} ${r2(y + sag * 0.4 - 1)}`}
        stroke={GRAY_LIGHT}
        strokeWidth="0.6"
        fill="none"
        opacity="0.6"
      />
      <path
        d={`M${r2(x + w * 0.2)} ${y - 3}v${r2(sag * 0.6 + 3)}M${r2(x + w * 0.85)} ${y - 3}v${r2(sag * 0.6 + 3)}`}
        stroke={RUST}
        strokeWidth="0.8"
        opacity="0.7"
      />
      {spout !== undefined && (
        <g transform={`rotate(14 ${spout} ${r2(y + sag * 0.4)})`}>
          <rect x={spout - 1.6} y={r2(y + sag * 0.4)} width="3.2" height="30" fill={color} />
          <path d={`M${spout - 1.6} ${r2(y + sag * 0.4 + 30)}l-3 4h6.4z`} fill={color} />
          <rect
            x={spout - 1.6}
            y={r2(y + sag * 0.4 + 12)}
            width="3.2"
            height="5"
            fill={RUST}
            opacity="0.5"
          />
        </g>
      )}
    </g>
  );
}

/**
 * Cedar-shingle courses over a tapered face (a gable triangle or a hip-roof trapezoid): `top` and
 * `bottom` are the face's left and right edges at `y` and `y + h`. Ticks stay inside the edges.
 */
export function TaperedShingles({
  y,
  h,
  top,
  bottom,
  color = CEDAR_DARK,
  course = 6,
  opacity = 0.5,
}: {
  y: number;
  h: number;
  top: [number, number];
  bottom: [number, number];
  color?: string;
  course?: number;
  opacity?: number;
}) {
  const at = (cy: number): [number, number] => {
    const t = (cy - y) / h;
    return [top[0] + (bottom[0] - top[0]) * t, top[1] + (bottom[1] - top[1]) * t];
  };
  let d = "";
  let row = 0;
  for (let cy = y + course; cy <= y + h + 0.01; cy += course, row++) {
    const [l, r] = at(cy);
    const [ul, ur] = at(cy - course);
    d += `M${r2(l)} ${r2(cy)}H${r2(r)}`;
    const lo = Math.max(l, ul);
    const hi = Math.min(r, ur);
    for (let i = 0, bx = lo + (row % 2 ? 2.4 : 4.6); bx < hi - 1; i++) {
      d += `M${r2(bx)} ${r2(cy - course)}v${course}`;
      bx += 4.2 + ((i * 7 + row * 3) % 4) * 0.9;
    }
  }
  return <path d={d} stroke={color} strokeWidth="0.8" opacity={opacity} fill="none" />;
}
