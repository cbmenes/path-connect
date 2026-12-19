import { useId, type SVGProps } from "react";
import {
  CITY_CREAM,
  CITY_CREAM_SHADE,
  DECO_GOLD,
  DECO_GOLD_DARK,
  DECO_GOLD_LIGHT,
  DEEP_TEAL,
  DEEP_TEAL_DARK,
  DEEP_TEAL_LIGHT,
  MEDIAN_GREEN,
  MEDIAN_GREEN_DARK,
  MIDNIGHT,
  MIDNIGHT_DARK,
  MIDNIGHT_LIGHT,
  PACIFIC,
  PACIFIC_DEEP,
  PACIFIC_FOAM,
  PACIFIC_SKY,
  PACIFIC_SKY_LIGHT,
} from "./pacific-city";
import { SERIF } from "./pacific-city-kit";
import { CORAL, CREAM_LIGHT, SHADOW, svgId, WOOD } from "./palette";

const SKIN = "#f0c9a8";
const SKIN_SHADE = "#dcaa86";
const SKIN_DEEP = "#b98466";
const HAIR = "#d6ad66";
const HAIR_SHADE = "#b58c4a";
const HAIR_DEEP = "#93703a";
const HAIR_SHINE = "#f2da9e";
const BROW = "#8f6a3e";
const LASH = "#2a1d16";
const IRIS = "#4f7a86";
const LIPS = "#b2333c";
const LIPS_LOWER = "#c24a50";
const LIPS_DARK = "#8a2a31";
const PEARL = "#f7f2ea";
const PEARL_SHADE = "#d9d1c4";

/** One poised eye under a soft arched blonde brow, with lid crease and a little winged liner; `side` -1 is her right. */
function Eye({ cx, side, arch = 0 }: { cx: number; side: -1 | 1; arch?: number }) {
  const o = side;
  return (
    <g>
      <path
        d={`M${cx - 3.2} 68.6Q${cx} 65.8 ${cx + 3.2} 68.6Q${cx} 70.2 ${cx - 3.2} 68.6z`}
        fill="white"
      />
      <circle cx={cx + 0.2 * o} cy="68.1" r="1.55" fill={IRIS} />
      <circle cx={cx + 0.2 * o} cy="68.1" r="0.75" fill={LASH} />
      <circle cx={cx + 0.7 * o} cy="67.5" r="0.42" fill="white" />
      <path
        d={`M${cx - 3.6 * o} 68.8Q${cx} 65 ${cx + 3.6 * o} 68.4l${1.5 * o} -1.1`}
        stroke={LASH}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={`M${cx - 2.8 * o} 66.2Q${cx} 64.4 ${cx + 3 * o} 66`}
        stroke={SKIN_DEEP}
        strokeWidth="0.45"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      <path
        d={`M${cx - 3.6 * o} ${62.8 - arch * 0.4}Q${cx + 0.6 * o} ${59.2 - arch} ${cx + 4.4 * o} ${62.6 - arch * 0.3}`}
        stroke={BROW}
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/** A pearl stud with a small pearl drop, hung from the lobe at (`x`, `y`). */
function PearlEarring({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="1.5" fill={PEARL} stroke={PEARL_SHADE} strokeWidth="0.4" />
      <circle cx={x - 0.5} cy={y - 0.5} r="0.5" fill="white" />
      <path d={`M${x} ${y + 1.5}v1.4`} stroke={DECO_GOLD} strokeWidth="0.5" />
      <ellipse
        cx={x}
        cy={y + 4.4}
        rx="1.2"
        ry="1.5"
        fill={PEARL}
        stroke={PEARL_SHADE}
        strokeWidth="0.4"
      />
      <circle cx={x - 0.4} cy={y + 3.9} r="0.4" fill="white" />
    </g>
  );
}

/** Pearls strung along a quadratic from (`x0`, `y`) dipping to `dip` at the center and back up to (`x1`, `y`). */
function PearlStrand({
  x0,
  x1,
  y,
  dip,
  count,
  r,
}: {
  x0: number;
  x1: number;
  y: number;
  dip: number;
  count: number;
  r: number;
}) {
  const cx = (x0 + x1) / 2;
  const cy = 2 * dip - y;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const t = i / (count - 1);
        const u = 1 - t;
        const px = +(u * u * x0 + 2 * u * t * cx + t * t * x1).toFixed(2);
        const py = +(u * u * y + 2 * u * t * cy + t * t * y).toFixed(2);
        return (
          <g key={i}>
            <circle cx={px} cy={py} r={r} fill={PEARL} stroke={PEARL_SHADE} strokeWidth="0.3" />
            <circle cx={px - r * 0.35} cy={py - r * 0.35} r={r * 0.35} fill="white" />
          </g>
        );
      })}
    </g>
  );
}

