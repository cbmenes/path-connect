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
import { BROWN, CORAL, CREAM_LIGHT, GOLD, SHADOW, svgId, WOOD } from "./palette";

const SKIN = "#f2c6a0";
const SKIN_SHADE = "#dfa682";
const SKIN_DEEP = "#bf8460";
const HAIR = "#9a5230";
const HAIR_DARK = "#73391f";
const HAIR_LIGHT = "#c0764a";
const LIPSTICK = "#c8423c";
const LENS = "#2f4d5c";
const LENS_LIGHT = "#5f8fa6";
const FRAME = "#3b2a26";
const PEARL = "#f7f1e6";

const SCARF_DOTS: [number, number][] = [
  [44, 46],
  [52, 40],
  [61, 37],
  [70, 40],
  [77, 47],
  [48, 54],
  [57, 46],
  [66, 46],
  [73, 54],
  [39, 58],
  [81, 59],
  [36, 70],
  [84, 71],
  [38, 82],
  [82, 83],
];

const CURLS = [46, 51.4, 56.8, 63.2, 68.6, 74];

/**
 * Dotty Carmichael: runs the boat rental and snack shack on the beach. A lake-blue polka-dot
 * headscarf with a pennant-red border tied under the chin over auburn pin curls, cat-eye
 * sunglasses, a red-lipstick grin, pearl studs and a crisp white blouse with a pointed collar,
 * red piping and a bluebird brooch.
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
        <circle cx="60" cy="58" r="36" fill="#f6ead6" opacity="0.85" />

        <path d="M14 140v-14c2-17 16-27 32-29h28c16 2 30 12 32 29v14z" fill={BIRCH} />
        <path d="M106 140v-14c-2-14-10-22-20-26 8 6 12 14 12 26v14z" fill={BIRCH_SHADE} />
        <path
          d="M20 124c2-9 8-16 18-20"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M60 104v30" stroke={BIRCH_SHADE} strokeWidth="1" />
        {[112, 122].map((y) => (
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

        <path d="M52 86h16v12c-4 5-12 5-16 0z" fill={SKIN_SHADE} />
        <path d="M51 96c3 4 6 6 9 7 3-1 6-3 9-7l1 4c-3 4-7 6-10 7-3-1-7-3-10-7z" fill={SKIN} />

        <path d="M50 96l10 9-13 9-11-12c4-3 9-5 14-6z" fill={BIRCH} />
        <path d="M70 96l-10 9 13 9 11-12c-4-3-9-5-14-6z" fill={BIRCH} />
        <path
          d="M50 96l10 9-13 9-11-12M70 96l-10 9 13 9 11-12"
          stroke={PENNANT}
          strokeWidth="1.2"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M47 114l-2 1M73 114l2 1" stroke={BIRCH_SHADE} strokeWidth="0.8" />

        <g transform="translate(80 118)">
          <ellipse cx="0" cy="0" rx="4.4" ry="2.8" fill={LAKE} />
          <path d="M-1 0c2-1 4 0 4 2-2 1-4 0-4-2z" fill="#d9784e" />
          <circle cx="3.4" cy="-1.6" r="1.8" fill={LAKE} />
          <path d="M5 -1.8l1.6 0.4-1.6 0.6z" fill={GOLD} />
          <path d="M-4.4 0.6l-2.6 1.4 0.6-2z" fill={LAKE_DARK} />
          <circle cx="3.8" cy="-1.9" r="0.4" fill={BROWN} />
        </g>

        <path
          d="M33 74c-2-16 2-34 12-42 9-6 21-6 30 0 10 8 14 26 12 42l-6 14H39z"
          fill={LAKE_LIGHT}
        />
        <path d="M80 50c5 8 7 18 6 26l-5 12h-6c5-10 6-24 5-38z" fill={LAKE} opacity="0.35" />

        <path d="M42 66c0-14 8-22 18-22s18 8 18 22v7c0 12-8 19-18 19s-18-7-18-19z" fill={SKIN} />
        <path
          d="M73 54c4 6 5 14 4 21-2 8-7 13-14 15 7-5 11-11 11-20 0-6-1-11-1-16z"
          fill={SKIN_SHADE}
          opacity="0.45"
        />

        <path d="M41 70c-3-2-3 8 1 9M79 70c3-2 3 8-1 9" fill={HAIR} />
        {CURLS.map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={i % 2 ? 51.6 : 52.4} r="3.4" fill={HAIR} />
            <path
              d={`M${cx - 1.6} ${i % 2 ? 51 : 51.8}a1.8 1.8 0 1 1 2.6 2`}
              stroke={HAIR_DARK}
              strokeWidth="0.8"
              fill="none"
            />
            <path
              d={`M${cx - 2} ${i % 2 ? 49.6 : 50.4}q1.4-1 3 -0.4`}
              stroke={HAIR_LIGHT}
              strokeWidth="0.6"
              fill="none"
            />
          </g>
        ))}
        <path d="M38 70c-1-4 1-9 4-12 1 4 1 9 0 13zM82 70c1-4-1-9-4-12-1 4-1 9 0 13z" fill={HAIR} />

        <path
          d="M37 58c1-16 10-26 23-26s22 10 23 26c-8-6-15-8-23-8s-15 2-23 8z"
          fill={LAKE_LIGHT}
        />
        <path
          d="M37 58c8-6 15-8 23-8s15 2 23 8"
          stroke={PENNANT}
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M37.4 56.4c8-5.6 14.6-7.4 22.6-7.4s14.6 1.8 22.6 7.4"
          stroke="white"
          strokeWidth="0.6"
          strokeDasharray="1.4 1.4"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M34 62c-1 10 1 20 5 26l4-2c-3-7-5-16-4-24zM86 62c1 10-1 20-5 26l-4-2c3-7 5-16 4-24z"
          fill={LAKE_LIGHT}
        />
        <path
          d="M39 64c-1 8 1 16 4 22M81 64c1 8-1 16-4 22"
          stroke={PENNANT}
          strokeWidth="1.6"
          fill="none"
        />
        {SCARF_DOTS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.5" fill="white" opacity="0.9" />
        ))}
        <path
          d="M44 38c5-4 10-5 16-5"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />

        <circle cx="42.6" cy="82" r="1.7" fill={PEARL} />
        <circle cx="77.4" cy="82" r="1.7" fill={PEARL} />
        <circle cx="42.1" cy="81.5" r="0.5" fill="white" />
        <circle cx="76.9" cy="81.5" r="0.5" fill="white" />

        <path d="M54 90c2 2 4 4 6 7 2-3 4-5 6-7l3 2c-2 3-5 6-9 9-4-3-7-6-9-9z" fill={PENNANT} />
        <circle cx="60" cy="96.4" r="2.4" fill={PENNANT_DARK} />
        <path d="M58 97l-8 10 4 1 6-8zM62 97l8 10-4 1-6-8z" fill={PENNANT} />
        <path d="M59 98l-6 8M61 98l6 8" stroke={PENNANT_DARK} strokeWidth="0.6" opacity="0.6" />
        <circle cx="54.6" cy="104" r="0.9" fill="white" opacity="0.85" />
        <circle cx="65.4" cy="104" r="0.9" fill="white" opacity="0.85" />

        <path
          d="M46 62.4q4.6-3 9.4-1.2M64.6 61.2q4.8-1.8 9.4 1.2"
          stroke={HAIR_DARK}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M43 65.6c0-1.6 1.2-2.4 3-2.4h8.2c1.6 0 2.4 1 2.2 2.4-0.4 4-3 6.6-6.8 6.6-3.6 0-6.6-2.6-6.6-6.6z"
          fill={LENS}
        />
        <path
          d="M77 65.6c0-1.6-1.2-2.4-3-2.4h-8.2c-1.6 0-2.4 1-2.2 2.4 0.4 4 3 6.6 6.8 6.6 3.6 0 6.6-2.6 6.6-6.6z"
          fill={LENS}
        />
        <path
          d="M45 65c1.4-0.6 4-0.8 6.4-0.6l-5.4 5c-1-1.2-1.4-2.8-1-4.4zM75 65c-1.4-0.6-4-0.8-6.4-0.6l3 3.6"
          fill={LENS_LIGHT}
          opacity="0.75"
        />
        <path
          d="M68 70.4c1 0.6 2 0.8 3 0.6"
          stroke="white"
          strokeWidth="0.6"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M40.4 61.6l3.2 2.2c0.6-0.6 1.4-0.8 2.4-0.8h8.2c1.8 0 3 1.2 2.8 3-0.4 4.6-3.4 7.6-7.6 7.6-4 0-7.6-3-7.6-7.6 0-1-0.6-2.6-1.4-4.4z"
          stroke={FRAME}
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M79.6 61.6l-3.2 2.2c-0.6-0.6-1.4-0.8-2.4-0.8h-8.2c-1.8 0-3 1.2-2.8 3 0.4 4.6 3.4 7.6 7.6 7.6 4 0 7.6-3 7.6-7.6 0-1 0.6-2.6 1.4-4.4z"
          stroke={FRAME}
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M56.8 65.4q3.2-1.6 6.4 0" stroke={FRAME} strokeWidth="1.3" fill="none" />
        <circle cx="41.6" cy="62.6" r="0.7" fill={GOLD} />
        <circle cx="78.4" cy="62.6" r="0.7" fill={GOLD} />

        <circle cx="46.6" cy="78.4" r="3.6" fill={CORAL} opacity="0.45" />
        <circle cx="73.4" cy="78.4" r="3.6" fill={CORAL} opacity="0.45" />
        <path
          d="M60 70q-2 5.6-0.4 7.6 1.8 0.8 3.4-0.2"
          stroke={SKIN_DEEP}
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M51.6 81.2c2.6 6 14.2 6 16.8 0-5.6 1.4-11.2 1.4-16.8 0z" fill={LIPSTICK} />
        <path d="M53 81.8c2.4 3.4 11.6 3.4 14 0-4.6 0.8-9.4 0.8-14 0z" fill="white" />
        <path
          d="M51.6 81.2c3-1.4 5.6-1.8 8.4-0.6 2.8-1.2 5.4-0.8 8.4 0.6"
          stroke={LIPSTICK}
          strokeWidth="1.4"
          fill="none"
        />
        <path
          d="M51.4 80.4q-1 0.4-1.6 1.6M68.6 80.4q1 0.4 1.6 1.6"
          stroke={SKIN_DEEP}
          strokeWidth="0.7"
          strokeLinecap="round"
        />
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
