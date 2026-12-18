import { useId, type SVGProps } from "react";
import {
  BIRCH,
  BIRCH_SHADE,
  LAKE,
  LAKE_DARK,
  LAKE_LIGHT,
  PENNANT,
  PENNANT_DARK,
  PINE,
  SKY,
} from "./bluebird-lake";
import { Sailboat, SERIF } from "./bluebird-lake-kit";
import { BROWN, CORAL, CREAM_LIGHT, GOLD, mix, SHADOW, svgId, WOOD } from "./palette";

const SKIN = "#f4cba8";
const SKIN_SHADE = "#e3ad8a";
const SKIN_DEEP = "#c48a66";
const SKIN_GLOW = "#fde3cc";
const HAIR = "#9b4a26";
const HAIR_DARK = "#6e2f17";
const HAIR_LIGHT = "#c9733f";
const IRIS = "#6b4426";
const LASH = "#2e1d16";
const LIPSTICK = "#c43a36";
const LIPSTICK_DARK = "#9c2a28";
const LENS = "#3f6577";
const FRAME = "#3b2a26";
const PEARL = "#f7f1e6";

const r = (n: number) => +n.toFixed(2);

/** Silk-print rosettes on the headscarf band, as (x, y). */
const SCARF_PRINT: [number, number][] = [
  [42.4, 49.6],
  [48.4, 43.8],
  [55.6, 40.6],
  [63.4, 40.4],
  [70.8, 43.2],
  [77, 48.6],
];

