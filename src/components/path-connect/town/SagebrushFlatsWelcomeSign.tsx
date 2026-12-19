import {
  CACTUS,
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  MESA,
  MESA_DARK,
  STUCCO,
  STUCCO_SHADE,
} from "./sagebrush-flats";
import {
  NEON_ROSE,
  NEON_TURQUOISE,
  NeonStar,
  PricklyPear,
  SANS,
  Sagebrush,
  SERIF,
  Starburst,
  Tumbleweed,
} from "./sagebrush-flats-kit";
import { GLOW_SOFT, GRAY, GRAY_LIGHT, mix, SHADOW } from "./palette";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HOLE = "#5b4535";
const STEEL = "#c9cdcf";

/** Paint `hex` faded toward sun-bleached gray by `wear` (0 fresh, 1 fully faded). */
const faded = (hex: string, wear: number, light = false) =>
  mix(hex, light ? GRAY_LIGHT : GRAY, r2(0.72 * wear));

const BOARD = "M-60 -66L62 -72L58 -28L-56 -24Z";
const BOARD_INSET = "M-56 -62.4L57.6 -68L54.4 -31.6L-52.4 -27.8Z";
const BULBS = Array.from({ length: 12 }, (_, i) => -50 + i * 9.2);

/**
 * The Sagebrush Flats welcome sign: a Googie roadside pylon with a cream board tilted on two
 * steel pipes, a turquoise boomerang fin sweeping up behind it to a neon star, a row of chaser
 * bulbs, and a stucco planter of cactus and sagebrush at its feet. Drawn in local coordinates
 * with the ground at (0, 0), about 132 wide and 112 tall.
 */
export function SagebrushFlatsWelcomeSign({
  x,
  y,
  scale = 1,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  /**
   * 0–1 neglect: the pylon leans, the board slips and sun-fades with a missing letter, the
   * neon star and bulbs go dark and break, the fin cracks and the planter dries out.
   */
  wear?: number;
}) {
  const w = clamp01(wear);
  const lit = w < 0.15;
  const broken = w > 0.35;
  const cream = faded(STUCCO, w, true);
  const creamShade = faded(STUCCO_SHADE, w, true);
  const red = faded(MESA, w);
  const redDark = faded(MESA_DARK, w);
  const turq = faded(DESERT_TURQUOISE, w);
  const turqDark = faded(DESERT_TURQUOISE_DARK, w);
  const turqLight = faded(DESERT_TURQUOISE_LIGHT, w, true);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0.8" rx="64" ry="4.6" fill={SHADOW} />
      <g transform={w > 0 ? `rotate(${r2(-3.4 * w)} 0 0)` : undefined}>
        {[-34, 34].map((px) => (
          <g key={px}>
            <rect x={px - 2.6} y="-64" width="5.2" height="60" fill={faded(STEEL, w, true)} />
            <path d={`M${px - 1.2} -62V-6`} stroke="white" strokeWidth="0.7" opacity="0.45" />
          </g>
        ))}
        <path d="M-66 -54L-12 -104L-3 -99L-50 -54Z" fill={turq} />
        <path d="M-12 -104L66 -88L64 -81L-5 -96Z" fill={turq} />
        <path d="M-64 -55L-12 -102.6L64.6 -87" stroke={turqLight} strokeWidth="0.9" fill="none" />
        <path d="M-50 -54L-3 -99L64 -81" stroke={turqDark} strokeWidth="0.9" fill="none" />
        {broken && (
          <path d="M-30 -80l4 4-3 3M30 -90l2 5" stroke={HOLE} strokeWidth="0.8" fill="none" />
        )}

        <g transform={w > 0 ? `rotate(${r2(-7 * w)} -34 -66)` : undefined}>
          <path d={BOARD} fill={red} />
          <path d={BOARD_INSET} fill={cream} />
          <path d="M-52.4 -27.8L54.4 -31.6" stroke={creamShade} strokeWidth="1.6" />
          <g transform="rotate(-2.8 0 -48)">
            <text
              x="-36"
              y="-55"
              fontSize="8"
              fontStyle="italic"
              fontWeight="700"
              fontFamily={SERIF}
              fill={turqDark}
              opacity={broken ? 0.7 : 1}
            >
              Welcome to
            </text>
            <text
              x="1"
              y="-41.4"
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="800"
              letterSpacing="0.4"
              fontFamily={SERIF}
              fill={red}
            >
              {broken ? (
                <>
                  SAGEBRUSH FL<tspan fillOpacity="0.15">A</tspan>TS
                </>
              ) : (
                "SAGEBRUSH FLATS"
              )}
            </text>
            <text
              x="1"
              y="-33.6"
              textAnchor="middle"
              fontSize="4.4"
              fontWeight="800"
              letterSpacing="1"
              fontFamily={SANS}
              fill={turqDark}
              opacity={broken ? 0.6 : 0.9}
            >
              ON THE OLD HIGHWAY
            </text>
          </g>
          {BULBS.map((bx, i) => (
            <circle
              key={bx}
              cx={r2(bx)}
              cy={r2(-25.6 - (bx + 50) * 0.034)}
              r="1.3"
              fill={lit ? GLOW_SOFT : broken && i % 3 === 1 ? HOLE : faded("#e8dcc6", w, true)}
              stroke={redDark}
              strokeWidth="0.4"
            />
          ))}
          {broken && (
            <path
              d="M40 -70l-3 8 4 5M-48 -36l6 4"
              stroke={HOLE}
              strokeWidth="0.8"
              fill="none"
              opacity="0.8"
            />
          )}
        </g>

        <NeonStar
          x={-12}
          y={-110}
          r={9}
          lit={lit}
          tube={NEON_TURQUOISE.tube}
          core={NEON_TURQUOISE.core}
          broken={broken}
        />
        <Starburst x={58} y={-96} r={6} color={lit ? NEON_ROSE.tube : GRAY_LIGHT} lit={lit} />
        <Starburst x={-60} y={-70} r={4.4} color={lit ? NEON_ROSE.tube : GRAY_LIGHT} lit={lit} />
      </g>

      <path d="M-46 0V-10H46V0Z" fill={cream} />
      <path d="M-48 -12H48V-9H-48Z" fill={creamShade} />
      <path d="M-46 -4H46" stroke={creamShade} strokeWidth="0.8" />
      {broken ? (
        <>
          <Sagebrush x={-26} y={-11} s={0.5} dry />
          <Sagebrush x={22} y={-11} s={0.44} dry flip />
          <Tumbleweed x={52} y={-1} s={0.6} />
          <path d="M-30 -10l2 3-1.4 3M18 -10l-1.6 4" stroke={HOLE} strokeWidth="0.6" fill="none" />
        </>
      ) : (
        <>
          <Sagebrush x={-32} y={-11} s={0.5} />
          <g transform="translate(0 -11)">
            <path d="M-2.4 0V-14q0-2.4 2.4-2.4t2.4 2.4V0z" fill={CACTUS} />
            <path
              d="M-2.4 -8h-3.2q-1.6 0-1.6-1.6V-14q0-1.2 1.2-1.2t1.2 1.2v3.4h2.4z"
              fill={CACTUS}
            />
            <path
              d="M2.4 -11h3.2v-4.4q0-1.2 1.2-1.2t1.2 1.2V-10q0 1.6-1.6 1.6H2.4z"
              fill={CACTUS}
            />
          </g>
          <PricklyPear x={28} y={-11} s={0.42} bloom />
        </>
      )}
    </g>
  );
}
