import type { CSSProperties, SVGProps } from "react";
import { SANS, SERIF } from "./bluebird-lake-kit";
import { CREW_RANKS, crewRankIndex, type CrewRankIndex, type CrewRankName } from "./crew-ranks";
import {
  BRASS,
  BRASS_LIGHT,
  BROWN,
  BROWN_SOFT,
  COPPER,
  CORAL,
  CORAL_DARK,
  CREAM,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GOLD_DARK,
  mix,
  SAGE,
  SAGE_DARK,
  SAGE_LIGHT,
  SHADOW,
  useMapSvgId,
  WOOD_DARK,
} from "./palette";
import { RouteShield } from "./Route66RoadMap";
import { starPath } from "./route-66-geometry";

const r2 = (n: number) => +n.toFixed(2);

/** Deterministic 0–1 noise, so every render places the confetti the same way. */
const noise = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** A four-point sparkle star, long rays on the axes and pinched waist, centered on (`x`, `y`). */
const sparkle = (x: number, y: number, r: number, waist = 0.26) => {
  const k = r * waist;
  return `M${r2(x)} ${r2(y - r)}Q${r2(x + k * 0.4)} ${r2(y - k * 0.4)} ${r2(x + r)} ${r2(y)}Q${r2(x + k * 0.4)} ${r2(y + k * 0.4)} ${r2(x)} ${r2(y + r)}Q${r2(x - k * 0.4)} ${r2(y + k * 0.4)} ${r2(x - r)} ${r2(y)}Q${r2(x - k * 0.4)} ${r2(y - k * 0.4)} ${r2(x)} ${r2(y - r)}Z`;
};

const MOTION = `
@keyframes pc-r66-pop{0%{transform:scale(0.2);opacity:0}35%{transform:scale(1.08);opacity:1}100%{transform:scale(1);opacity:0}}
@keyframes pc-r66-twinkle{0%,100%{transform:scale(0.7) rotate(0deg);opacity:0.55}50%{transform:scale(1.1) rotate(12deg);opacity:1}}
@keyframes pc-r66-glow{0%,100%{opacity:0.75}50%{opacity:1}}
@keyframes pc-r66-fall{0%{transform:translate(0,-26px) rotate(0deg);opacity:0}15%{opacity:1}100%{transform:translate(var(--pc-drift,0px),34px) rotate(var(--pc-spin,180deg));opacity:0}}
.pc-r66-burst-star{transform-box:fill-box;transform-origin:center;animation:pc-r66-pop 900ms cubic-bezier(.2,.9,.3,1.3) both;animation-delay:var(--pc-delay,0ms)}
.pc-r66-sparkle{transform-box:fill-box;transform-origin:center;animation:pc-r66-twinkle 1.8s ease-in-out infinite;animation-delay:var(--pc-delay,0ms)}
.pc-r66-glow{animation:pc-r66-glow 2.4s ease-in-out infinite}
.pc-r66-confetti{transform-box:fill-box;transform-origin:center;animation:pc-r66-fall 2.6s ease-in infinite;animation-delay:var(--pc-delay,0ms)}
@media (prefers-reduced-motion:reduce){.pc-r66-burst-star,.pc-r66-sparkle,.pc-r66-glow,.pc-r66-confetti{animation:none}}
`;

const delay = (ms: number) => ({ "--pc-delay": `${Math.round(ms)}ms` }) as CSSProperties;

/* ------------------------------------------------------------------------------------------ *
 * JobSparkleBurst
 * ------------------------------------------------------------------------------------------ */

export interface JobSparkleBurstProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** How many pointed stars ring the center sparkle, 4–6. */
  count?: 4 | 5 | 6;
  /** Plays a one-shot pop (CSS; still for reduced-motion users). */
  animated?: boolean;
  className?: string;
}

/**
 * A small per-level sparkle pop: a big four-point star over a soft golden glow, ringed by 4–6
 * smaller pointed stars in glow yellow and pale cream, with a few bright specks. A `0 0 64 64`
 * square meant to sit over a tile or a job marker. Every piece carries a class
 * (`pc-r66-burst-star`) and a `--pc-delay`, so `animated` staggers the pop outward.
 */
