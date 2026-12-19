import { useId, type SVGProps } from "react";
import { CREAM_LIGHT, GLOW_SOFT, SHADOW, svgId, WOOD } from "./palette";
import {
  BEACH_CORAL,
  BEACH_CORAL_DARK,
  BOARDWALK,
  BOARDWALK_DARK,
  BOARDWALK_LIGHT,
  COAST_SKY,
  COAST_SKY_LIGHT,
  SEA,
  SEA_DARK,
  SEA_FOAM,
  SEA_LIGHT,
  SUNSET_LIGHT,
} from "./starlight-beach";
import { SERIF } from "./starlight-beach-kit";

const SKIN = "#e7b68f";
const SKIN_SHADE = "#d09a72";
const SKIN_DEEP = "#a9724f";
const HAIR = "#3a2b22";
const HAIR_SHINE = "#6d5646";
const HAIR_GRAY = "#9a9187";
const BROW = "#3a2b22";
const LID = "#5a3d2e";
const IRIS = "#5a3f2c";
const MOUTH = "#6e3a2c";
const TEETH = "#fbf8f0";
const STRAW = "#e8cf8e";
const STRAW_SHADE = "#cdb06c";
const STRAW_DEEP = "#ad8f4f";
const RIBBON = "#2b3a55";
const SHIRT = "#f8f5ee";
const SHIRT_SHADE = "#dedad0";
const VEST_RED = "#c64a3c";
const VEST_RED_DARK = "#9e3a2f";
const VEST_CREAM = "#f3e7d2";
const TIE = "#2b3a55";

/**
 * One grinning eye: a level almond lifted from below by the smile, a dark brown iris under a
 * thin upper lid, a soft crease, a straight dark brow and laugh-line crinkles at the outer
 * corner; `side` -1 is his right.
 */
function Eye({ cx, side }: { cx: number; side: -1 | 1 }) {
  const o = side;
  return (
    <g>
      <path
        d={`M${cx - 3.2} 67.6Q${cx} 65.6 ${cx + 3.2} 67.6Q${cx} 68.6 ${cx - 3.2} 67.6z`}
        fill="#fbf8f2"
      />
      <circle cx={cx + 0.15 * o} cy="67.3" r="1.35" fill={IRIS} />
      <circle cx={cx + 0.15 * o} cy="67.3" r="0.6" fill="#22160f" />
      <circle cx={cx + 0.55 * o} cy="66.85" r="0.32" fill="white" />
      <path
        d={`M${cx - 3.3} 67.6Q${cx} 65.4 ${cx + 3.3} 67.5`}
        stroke={LID}
        strokeWidth="0.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${cx - 2.9} 68.3Q${cx} 69.3 ${cx + 2.9} 68.2`}
        stroke={SKIN_DEEP}
        strokeWidth="0.45"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      <path
        d={`M${cx - 3} 65.6Q${cx} 64.4 ${cx + 3.2} 65.5`}
        stroke={SKIN_DEEP}
        strokeWidth="0.45"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      <path
        d={`M${cx + 4 * o} 66.4l${1.4 * o} -0.8M${cx + 4.2 * o} 67.6l${1.6 * o} 0.1M${cx + 3.9 * o} 68.7l${1.4 * o} 0.8`}
        stroke={SKIN_DEEP}
        strokeWidth="0.42"
        strokeLinecap="round"
        opacity="0.38"
      />
      <path
        d={`M${cx - 4.4 * o} 63.6L${cx + 4.6 * o} 63.2L${cx + 4.6 * o} 61.8L${cx - 4.2 * o} 62Z`}
        fill={BROW}
      />
      <path
        d={`M${cx - 3.6 * o} 62.6h2M${cx - 0.4 * o} 62.4h2.2M${cx + 2.6 * o} 62.3h1.4`}
        stroke={HAIR_SHINE}
        strokeWidth="0.3"
        strokeLinecap="round"
        opacity="0.5"
      />
    </g>
  );
}