/**
 * Vivian St. Claire: manager of the Grand Hotel, gracious, poised and a little theatrical.
 * Late forties, fair warm skin, honey-blonde hair set in a 1950s French twist with sculpted
 * side-parted front waves, softly arched brows, classic red lipstick, a beauty mark, a
 * double strand of pearls with pearl drop earrings. A deep-teal sweetheart gown under a
 * midnight-blue stole edged in gold and pinned with a gold brooch. Behind her: the Grand Hotel
 * lobby, a tall arched window onto the Pacific and a palm, cream walls with gold fluting and a
 * deep-teal deco panel with a stepped brass sconce.
 */
export function VivianStClairePortrait({
  showBanner = true,
  ...svg
}: { showBanner?: boolean } & Omit<SVGProps<SVGSVGElement>, "children">) {
  const clip = svgId(useId());
  return (
    <svg
      viewBox={`0 0 120 ${showBanner ? 152 : 132}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label="Vivian St. Claire"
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
      <ellipse cx="60" cy="66" rx="50" ry="58" fill={CITY_CREAM} />
      <g clipPath={`url(#${clip})`}>
        <path d="M0 0H120V132H0z" fill={CITY_CREAM} />
        <path d="M0 0H120V10H0z" fill={DECO_GOLD_LIGHT} opacity="0.55" />
        <path d="M0 10H120" stroke={DECO_GOLD} strokeWidth="1.2" />
        <path
          d="M44 10V132M50 10V132M70 10V132M76 10V132"
          stroke={CITY_CREAM_SHADE}
          strokeWidth="2.4"
        />
        <path d="M47 10V132M73 10V132" stroke={DECO_GOLD} strokeWidth="0.6" opacity="0.7" />

        <path d="M6 132V40Q6 22 21 22Q36 22 36 40V132z" fill={DECO_GOLD} />
        <path d="M9 132V41Q9 25.4 21 25.4Q33 25.4 33 41V132z" fill={PACIFIC_SKY} />
        <path d="M9 41Q9 25.4 21 25.4Q33 25.4 33 41V52H9z" fill={PACIFIC_SKY_LIGHT} opacity="0.7" />
        <path d="M9 66H33V132H9z" fill={PACIFIC} />
        <path d="M9 66H33V70H9z" fill="#4cb3e6" />
        <path d="M9 84H33V132H9z" fill={PACIFIC_DEEP} opacity="0.5" />
        <path
          d="M11 74h6M22 78h8M13 90h5M24 96h6"
          stroke={PACIFIC_FOAM}
          strokeWidth="0.7"
          opacity="0.8"
        />
        <path d="M26 66V48" stroke="#7b6148" strokeWidth="1.2" />
        <path
          d="M26 48q-6-1-9 3M26 48q-5-4-9-2M26 48q4-5 8-4M26 48q6-1 8 3M26 48q0-5 3-7"
          stroke={MEDIAN_GREEN_DARK}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M21 25.4V132M9 52H33M9 86H33" stroke={DECO_GOLD_DARK} strokeWidth="1" />
        <path d="M14 30l-1.2-0.8M30 34l1.2-0.6" stroke="white" strokeWidth="0.5" opacity="0.6" />

        <path d="M86 10H120V132H86z" fill={DEEP_TEAL} />
        <path d="M89 14H117V128H89z" fill="none" stroke={DECO_GOLD} strokeWidth="0.8" />
        <path
          d="M94 20V124M103 20V124M112 20V124"
          stroke={DEEP_TEAL_LIGHT}
          strokeWidth="0.6"
          opacity="0.7"
        />
        <path d="M89 86h28" stroke={DECO_GOLD} strokeWidth="0.8" />
        <path d="M92 92l4-4 4 4 4-4 4 4 4-4 4 4" stroke={DECO_GOLD} strokeWidth="0.7" fill="none" />
        <path d="M96 30h14v16H96z" fill="#ffe7b0" opacity="0.35" />
        <path d="M98 32h10l-1.6 10h-6.8z" fill="#fff0cc" />
        <path d="M97 32h12M99 36h8M100 40h6" stroke={DECO_GOLD_DARK} strokeWidth="0.8" />
        <path d="M103 42v6" stroke={DECO_GOLD_DARK} strokeWidth="1" />
        <path d="M100 48h6" stroke={DECO_GOLD_DARK} strokeWidth="1.4" />

        <path
          d="M98 132q-6-14 4-26M98 132q2-16 12-22M98 132q-12-10-12-24"
          stroke={MEDIAN_GREEN}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M102 106q4-1 6 2M110 110q3 0 4 3M86 108q2-3 5-2"
          stroke={MEDIAN_GREEN_DARK}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M41.4 70C37.4 58 38 42 49 35C57 30 70 29.6 78.6 35C86 40 89 51 87 61C86 68 82 74 76 79L68 84H52L45.6 79C43.4 76.4 42.2 73.4 41.4 70Z"
          fill={HAIR}
        />
        <path
          d="M80 37.6C86.4 45 87.4 58 82.6 68.4M83 44.4C85 50 85 57 82.4 62M46 76c2 2.6 4 4.4 6.4 5.6M74 76c-2 2.6-4 4.4-6.4 5.6"
          stroke={HAIR_DEEP}
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M77.6 38.6C82.2 44 83.2 52 81.4 58"
          stroke={HAIR_SHINE}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />

        <path d="M14 140v-14c2-16 15-26 31-28h30c16 2 29 12 31 28v14z" fill={MIDNIGHT} />
        <path
          d="M106 140v-14c-2-14-10-22-20-26 8 6 12 14 12 26v14z"
          fill={MIDNIGHT_DARK}
          opacity="0.7"
        />
        <path
          d="M20 124c2-9 8-16 18-20"
          stroke={MIDNIGHT_LIGHT}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M40 140L41.6 111.6Q50.4 105.4 60 111.4Q69.6 105.4 78.4 111.6L80 140z"
          fill={DEEP_TEAL}
        />
        <path d="M60 111.4V140" stroke={DEEP_TEAL_DARK} strokeWidth="0.8" />
        <path
          d="M52 118q-2 10-1 22M68 118q2 10 1 22"
          stroke={DEEP_TEAL_DARK}
          strokeWidth="0.6"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M44 114q8 0 12 2"
          stroke={DEEP_TEAL_LIGHT}
          strokeWidth="0.7"
          fill="none"
          opacity="0.8"
        />

        <path
          d="M54.4 84c0.4 6-0.2 9.6-3.4 12.2C47 98 43.4 100 41.6 111.6Q50.4 105.4 60 111.4Q69.6 105.4 78.4 111.6C76.6 100 73 98 69 96.2C65.8 93.6 65.2 90 65.6 84z"
          fill={SKIN}
        />
        <path
          d="M55 97c1.6 2.4 3.2 3.8 5 4.4 1.8-0.6 3.4-2 5-4.4z"
          fill={SKIN_SHADE}
          opacity="0.4"
        />
        <path
          d="M47.6 103.4q5 -1.4 9 0.4M72.4 103.4q-5 -1.4 -9 0.4"
          stroke={SKIN_SHADE}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        <PearlStrand x0={52.6} x1={67.4} y={95.8} dip={101.6} count={11} r={0.95} />
        <PearlStrand x0={50.4} x1={69.6} y={98.2} dip={106.8} count={13} r={1.05} />

        <path
          d="M28 104C36 101 42 103 44.6 108.6L46.4 140H18C18 124 21 110 28 104z"
          fill={MIDNIGHT}
        />
        <path
          d="M92 104C84 101 78 103 75.4 108.6L73.6 140H102C102 124 99 110 92 104z"
          fill={MIDNIGHT}
        />
        <path
          d="M28 104C36 101 42 103 44.6 108.6L46.4 140M92 104C84 101 78 103 75.4 108.6L73.6 140"
          stroke={DECO_GOLD}
          strokeWidth="1.1"
          fill="none"
        />
        <path
          d="M30 112q4 10 5 28M90 112q-4 10-5 28"
          stroke={MIDNIGHT_LIGHT}
          strokeWidth="0.8"
          fill="none"
          opacity="0.8"
        />
        <g transform="translate(44 114)">
          <path
            d="M0 -4.6L1.6 -1.6 4.6 0 1.6 1.6 0 4.6 -1.6 1.6 -4.6 0 -1.6 -1.6z"
            fill={DECO_GOLD}
          />
          <path d="M0 -4.6L1.6 -1.6 4.6 0" stroke={DECO_GOLD_LIGHT} strokeWidth="0.4" fill="none" />
          <rect
            x="-1.5"
            y="-1.5"
            width="3"
            height="3"
            transform="rotate(45)"
            fill={DEEP_TEAL_LIGHT}
          />
          <circle cx="-0.4" cy="-0.6" r="0.45" fill="white" opacity="0.8" />
        </g>

        <ellipse cx="44.4" cy="70.4" rx="2.6" ry="4" fill={SKIN_SHADE} />
        <ellipse cx="75.6" cy="70.4" rx="2.6" ry="4" fill={SKIN_SHADE} />
        <path
          d="M44.6 63.4c0-12 6.8-19.4 15.4-19.4s15.4 7.4 15.4 19.4v5c0 11.4-6.8 19.6-15.4 19.6S44.6 79.8 44.6 68.4z"
          fill={SKIN}
        />
        <path
          d="M46.4 76c1.4 5.6 5 10 9.6 11.4-5.8-0.4-10-5-11.2-11.2z"
          fill={SKIN_SHADE}
          opacity="0.45"
        />
        <ellipse cx="49.6" cy="74.6" rx="3.8" ry="2.4" fill={CORAL} opacity="0.26" />
        <ellipse cx="70.4" cy="74.6" rx="3.8" ry="2.4" fill={CORAL} opacity="0.26" />

        <path
          d="M58.6 68.4c0.2 2-0.1 3.8-0.6 5.4"
          stroke={SKIN_SHADE}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.18"
        />
        <ellipse cx="60" cy="75.4" rx="2.2" ry="1" fill={SKIN_SHADE} opacity="0.28" />
        <path
          d="M57.8 76c0.8 0.5 1.4 0.4 2.2 0.2 0.8 0.2 1.4 0.3 2.2-0.2"
          stroke={SKIN_DEEP}
          strokeWidth="0.65"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M55.4 80.6c1-0.6 2.2-0.9 3.2-0.7 0.6-0.1 1 0.4 1.4 0.4s0.8-0.5 1.4-0.4c1-0.2 2.2 0.1 3.2 0.7-1.4 0.5-3 0.8-4.6 0.8s-3.2-0.3-4.6-0.8z"
          fill={LIPS}
        />
        <path
          d="M55.4 80.6c1.4 0.5 3 0.8 4.6 0.8s3.2-0.3 4.6-0.8c-0.8 2-2.6 3-4.6 3s-3.8-1-4.6-3z"
          fill={LIPS_LOWER}
        />
        <path
          d="M58.4 82.4c1 0.3 2.2 0.3 3.2 0"
          stroke="white"
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M55 80.4c1.6 0.7 3.2 1 5 1s3.4-0.3 5-1"
          stroke={LIPS_DARK}
          strokeWidth="0.45"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M54.4 79.8q-0.5 0.4-0.3 1.1M65.6 79.8q0.5 0.4 0.3 1.1"
          stroke={SKIN_DEEP}
          strokeWidth="0.45"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
        <circle cx="67.8" cy="76.8" r="0.36" fill="#9a6a52" opacity="0.75" />

        <Eye cx={53} side={-1} />
        <Eye cx={67} side={1} arch={1.6} />

        <path
          d="M42.6 68C40.6 56 43 44 52 39.6C59 36.4 70 36.6 76.6 42.4C81 46.6 81.8 54 80 60.8C79.2 64 78 66.4 76.6 68C76.2 62 75 57.6 72 54.6C68.6 51.4 64 50.6 59.6 50.2C56 49.8 53 48 52 45.6C50.6 48.6 48.4 52 46.8 56.4C46 59.6 45.6 63 45.2 66.4Z"
          fill={HAIR}
        />
        <path
          d="M52 45.6C53 48 56 49.8 59.6 50.2C64 50.6 68.6 51.4 72 54.6C75 57.6 76.2 62 76.6 68"
          stroke={HAIR_DEEP}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M50.6 41.6C57 38.4 67 38.6 74 43.4M47 50C48.6 45.6 51.6 42.6 55 41M62 46.6C67.6 46.2 73.4 49.6 76.4 55.6M41.6 62C40.8 56 41.6 50 44 45.6"
          stroke={HAIR_SHADE}
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M52.6 39.8C58 37.6 64.8 37.6 70.4 39.4M57.6 44.2C63 43 69.4 44.8 73.4 49M44.4 58C44.6 53 46.6 48.4 49.8 45M77.8 52C78.8 56 78.8 60 78 63.6"
          stroke={HAIR_SHINE}
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <PearlEarring x={44.6} y={74.2} />
        <PearlEarring x={75.4} y={74.2} />
      </g>
      {showBanner && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={DEEP_TEAL} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={DEEP_TEAL_DARK} opacity="0.6" />
          <path d="M14 135.6h92M14 148.4h92" stroke={DECO_GOLD} strokeWidth="0.6" opacity="0.8" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="7.6"
            fontWeight="700"
            fill={CREAM_LIGHT}
            fontFamily={SERIF}
          >
            Vivian St. Claire
          </text>
        </g>
      )}
    </svg>
  );
}
