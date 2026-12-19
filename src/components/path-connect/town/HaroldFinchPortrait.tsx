import { useId, type SVGProps } from "react";
import {
  CIVIC_LAWN,
  CIVIC_LAWN_DARK,
  FOOTHILL_TAN,
  FOOTHILL_TAN_DARK,
  FOOTHILL_TAN_LIGHT,
  HARMONY_SKY,
  HARMONY_SKY_LIGHT,
  MISSION_STUCCO,
  MISSION_STUCCO_DEEP,
  MISSION_STUCCO_SHADE,
  PALM,
  PALM_DARK,
  TILE_RED,
  TILE_RED_DARK,
} from "./harmony";
import { PalmTree, SERIF, TileRoof } from "./harmony-kit";
import { CORAL, CREAM_LIGHT, GOLD, SHADOW, svgId, WOOD } from "./palette";

const SKIN = "#eebd9a";
const SKIN_SHADE = "#d9a07c";
const SKIN_DEEP = "#b97f5c";
const HAIR = "#a19c94";
const HAIR_SHINE = "#d9d5ce";
const HAIR_PEPPER = "#6f685f";
const SILVER = "#eceae5";
const BROW = "#7d766d";
const MUSTACHE = "#9b958c";
const LASH = "#33261e";
const IRIS = "#55708a";
const LIP = "#c98a76";
const LIP_LOWER = "#d49a86";
const LIP_LINE = "#93594a";
const SUIT = "#2f3a50";
const SUIT_DARK = "#232c3e";
const SUIT_LIGHT = "#46536d";
const VEST = "#36425b";
const SHIRT = "#f8f5ee";
const SHIRT_SHADE = "#dedad0";

/** One kind, attentive eye under a lifted brow, with soft laugh lines; `side` -1 is his right. */
function Eye({ cx, side }: { cx: number; side: -1 | 1 }) {
  const o = side;
  return (
    <g>
      <path
        d={`M${cx - 3.4} 67.6Q${cx} 64.8 ${cx + 3.4} 67.6Q${cx} 69.4 ${cx - 3.4} 67.6z`}
        fill="white"
      />
      <circle cx={cx + 0.1 * o} cy="67.2" r="1.55" fill={IRIS} />
      <circle cx={cx + 0.1 * o} cy="67.2" r="0.75" fill={LASH} />
      <circle cx={cx + 0.6 * o} cy="66.6" r="0.42" fill="white" />
      <path
        d={`M${cx - 3.7} 67.8Q${cx} 64.2 ${cx + 3.7} 67.8`}
        stroke={LASH}
        strokeWidth="0.95"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${cx - 3} 65.4Q${cx} 63.6 ${cx + 3} 65.4`}
        stroke={SKIN_DEEP}
        strokeWidth="0.45"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />
      <path
        d={`M${cx - 2.6} 69.6Q${cx} 70.6 ${cx + 2.6} 69.6M${cx - 2} 70.8Q${cx} 71.6 ${cx + 2} 70.8`}
        stroke={SKIN_DEEP}
        strokeWidth="0.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
      <path
        d={`M${cx + 4.4 * o} 66.8l${1.3 * o} -0.6M${cx + 4.5 * o} 67.8l${1.4 * o} 0M${cx + 4.3 * o} 68.8l${1.2 * o} 0.6`}
        stroke={SKIN_DEEP}
        strokeWidth="0.4"
        strokeLinecap="round"
        opacity="0.32"
      />
      <path
        d={`M${cx - 3.8 * o} 62.4Q${cx - 0.2 * o} 59.8 ${cx + 4.2 * o} 61.8`}
        stroke={BROW}
        strokeWidth="1.95"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${cx - 2.2 * o} 61.2l0.8 -0.5M${cx + 0.4 * o} 60.6l0.9 -0.2M${cx + 2.6 * o} 61l0.8 0.2`}
        stroke={SILVER}
        strokeWidth="0.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
    </g>
  );
}