/** An ear at (`x`, 61–73) with a soft inner fold; `side` -1 is his right (the viewer's left). */
function Ear({ x, side }: { x: number; side: -1 | 1 }) {
  const o = side;
  return (
    <g>
      <path
        d={`M${x} 61.4c${2.8 * o} -1 ${4.2 * o} 1.2 ${4 * o} 4.4c${-0.2 * o} 3.2 ${-1.2 * o} 5.8 ${-3.2 * o} 7.6c${-0.6 * o} 0.4 ${-1 * o} 0.2 ${-1.2 * o} -0.4z`}
        fill={SKIN}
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

/** The boardwalk behind him: sea and sky, the pier rides far off, an arcade awning and railing. */
function Boardwalk() {
  return (
    <g>
      <path d="M0 70h120v18H0z" fill={SEA} />
      <path d="M0 70h120" stroke={SEA_LIGHT} strokeWidth="0.8" />
      <path
        d="M4 75q4-1.4 8 0M22 78q5-1.6 10 0M88 76q4-1.4 8 0M100 81q5-1.6 10 0M6 84q5-1.4 10 0"
        stroke={SEA_FOAM}
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <path d="M0 86h34v2H0z" fill={SEA_DARK} opacity="0.4" />

      <path d="M0 66h26v3H0z" fill={BOARDWALK_DARK} />
      {[3, 9, 15, 21].map((px) => (
        <path key={px} d={`M${px} 69v6`} stroke={BOARDWALK_DARK} strokeWidth="0.9" />
      ))}
      <g stroke="#f6f2ea" strokeWidth="0.6" fill="none" opacity="0.95">
        <circle cx="12" cy="46" r="15" />
        <circle cx="12" cy="46" r="2" fill="#f6f2ea" />
        {[0, 30, 60, 90, 120, 150].map((deg) => {
          const a = (deg * Math.PI) / 180;
          return (
            <path
              key={deg}
              d={`M${(12 - Math.cos(a) * 15).toFixed(2)} ${(46 - Math.sin(a) * 15).toFixed(2)}L${(12 + Math.cos(a) * 15).toFixed(2)} ${(46 + Math.sin(a) * 15).toFixed(2)}`}
            />
          );
        })}
        <path d="M6 66L12 46L18 66" strokeWidth="0.9" />
      </g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={(12 + Math.cos(a) * 15).toFixed(2)}
            cy={(46 + Math.sin(a) * 15).toFixed(2)}
            r="1.4"
            fill={deg % 90 ? BEACH_CORAL : SEA_DARK}
          />
        );
      })}

      <rect x="88" y="34" width="34" height="56" fill="#f4ecdc" />
      <rect x="88" y="34" width="2" height="56" fill="#e2d6c0" />
      <rect x="92" y="38" width="28" height="10" rx="1" fill={SEA_DARK} />
      <text
        x="106"
        y="45.4"
        textAnchor="middle"
        fontSize="6"
        fontWeight="800"
        letterSpacing="0.6"
        fill={GLOW_SOFT}
        fontFamily={SERIF}
      >
        ARCADE
      </text>
      {[92, 96, 100, 104, 108, 112, 116, 120].map((bx) => (
        <circle key={bx} cx={bx} cy="36.4" r="0.8" fill={GLOW_SOFT} />
      ))}
      <path d="M86 52h36l2 7H84z" fill="#fbf4e8" />
      {[86, 94, 102, 110, 118].map((ax) => (
        <path key={ax} d={`M${ax} 52h4l1 7h-4.4z`} fill={BEACH_CORAL} />
      ))}
      {[86, 90, 94, 98, 102, 106, 110, 114, 118, 122].map((ax, i) => (
        <path
          key={ax}
          d={`M${ax - 2} 59h4a2 2 0 0 1 -4 0z`}
          fill={i % 2 ? "#fbf4e8" : BEACH_CORAL}
        />
      ))}
      <rect x="92" y="62" width="26" height="22" fill="#e8c88a" />
      <path d="M96 84v-14h6v14M106 84v-12h7v12" fill={SEA_DARK} opacity="0.6" />

      <path
        d="M-2 20Q30 30 60 22T122 20"
        stroke="#5d4a3a"
        strokeWidth="0.4"
        fill="none"
        opacity="0.6"
      />
      {[8, 18, 28, 40, 80, 92, 104, 114].map((bx) => {
        const by =
          bx < 60
            ? 20 + Math.sin((bx / 60) * Math.PI) * 6
            : 22 - Math.sin(((bx - 60) / 62) * Math.PI) * 2.6;
        return <circle key={bx} cx={bx} cy={(by + 1.4).toFixed(2)} r="1.1" fill={GLOW_SOFT} />;
      })}

      <path d="M0 88h120v4H0z" fill={BOARDWALK_DARK} />
      <path d="M0 92h120v40H0z" fill={BOARDWALK} />
      <path
        d="M0 98h120M0 106h120M0 116h120"
        stroke={BOARDWALK_DARK}
        strokeWidth="0.6"
        opacity="0.6"
      />
      <path d="M0 88h120" stroke={BOARDWALK_LIGHT} strokeWidth="0.8" />
    </g>
  );
}

