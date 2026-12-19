import { useId, type SVGProps } from "react";
import {
  CACTUS,
  CACTUS_DARK,
  DESERT_SAND,
  DESERT_SAND_DARK,
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  DUSK_PINK_LIGHT,
  DUSK_SKY,
  MESA,
  MESA_DARK,
  MESA_LIGHT,
} from "./sagebrush-flats";
import { SERIF } from "./sagebrush-flats-kit";
import { CORAL, CREAM_LIGHT, SHADOW, svgId, WOOD } from "./palette";

const SKIN = "#d9a27c";
const SKIN_SHADE = "#c0865f";
const SKIN_DEEP = "#9e6a48";
const HAIR = "#2b1d18";
const HAIR_SHINE = "#5a4034";
const LASH = "#22160f";
const LIPS = "#b4433f";
const LIPS_LOWER = "#c45a54";
const LIPS_DARK = "#8f3430";
const PEARL = "#f7f2ea";
const SILVER = "#cfd3d4";
const PIPING = "#f3e6d1";

/** One bright eye under a dark arched brow, with a little winged liner; `side` -1 is her right. */
function Eye({ cx, side, arch = 0 }: { cx: number; side: -1 | 1; arch?: number }) {
  const o = side;
  return (
    <g>
      <path
        d={`M${cx - 3.2} 68.6Q${cx} 65.6 ${cx + 3.2} 68.6Q${cx} 70.2 ${cx - 3.2} 68.6z`}
        fill="white"
      />
      <circle cx={cx + 0.2 * o} cy="68" r="1.6" fill="#4a2c1e" />
      <circle cx={cx + 0.2 * o} cy="68" r="0.8" fill={LASH} />
      <circle cx={cx + 0.7 * o} cy="67.4" r="0.45" fill="white" />
      <path
        d={`M${cx - 3.6 * o} 68.8Q${cx} 64.8 ${cx + 3.6 * o} 68.4l${1.4 * o} -1`}
        stroke={LASH}
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={`M${cx - 3.6 * o} ${62.8 - arch * 0.4}Q${cx + 0.4 * o} ${59.4 - arch} ${cx + 4.2 * o} ${62.4 - arch * 0.3}`}
        stroke={HAIR}
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/** A turquoise-and-silver drop earring hung from the lobe at (`x`, `y`). */
function Earring({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="1.1" fill={SILVER} />
      <path d={`M${x} ${y + 1}v1.6`} stroke={SILVER} strokeWidth="0.6" />
      <path
        d={`M${x} ${y + 2.4}c1.8 1.6 2.4 3.4 2.4 4.6a2.4 2.4 0 0 1-4.8 0c0-1.2 0.6-3 2.4-4.6z`}
        fill={DESERT_TURQUOISE}
        stroke={SILVER}
        strokeWidth="0.6"
      />
      <circle cx={x - 0.7} cy={y + 6} r="0.5" fill="white" opacity="0.7" />
    </g>
  );
}

function Snap({ x, y, r = 1.5 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 0.4} fill={SILVER} />
      <circle cx={x} cy={y} r={r} fill={PEARL} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="white" />
    </g>
  );
}

/**
 * Lulu Delgado: runs the Starlight Motor Court office and its little café, friendly and quick
 * with a joke. Mid-forties, warm olive-tan skin, dark glossy hair set in soft 1950s waves with a
 * side part, arched brows, red lipstick and turquoise drop earrings. A turquoise western shirt
 * with cream piping, a pointed yoke and pearl snaps, a mesa-red neckerchief knotted at the
 * collar. Behind her: the desert at dusk, red mesas and a saguaro under a pink sky.
 */
export function LuluDelgadoPortrait({
  showBanner = true,
  ...svg
}: { showBanner?: boolean } & Omit<SVGProps<SVGSVGElement>, "children">) {
  const clip = svgId(useId());
  return (
    <svg
      viewBox={`0 0 120 ${showBanner ? 152 : 132}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label="Lulu Delgado"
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
      <ellipse cx="60" cy="66" rx="50" ry="58" fill={DUSK_SKY} />
      <g clipPath={`url(#${clip})`}>
        <path d="M0 0H120V40H0z" fill="#e9b3a4" opacity="0.55" />
        <path d="M0 40H120V62H0z" fill={DUSK_PINK_LIGHT} opacity="0.6" />
        <path d="M0 62H120V80H0z" fill="#f8dcc2" opacity="0.7" />
        <path d="M92 20l0.9 2.2 2.2 0.9-2.2 0.9-0.9 2.2-0.9-2.2-2.2-0.9 2.2-0.9z" fill="white" />
        <circle cx="26" cy="30" r="0.6" fill="white" opacity="0.8" />
        <path d="M0 84V72H8L11 66H28L31 72H36V84z" fill={MESA} />
        <path d="M28 66L31 72H36V84H30z" fill={MESA_DARK} opacity="0.55" />
        <path d="M11 66H28" stroke={MESA_LIGHT} strokeWidth="0.8" />
        <path d="M84 84V70L88 64H106L110 70H114L117 76H120V84z" fill={MESA} />
        <path d="M106 64L110 70H114L117 76H120V84H108z" fill={MESA_DARK} opacity="0.55" />
        <path d="M88 64H106" stroke={MESA_LIGHT} strokeWidth="0.8" />
        <path d="M0 84q30-3 60-2t60 1V132H0z" fill={DESERT_SAND} />
        <path
          d="M0 88q26-2 52 0M70 90q24-2 50 0"
          stroke={DESERT_SAND_DARK}
          strokeWidth="0.7"
          fill="none"
        />
        <g transform="translate(101 100)">
          <path d="M-2 0V-20q0-2 2-2t2 2V0z" fill={CACTUS} />
          <path d="M-2 -9h-3q-1.6 0-1.6-1.6V-15q0-1.2 1.2-1.2t1.2 1.2v3.4H-2z" fill={CACTUS} />
          <path d="M2 -12h3v-4.4q0-1.2 1.2-1.2t1.2 1.2V-11q0 1.6-1.6 1.6H2z" fill={CACTUS} />
          <path d="M0 -21V0" stroke={CACTUS_DARK} strokeWidth="0.5" />
        </g>
        <g transform="translate(12 92)">
          <rect x="0" y="-5" width="7" height="5" fill="#a9d6c2" />
          <path d="M-1 -5l4.5-3.4 4.5 3.4z" fill={MESA} />
          <rect x="9" y="-5" width="7" height="5" fill="#f2b8b0" />
          <path d="M8 -5l4.5-3.4 4.5 3.4z" fill={MESA} />
        </g>

        <path
          d="M60 35.6C49 35.6 39.6 41.6 36 52C33.4 59.6 33.6 66 35.4 72C36.8 77 36.4 81 34.6 85.6C32.8 90.4 32.4 95.4 34 100C35.2 103.6 38.4 105 41.6 104H78.4C81.6 105 84.8 103.6 86 100C87.6 95.4 87.2 90.4 85.4 85.6C83.6 81 83.2 77 84.6 72C86.4 66 86.6 59.6 84 52C80.4 41.6 71 35.6 60 35.6z"
          fill={HAIR}
        />

        <path d="M14 140v-14c2-16 15-26 31-28h30c16 2 29 12 31 28v14z" fill={DESERT_TURQUOISE} />
        <path
          d="M106 140v-14c-2-14-10-22-20-26 8 6 12 14 12 26v14z"
          fill={DESERT_TURQUOISE_DARK}
          opacity="0.7"
        />
        <path
          d="M20 124c2-9 8-16 18-20"
          stroke={DESERT_TURQUOISE_LIGHT}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M18 118Q30 110 41 116L46 122L50 104M102 118Q90 110 79 116L74 122L70 104"
          stroke={PIPING}
          strokeWidth="1.2"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M60 112V140" stroke={DESERT_TURQUOISE_DARK} strokeWidth="1" />
        <path d="M62.4 112V140" stroke={PIPING} strokeWidth="0.5" opacity="0.6" />
        <path
          d="M29 128q7 2.4 14 0M91 128q-7 2.4-14 0"
          stroke={PIPING}
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M34 126.6l2-2.4 2 2.4M86 126.6l-2-2.4-2 2.4"
          stroke={PIPING}
          strokeWidth="0.8"
          fill="none"
        />
        <Snap x={36} y={124.4} r={1.1} />
        <Snap x={84} y={124.4} r={1.1} />
        {[118, 127, 136].map((sy) => (
          <Snap key={sy} x={61.2} y={sy} r={1.3} />
        ))}
        <Snap x={45.6} y={121.4} r={1} />
        <Snap x={74.4} y={121.4} r={1} />

        <path
          d="M54 84c0.4 6-0.4 10.4-4.6 13.6L60 108l10.6-10.4C66.4 94.4 65.6 90 66 84z"
          fill={SKIN}
        />
        <path d="M55 98c1.6 2.6 3.2 5 5 7 1.8-2 3.4-4.4 5-7z" fill={SKIN_SHADE} opacity="0.45" />
        <path d="M53 101.6L60 108l7-6.4 2.4 2.6L60 112l-9.4-7.8z" fill={MESA} />
        <path d="M57.6 108.4l2.4 2.4 2.4-2.4-2.4-2z" fill={MESA_DARK} />
        <path d="M58 111l-2.6 7 3-1.6 1.6 2.6zM62 111l2.6 7-3-1.6-1.6 2.6z" fill={MESA} />
        <path d="M49.2 97.6L60 110l-10.4 6-7.6-11.4c2.2-3 4.6-5.4 7.2-7z" fill={DESERT_TURQUOISE} />
        <path d="M70.8 97.6L60 110l10.4 6 7.6-11.4c-2.2-3-4.6-5.4-7.2-7z" fill={DESERT_TURQUOISE} />
        <path
          d="M49.2 97.6L60 110l-10.4 6-7.6-11.4M70.8 97.6L60 110l10.4 6 7.6-11.4"
          stroke={PIPING}
          strokeWidth="0.9"
          strokeLinejoin="round"
          fill="none"
        />

        <ellipse cx="44.4" cy="70.4" rx="2.6" ry="4" fill={SKIN_SHADE} />
        <ellipse cx="75.6" cy="70.4" rx="2.6" ry="4" fill={SKIN_SHADE} />
        <path
          d="M44.6 63.4c0-12 6.8-19.4 15.4-19.4s15.4 7.4 15.4 19.4v5c0 11.4-6.8 19.6-15.4 19.6S44.6 79.8 44.6 68.4z"
          fill={SKIN}
        />
        <path
          d="M46.4 76c1.4 5.6 5 10 9.6 11.4-5.8-0.4-10-5-11.2-11.2z"
          fill={SKIN_SHADE}
          opacity="0.5"
        />
        <ellipse cx="49.6" cy="74.6" rx="3.8" ry="2.4" fill={CORAL} opacity="0.3" />
        <ellipse cx="70.4" cy="74.6" rx="3.8" ry="2.4" fill={CORAL} opacity="0.3" />

        <path
          d="M58.6 68.4c0.2 2-0.1 3.8-0.6 5.4"
          stroke={SKIN_SHADE}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.18"
        />
        <ellipse cx="60" cy="75.4" rx="2.2" ry="1" fill={SKIN_SHADE} opacity="0.3" />
        <path
          d="M57.8 76c0.8 0.5 1.4 0.4 2.2 0.2 0.8 0.2 1.4 0.3 2.2-0.2"
          stroke={SKIN_DEEP}
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M55.4 80.6c1-0.5 2.2-0.8 3.2-0.6 0.6-0.1 1 0.3 1.4 0.3s0.8-0.4 1.4-0.3c1-0.2 2.2 0.1 3.2 0.6-1.4 0.5-3 0.8-4.6 0.8s-3.2-0.3-4.6-0.8z"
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
          d="M54.4 80q-0.4 0.4-0.2 1M65.6 80q0.4 0.4 0.2 1"
          stroke={SKIN_DEEP}
          strokeWidth="0.45"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />

        <Eye cx={53} side={-1} />
        <Eye cx={67} side={1} arch={1.4} />

        <path
          d="M43.4 66c-1.4-14 5.6-24.6 17.2-24.6 9.6 0 16.6 5.4 17.8 15.4C73 50 63 47.2 55 49.6 50.4 51.2 46.6 56 46 62c-1.4 1-2.2 2.4-2.6 4z"
          fill={HAIR}
        />
        <path
          d="M50.4 49.4c5.4-3.4 12.6-3 16.6 0.8-3.2-0.2-6.4 0.6-8.8 2.4-2-1.8-4.8-2.8-7.8-3.2z"
          fill={HAIR}
        />
        <path
          d="M47 54c2-5.6 7-9.4 13-9.8M64.6 45c4.6 0.8 8.6 3.6 10.8 7.4M53 49.4c3.6-1.6 8-1.6 11 0"
          stroke={HAIR_SHINE}
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M40.4 50.4C37.6 57 37.4 63.6 39 69.6C40.2 74.6 39.8 79.4 38.2 84C36.8 88.4 36.6 92.6 38 96.4M79.6 50.4C82.4 57 82.6 63.6 81 69.6C79.8 74.6 80.2 79.4 81.8 84C83.2 88.4 83.4 92.6 82 96.4"
          stroke={HAIR_SHINE}
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        <path
          d="M37.2 59.6C36.4 63.4 36.6 67 37.6 70.4M82.8 59.6C83.6 63.4 83.4 67 82.4 70.4M41.6 86.4C40.4 89.6 40.4 93 41.6 96.6M78.4 86.4C79.6 89.6 79.6 93 78.4 96.6"
          stroke={HAIR_SHINE}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <Earring x={44.6} y={74.4} />
        <Earring x={75.4} y={74.4} />
      </g>
      {showBanner && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={MESA} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={MESA_DARK} opacity="0.6" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="7.6"
            fontWeight="700"
            fill={CREAM_LIGHT}
            fontFamily={SERIF}
          >
            Lulu Delgado
          </text>
        </g>
      )}
    </svg>
  );
}