/** An ear at (`x`, `y`) with a soft inner fold; `side` -1 is his right (the viewer's left). */
function Ear({ x, side }: { x: number; side: -1 | 1 }) {
  const o = side;
  return (
    <g>
      <path
        d={`M${x} 61.4c${2.8 * o} -1 ${4.2 * o} 1.2 ${4 * o} 4.4c${-0.2 * o} 3.2 ${-1.2 * o} 5.8 ${-3.2 * o} 7.6c${-0.6 * o} 0.4 ${-1 * o} 0.2 ${-1.2 * o} -0.4z`}
        fill={SKIN}
      />
      <path
        d={`M${x} 61.4c${2.8 * o} -1 ${4.2 * o} 1.2 ${4 * o} 4.4c${-0.2 * o} 3.2 ${-1.2 * o} 5.8 ${-3.2 * o} 7.6`}
        stroke={SKIN_SHADE}
        strokeWidth="0.5"
        fill="none"
        opacity="0.6"
      />
      <path
        d={`M${x + 0.8 * o} 63.6c${1.4 * o} -0.2 ${2 * o} 1.2 ${1.8 * o} 2.8c${-0.2 * o} 1.6 ${-0.8 * o} 2.8 ${-1.6 * o} 3.6`}
        stroke={SKIN_DEEP}
        strokeWidth="0.55"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
    </g>
  );
}

/**
 * Mayor Harold Finch: Harmony's mayor, earnest and proud, in his late fifties, who gives every
 * visitor a big handshake. Fair, sun-warmed skin, gray-brown hair neatly combed with a side part
 * and silvering temples, a lifted brow and a warm closed-lip smile. A navy three-piece suit with
 * notched lapels, a buttoned vest with a gold watch chain, a white spread-collar shirt, a
 * tile-red polka-dot bow tie, a pocket square and an orange-blossom boutonniere. Behind him:
 * a palm, a stucco arcade under red tiles and the tan foothills under a clear desert sky.
 */