export function JobSparkleBurst({ count = 5, animated, className, ...svg }: JobSparkleBurstProps) {
  const n = Math.max(4, Math.min(6, Math.round(count)));
  const id = useMapSvgId("sparkle-burst", n);
  const glow = `${id}-glow`;
  const stars = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2 + (n % 2 ? 0 : Math.PI / n);
    const dist = i % 2 ? 19 : 23;
    return {
      x: r2(32 + Math.cos(a) * dist),
      y: r2(32 + Math.sin(a) * dist),
      r: i % 2 ? 4.6 : 6,
      fill: i % 2 ? GLOW_SOFT : GLOW,
    };
  });
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      style={{ overflow: "visible", pointerEvents: "none" }}
      {...svg}
    >
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.95" />
          <stop offset="0.45" stopColor={GLOW} stopOpacity="0.5" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
      </defs>
      {animated && <style>{MOTION}</style>}
      <circle cx="32" cy="32" r="26" fill={`url(#${glow})`} className={animated ? "pc-r66-burst-star" : undefined} />
      {stars.map((s, i) => (
        <g key={i} className={animated ? "pc-r66-burst-star" : undefined} style={delay(120 + i * 50)}>
          <path d={sparkle(s.x, s.y, s.r)} fill={s.fill} stroke={GOLD} strokeWidth="0.5" strokeLinejoin="round" />
          <path d={sparkle(s.x, s.y, s.r * 0.42)} fill="white" opacity="0.8" />
        </g>
      ))}
      <g className={animated ? "pc-r66-burst-star" : undefined} style={delay(40)}>
        <path d={sparkle(32, 32, 14, 0.24)} fill={GLOW} stroke={GOLD} strokeWidth="0.6" strokeLinejoin="round" />
        <path d={sparkle(32, 32, 9, 0.3)} fill={GLOW_SOFT} />
        <path d={sparkle(32, 32, 4, 0.4)} fill="white" />
      </g>
      {(
        [
          [12, 18, 1.2],
          [52, 14, 1],
          [54, 48, 1.3],
          [10, 46, 1],
          [32, 4, 0.9],
          [32, 60, 0.9],
        ] as const
      ).slice(0, n).map(([x, y, rr], i) => (
        <circle key={`d${i}`} cx={x} cy={y} r={rr} fill={i % 2 ? GLOW_SOFT : GLOW} className={animated ? "pc-r66-burst-star" : undefined} style={delay(260 + i * 40)} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * BuildingCelebrationOverlay
 * ------------------------------------------------------------------------------------------ */

export interface BuildingCelebrationOverlayProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Twinkles the sparkles, pulses the glow and drifts the confetti down (CSS, reduced-motion safe). */
  animated?: boolean;
  className?: string;
}

const CONFETTI_COLORS = [CREAM_LIGHT, CORAL, SAGE, BRASS, GLOW_DEEP, CORAL_DARK, SAGE_LIGHT] as const;

const CONFETTI = Array.from({ length: 34 }, (_, i) => {
  const band = noise(i, 1);
  const x = r2(14 + noise(i, 2) * 292);
  /** Thick over the roofline, thinning toward the ground so the restored facade stays clear. */
  const y = r2(10 + Math.pow(band, 1.7) * 230);
  return {
    x,
    y,
    kind: i % 5,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length]!,
    angle: Math.round(noise(i, 3) * 180 - 90),
    size: r2(3 + noise(i, 4) * 2.6),
    drift: Math.round((noise(i, 5) - 0.5) * 30),
    spin: Math.round(120 + noise(i, 6) * 260),
    delay: Math.round(noise(i, 7) * 2400),
  };
});

const SPARKS: readonly [number, number, number][] = [
  [62, 54, 9],
  [258, 44, 11],
  [160, 22, 8],
  [36, 132, 6],
  [292, 128, 7],
  [112, 92, 5],
  [214, 88, 6],
  [160, 210, 5],
  [84, 196, 4.6],
  [242, 200, 5],
];

/**
 * The restored-building celebration layer, sized to the building art's `0 0 320 280` frame so
 * it stacks right over any building: a warm golden radial glow behind the facade's center,
 * four-point sparkles, and mid-century confetti (cream, coral, sage and brass squares, dots,
 * streamers and little stars) gathered over the roofline and thinning toward the ground. Pieces
 * carry `pc-r66-glow`, `pc-r66-sparkle` and `pc-r66-confetti` classes with `--pc-delay`,
 * `--pc-drift` and `--pc-spin` custom properties; `animated` ships the matching keyframes.
 */
export function BuildingCelebrationOverlay({
  animated,
  className,
  ...svg
}: BuildingCelebrationOverlayProps) {
  const id = useMapSvgId("building-celebration", 0);
  const glow = `${id}-glow`;
  const ground = `${id}-ground`;
  const confettiClass = animated ? "pc-r66-confetti" : undefined;
  return (
    <svg
      viewBox="0 0 320 280"
      aria-hidden="true"
      className={className}
      style={{ pointerEvents: "none" }}
      {...svg}
    >
      <defs>
        <radialGradient id={glow} cx="160" cy="140" r="168" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.46" />
          <stop offset="0.38" stopColor={GLOW} stopOpacity="0.4" />
          <stop offset="0.72" stopColor={GLOW_DEEP} stopOpacity="0.14" />
          <stop offset="1" stopColor={GLOW_DEEP} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ground} cx="160" cy="252" r="150" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 189) scale(1 0.25)">
          <stop offset="0" stopColor={GLOW} stopOpacity="0.5" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
      </defs>
      {animated && <style>{MOTION}</style>}
      <g className={animated ? "pc-r66-glow" : undefined} style={{ mixBlendMode: "screen" }}>
        <rect width="320" height="280" fill={`url(#${glow})`} />
        <rect width="320" height="280" fill={`url(#${ground})`} />
      </g>
      <g>
        {CONFETTI.map((c, i) => {
          const style = {
            ...delay(c.delay),
            "--pc-drift": `${c.drift}px`,
            "--pc-spin": `${c.spin}deg`,
          } as CSSProperties;
          const t = `rotate(${c.angle} ${c.x} ${c.y})`;
          const edge = c.color === CREAM_LIGHT ? BRASS : mix(c.color, BROWN, 0.35);
          switch (c.kind) {
            case 0:
              return (
                <rect
                  key={i}
                  className={confettiClass}
                  style={style}
                  x={r2(c.x - c.size)}
                  y={r2(c.y - c.size * 0.5)}
                  width={r2(c.size * 2)}
                  height={r2(c.size)}
                  rx="0.6"
                  fill={c.color}
                  stroke={edge}
                  strokeWidth="0.5"
                  transform={t}
                />
              );
            case 1:
              return (
                <circle key={i} className={confettiClass} style={style} cx={c.x} cy={c.y} r={r2(c.size * 0.62)} fill={c.color} stroke={edge} strokeWidth="0.5" />
              );
            case 2:
              return (
                <path
                  key={i}
                  className={confettiClass}
                  style={style}
                  d={`M${r2(c.x - c.size * 1.6)} ${c.y}q${r2(c.size * 0.8)} ${r2(-c.size * 1.2)} ${r2(c.size * 1.6)} 0t${r2(c.size * 1.6)} 0`}
                  stroke={c.color === CREAM_LIGHT ? BRASS_LIGHT : c.color}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                  transform={t}
                />
              );
            case 3:
              return (
                <path
                  key={i}
                  className={confettiClass}
                  style={style}
                  d={starPath(c.x, c.y, c.size * 1.1, c.size * 0.48)}
                  fill={c.color}
                  stroke={edge}
                  strokeWidth="0.5"
                  strokeLinejoin="round"
                  transform={t}
                />
              );
            default:
              return (
                <path
                  key={i}
                  className={confettiClass}
                  style={style}
                  d={`M${c.x} ${r2(c.y - c.size)}l${r2(c.size * 0.9)} ${r2(c.size)} ${r2(-c.size * 0.9)} ${r2(c.size)} ${r2(-c.size * 0.9)} ${r2(-c.size)}z`}
                  fill={c.color}
                  stroke={edge}
                  strokeWidth="0.5"
                  transform={t}
                />
              );
          }
        })}
      </g>
      {SPARKS.map(([x, y, s], i) => (
        <g key={`${x}-${y}`} className={animated ? "pc-r66-sparkle" : undefined} style={delay(i * 180)}>
          <path d={sparkle(x, y, s)} fill={i % 2 ? GLOW_SOFT : GLOW} stroke={GOLD} strokeWidth="0.5" strokeLinejoin="round" />
          <path d={sparkle(x, y, s * 0.4)} fill="white" opacity="0.85" />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * CrewRankBadge
 * ------------------------------------------------------------------------------------------ */

export interface CrewRankBadgeProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** 0 (Apprentice) to 8 (Master of Route 66), or the rank's name. */
  rank: number | CrewRankName;
  /** The promotion ribbon with the rank's name under the patch. */
  showRibbon?: boolean;
  className?: string;
}

interface Tier {
  edge: string;
  edgeThread: string;
  ring: string;
  ringText: string;
  field: string;
  emblem: string;
  emblemDark: string;
  chevron: string;
  ribbon: string;
  ribbonDark: string;
  ribbonText: string;
}

/** Thread colors by rank: cream and copper, then brass, then brown and brass, then gold. */
function tierFor(rank: CrewRankIndex): Tier {
  if (rank === 8) {
    return {
      edge: "#8a5a22",
      edgeThread: GOLD,
      ring: GOLD,
      ringText: BROWN,
      field: CREAM_LIGHT,
      emblem: GOLD,
      emblemDark: GOLD_DARK,
      chevron: GOLD,
      ribbon: "#8a2f24",
      ribbonDark: "#5f1f18",
      ribbonText: BRASS_LIGHT,
    };
  }
  if (rank >= 6) {
    return {
      edge: BROWN,
      edgeThread: BRASS,
      ring: BROWN_SOFT,
      ringText: BRASS_LIGHT,
      field: "#f3e6cc",
      emblem: BRASS,
      emblemDark: mix(BRASS, BROWN, 0.45),
      chevron: BRASS,
      ribbon: BROWN,
      ribbonDark: mix(BROWN, "#000000", 0.3),
      ribbonText: BRASS_LIGHT,
    };
  }
  if (rank >= 3) {
    return {
      edge: BROWN,
      edgeThread: BRASS_LIGHT,
      ring: BRASS,
      ringText: CREAM_LIGHT,
      field: CREAM_LIGHT,
      emblem: COPPER,
      emblemDark: mix(COPPER, BROWN, 0.45),
      chevron: BRASS,
      ribbon: mix(BROWN, COPPER, 0.25),
      ribbonDark: BROWN,
      ribbonText: CREAM_LIGHT,
    };
  }
  return {
    edge: BROWN,
    edgeThread: CREAM_EDGE,
    ring: CREAM_SHADE,
    ringText: BROWN,
    field: CREAM_LIGHT,
    emblem: COPPER,
    emblemDark: mix(COPPER, BROWN, 0.45),
    chevron: COPPER,
    ribbon: BROWN_SOFT,
    ribbonDark: mix(BROWN_SOFT, "#000000", 0.3),
    ribbonText: CREAM_LIGHT,
  };
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"] as const;

const CX = 80;
const CY = 78;

/**
 * The crew's embroidered service patch for one of the nine ranks, with its promotion ribbon. A
 * round twill patch with a merrowed brown edge and a thread ring lettered ROUTE 66 REPAIR CREW and
 * the rank's grade; the crossed-wrench crew emblem; chevrons stitched under it (one for Helper,
 * up to three from Senior Journeyman), and a crown of stars from Foreman on. Chief Engineer and
 * Master add a brass gear and a laurel wreath; Master of Route 66 is gold thread throughout,
 * with a Route 66 shield on the gear, five stars and a sunburst behind the patch.
 */
export function CrewRankBadge({ rank, showRibbon = true, className, ...svg }: CrewRankBadgeProps) {
  const index = crewRankIndex(rank);
  const name = CREW_RANKS[index];
  const tier = tierFor(index);
  const id = useMapSvgId("crew-rank", index);
  const ids = {
    twill: `${id}-twill`,
    top: `${id}-arc-top`,
    bottom: `${id}-arc-bottom`,
    sheen: `${id}-sheen`,
    halo: `${id}-halo`,
  };
  const chevrons = Math.min(index, 3);
  const stars = Math.max(0, index - 3);
  const master = index === 8;
  const gear = index >= 6;
  const laurel = index >= 6;

  return (
    <svg
      viewBox={`0 0 160 ${showRibbon ? 182 : 160}`}
      role="img"
      aria-label={`Crew rank ${index}: ${name}`}
      textRendering="geometricPrecision"
      className={className}
      {...svg}
    >
      <defs>
        <pattern id={ids.twill} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <path d="M0 0.75h3" stroke={BROWN} strokeWidth="0.5" opacity="0.1" />
          <path d="M0 2.25h3" stroke="white" strokeWidth="0.5" opacity="0.25" />
        </pattern>
        <path id={ids.top} d={`M${CX - 50.4} ${CY}A50.4 50.4 0 0 1 ${CX + 50.4} ${CY}`} />
        <path id={ids.bottom} d={`M${CX - 56.4} ${CY}A56.4 56.4 0 0 0 ${CX + 56.4} ${CY}`} />
        <linearGradient id={ids.sheen} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor={BROWN} stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id={ids.halo}>
          <stop offset="0.55" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
      </defs>

      {master && <Sunburst />}
      {master && <circle cx={CX} cy={CY} r="78" fill={`url(#${ids.halo})`} />}
      {laurel && <Laurel color={master ? GOLD : SAGE} dark={master ? GOLD_DARK : SAGE_DARK} />}

      <ellipse cx={CX + 1.6} cy={CY + 3} rx="62" ry="62" fill={SHADOW} />
      {/* Merrowed edge: the overlocked border thread. */}
      <circle cx={CX} cy={CY} r="62" fill={tier.edge} />
      <circle
        cx={CX}
        cy={CY}
        r="60.2"
        fill="none"
        stroke={tier.edgeThread}
        strokeWidth="3.2"
        strokeDasharray="0.9 1.3"
        opacity="0.75"
      />
      {/* Lettered thread ring. */}
      <circle cx={CX} cy={CY} r="58" fill={tier.ring} />
      <circle cx={CX} cy={CY} r="58" fill={`url(#${ids.twill})`} />
      <text
        fontFamily={SANS}
        fontWeight="800"
        fontSize="7.2"
        letterSpacing="1.5"
        fill={tier.ringText}
      >
        <textPath href={`#${ids.top}`} startOffset="50%" textAnchor="middle">
          ROUTE 66 REPAIR CREW
        </textPath>
      </text>
      <text fontFamily={SANS} fontWeight="800" fontSize="6.6" letterSpacing="1.6" fill={tier.ringText}>
        <textPath href={`#${ids.bottom}`} startOffset="50%" textAnchor="middle">
          {`GRADE ${ROMAN[index]}`}
        </textPath>
      </text>
      {[-1, 1].map((side) => (
        <path
          key={side}
          d={starPath(CX + side * 53.4, CY + 0.4, 2.8, 1.2)}
          fill={tier.ringText}
        />
      ))}
      {/* Twill field with a running-stitch border. */}
      <circle cx={CX} cy={CY} r="47" fill={tier.edge} />
      <circle cx={CX} cy={CY} r="45.8" fill={tier.field} />
      <circle cx={CX} cy={CY} r="45.8" fill={`url(#${ids.twill})`} />
      <circle
        cx={CX}
        cy={CY}
        r="43.4"
        fill="none"
        stroke={tier.emblemDark}
        strokeWidth="0.7"
        strokeDasharray="2.2 1.6"
        opacity="0.7"
      />

      {stars > 0 && <StarCrown count={stars} fill={master ? GOLD : BRASS} stroke={tier.edge} />}
      <g transform={`translate(${CX} ${chevrons ? CY - 6 : CY})`}>
        {gear && <Gear color={tier.emblem} dark={tier.emblemDark} />}
        {master ? (
          <RouteShield x={0} y={-1} s={1.34} lit />
        ) : (
          <CrossedWrenches color={gear ? CREAM_LIGHT : tier.emblem} dark={gear ? BROWN : tier.emblemDark} />
        )}
      </g>
      {chevrons > 0 && (
        <Chevrons count={chevrons} y={CY + 18} fill={tier.chevron} stroke={tier.edge} />
      )}
      <circle cx={CX} cy={CY} r="62" fill={`url(#${ids.sheen})`} />

      {showRibbon && (
        <Ribbon name={name} fill={tier.ribbon} dark={tier.ribbonDark} text={tier.ribbonText} master={master} />
      )}
    </svg>
  );
}

function CrossedWrenches({ color, dark }: { color: string; dark: string }) {
  const wrench = (
    <g>
      <rect x="-2.6" y="-13" width="5.2" height="26" rx="2.2" fill={color} stroke={dark} strokeWidth="1" />
      <path
        d="M-6.6 -16.4a7 7 0 0 1 13.2 0l-3 1.2v-4.4h-7.2v4.4z"
        fill={color}
        stroke={dark}
        strokeWidth="1"
        strokeLinejoin="round"
        transform="translate(0 2)"
      />
      <circle cx="0" cy="15" r="4.8" fill={color} stroke={dark} strokeWidth="1" />
      <circle cx="0" cy="15" r="2" fill={dark} />
      <path d="M-0.8 -9v18" stroke="white" strokeWidth="0.9" strokeLinecap="round" opacity="0.5" />
    </g>
  );
  return (
    <g>
      <g transform="rotate(-42)">{wrench}</g>
      <g transform="rotate(42)">{wrench}</g>
      <circle cx="0" cy="0" r="3" fill={dark} />
      <circle cx="0" cy="0" r="1.3" fill={color} />
    </g>
  );
}

function Gear({ color, dark }: { color: string; dark: string }) {
  const teeth = 12;
  const outer = 23;
  const inner = 19;
  const d =
    Array.from({ length: teeth }, (_, i) => {
      const a0 = (i / teeth) * Math.PI * 2;
      const a1 = a0 + (Math.PI * 2) / teeth / 2;
      const w = 0.12;
      const pts = [
        [a0 - w, inner],
        [a0 - w * 0.6, outer],
        [a0 + w * 0.6, outer],
        [a0 + w, inner],
        [a1 + w, inner],
      ] as const;
      return pts
        .map(([a, rad], k) => `${i === 0 && k === 0 ? "M" : "L"}${r2(Math.cos(a) * rad)} ${r2(Math.sin(a) * rad)}`)
        .join("");
    }).join("") + "Z";
  return (
    <g>
      <path d={d} fill={color} stroke={dark} strokeWidth="1" strokeLinejoin="round" />
      <circle r="15" fill={dark} opacity="0.35" />
      <circle r="13.6" fill="none" stroke={dark} strokeWidth="0.6" strokeDasharray="1.6 1.2" />
    </g>
  );
}

function Chevrons({ count, y, fill, stroke }: { count: number; y: number; fill: string; stroke: string }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          d={`M${CX - 17} ${y + i * 6.6 + 7}L${CX} ${y + i * 6.6 - 2}L${CX + 17} ${y + i * 6.6 + 7}V${y + i * 6.6 + 11.4}L${CX} ${y + i * 6.6 + 2.4}L${CX - 17} ${y + i * 6.6 + 11.4}Z`}
          fill={fill}
          stroke={stroke}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
}

function StarCrown({ count, fill, stroke }: { count: number; fill: string; stroke: string }) {
  const spread = 26;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const t = count === 1 ? 0 : i / (count - 1) - 0.5;
        const a = -Math.PI / 2 + ((t * spread * Math.max(1, count - 1)) / 2) * (Math.PI / 180) * 2;
        const x = CX + Math.cos(a) * 36;
        const y = CY + Math.sin(a) * 36;
        return (
          <path
            key={i}
            d={starPath(x, y, count >= 5 && i === 2 ? 5.2 : 4.4, count >= 5 && i === 2 ? 2.2 : 1.86)}
            fill={fill}
            stroke={stroke}
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
}

function Laurel({ color, dark }: { color: string; dark: string }) {
  return (
    <g>
      {[-1, 1].map((side) => (
        <g key={side}>
          <path
            d={`M${CX + side * 26} ${CY + 66}Q${CX + side * 74} ${CY + 46} ${CX + side * 70} ${CY - 18}`}
            stroke={WOOD_DARK}
            strokeWidth="1.4"
            fill="none"
          />
          {Array.from({ length: 8 }, (_, i) => {
            const t = (i + 0.6) / 8.4;
            const u = 1 - t;
            const x = u * u * (CX + side * 26) + 2 * u * t * (CX + side * 74) + t * t * (CX + side * 70);
            const y = u * u * (CY + 66) + 2 * u * t * (CY + 46) + t * t * (CY - 18);
            const tilt = side * (60 - i * 14);
            return (
              <g key={i} transform={`translate(${r2(x)} ${r2(y)}) rotate(${r2(tilt)})`}>
                <ellipse cx={side * -4} cy="0" rx="5" ry="2.2" fill={color} stroke={dark} strokeWidth="0.6" />
                <ellipse cx={side * 4} cy="-1" rx="5" ry="2.2" fill={i % 2 ? mix(color, CREAM, 0.25) : color} stroke={dark} strokeWidth="0.6" />
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

function Sunburst() {
  const rays = 28;
  return (
    <g>
      {Array.from({ length: rays }, (_, i) => {
        const a0 = (i / rays) * Math.PI * 2;
        const a1 = a0 + (Math.PI * 2) / rays / 2;
        const rad = i % 2 ? 71 : 76;
        return (
          <path
            key={i}
            d={`M${CX} ${CY}L${r2(CX + Math.cos(a0) * rad)} ${r2(CY + Math.sin(a0) * rad)}L${r2(CX + Math.cos(a1) * rad)} ${r2(CY + Math.sin(a1) * rad)}Z`}
            fill={i % 2 ? GLOW_DEEP : GOLD}
            opacity="0.75"
          />
        );
      })}
    </g>
  );
}

function Ribbon({
  name,
  fill,
  dark,
  text,
  master,
}: {
  name: string;
  fill: string;
  dark: string;
  text: string;
  master: boolean;
}) {
  const top = 146;
  const h = 22;
  return (
    <g>
      <path d={`M6 ${top + 6}h18v${h}H6l6-${h / 2}z`} fill={dark} />
      <path d={`M154 ${top + 6}h-18v${h}h18l-6-${h / 2}z`} fill={dark} />
      <path d={`M16 ${top + h}l8 6v-6z`} fill={mix(dark, "#000000", 0.3)} />
      <path d={`M144 ${top + h}l-8 6v-6z`} fill={mix(dark, "#000000", 0.3)} />
      <path d={`M16 ${top}H144V${top + h}H16Z`} fill={fill} />
      <path d={`M16 ${top + 2}H144M16 ${top + h - 2}H144`} stroke={master ? GOLD : BRASS} strokeWidth="0.7" strokeDasharray="2 1.4" />
      {master && (
        <>
          <path d={starPath(12.6, top + 6 + h / 2, 2.6, 1.1)} fill={GOLD} />
          <path d={starPath(147.4, top + 6 + h / 2, 2.6, 1.1)} fill={GOLD} />
        </>
      )}
      <text
        x="80.15"
        y={top + 15.4}
        textAnchor="middle"
        fontFamily={SERIF}
        fontWeight="800"
        fontSize="11.4"
        letterSpacing="0.3"
        fill={text}
      >
        {name}
      </text>
      <path d={`M16 ${top}H144`} stroke="white" strokeWidth="0.8" opacity="0.18" />
    </g>
  );
}
