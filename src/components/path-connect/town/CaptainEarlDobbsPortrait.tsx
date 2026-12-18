import { useId, type SVGProps } from "react";
import {
  NAVY,
  NAVY_DARK,
  NAVY_LIGHT,
  PLAINS_SKY,
  PRAIRIE,
  RIVER,
  RIVER_LIGHT,
  COTTONWOOD,
  STEAMBOAT,
  STEAMBOAT_SHADE,
} from "./riverton";
import { Paddlewheeler, SERIF } from "./riverton-kit";
import { BRASS, CORAL, CREAM_LIGHT, GOLD, SHADOW, svgId, WOOD } from "./palette";

const SKIN = "#eab48e";
const SKIN_SHADE = "#d4976f";
const SKIN_DEEP = "#b87a55";
const BEARD = "#f4f1ea";
const BEARD_SHADE = "#d9d3c7";
const BROW = "#e6e1d6";
const LASH = "#3a2a20";
const VISOR = "#1d2430";
const MOUTH = "#7a3a30";

/** One smiling eye: a crinkled upper lid over a dark iris, with crow's-feet; `side` -1 is his right. */
function Eye({ cx, side }: { cx: number; side: -1 | 1 }) {
  const o = side;
  return (
    <g>
      <path
        d={`M${cx - 3.4} 68.4Q${cx} 65.4 ${cx + 3.4} 68.4Q${cx} 69.8 ${cx - 3.4} 68.4z`}
        fill="white"
      />
      <circle cx={cx + 0.2 * o} cy="67.9" r="1.5" fill={LASH} />
      <circle cx={cx + 0.7 * o} cy="67.4" r="0.45" fill="white" />
      <path
        d={`M${cx - 3.8} 68.6Q${cx} 64.6 ${cx + 3.8} 68.6`}
        stroke={LASH}
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${cx + 4.6 * o} 67.4l${1.6 * o} -0.8M${cx + 4.8 * o} 69.2l${1.8 * o} 0.4`}
        stroke={SKIN_DEEP}
        strokeWidth="0.6"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d={`M${cx - 4 * o} 62.6Q${cx - 0.4 * o} 60.2 ${cx + 4.4 * o} 62.4`}
        stroke={BROW}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/**
 * Captain Earl Dobbs: retired master of the PRAIRIE BELLE and Riverton's landing master, a big,
 * hearty man in his sixties. A full, tidy white beard, a white-top 1950s captain's cap with a
 * navy band, black visor and a brass anchor badge, and a navy double-breasted reefer jacket with
 * brass buttons over a white shirt worn open at the collar.
 */
export function CaptainEarlDobbsPortrait({
  showBanner = true,
  ...svg
}: { showBanner?: boolean } & Omit<SVGProps<SVGSVGElement>, "children">) {
  const clip = svgId(useId());
  return (
    <svg
      viewBox={`0 0 120 ${showBanner ? 152 : 132}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label="Captain Earl Dobbs"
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
      <ellipse cx="60" cy="66" rx="50" ry="58" fill={PLAINS_SKY} />
      <g clipPath={`url(#${clip})`}>
        <path
          d="M0 80c4-6 10-8 14-5 3-4 9-4 11 1 3-2 6-1 7 2l2 4H0zM88 80c3-5 9-6 12-2 3-3 8-3 10 1 3-1 6 0 8 3v2H88z"
          fill={COTTONWOOD}
          opacity="0.7"
        />
        <path d="M0 80q30-3 60-2t60 1V84H0z" fill={PRAIRIE} />
        <path d="M0 84q30-3 60-1t60 0V132H0z" fill={RIVER} />
        <path d="M6 92h12M92 96h14M20 102h8" stroke={RIVER_LIGHT} strokeWidth="0.8" />
        <Paddlewheeler x={98} y={88} s={0.15} />

        <path d="M14 140v-14c2-17 16-27 32-29h28c16 2 30 12 32 29v14z" fill={NAVY} />
        <path d="M106 140v-14c-2-14-10-22-20-26 8 6 12 14 12 26v14z" fill={NAVY_DARK} />
        <path
          d="M20 124c2-9 8-16 18-20"
          stroke={NAVY_LIGHT}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M53.4 84c0.4 6-0.4 11-5.2 14.6L60 111l11.8-12.4C67 95 66.2 90 66.6 84z"
          fill={SKIN}
        />
        <path
          d="M54.6 100c1.8 3 3.6 5.6 5.4 8 1.8-2.4 3.6-5 5.4-8z"
          fill={SKIN_SHADE}
          opacity="0.45"
        />

        <path d="M39.6 102C34.4 105.4 30.4 111 28.4 118L30 140h16l2-26z" fill={NAVY_DARK} />
        <path d="M80.4 102c5.2 3.4 9.2 9 11.2 16L90 140H74l-2-26z" fill={NAVY_DARK} />
        <path d="M48 114l12-3 12 3-12 26z" fill={NAVY} />
        <path d="M47.6 96.6L60 111l-11.6 4-8.6-12.6c2.4-2.8 4.8-4.6 7.8-5.8z" fill={STEAMBOAT} />
        <path d="M72.4 96.6L60 111l11.6 4 8.6-12.6c-2.4-2.8-4.8-4.6-7.8-5.8z" fill={STEAMBOAT} />
        <path
          d="M47.6 96.6L60 111l-11.6 4M72.4 96.6L60 111l11.6 4"
          stroke={STEAMBOAT_SHADE}
          strokeWidth="0.9"
          strokeLinejoin="round"
          fill="none"
        />
        {[
          [53.8, 118.4],
          [66.2, 118.4],
        ].map(([cx, cy]) => (
          <g key={cx}>
            <circle cx={cx} cy={cy} r="1.8" fill={BRASS} />
            <circle cx={cx! - 0.5} cy={cy! - 0.5} r="0.6" fill={CREAM_LIGHT} opacity="0.8" />
          </g>
        ))}

        <ellipse cx="41.6" cy="70" rx="3" ry="4.4" fill={SKIN_SHADE} />
        <ellipse cx="78.4" cy="70" rx="3" ry="4.4" fill={SKIN_SHADE} />
        <path
          d="M42.6 63c0-12.6 7.6-20 17.4-20S77.4 50.4 77.4 63v6c0 12-7.6 20.6-17.4 20.6S42.6 81 42.6 69z"
          fill={SKIN}
        />
        <ellipse cx="48.4" cy="74" rx="4" ry="2.6" fill={CORAL} opacity="0.28" />
        <ellipse cx="71.6" cy="74" rx="4" ry="2.6" fill={CORAL} opacity="0.28" />

        <path
          d="M52 96.4c2.6 1.2 5.4 2 8 2.4 2.6-0.4 5.4-1.2 8-2.4l0.2 1c-2.6 1.6-5.4 2.4-8.2 2.8-2.8-0.4-5.6-1.2-8.2-2.8z"
          fill={NAVY_DARK}
          opacity="0.1"
        />
        <path
          d="M42.4 62v10c0 5 0.4 9 1.4 12.4q-0.2 1.6 0.6 2.6q0.6 2.2 1.8 4q1.8 3.4 5 4.6q1.4 0.2 2.2 1.2q1.2-0.4 2.4 0q1.6 1 3 1.2q0.8 0.4 1.2 0.6q0.4-0.2 1.2-0.6q1.4-0.2 3-1.2q1.2-0.4 2.4 0q0.8-1 2.2-1.2q3.2-1.2 5-4.6q1.2-1.8 1.8-4q0.8-1 0.6-2.6c1-3.4 1.4-7.4 1.4-12.4V62h-2.4v9c0 3.4-0.6 6.2-2.2 8.6-1.4 2-3 3.6-4.6 4.8-1.2 3-4.6 5-8.4 5s-7.2-2-8.4-5c-1.6-1.2-3.2-2.8-4.6-4.8-1.6-2.4-2.2-5.2-2.2-8.6V62z"
          fill={BEARD}
        />
        <path
          d="M48.4 84.6c0.6 3 1.8 5.4 3.4 7.4M71.6 84.6c-0.6 3-1.8 5.4-3.4 7.4M54.6 91.4c0.6 1.8 1.4 3.2 2.4 4.2M65.4 91.4c-0.6 1.8-1.4 3.2-2.4 4.2M60 91.8v3.2M45 75.4c0.2 2.6 0.8 4.8 1.8 6.8M75 75.4c-0.2 2.6-0.8 4.8-1.8 6.8"
          stroke={BEARD_SHADE}
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />

        <g transform="translate(0 1.4)">
          <path
            d="M53.4 80.6c2.2 1 4.4 1.4 6.6 1.4s4.4-0.4 6.6-1.4c-0.8 3.6-3.6 5.8-6.6 5.8s-5.8-2.2-6.6-5.8z"
            fill={MOUTH}
          />
          <path
            d="M54.6 81.2c1.8 0.7 3.6 1 5.4 1s3.6-0.3 5.4-1l-0.4 1.4c-1.6 0.5-3.2 0.7-5 0.7s-3.4-0.2-5-0.7z"
            fill="white"
          />
        </g>
        <path
          d="M60 77.6c2.6-1.2 6-1.2 8.4 0.6 1.4 1 2.2 2.6 2.4 4.6l-0.2 2.2c-1.2-1.6-2.8-2.6-4.8-2.8-2-0.2-4 0-5.8 0.6-1.8-0.6-3.8-0.8-5.8-0.6-2 0.2-3.6 1.2-4.8 2.8l-0.2-2.2c0.2-2 1-3.6 2.4-4.6 2.4-1.8 5.8-1.8 8.4-0.6z"
          fill={BEARD}
        />
        <path
          d="M70.6 84.4c-1.2-1.6-2.8-2.6-4.8-2.8-2-0.2-4 0-5.8 0.6-1.8-0.6-3.8-0.8-5.8-0.6-2 0.2-3.6 1.2-4.8 2.8"
          stroke={BEARD_SHADE}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M52.4 80c2.4-1.2 5-1.4 7.2-0.6M67.6 80c-2.4-1.2-5-1.4-7.2-0.6"
          stroke={BEARD_SHADE}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M57.6 70.4c-0.6 2.6-1.6 4.4-0.4 5.6 1.2 1 4.4 1 5.6 0 1.2-1.2 0.2-3-0.4-5.6"
          fill={SKIN_SHADE}
          opacity="0.7"
        />
        <ellipse cx="60" cy="75.2" rx="3.4" ry="2.2" fill={SKIN} />
        <ellipse cx="60" cy="75" rx="2.8" ry="1.7" fill={CORAL} opacity="0.22" />
        <path
          d="M57.4 76.2c0.8 0.6 1.6 0.4 2.6 0.2 1 0.2 1.8 0.4 2.6-0.2"
          stroke={SKIN_DEEP}
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
        />

        <Eye cx={52.4} side={-1} />
        <Eye cx={67.6} side={1} />

        <path
          d="M36 48.4c0-6 10.6-12.6 24-12.6s24 6.6 24 12.6c0 2.4-1.4 4.2-3.6 4.8H39.6C37.4 52.6 36 50.8 36 48.4z"
          fill={STEAMBOAT}
        />
        <path
          d="M38.4 47c2.4-4.6 11-8.8 21.6-8.8"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M78 52.4c3-1.4 5.4-2.8 5.8-4.6-0.8 2.6-2.4 4.4-5.8 4.6z" fill={STEAMBOAT_SHADE} />
        <path d="M40.4 52.6h39.2l-0.8 6.6H41.2z" fill={NAVY} />
        <path d="M41 56.6h38" stroke={GOLD} strokeWidth="0.9" />
        <path d="M41.2 59.2c5 3 32.6 3 37.6 0l2.4 2.6c-6.4 4.4-36 4.4-42.4 0z" fill={VISOR} />
        <path d="M44 61c5 1.8 27 1.8 32 0" stroke="#4a5566" strokeWidth="0.6" fill="none" />

        <g transform="translate(60 51)">
          <path
            d="M-6.4 1.6c-0.6-3.4 0.8-6 3.4-7.2M6.4 1.6c0.6-3.4-0.8-6-3.4-7.2"
            stroke={GOLD}
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-5.6-1.8l-1.4-0.6M-4.8-4l-1.4-0.8M5.6-1.8l1.4-0.6M4.8-4l1.4-0.8"
            stroke={GOLD}
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <circle cx="0" cy="-4.4" r="1" fill="none" stroke={BRASS} strokeWidth="0.7" />
          <path
            d="M0-3.4V2M-1.8-2h3.6M-3 0.4c0.6 1.6 1.6 2.4 3 2.4s2.4-0.8 3-2.4"
            stroke={BRASS}
            strokeWidth="0.9"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M-3.6 0.2l0.8-0.9 0.4 1.1zM3.6 0.2l-0.8-0.9-0.4 1.1z" fill={BRASS} />
        </g>
        <circle cx="41.8" cy="56.6" r="0.9" fill={GOLD} />
        <circle cx="78.2" cy="56.6" r="0.9" fill={GOLD} />
      </g>
      {showBanner && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={NAVY} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={NAVY_DARK} opacity="0.6" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="7.6"
            fontWeight="700"
            fill={CREAM_LIGHT}
            fontFamily={SERIF}
          >
            Captain Earl Dobbs
          </text>
        </g>
      )}
    </svg>
  );
}
