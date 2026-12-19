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
import { CREAM_LIGHT, GOLD, SHADOW, svgId, WOOD } from "./palette";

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
const SMILE = "#a06a52";
const SUIT = "#2f3a50";
const SUIT_DARK = "#232c3e";
const SUIT_LIGHT = "#46536d";
const VEST = "#36425b";
const SHIRT = "#f8f5ee";
const SHIRT_SHADE = "#dedad0";

/**
 * One steady, kind eye: a narrow, level almond under a thin upper lid, with a soft crease, a
 * heavy straight salt-and-pepper brow set low over it, and gentle crow's feet; `side` -1 is his
 * right.
 */
function Eye({ cx, side }: { cx: number; side: -1 | 1 }) {
  const o = side;
  return (
    <g>
      <path
        d={`M${cx - 3.1} 67.7Q${cx - 0.2} 66.1 ${cx + 3.1} 67.5Q${cx} 68.9 ${cx - 3.1} 67.7z`}
        fill="#fbf8f2"
      />
      <circle cx={cx + 0.1 * o} cy="67.5" r="1.3" fill={IRIS} />
      <circle cx={cx + 0.1 * o} cy="67.5" r="0.62" fill={LASH} />
      <circle cx={cx + 0.5 * o} cy="67.05" r="0.32" fill="white" />
      <path
        d={`M${cx - 3.2} 67.7Q${cx - 0.2} 65.9 ${cx + 3.2} 67.4`}
        stroke={LASH}
        strokeWidth="0.55"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${cx - 3} 66.1Q${cx} 64.9 ${cx + 3.2} 66`}
        stroke={SKIN_DEEP}
        strokeWidth="0.45"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      <path
        d={`M${cx - 2.4} 69.6Q${cx} 70.4 ${cx + 2.6} 69.5M${cx - 1.8} 70.8Q${cx} 71.5 ${cx + 2} 70.7`}
        stroke={SKIN_DEEP}
        strokeWidth="0.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
      <path
        d={`M${cx + 4.1 * o} 66.6l${1.3 * o} -0.6M${cx + 4.2 * o} 67.7l${1.4 * o} 0M${cx + 4 * o} 68.8l${1.2 * o} 0.6`}
        stroke={SKIN_DEEP}
        strokeWidth="0.4"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d={`M${cx - 4.3 * o} 64.9C${cx - 4.6 * o} 63.4 ${cx - 3 * o} 62.5 ${cx - 0.6 * o} 62.4C${cx + 1.8 * o} 62.4 ${cx + 3.8 * o} 62.7 ${cx + 5 * o} 63.8C${cx + 3.6 * o} 64 ${cx + 1.6 * o} 64.2 ${cx - 0.4 * o} 64.6C${cx - 1.8 * o} 64.9 ${cx - 3.2 * o} 65.3 ${cx - 4.3 * o} 64.9Z`}
        fill={BROW}
      />
      <path
        d={`M${cx - 3.8 * o} 63.4l0.2 -0.6M${cx - 2.4 * o} 62.7l0.4 -0.5M${cx + 2.4 * o} 62.6l0.6 -0.2M${cx + 4.2 * o} 63.3l0.5 0.1`}
        stroke={BROW}
        strokeWidth="0.45"
        strokeLinecap="round"
      />
      <path
        d={`M${cx - 2.8 * o} 63.6l1 -0.4M${cx - 0.4 * o} 63.2l1.2 -0.2M${cx + 2 * o} 63.2l1 0M${cx - 1.6 * o} 64.4l1.1 -0.3`}
        stroke={SILVER}
        strokeWidth="0.32"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d={`M${cx - 4 * o} 64.9C${cx - 1.6 * o} 64.5 ${cx + 2 * o} 64.1 ${cx + 4.6 * o} 63.9`}
        stroke={HAIR_PEPPER}
        strokeWidth="0.35"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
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
          d="M41.4 66V51.6C41.4 44.4 45.8 39.4 52 38.2C56 37.4 64 37.4 68 38.2C74.2 39.4 78.6 44.4 78.6 51.6V66C78.4 69.6 77.6 72.2 76.2 74H43.8C42.4 72.2 41.6 69.6 41.4 66z"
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
          d="M42.6 60C42.6 48.4 50 42.2 60 42.2S77.4 48.4 77.4 60V70.4C77.4 75.8 76.6 79.6 74.8 82.6C72.8 85.8 69.4 88.2 64.6 89.2C62.8 89.5 57.2 89.5 55.4 89.2C50.6 88.2 47.2 85.8 45.2 82.6C43.4 79.6 42.6 75.8 42.6 70.4z"
          fill={SKIN}
        />
        <path
          d="M75 66V70.4C75 75.4 74.2 79 72.6 81.8C70.8 84.8 67.8 87.2 63.4 88.6C68.4 88 72.2 85.6 74.6 82.4C76.6 79.4 77.4 75.6 77.4 70.4V66z"
          fill={SKIN_SHADE}
          opacity="0.34"
        />
        <path
          d="M45.4 73.4c2.4 1.6 4.8 2.2 7.4 2.2M74.6 73.4c-2.4 1.6-4.8 2.2-7.4 2.2"
          stroke={SKIN_SHADE}
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
          opacity="0.32"
        />
        <path
          d="M52.4 53.6c4.8-0.9 10.4-0.9 15.2 0M53.4 56.2c4.2-0.8 9-0.8 13.2 0M55 58.6c3.4-0.5 6.6-0.5 10 0"
          stroke={SKIN_DEEP}
          strokeWidth="0.42"
          strokeLinecap="round"
          fill="none"
          opacity="0.24"
        />
        <path
          d="M46.4 80.8c1.2 2.6 2.8 4.4 4.8 5.8M73.6 80.8c-1.2 2.6-2.8 4.4-4.8 5.8"
          stroke={SKIN_SHADE}
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
        <path
          d="M56.4 87.6c2.4 0.7 4.8 0.7 7.2 0"
          stroke={SKIN_SHADE}
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />
        <path
          d="M60 85.8v1.2"
          stroke={SKIN_SHADE}
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.3"
        />

        <path
          d="M59 66.4c0 3-0.4 5.6-1.4 7.6"
          stroke={SKIN_SHADE}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.2"
        />
        <ellipse cx="60" cy="75.4" rx="3" ry="1.2" fill={SKIN_SHADE} opacity="0.22" />
        <path
          d="M56.6 76.2c0.9 0.7 1.9 0.6 3.4 0.3 1.5 0.3 2.5 0.4 3.4-0.3"
          stroke={SKIN_DEEP}
          strokeWidth="0.65"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M53.6 76.6c-1.4 1.6-1.8 3.6-1.2 5.6M66.4 76.6c1.4 1.6 1.8 3.6 1.2 5.6"
          stroke={SKIN_DEEP}
          strokeWidth="0.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.3"
        />

        <path
          d="M55.4 82.2c1.6 1.1 3 1.5 4.6 1.5s3-0.4 4.6-1.5"
          stroke={SMILE}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M57.8 84.8c1.4 0.5 3 0.5 4.4 0"
          stroke={SKIN_SHADE}
          strokeWidth="0.55"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        <path
          d="M53.2 81.4C53.4 78.6 56.2 77 60 77.8C63.8 77 66.6 78.6 66.8 81.4C66.2 82.4 64.8 82.8 63.4 82.4C62.2 82 61 81.8 60 82.1C59 81.8 57.8 82 56.6 82.4C55.2 82.8 53.8 82.4 53.2 81.4z"
          fill={MUSTACHE}
        />
        <path
          d="M55 80.6l0.6-1.4M56.6 80.4l0.5-1.6M58.2 80.2l0.3-1.6M61.8 80.2l-0.3-1.6M63.4 80.4l-0.5-1.6M65 80.6l-0.6-1.4"
          stroke={HAIR_PEPPER}
          strokeWidth="0.35"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d="M55.8 78.8C57.2 78.2 58.6 78.2 59.8 78.6M60.2 78.6C61.4 78.2 62.8 78.2 64.2 78.8"
          stroke={SILVER}
          strokeWidth="0.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path d="M60 78v3.8" stroke={HAIR_PEPPER} strokeWidth="0.3" opacity="0.3" />

        <Eye cx={52.6} side={-1} />
        <Eye cx={67.4} side={1} />

        <path
          d="M41.8 63.2V52.4C41.6 44.8 45.6 39.6 51.6 38C55.6 37 64.2 36.9 68.6 37.8C74.8 39 78.4 44.2 78.2 52V63.2H77.2C76.8 60.8 76.6 58.4 76.4 56.4C76.2 53.6 75.2 51.6 73.2 50.6C69.6 49.4 65.2 48.8 60.6 49C56.2 49.2 52.8 49.6 50.4 50.4C48.6 51 47.2 51.8 46.2 53.2C45 54.8 44.2 57.4 43.8 60.4C43.6 61.4 43.2 62.4 42.8 63.2z"
          fill={HAIR}
        />
        <path
          d="M50.4 50.4C49.6 46.4 49.4 42.6 50.6 39.4"
          stroke={HAIR_PEPPER}
          strokeWidth="0.75"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M50.8 46.2C55.6 43 64.6 42 73.8 44.6M51.4 43C56.2 40.6 63.2 40 70 41"
          stroke={HAIR_SHINE}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M51.2 48.8C56.6 46.4 65.4 45.8 75 47.8M52.6 44.6C58 42.4 66 42.2 72.6 43.6"
          stroke={HAIR_PEPPER}
          strokeWidth="0.55"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        <path
          d="M49.4 46.6C47.6 45 46 44.2 44 44.4M48.6 49.6C46.8 48.6 45 48.4 43.4 49"
          stroke={HAIR_SHINE}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M42 62.8V54.2C42.8 52.8 44 52 45.6 51.8C44.6 54.2 44 57.4 43.6 60.6L42.8 62.8zM78 62.8V54.2C77.2 52.8 76 52 74.6 51.8C75.8 54 76.2 56.6 76.4 58.6L77.2 62.8z"
          fill={SILVER}
          opacity="0.5"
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