/** One almond eye with winged liner and lashes; `side` -1 is her right (viewer's left). */
function Eye({ cx, side }: { cx: number; side: -1 | 1 }) {
  const o = side;
  const outer = cx + 3.8 * o;
  const inner = cx - 3.4 * o;
  return (
    <g>
      <path d={`M${inner} 67.6Q${cx} 63.6 ${outer} 66.8Q${cx} 69.8 ${inner} 67.6z`} fill="white" />
      <circle cx={cx + 0.3 * o} cy="67" r="1.9" fill={IRIS} />
      <circle cx={cx + 0.3 * o} cy="67" r="0.9" fill={LASH} />
      <circle cx={cx + 0.9 * o} cy="66.3" r="0.55" fill="white" />
      <path
        d={`M${inner - 0.2 * o} 67.4Q${cx} 63 ${outer} 66.6l${r(1.8 * o)} -1.6`}
        stroke={LASH}
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={`M${cx + 1.6 * o} 64.6l${r(0.5 * o)} -1.2M${cx + 2.8 * o} 65.2l${r(0.8 * o)} -1.1`}
        stroke={LASH}
        strokeWidth="0.6"
        strokeLinecap="round"
      />
      <path
        d={`M${inner + 0.6 * o} 64.6Q${cx} 62.4 ${outer - 0.2 * o} 64.4`}
        stroke={SKIN_SHADE}
        strokeWidth="0.6"
        fill="none"
        opacity="0.7"
      />
      <path
        d={`M${inner - 0.6 * o} 62.4Q${cx - 0.4 * o} 59.4 ${outer + 0.6 * o} 61.6`}
        stroke={HAIR_DARK}
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/**
 * Dotty Carmichael: runs the boat rental and snack shack on the beach, a bright, confident woman
 * in her early forties. Glossy auburn 1950s waves under a lake-blue silk headscarf knotted at the
 * side, cat-eye sunglasses perched on top, winged liner, classic red lipstick, pearl studs and a
 * crisp white open-collar summer blouse with red piping and a small bluebird brooch.
 */
export function DottyCarmichaelPortrait({
  showBanner = true,
  ...svg
}: { showBanner?: boolean } & Omit<SVGProps<SVGSVGElement>, "children">) {
  const clip = svgId(useId());
  return (
    <svg
      viewBox={`0 0 120 ${showBanner ? 152 : 132}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label="Dotty Carmichael"
      {...svg}
    >
      <defs>
        <clipPath id={clip}>
          <ellipse cx="60" cy="66" rx="50" ry="58" />
        </clipPath>
        <linearGradient id={`${clip}-hair`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={HAIR} />
          <stop offset="0.5" stopColor={mix(HAIR, HAIR_DARK, 0.22)} />
          <stop offset="1" stopColor={HAIR} />
        </linearGradient>
      </defs>
      <ellipse cx="62" cy="69" rx="54" ry="62" fill={SHADOW} />
      <ellipse cx="60" cy="66" rx="54" ry="62" fill={WOOD} />
      <path
        d="M22 26a54 62 0 0 1 40-22"
        stroke={CREAM_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      <ellipse cx="60" cy="66" rx="50" ry="58" fill={SKY} />
      <g clipPath={`url(#${clip})`}>
        <path
          d="M0 80l8-22 8 22zM12 82l7-28 7 28zM96 80l7-26 7 26zM104 84l6-20 6 20z"
          fill={PINE}
          opacity="0.75"
        />
        <path d="M0 82q30-6 60-4t60 2V132H0z" fill={LAKE_LIGHT} />
        <path d="M0 92q30-4 60-2t60 0V132H0z" fill={LAKE} opacity="0.8" />
        <path d="M8 88h10M98 90h12M20 98h8" stroke="white" strokeWidth="0.8" opacity="0.6" />
        <Sailboat x={100} y={88} s={0.36} />
        <circle cx="60" cy="60" r="36" fill="#f6ead6" opacity="0.85" />

        <path d="M37 62c-1.6 14-2.6 28-3 40h52c-0.4-12-1.4-26-3-40z" fill={`url(#${clip}-hair)`} />
        <path
          d="M45 74c-1 9 0 18 3 24M75 74c1 9 0 18-3 24"
          stroke={HAIR}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M36 64c-3-18 7-31 24-31s27 13 24 31c3 10 6 20 3 28-2 6-10 7-13 2 1-8 0-16-3-22H49c-3 6-4 14-3 22-3 5-11 4-13-2-3-8 0-18 3-28z"
          fill={HAIR}
        />
        <path
          d="M37 78c-2 6-2 12 0 15M83 78c2 6 2 12 0 15"
          stroke={HAIR_DARK}
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M33 90c2 5 8 6 11 3M87 90c-2 5-8 6-11 3"
          stroke={HAIR_LIGHT}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />

        <path d="M14 140v-14c2-17 16-27 32-29h28c16 2 30 12 32 29v14z" fill={BIRCH} />
        <path d="M106 140v-14c-2-14-10-22-20-26 8 6 12 14 12 26v14z" fill={BIRCH_SHADE} />
        <path
          d="M20 124c2-9 8-16 18-20"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M54 82c0.4 6.4-0.4 11.4-5.6 15.2L60 114l11.6-16.8C66.4 93.4 65.6 88.4 66 82z"
          fill={SKIN}
        />
        <path
          d="M54.2 88.6c-0.2 3.4-1.2 6.2-3.4 8.4M65.8 88.6c0.2 3.4 1.2 6.2 3.4 8.4"
          stroke={SKIN_SHADE}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />
        <ellipse cx="60" cy="88.4" rx="6.4" ry="2.8" fill={SKIN_SHADE} opacity="0.6" />

        <path d="M48 96l12 18-16 6-9-16c3-4 8-7 13-8z" fill={BIRCH} />
        <path d="M72 96l-12 18 16 6 9-16c-3-4-8-7-13-8z" fill={BIRCH} />
        <path
          d="M48 96l12 18-16 6-9-16M72 96l-12 18 16 6 9-16"
          stroke={PENNANT}
          strokeWidth="1.1"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M60 114v20" stroke={BIRCH_SHADE} strokeWidth="1" />
        {[120, 129].map((y) => (
          <circle
            key={y}
            cx="60"
            cy={y}
            r="1.3"
            fill={BIRCH_SHADE}
            stroke={PENNANT}
            strokeWidth="0.4"
          />
        ))}

        <g transform="translate(73 110) rotate(-16)">
          <ellipse cx="0" cy="0" rx="4.2" ry="2.6" fill={LAKE} />
          <path d="M-1 0c2-1 4 0 4 2-2 1-4 0-4-2z" fill="#d9784e" />
          <circle cx="3.2" cy="-1.5" r="1.7" fill={LAKE} />
          <path d="M4.7 -1.7l1.5 0.4-1.5 0.6z" fill={GOLD} />
          <path d="M-4.2 0.6l-2.4 1.3 0.6-1.9z" fill={LAKE_DARK} />
          <path d="M-2.6 -0.8c1.4-1 3-1 4-0.2" stroke={LAKE_DARK} strokeWidth="0.6" fill="none" />
          <circle cx="3.6" cy="-1.8" r="0.4" fill={BROWN} />
        </g>

        <path
          d="M43.6 64c0-13 7.2-20.4 16.4-20.4S76.4 51 76.4 64v5c0 12-7.6 20.6-16.4 20.6S43.6 81 43.6 69z"
          fill={SKIN}
        />
        <path
          d="M72.4 54c3.6 6 4.6 13 3.8 19.6-1.4 8-6.4 13.6-13 15.4 6.4-4.6 9.8-10.6 10-18.4 0.2-6-0.2-11.6-0.8-16.6z"
          fill={SKIN_SHADE}
          opacity="0.4"
        />
        <path
          d="M45.6 74c1.6 3.4 3.6 5.4 5.6 6.4M74.4 74c-1.6 3.4-3.6 5.4-5.6 6.4"
          stroke={SKIN_SHADE}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <ellipse
          cx="49.4"
          cy="71.6"
          rx="3.4"
          ry="1.6"
          fill={SKIN_GLOW}
          opacity="0.8"
          transform="rotate(-18 49.4 71.6)"
        />
        <ellipse
          cx="70.6"
          cy="71.6"
          rx="3.4"
          ry="1.6"
          fill={SKIN_GLOW}
          opacity="0.8"
          transform="rotate(18 70.6 71.6)"
        />
        <ellipse cx="49" cy="74.4" rx="4" ry="2.6" fill={CORAL} opacity="0.32" />
        <ellipse cx="71" cy="74.4" rx="4" ry="2.6" fill={CORAL} opacity="0.32" />

        <path
          d="M40.6 70c-2-14 4-26 19.4-27 10.6-0.6 19 6 20 17-4-7-9-10.4-15.4-10.6-4.4 3.4-10.6 5.4-17.6 5.6-2.4 4-3.4 9.4-2.6 15-1.6 0-3-0.4-3.8 0z"
          fill={HAIR}
        />
        <path
          d="M44 58c4-1 10-3 14-7M50 48c4-1 8-2 11-4M66 50c4 0 8 2 11 6"
          stroke={HAIR_LIGHT}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M43 64c0-4 1-8 3-10M46.6 54.4c5.6-0.8 11-3 14.6-6"
          stroke={HAIR_DARK}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path d="M77 58c2 4 3 9 2.4 14 1.6 0 3-0.4 3.6 0 1-6 0-11-2-15z" fill={HAIR} />

        <path
          d="M37.4 56c3.6-11 12-17.6 22.6-17.6S79 45 82.6 56l-3.8 1.6C75.6 48.4 68.6 43 60 43s-15.6 5.4-18.8 14.6z"
          fill={LAKE_LIGHT}
        />
        <path
          d="M37.4 56c3.6-11 12-17.6 22.6-17.6S79 45 82.6 56M41.2 57.6C44.4 48.4 51.4 43 60 43s15.6 5.4 18.8 14.6"
          stroke={PENNANT}
          strokeWidth="0.9"
          fill="none"
        />
        {SCARF_PRINT.map(([cx, cy]) => (
          <g key={cx}>
            <circle cx={cx} cy={cy} r="1.3" fill="white" />
            <circle cx={cx} cy={cy} r="0.55" fill={PENNANT} />
          </g>
        ))}
        <path
          d="M82 55c3-2 6-1 6.6 1.6 0.6 2.6-1.6 4.6-4.6 4.2-2.4-0.4-3.6-3.2-2-5.8z"
          fill={LAKE_LIGHT}
          stroke={PENNANT}
          strokeWidth="0.8"
        />
        <path
          d="M86 60c2 4 3.6 9 3 14l-3.4-2c0.4-4 0-8-1.6-11.4z"
          fill={LAKE_LIGHT}
          stroke={PENNANT}
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
        <path
          d="M88 58c3.6 2 6 5.6 7 10l-3.4-0.4c-1-3.4-2.6-6-4.8-7.8z"
          fill={LAKE}
          stroke={PENNANT}
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
        <circle cx="86.6" cy="66" r="0.8" fill="white" />

        <g transform="translate(0 3.4)">
          <path
            d="M47 37.6c0.6-1.6 2-2.4 3.6-2.4h5.6c1.2 0 1.8 0.8 1.6 2-0.4 2.6-2.4 4.2-5 4.2-2.8 0-5.2-1.4-5.8-3.8zM73 37.6c-0.6-1.6-2-2.4-3.6-2.4h-5.6c-1.2 0-1.8 0.8-1.6 2 0.4 2.6 2.4 4.2 5 4.2 2.8 0 5.2-1.4 5.8-3.8z"
            fill={LENS}
            opacity="0.9"
          />
          <path
            d="M44.6 34.6l2.6 1.4c0.6-0.6 1.6-0.8 3.4-0.8h5.6c1.2 0 1.8 0.8 1.6 2-0.4 2.6-2.4 4.2-5 4.2-2.8 0-5.2-1.4-5.8-3.8M75.4 34.6l-2.6 1.4c-0.6-0.6-1.6-0.8-3.4-0.8h-5.6c-1.2 0-1.8 0.8-1.6 2 0.4 2.6 2.4 4.2 5 4.2 2.8 0 5.2-1.4 5.8-3.8M58.2 36.4q1.8-1 3.6 0"
            stroke={FRAME}
            strokeWidth="1.3"
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M49 36.6l3.4 3M65 36.6l2.4 2.2"
            stroke="white"
            strokeWidth="0.6"
            opacity="0.55"
          />
          <circle cx="45.4" cy="35.2" r="0.6" fill={GOLD} />
          <circle cx="74.6" cy="35.2" r="0.6" fill={GOLD} />
        </g>

        <Eye cx={52.6} side={-1} />
        <Eye cx={67.4} side={1} />

        <path
          d="M59.4 72.6q-1 2 0.2 2.8 1.2 0.6 2.6-0.2"
          stroke={SKIN_DEEP}
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M59.6 68.4v4.4"
          stroke={SKIN_GLOW}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.7"
        />

        <path
          d="M53.6 80.4c2-1.6 3.8-2.2 5.2-1.4 0.8 0.4 1.6 0.4 2.4 0 1.4-0.8 3.2-0.2 5.2 1.4-4.2 1-8.6 1-12.8 0z"
          fill={LIPSTICK}
        />
        <path
          d="M53.6 80.4c4.2 1 8.6 1 12.8 0-1.6 4.6-4 6.4-6.4 6.4s-4.8-1.8-6.4-6.4z"
          fill={LIPSTICK}
        />
        <path
          d="M55.2 81.2c3.2 0.8 6.4 0.8 9.6 0-0.8 1.6-2.4 2.2-4.8 2.2s-4-0.6-4.8-2.2z"
          fill="white"
        />
        <path
          d="M57.4 85.2q2.6 0.8 5.2 0"
          stroke={SKIN_GLOW}
          strokeWidth="0.6"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M53.6 80.4c4.2 1 8.6 1 12.8 0"
          stroke={LIPSTICK_DARK}
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M52.4 79.6q0.6 1 1.4 1.2M67.6 79.6q-0.6 1-1.4 1.2"
          stroke={SKIN_DEEP}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="66.4" cy="77" r="0.45" fill={HAIR_DARK} />

        <circle cx="43.8" cy="75.6" r="1.6" fill={PEARL} />
        <circle cx="76.2" cy="75.6" r="1.6" fill={PEARL} />
        <circle cx="43.3" cy="75.1" r="0.5" fill="white" />
        <circle cx="75.7" cy="75.1" r="0.5" fill="white" />
      </g>
      {showBanner && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={PENNANT} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={PENNANT_DARK} opacity="0.6" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fill={CREAM_LIGHT}
            fontFamily={SERIF}
          >
            Dotty Carmichael
          </text>
        </g>
      )}
    </svg>
  );
}