export function HaroldFinchPortrait({
  showBanner = true,
  ...svg
}: { showBanner?: boolean } & Omit<SVGProps<SVGSVGElement>, "children">) {
  const id = svgId(useId());
  const clip = `${id}-clip`;
  const sky = `${id}-sky`;
  return (
    <svg
      viewBox={`0 0 120 ${showBanner ? 152 : 132}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label="Mayor Harold Finch"
      {...svg}
    >
      <defs>
        <clipPath id={clip}>
          <ellipse cx="60" cy="66" rx="50" ry="58" />
        </clipPath>
        <linearGradient id={sky} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={HARMONY_SKY} />
          <stop offset="0.62" stopColor={HARMONY_SKY_LIGHT} />
          <stop offset="1" stopColor="#f1ead9" />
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
      <g clipPath={`url(#${clip})`}>
        <rect x="0" y="0" width="120" height="132" fill={`url(#${sky})`} />
        <path
          d="M14 22h16M86 18h12M90 26h8"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M0 82V70L8 66L16 68L26 60L36 64L44 58L52 62L60 59L68 62L76 58L84 62L94 56L102 61L110 57L120 62V84H0z"
          fill={FOOTHILL_TAN}
        />
        <path
          d="M26 60L36 64L44 58L52 62V84H34zM94 56L102 61L110 57L120 62V84H104z"
          fill={FOOTHILL_TAN_DARK}
          opacity="0.45"
        />
        <path
          d="M8 66L16 68L26 60M84 62L94 56L102 61"
          stroke={FOOTHILL_TAN_LIGHT}
          strokeWidth="0.8"
          fill="none"
        />
        <path d="M0 84h120v48H0z" fill={CIVIC_LAWN} />
        <path
          d="M0 88q30-2 60 0t60 0"
          stroke={CIVIC_LAWN_DARK}
          strokeWidth="0.8"
          fill="none"
          opacity="0.7"
        />

        <PalmTree x={10} y={104} s={0.82} lean={-3} />
        <PalmTree x={110} y={96} s={0.6} lean={3} flip />
        <rect x="84" y="74" width="40" height="28" fill={MISSION_STUCCO} />
        <rect x="84" y="74" width="2" height="28" fill={MISSION_STUCCO_SHADE} />
        <TileRoof x1={81} x2={124} y={75} h={6} inset={2} pitch={2.4} />
        {[90, 102, 114].map((ax) => (
          <path key={ax} d={`M${ax} 100v-12a4 4 0 0 1 8 0v12z`} fill={MISSION_STUCCO_DEEP} />
        ))}
        <path d="M84 100h40" stroke={MISSION_STUCCO_SHADE} strokeWidth="1.4" />
        <rect x="0" y="80" width="18" height="20" fill={MISSION_STUCCO} />
        <TileRoof x1={-2} x2={20} y={81} h={5} inset={2} pitch={2.4} />
        <path d="M4 100v-10a3.4 3.4 0 0 1 6.8 0v10z" fill={MISSION_STUCCO_DEEP} />
        <circle cx="20" cy="98" r="4" fill={PALM_DARK} />
        <circle cx="96" cy="101" r="3.6" fill={PALM} />

        <path
          d="M41.4 64C40.6 54.6 43 45.6 48.6 40.8C54.4 36.2 65.6 36 71.4 40.8C77 45.6 79.4 54.6 78.6 64C78.4 68.4 77.4 71.8 76 74H44C42.6 71.8 41.6 68.4 41.4 64z"
          fill={HAIR}
        />

        <path
          d="M8 140V128C10 112 22 103.4 36.6 100C40.6 99 44 96.6 46.2 88.8L60 97L73.8 88.8C76 96.6 79.4 99 83.4 100C98 103.4 110 112 112 128V140z"
          fill={SUIT}
        />
        <path
          d="M112 140V128C110 113 101 104.6 88 101C97 107 102 116 102 128V140z"
          fill={SUIT_DARK}
          opacity="0.75"
        />
        <path
          d="M16 126c2-10 9-17 20-21"
          stroke={SUIT_LIGHT}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M30 140v-16M90 140v-16" stroke={SUIT_DARK} strokeWidth="0.7" opacity="0.7" />

        <path
          d="M51.6 78C51.8 86 51.4 91.4 50.6 96.6H69.4C68.6 91.4 68.2 86 68.4 78z"
          fill={SKIN}
        />
        <path
          d="M51.6 86.4c5 3.4 11.8 3.4 16.8 0l0.2 3.6c-5.2 2.6-12 2.6-17.2 0z"
          fill={SKIN_SHADE}
          opacity="0.4"
        />

        <path d="M47.6 93L60 100.6L72.4 93L74.2 101L66 128H54L45.8 101z" fill={SHIRT} />
        <path d="M60 104v24" stroke={SHIRT_SHADE} strokeWidth="0.7" />
        <path d="M48.4 104L60 117.6L71.6 104L78 140H42z" fill={VEST} />
        <path d="M48.4 104L60 117.6L71.6 104" stroke={SUIT_DARK} strokeWidth="0.7" fill="none" />
        {[121.4, 126.8, 132.2].map((by) => (
          <g key={by}>
            <circle cx="60" cy={by} r="1.05" fill={SUIT_DARK} />
            <circle cx="59.7" cy={by - 0.3} r="0.35" fill={SUIT_LIGHT} />
          </g>
        ))}
        <path d="M60.8 127.2q3.6 3.2 8.2 1.4" stroke={GOLD} strokeWidth="0.7" fill="none" />
        <path d="M66.6 128.6h4.4" stroke={SUIT_DARK} strokeWidth="0.8" />

        <path
          d="M47.4 92L45.4 89.2L39.4 99.6L42.8 101.6L36.8 106.2L52.4 133.6L56.8 130.6L47.4 95.4z"
          fill={SUIT}
        />
        <path
          d="M72.6 92L74.6 89.2L80.6 99.6L77.2 101.6L83.2 106.2L67.6 133.6L63.2 130.6L72.6 95.4z"
          fill={SUIT}
        />
        <path
          d="M47.4 95.4L56.8 130.6M72.6 95.4L63.2 130.6"
          stroke={SUIT_DARK}
          strokeWidth="0.8"
          fill="none"
        />
        <path
          d="M39.4 99.6L42.8 101.6L36.8 106.2L52.4 133.6M80.6 99.6L77.2 101.6L83.2 106.2L67.6 133.6"
          stroke={SUIT_LIGHT}
          strokeWidth="0.7"
          strokeLinejoin="round"
          fill="none"
          opacity="0.8"
        />
        <circle cx="60" cy="136.4" r="1.4" fill={SUIT_DARK} />

        <path d="M47.2 91.6L59.4 99.6L53.6 104.2z" fill={SHIRT} />
        <path d="M72.8 91.6L60.6 99.6L66.4 104.2z" fill={SHIRT} />
        <path
          d="M47.2 91.6L53.6 104.2L59.4 99.6M72.8 91.6L66.4 104.2L60.6 99.6"
          stroke={SHIRT_SHADE}
          strokeWidth="0.6"
          strokeLinejoin="round"
          fill="none"
        />

        <path d="M60 99.2L52.4 95.2Q50.8 99.2 52.4 103.2z" fill={TILE_RED} />
        <path d="M60 99.2L67.6 95.2Q69.2 99.2 67.6 103.2z" fill={TILE_RED} />
        <path d="M60 99.2L52.4 103.2Q51.4 101 51.6 99.2z" fill={TILE_RED_DARK} opacity="0.45" />
        <path d="M60 99.2L67.6 103.2Q68.6 101 68.4 99.2z" fill={TILE_RED_DARK} opacity="0.45" />
        {[
          [54.6, 97.6],
          [54.4, 100.8],
          [65.4, 97.6],
          [65.6, 100.8],
          [52.8, 99.2],
          [67.2, 99.2],
        ].map(([dx, dy]) => (
          <circle key={`${dx}-${dy}`} cx={dx} cy={dy} r="0.5" fill={CREAM_LIGHT} />
        ))}
        <rect x="58.2" y="97.2" width="3.6" height="4" rx="1.2" fill={TILE_RED_DARK} />

        <path d="M80.6 112.4l2.4-3.6 1.6 2.6 1.8-3 1.4 3.6 1.6-1.8 0.4 2.6z" fill={SHIRT} />
        <path d="M79.6 112.6h11" stroke={SUIT_DARK} strokeWidth="0.8" />
        <g transform="translate(76.4 108)">
          <path d="M-1.6 3.4c-2.2 0.4-3.4-0.6-3.6-2 1.6-0.2 3 0.4 3.6 2z" fill={PALM} />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-1.5"
              rx="1"
              ry="1.6"
              fill={SHIRT}
              transform={`rotate(${a})`}
            />
          ))}
          <circle cx="0" cy="0" r="0.8" fill="#f2d35a" />
        </g>

        <Ear x={42.6} side={-1} />
        <Ear x={77.4} side={1} />
        <path
          d="M42.8 62c0-12.4 7.4-19.6 17.2-19.6S77.2 49.6 77.2 62v8c0 6-1.6 10.6-4.6 14.2-3 3.4-7.2 5.2-12.6 5.2s-9.6-1.8-12.6-5.2c-3-3.6-4.6-8.2-4.6-14.2z"
          fill={SKIN}
        />
        <path
          d="M74.8 67c0.4 6.8-1.2 12.2-4.6 15.8-2 2.2-4.4 3.8-7 4.8 3.6-0.6 6.8-2.4 9.2-5 3.2-3.6 4.8-8.4 4.8-14.2V66.4z"
          fill={SKIN_SHADE}
          opacity="0.3"
        />
        <ellipse cx="48.6" cy="74.2" rx="4.4" ry="2.8" fill={CORAL} opacity="0.07" />
        <ellipse cx="71.4" cy="74.2" rx="4.4" ry="2.8" fill={CORAL} opacity="0.07" />
        <path
          d="M52.8 53.6c4.4-0.9 10-0.9 14.4 0M53.6 56c4-0.8 8.8-0.8 12.8 0M55 58.4c3.4-0.6 6.6-0.6 10 0"
          stroke={SKIN_DEEP}
          strokeWidth="0.42"
          strokeLinecap="round"
          fill="none"
          opacity="0.24"
        />
        <path
          d="M46.6 81c1 2.2 2.4 3.8 4 5M73.4 81c-1 2.2-2.4 3.8-4 5"
          stroke={SKIN_SHADE}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.36"
        />

        <path
          d="M58.8 66.8c0 2.8-0.5 5.2-1.4 7"
          stroke={SKIN_SHADE}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
          opacity="0.2"
        />
        <ellipse cx="60" cy="75.4" rx="2.4" ry="1" fill={SKIN_SHADE} opacity="0.22" />
        <path
          d="M57.4 76.2c0.8 0.5 1.6 0.4 2.6 0.2 1 0.2 1.8 0.3 2.6-0.2"
          stroke={SKIN_DEEP}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M54 76.8c-1.2 1.4-1.6 3-1.2 4.6M66 76.8c1.2 1.4 1.6 3 1.2 4.6"
          stroke={SKIN_DEEP}
          strokeWidth="0.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.3"
        />

        <path
          d="M55.6 80.8c1.4-0.5 2.8-0.8 3.8-0.6 0.3 0 0.4 0.2 0.6 0.2s0.3-0.2 0.6-0.2c1-0.2 2.4 0.1 3.8 0.6-1.4 0.5-2.9 0.7-4.4 0.7s-3-0.2-4.4-0.7z"
          fill={LIP}
        />
        <path
          d="M56.6 81.2c1.1 0.4 2.2 0.6 3.4 0.6s2.3-0.2 3.4-0.6c-0.6 1.1-1.9 1.7-3.4 1.7s-2.8-0.6-3.4-1.7z"
          fill={LIP_LOWER}
          opacity="0.6"
        />
        <path
          d="M55 80.6c1.6 0.8 3.3 1.1 5 1.1s3.4-0.3 5-1.1"
          stroke={LIP_LINE}
          strokeWidth="0.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M55 80.6q-0.6-0.1-0.9-0.8M65 80.6q0.6-0.1 0.9-0.8"
          stroke={SKIN_DEEP}
          strokeWidth="0.45"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M54.6 80.4C55.2 78.4 57.4 77.2 60 77.9C62.6 77.2 64.8 78.4 65.4 80.4C63.8 79.8 61.8 79.9 60 80.4C58.2 79.9 56.2 79.8 54.6 80.4z"
          fill={MUSTACHE}
        />
        <path
          d="M56.4 79C57.4 78.3 58.8 78.2 59.8 78.6M60.2 78.6C61.2 78.2 62.6 78.3 63.6 79"
          stroke={SILVER}
          strokeWidth="0.35"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        <path
          d="M55 80.2C56.6 79.6 58.4 79.7 60 80.2C61.6 79.7 63.4 79.6 65 80.2"
          stroke={HAIR_PEPPER}
          strokeWidth="0.35"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M57.4 86.6c1.8 0.5 3.4 0.5 5.2 0"
          stroke={SKIN_SHADE}
          strokeWidth="0.55"
          strokeLinecap="round"
          fill="none"
          opacity="0.3"
        />

        <Eye cx={52.6} side={-1} />
        <Eye cx={67.4} side={1} />

        <path
          d="M41.8 64.8C40.8 55.2 43 46.8 48.4 41.8C53.6 37.2 61.8 35.4 68 37.2C74.6 39.2 78.8 44.6 79.2 52.4C79.4 56.4 79 60.6 78.2 64.8L76.6 63.8C76.6 59.6 76.4 56.4 75.4 54C74.6 51.8 73.6 50 71.8 49.4C68.6 48.4 64.8 48 60.8 48.2C56.8 48.4 53.6 49 51.4 50.2C50 50.8 49 50.6 48 51.6C46.4 53.2 45.2 56.2 44.6 59.2C44.4 60.8 44.4 62.4 44.4 63.8z"
          fill={HAIR}
        />
        <path
          d="M41.8 65C41.4 61.4 41.6 58 42.4 55.4C43.4 57.6 44.2 60.8 44.4 65zM78.2 65C78.6 61.4 78.4 58 77.6 55.4C76.6 57.6 76.6 60.8 76.6 65z"
          fill={SILVER}
          opacity="0.34"
        />
        <path
          d="M42.8 59.4C43.2 56.4 44.2 53.8 45.8 51.8M77.2 59.4C76.8 56.4 75.8 53.8 74.2 51.8M43.6 62.6C43.8 60.4 44.2 58.6 45 57M76.4 62.6C76.2 60.4 75.8 58.6 75 57"
          stroke={SILVER}
          strokeWidth="0.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M49.6 50.6C50.2 46.4 51.8 43 54.6 40.8"
          stroke={HAIR_PEPPER}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M52.4 47C57 42.6 65.6 41.4 72.4 44M47 48C48.6 44.6 51 42 54 40.4"
          stroke={HAIR_SHINE}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        <path
          d="M54.6 49.2C59.4 46.2 66.4 45.4 72.6 47.2M57 44.4C61.6 42.6 67 42.8 71 44.8"
          stroke={HAIR_PEPPER}
          strokeWidth="0.55"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        <path
          d="M58.6 39.6C64 38.8 70.4 40.4 74.6 44.6"
          stroke={SILVER}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
      </g>
      {showBanner && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={TILE_RED} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={TILE_RED_DARK} opacity="0.6" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="7.6"
            fontWeight="700"
            fill={CREAM_LIGHT}
            fontFamily={SERIF}
          >
            Mayor Harold Finch
          </text>
        </g>
      )}
    </svg>
  );
}
