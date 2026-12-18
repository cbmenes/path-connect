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
import { BROWN, GOLD, GOLD_DARK, SAGE, SAGE_DARK, SAGE_LIGHT, SHADOW, WOOD_DARK } from "./palette";

/**
 * Shared Cedar Hollow pieces: cedar shingles, Ozark fieldstone, the hill cedars and oaks, and the
 * mill's water wheel. Every piece is placed in the caller's coordinates.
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

/** An eastern red cedar: the Ozark hills' narrow, layered evergreen. */
export function CedarTree({
  x,
  y,
  scale = 1,
  soft,
}: {
  x: number;
  y: number;
  scale?: number;
  /** Background trees are drawn hazier and without the highlight. */
  soft?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={soft ? 0.78 : 1}>
      <ellipse cx="0" cy="0" rx="9" ry="2.6" fill={SHADOW} />
      <rect x="-1.6" y="-8" width="3.2" height="8" fill={CEDAR_DARK} />
      <path
        d="M0 -50c-5 8-9 18-11 28-1 6 0 11 1 14h20c1-3 2-8 1-14-2-10-6-20-11-28z"
        fill={EVERGREEN_DARK}
      />
      <path
        d="M0 -50c-4 8-7 17-8 26 0 5 1 9 2 12h12c1-3 2-7 1-12-1-9-3-18-7-26z"
        fill={EVERGREEN}
      />
      <path
        d="M-8 -14c4 2 9 2 15 0M-6 -26c3 1.6 7 1.6 11 0M-4 -37c2 1 5 1 7 0"
        stroke={EVERGREEN_DARK}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {!soft && (
        <path
          d="M-2 -44c-2 5-4 11-5 17"
          stroke={EVERGREEN_LIGHT}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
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
}: {
  x: number;
  y: number;
  scale?: number;
  tone?: keyof typeof OAK;
  soft?: boolean;
}) {
  const [main, dark, light] = OAK[tone];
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
  );
}

/**
 * An overshot mill wheel of radius `r` centered on (`x`, `y`). `turning` spins it slowly (CSS, so
 * reduced-motion users get a still wheel); `broken` drops a few paddles for the run-down mill.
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
          const a = (i * Math.PI) / 4 + (broken ? 0.12 : 0);
          return (
            <path
              key={`spoke-${i}`}
              d={`M0 0L${(Math.cos(a) * r * 0.94).toFixed(2)} ${(Math.sin(a) * r * 0.94).toFixed(2)}`}
              stroke={wood}
              strokeWidth={r * 0.07}
              strokeLinecap="round"
            />
          );
        })}
        {Array.from({ length: paddles }, (_, i) => {
          if (missing.includes(i)) return null;
          const deg = (i * 360) / paddles;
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
      </g>
      <circle r={r * 0.16} fill={woodDark} />
      <circle r={r * 0.08} fill={BROWN} />
    </g>
  );
}