/**
 * Sal Marchetti: runs the Starlight Beach arcade and knows every game on the pier, a cheerful
 * man around fifty, always grinning. Sun-warmed olive skin, dark brown hair combed back with
 * pomade and graying at the temples under a jaunty straw boater with a navy-and-coral striped
 * ribbon, straight dark brows, laugh lines and a broad, square jaw. A crisp white shirt with a
 * navy bow tie under a red-and-cream striped vest. Behind him: the boardwalk railing, the sea,
 * the far-off pier Ferris wheel, string lights and the arcade's striped awning.
 */
export function SalMarchettiPortrait({
  showBanner = true,
  ...svg
}: { showBanner?: boolean } & Omit<SVGProps<SVGSVGElement>, "children">) {
  const id = svgId(useId());
  const clip = `${id}-clip`;
  const sky = `${id}-sky`;
  const stripes = `${id}-vest`;
  return (
    <svg
      viewBox={`0 0 120 ${showBanner ? 152 : 132}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label="Sal Marchetti"
      {...svg}
    >
      <defs>
        <clipPath id={clip}>
          <ellipse cx="60" cy="66" rx="50" ry="58" />
        </clipPath>
        <linearGradient id={sky} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={COAST_SKY} />
          <stop offset="0.45" stopColor={COAST_SKY_LIGHT} />
          <stop offset="0.56" stopColor={SUNSET_LIGHT} />
        </linearGradient>
        <pattern id={stripes} width="5" height="10" patternUnits="userSpaceOnUse">
          <rect width="5" height="10" fill={VEST_CREAM} />
          <rect width="2.6" height="10" fill={VEST_RED} />
        </pattern>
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
          d="M30 12h14M70 8h10M74 14h8"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <Boardwalk />

        <path
          d="M8 140V128C10 112 22 103.4 36.6 100C40.6 99 44 96.6 46.2 88.8L60 97L73.8 88.8C76 96.6 79.4 99 83.4 100C98 103.4 110 112 112 128V140z"
          fill={SHIRT}
        />
        <path
          d="M112 140V128C110 113 101 104.6 88 101C97 107 102 116 102 128V140z"
          fill={SHIRT_SHADE}
          opacity="0.8"
        />
        <path
          d="M16 128c2-10 8-17 18-21M104 128c-1-8-5-14-11-18"
          stroke={SHIRT_SHADE}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
        />

        <path d="M51.8 78C52 86 51.6 91.4 50.8 96.6H69.2C68.4 91.4 68 86 68.2 78z" fill={SKIN} />
        <path
          d="M51.8 86.4c5 3.4 11.4 3.4 16.4 0l0.2 3.6c-5.2 2.6-11.6 2.6-16.8 0z"
          fill={SKIN_SHADE}
          opacity="0.45"
        />

        <path
          d="M33 108C36 103.4 40.6 100.8 46 99.6L60 118L74 99.6C79.4 100.8 84 103.4 87 108L84 140H36z"
          fill={`url(#${stripes})`}
        />
        <path
          d="M33 108C36 103.4 40.6 100.8 46 99.6L60 118L74 99.6C79.4 100.8 84 103.4 87 108"
          stroke={VEST_RED_DARK}
          strokeWidth="0.9"
          fill="none"
        />
        <path d="M60 118V140" stroke={VEST_RED_DARK} strokeWidth="0.8" />
        <path
          d="M75 108c3 6 4 14 4 22M45 108c-3 6-4 14-4 22"
          stroke={VEST_RED_DARK}
          strokeWidth="0.6"
          fill="none"
          opacity="0.5"
        />
        {[122, 127.6, 133.2].map((by) => (
          <g key={by}>
            <circle cx="61.4" cy={by} r="1.15" fill="#e8d6a8" stroke="#a88a4c" strokeWidth="0.35" />
          </g>
        ))}
        <path d="M66 112h6" stroke={VEST_RED_DARK} strokeWidth="0.9" strokeLinecap="round" />
        <path d="M48 112h6" stroke={VEST_RED_DARK} strokeWidth="0.9" strokeLinecap="round" />

        <path d="M47.2 91.6L59.2 98.8L53.2 103.8z" fill={SHIRT} />
        <path d="M72.8 91.6L60.8 98.8L66.8 103.8z" fill={SHIRT} />
        <path
          d="M47.2 91.6L53.2 103.8L59.2 98.8M72.8 91.6L66.8 103.8L60.8 98.8"
          stroke={SHIRT_SHADE}
          strokeWidth="0.6"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M60 104v14" stroke={SHIRT_SHADE} strokeWidth="0.6" />
        <path d="M60 99L53 96.6Q52 99.4 53 102.2z" fill={TIE} />
        <path d="M60 99L67 96.6Q68 99.4 67 102.2z" fill={TIE} />
        <path d="M60 99L53 102.2Q52.4 100.6 52.6 99z" fill="#1d2840" opacity="0.6" />
        <path d="M60 99L67 102.2Q67.6 100.6 67.4 99z" fill="#1d2840" opacity="0.6" />
        <rect x="58.4" y="97.4" width="3.2" height="3.4" rx="1" fill="#1d2840" />

        <path d="M42.4 61C42.6 52 45.6 48 49 47H71C74.4 48 77.4 52 77.6 61V64H42.4z" fill={HAIR} />
        <Ear x={42.6} side={-1} />
        <Ear x={77.4} side={1} />
        <path
          d="M42.8 58C42.8 48.6 50 43 60 43S77.2 48.6 77.2 58V71.6C77.2 77.4 76.2 81.6 73.8 84.8C71.4 87.8 67.8 89.6 63.6 90H56.4C52.2 89.6 48.6 87.8 46.2 84.8C43.8 81.6 42.8 77.4 42.8 71.6z"
          fill={SKIN}
        />
        <path
          d="M75 64V71.6C75 76.8 74 80.6 72 83.6C70 86.6 67 88.6 63 89.6C67.6 89.4 71.4 87.6 73.8 84.8C76.2 81.6 77.2 77.4 77.2 71.6V64z"
          fill={SKIN_SHADE}
          opacity="0.4"
        />
        <path
          d="M45.4 73.6c1.8 1.4 3.8 2 6 2.2M74.6 73.6c-1.8 1.4-3.8 2-6 2.2"
          stroke={SKIN_SHADE}
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.24"
        />
        <path
          d="M46 80.4c1.2 2.6 2.6 4.4 4.6 5.8M74 80.4c-1.2 2.6-2.6 4.4-4.6 5.8"
          stroke={SKIN_SHADE}
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
          opacity="0.28"
        />
        <path
          d="M55.4 88.6c3 0.8 6.2 0.8 9.2 0"
          stroke={SKIN_SHADE}
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
        <path
          d="M54.4 58.6c3.8-0.7 7.4-0.7 11.2 0"
          stroke={SKIN_DEEP}
          strokeWidth="0.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.2"
        />

        <path
          d="M59.2 66.2c-0.2 3.4-0.6 6-1.6 8.2"
          stroke={SKIN_SHADE}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.22"
        />
        <ellipse cx="60" cy="75.2" rx="3.1" ry="1.1" fill={SKIN_SHADE} opacity="0.22" />
        <path
          d="M56.6 75.6c0.9 0.8 2 0.7 3.4 0.3 1.4 0.4 2.5 0.5 3.4-0.3"
          stroke={SKIN_DEEP}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M60.6 72.6c0.8 0.4 1.2 1 1.2 1.6"
          stroke="white"
          strokeWidth="0.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />

        <path
          d="M55.2 75.4c-2 1.4-3 3.6-2.6 6.4M64.8 75.4c2 1.4 3 3.6 2.6 6.4"
          stroke={SKIN_DEEP}
          strokeWidth="0.55"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
        <path d="M53.8 79.4Q60 81.6 66.2 79.4Q64 84.4 60 84.6Q56 84.4 53.8 79.4Z" fill={MOUTH} />
        <path d="M54.3 79.8Q60 82 65.7 79.8Q65 81.9 60 82.4Q55 81.9 54.3 79.8Z" fill={TEETH} />
        <path d="M57.6 81.6v0.7M60 81.9v0.6M62.4 81.6v0.7" stroke={SHIRT_SHADE} strokeWidth="0.3" />
        <path
          d="M53.6 79.4Q60 81.8 66.4 79.4"
          stroke={SKIN_DEEP}
          strokeWidth="0.55"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M57 86.2c2 0.6 4 0.6 6 0"
          stroke={SKIN_SHADE}
          strokeWidth="0.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M53 79l-0.8-0.8M67 79l0.8-0.8"
          stroke={SKIN_DEEP}
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.55"
        />

        <Eye cx={52.8} side={-1} />
        <Eye cx={67.2} side={1} />

        <path
          d="M42.6 66.6V56.4C42.6 52.4 44 49.6 46.6 48.4L48.4 49.2C46.6 51.4 45.8 54.4 45.4 58.4C45.2 61 44.8 63.6 44.2 66.6z"
          fill={HAIR}
        />
        <path
          d="M77.4 66.6V56.4C77.4 52.4 76 49.6 73.4 48.4L71.6 49.2C73.4 51.4 74.2 54.4 74.6 58.4C74.8 61 75.2 63.6 75.8 66.6z"
          fill={HAIR}
        />
        <path
          d="M43.2 60.8c0.4-3.6 1.2-6.4 3-8.6M76.8 60.8c-0.4-3.6-1.2-6.4-3-8.6"
          stroke={HAIR_GRAY}
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
        <path
          d="M44 64c0.2-2.4 0.6-4.6 1.4-6.4M76 64c-0.2-2.4-0.6-4.6-1.4-6.4"
          stroke={HAIR_SHINE}
          strokeWidth="0.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M44.2 55.6C46 52.4 50 51 54 51.2C51 52 48.4 53.4 46.6 56.4zM75.8 55.6C74 52.4 70 51 66 51.2C69 52 71.6 53.4 73.4 56.4z"
          fill={HAIR}
        />
        <path
          d="M47 51.6C51.4 50.4 56 50 60 50S68.6 50.4 73 51.6"
          stroke={HAIR}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M48 52.6C51.6 51.6 54.6 51.4 57.4 51.6"
          stroke={HAIR_SHINE}
          strokeWidth="0.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />

        <g transform="translate(0 3.4) rotate(-5 60 48)">
          <ellipse cx="60" cy="50.6" rx="24" ry="3" fill={SKIN_DEEP} opacity="0.18" />
          <ellipse cx="60" cy="47.6" rx="28.6" ry="4.6" fill={STRAW} />
          <path d="M32 47.8a28 4.2 0 0 0 56 0" stroke={STRAW_DEEP} strokeWidth="0.8" fill="none" />
          <path
            d="M36 48.4a24 3 0 0 0 48 0M40.4 49a19.6 2.4 0 0 0 39.2 0"
            stroke={STRAW_SHADE}
            strokeWidth="0.5"
            fill="none"
            opacity="0.8"
          />
          <path d="M45 47V33.6H75V47z" fill={STRAW} />
          <path d="M70 47V33.6H75V47z" fill={STRAW_SHADE} opacity="0.7" />
          <path d="M45 47V33.6H48V47z" fill="#f4e2ae" opacity="0.8" />
          <ellipse cx="60" cy="33.6" rx="15" ry="2.2" fill="#f1dc9f" />
          <path d="M45 36.4h30M45 38.8h30" stroke={STRAW_SHADE} strokeWidth="0.4" opacity="0.8" />
          <rect x="45" y="40.6" width="30" height="6" fill={RIBBON} />
          <rect x="45" y="42.2" width="30" height="0.9" fill={BEACH_CORAL} />
          <rect x="45" y="44.2" width="30" height="0.9" fill={CREAM_LIGHT} />
          <path d="M45 46.6h30" stroke={STRAW_DEEP} strokeWidth="0.5" />
          <path d="M70.4 40.6l2.4 3-2.4 3" stroke="#1d2840" strokeWidth="0.6" fill="none" />
        </g>
      </g>
      {showBanner && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={BEACH_CORAL} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={BEACH_CORAL_DARK} opacity="0.6" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="7.6"
            fontWeight="700"
            fill={CREAM_LIGHT}
            fontFamily={SERIF}
          >
            Sal Marchetti
          </text>
        </g>
      )}
    </svg>
  );
}
