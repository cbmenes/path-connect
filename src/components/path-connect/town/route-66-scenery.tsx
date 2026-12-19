/**
 * Small scenery pieces shared by the Route 66 intro and the town newspapers: the pier Ferris
 * wheel, the Riverton steamboat, the Harmony mission tower, desert mesas, flat mid-century
 * clouds, rear-view interstate cars, and a perspective road builder. None of them owns `<defs>`,
 * so they drop into any SVG whose ids are already scoped.
 */
import { PaddleWheel } from "./riverton-kit";
import {
  AQUA,
  BROWN,
  BROWN_SOFT,
  CHROME,
  CORAL,
  CORAL_DARK,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_SOFT,
  GOLD,
  GRAY,
  mix,
  SHADOW,
  TIRE,
  WOOD_DARK,
} from "./palette";

const r2 = (n: number) => +n.toFixed(2);

export const STUCCO = "#f3e6cf";
export const STUCCO_DEEP = "#c9b18c";
export const TILE_RED = "#b5563a";
export const NAVY = "#2f4a6b";
export const MESA = "#b5613f";
export const MESA_DARK = "#8e452c";
export const MESA_LIGHT = "#d08664";
export const GLASS = "#bcd6d6";

/**
 * A boardwalk Ferris wheel with its hub at (`x`, `y`) and rim radius `r`, legs reaching the deck
 * at `y + r * 1.25`. `lit` rings the rim with bulbs and a warm halo; `turning` spins the wheel
 * with CSS (still for reduced-motion users); `worn` dulls the paint and drops a few cars.
 */
export function FerrisWheel({
  x,
  y,
  r,
  lit,
  turning,
  worn,
}: {
  x: number;
  y: number;
  r: number;
  lit?: boolean;
  turning?: boolean;
  worn?: boolean;
}) {
  const frame = worn ? mix(CORAL_DARK, GRAY, 0.55) : CORAL_DARK;
  const leg = worn ? mix(BROWN, GRAY, 0.4) : BROWN;
  const cars = 12;
  const missing = worn ? [2, 7, 9] : [];
  const base = r * 1.25;
  return (
    <g transform={`translate(${x} ${y})`}>
      {turning && (
        <style>{`@keyframes pc-r66-ferris{to{transform:rotate(360deg)}}.pc-r66-ferris{animation:pc-r66-ferris 40s linear infinite;transform-box:view-box;transform-origin:0 0}@media (prefers-reduced-motion:reduce){.pc-r66-ferris{animation:none}}`}</style>
      )}
      {lit && (
        <>
          <circle r={r * 1.35} fill={GLOW} opacity="0.16" />
          <circle r={r * 1.12} fill={GLOW} opacity="0.18" />
        </>
      )}
      <path
        d={`M${r2(-r * 0.62)} ${r2(base)}L0 0L${r2(r * 0.62)} ${r2(base)}M${r2(-r * 0.42)} ${r2(base)}L0 0L${r2(r * 0.42)} ${r2(base)}`}
        stroke={leg}
        strokeWidth={r2(Math.max(0.8, r * 0.05))}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${r2(-r * 0.5)} ${r2(base * 0.8)}H${r2(r * 0.5)}`}
        stroke={leg}
        strokeWidth={r2(Math.max(0.6, r * 0.03))}
      />
      <g className={turning ? "pc-r66-ferris" : undefined}>
        <circle r={r} fill="none" stroke={frame} strokeWidth={r2(Math.max(1, r * 0.06))} />
        <circle
          r={r * 0.84}
          fill="none"
          stroke={frame}
          strokeWidth={r2(Math.max(0.5, r * 0.025))}
        />
        <path
          d={Array.from({ length: cars / 2 }, (_, i) => {
            const a = (i / (cars / 2)) * Math.PI;
            const cx = r2(Math.cos(a) * r);
            const cy = r2(Math.sin(a) * r);
            return `M${cx} ${cy}L${-cx} ${-cy}`;
          }).join("")}
          stroke={frame}
          strokeWidth={r2(Math.max(0.4, r * 0.02))}
        />
        {lit &&
          Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2 + 0.13;
            return (
              <circle
                key={`b${i}`}
                cx={r2(Math.cos(a) * r * 0.92)}
                cy={r2(Math.sin(a) * r * 0.92)}
                r={r2(Math.max(0.5, r * 0.028))}
                fill={GLOW_SOFT}
              />
            );
          })}
        {Array.from({ length: cars }, (_, i) => {
          if (missing.includes(i)) return null;
          const a = (i / cars) * Math.PI * 2;
          const fill = worn
            ? mix(i % 3 === 0 ? CORAL : i % 3 === 1 ? AQUA : GOLD, GRAY, 0.55)
            : i % 3 === 0
              ? CORAL
              : i % 3 === 1
                ? AQUA
                : GOLD;
          return (
            <circle
              key={i}
              cx={r2(Math.cos(a) * r)}
              cy={r2(Math.sin(a) * r)}
              r={r2(r * 0.1)}
              fill={fill}
              stroke={CREAM_LIGHT}
              strokeWidth={r2(Math.max(0.3, r * 0.018))}
            />
          );
        })}
      </g>
      <circle r={r * 0.1} fill={leg} />
      <circle r={r * 0.04} fill={lit ? GLOW_SOFT : CREAM_SHADE} />
    </g>
  );
}

/**
 * The Riverton excursion steamboat side-on, waterline center (`x`, `y`), about 120 long at `s` 1
 * with the bow to the left and a brick-red stern wheel. `lit` strings bulbs over the decks and
 * puffs smoke; `worn` fades it and leaves the stacks cold.
 */
export function Steamboat({
  x,
  y,
  s = 1,
  lit,
  worn,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  lit?: boolean;
  worn?: boolean;
  flip?: boolean;
}) {
  const white = worn ? mix(CREAM_LIGHT, GRAY, 0.35) : CREAM_LIGHT;
  const shade = worn ? mix(CREAM_SHADE, GRAY, 0.35) : CREAM_SHADE;
  const navy = worn ? mix(NAVY, GRAY, 0.4) : NAVY;
  const pane = lit ? GLOW_SOFT : worn ? "#8f969a" : GLASS;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="3" rx="64" ry="3.4" fill={SHADOW} />
      {lit && !worn && (
        <g fill={CREAM_LIGHT} opacity="0.85">
          <circle cx="-14" cy="-66" r="6" />
          <circle cx="-6" cy="-72" r="7.4" />
          <circle cx="6" cy="-76" r="6" opacity="0.7" />
          <circle cx="16" cy="-78" r="4.4" opacity="0.5" />
        </g>
      )}
      <path d="M-60 -8h104l-4 10h-92z" fill={navy} />
      <path d="M-60 -8h104" stroke={GOLD} strokeWidth="1.4" />
      <rect x="-50" y="-22" width="88" height="14" fill={white} />
      <path d="M-54 -22h96" stroke={shade} strokeWidth="2.4" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={-46 + i * 8.4} y="-18" width="4.6" height="6" rx="0.6" fill={pane} />
      ))}
      <rect x="-40" y="-34" width="66" height="12" fill={white} />
      <path d="M-44 -34h74" stroke={shade} strokeWidth="2" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={-36 + i * 8.6} y="-31" width="4.4" height="5.6" rx="0.6" fill={pane} />
      ))}
      <rect x="-22" y="-44" width="18" height="10" fill={white} />
      <path d="M-24 -44h22l-2-3h-18z" fill={navy} />
      <rect x="-19" y="-41" width="12" height="4" fill={pane} />
      {[-6, 6].map((sx) => (
        <g key={sx}>
          <rect x={sx - 2.2} y="-64" width="4.4" height="30" fill={worn ? "#55524e" : "#2b2a2c"} />
          <path
            d={`M${sx - 4} -64h8l-1.6 -3h-4.8z`}
            fill={worn ? mix(GOLD, GRAY, 0.5) : GOLD}
          />
        </g>
      ))}
      <path d="M-60 -8l-6 -10" stroke={WOOD_DARK} strokeWidth="1.2" strokeLinecap="round" />
      {lit && (
        <g>
          <path
            d="M-66 -18Q-36 -60 -6 -64Q20 -60 44 -26"
            stroke={BROWN_SOFT}
            strokeWidth="0.5"
            fill="none"
          />
          {Array.from({ length: 11 }, (_, i) => {
            const t = (i + 0.5) / 11;
            const u = 1 - t;
            const px = u * u * -66 + 2 * u * t * -6 + t * t * 44;
            const py = u * u * -18 + 2 * u * t * -66 + t * t * -26;
            return <circle key={i} cx={r2(px)} cy={r2(py)} r="1.3" fill={GLOW_SOFT} />;
          })}
        </g>
      )}
      <rect x="40" y="-26" width="14" height="24" fill={mix(navy, BROWN, 0.2)} opacity="0.4" />
      <PaddleWheel x={48} y={-10} r={13} buckets={10} wear={worn ? 0.6 : 0} />
      <path
        d="M-56 2q4 -2 8 0t8 0M30 2q4 -2 8 0t8 0"
        stroke={CREAM_LIGHT}
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />
    </g>
  );
}

/** A mission bell tower with a tiled cap and a little dome, ground center (`x`, `y`), ~60 tall. */
export function MissionTower({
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
  const wall = worn ? mix(STUCCO, GRAY, 0.3) : STUCCO;
  const roof = worn ? mix(TILE_RED, GRAY, 0.45) : TILE_RED;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="6" cy="0.6" rx="24" ry="2.6" fill={SHADOW} />
      <rect x="4" y="-20" width="26" height="20" fill={wall} stroke={STUCCO_DEEP} strokeWidth="0.6" />
      <path d="M2 -20h30l-3-4h-24z" fill={roof} />
      <path d="M12 0v-9a3 3 0 0 1 6 0v9z" fill={BROWN_SOFT} />
      <rect x="-10" y="-48" width="16" height="48" fill={wall} stroke={STUCCO_DEEP} strokeWidth="0.6" />
      <path d="M-12 -48h20l-2 -3h-16z" fill={roof} />
      <path d="M-6 -36v-5a2 2 0 0 1 8 0v5z" fill={BROWN_SOFT} />
      <path d="M-2 -39.6a1.6 1.6 0 0 1 0 3.2a1.6 1.6 0 0 1 0-3.2z" fill={worn ? GRAY : GOLD} />
      <path d="M-8 -51c0-5 3-8 6-8.6 3 0.6 6 3.6 6 8.6z" fill={wall} stroke={STUCCO_DEEP} strokeWidth="0.6" />
      <path d="M-2 -59.6v-5M-4 -63h4" stroke={BROWN} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M-5 0v-12a3 3 0 0 1 6 0v12z" fill={BROWN_SOFT} />
      <path d="M-10 -24h16" stroke={STUCCO_DEEP} strokeWidth="0.6" />
    </g>
  );
}

/** A flat-topped desert mesa standing on `y`, `w` wide at the base and `h` tall. */
export function Mesa({
  x,
  y,
  w,
  h,
  fill = MESA,
  light = MESA_LIGHT,
  dark = MESA_DARK,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  light?: string;
  dark?: string;
}) {
  const top = y - h;
  const inset = w * 0.16;
  return (
    <g>
      <path
        d={`M${x} ${y}L${r2(x + inset)} ${top}H${r2(x + w - inset * 0.8)}L${x + w} ${y}z`}
        fill={fill}
      />
      <path
        d={`M${r2(x + inset)} ${top}H${r2(x + w - inset * 0.8)}`}
        stroke={light}
        strokeWidth={r2(Math.max(1, h * 0.06))}
        strokeLinecap="round"
      />
      <path
        d={`M${r2(x + w * 0.42)} ${y}L${r2(x + w * 0.5)} ${r2(top + h * 0.38)}L${r2(x + w * 0.62)} ${y}z`}
        fill={dark}
        opacity="0.45"
      />
      <path
        d={`M${r2(x + inset * 0.7)} ${r2(top + h * 0.45)}H${r2(x + w * 0.36)}M${r2(x + w * 0.66)} ${r2(top + h * 0.62)}H${r2(x + w - inset * 0.5)}`}
        stroke={dark}
        strokeWidth="0.8"
        opacity="0.5"
      />
    </g>
  );
}

/** A flat mid-century cloud: three stacked pills, its baseline at (`x`, `y`), ~`w` wide. */
export function FlatCloud({
  x,
  y,
  w,
  fill,
  shade,
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  fill: string;
  shade: string;
  opacity?: number;
}) {
  const h = w * 0.16;
  return (
    <g opacity={opacity}>
      <rect x={x} y={r2(y - h)} width={w} height={r2(h)} rx={r2(h / 2)} fill={shade} />
      <rect
        x={r2(x + w * 0.14)}
        y={r2(y - h * 1.8)}
        width={r2(w * 0.56)}
        height={r2(h * 1.2)}
        rx={r2(h * 0.6)}
        fill={fill}
      />
      <rect
        x={r2(x + w * 0.4)}
        y={r2(y - h * 2.4)}
        width={r2(w * 0.34)}
        height={r2(h * 1.2)}
        rx={r2(h * 0.6)}
        fill={fill}
      />
      <rect
        x={r2(x + w * 0.06)}
        y={r2(y - h * 1.05)}
        width={r2(w * 0.8)}
        height={r2(h * 0.7)}
        rx={r2(h * 0.35)}
        fill={fill}
      />
    </g>
  );
}

/** A 1950s sedan seen from behind, driving away: ground center (`x`, `y`), ~24 wide at `s` 1. */
export function RearCar({
  x,
  y,
  s = 1,
  body,
  top = CREAM_LIGHT,
}: {
  x: number;
  y: number;
  s?: number;
  body: string;
  top?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="13" ry="1.8" fill={SHADOW} />
      <rect x="-10.6" y="-4.4" width="4.4" height="4.4" rx="1" fill={TIRE} />
      <rect x="6.2" y="-4.4" width="4.4" height="4.4" rx="1" fill={TIRE} />
      <path d="M-12 -3v-6.4l2-2.6h20l2 2.6v6.4z" fill={body} />
      <path d="M-7.6 -12l1.6-4.6h12l1.6 4.6z" fill={top} />
      <path d="M-5.8 -12.4l1.2-3.4h9.2l1.2 3.4z" fill={GLASS} />
      <rect x="-11.4" y="-9.4" width="2.6" height="2.6" rx="0.8" fill={CORAL_DARK} />
      <rect x="8.8" y="-9.4" width="2.6" height="2.6" rx="0.8" fill={CORAL_DARK} />
      <rect x="-12.6" y="-4.4" width="25.2" height="2" rx="1" fill={CHROME} />
      <rect x="-3" y="-8" width="6" height="2.2" rx="0.4" fill={CREAM_LIGHT} />
    </g>
  );
}

/** Two small gulls / birds in flight, a flat "m" stroke each, at (`x`, `y`). */
export function Birds({
  x,
  y,
  s = 1,
  color = BROWN_SOFT,
}: {
  x: number;
  y: number;
  s?: number;
  color?: string;
}) {
  return (
    <path
      d={`M${x} ${y}q${r2(3 * s)} ${r2(-3 * s)} ${r2(6 * s)} 0q${r2(3 * s)} ${r2(-3 * s)} ${r2(6 * s)} 0M${r2(x + 12 * s)} ${r2(y - 8 * s)}q${r2(2.4 * s)} ${r2(-2.4 * s)} ${r2(4.8 * s)} 0q${r2(2.4 * s)} ${r2(-2.4 * s)} ${r2(4.8 * s)} 0`}
      stroke={color}
      strokeWidth={r2(Math.max(0.6, 0.9 * s))}
      strokeLinecap="round"
      fill="none"
    />
  );
}
