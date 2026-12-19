import {
  CITRUS,
  MISSION_STUCCO,
  MISSION_STUCCO_DEEP,
  MISSION_STUCCO_SHADE,
  PALM_DARK,
  TILE_RED,
  TILE_RED_DARK,
} from "./harmony";
import { missionParapet } from "./harmony-shapes";
import {
  CitrusTree,
  DryWeeds,
  Oleander,
  PalmTree,
  SANS,
  SERIF,
  StuccoCracks,
  TileRoof,
} from "./harmony-kit";
import { GRAY, GRAY_LIGHT, mix, SHADOW } from "./palette";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HOLE = "#5b4535";

/** Paint `hex` sun-faded toward gray by `wear` (0 fresh, 1 fully faded). */
const faded = (hex: string, wear: number, light = false) =>
  mix(hex, light ? GRAY_LIGHT : GRAY, r2(0.7 * wear));

/**
 * The Harmony welcome sign: a mission-style stucco slab with a curving parapet and a red-tile
 * roof cap, hand-painted "Welcome to HARMONY" in tile red with a citrus-orange rule, on a
 * stucco planter base, flanked by two small fan palms. Drawn in local coordinates with the
 * ground at (0, 0), about 136 wide and 100 tall.
 */
export function HarmonyWelcomeSign({
  x,
  y,
  scale = 1,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  /**
   * 0–1 neglect: the slab leans and cracks, the tile cap loses tiles, the paint fades with a
   * missing letter, the palms droop and brown and the planter dries out to weeds.
   */
  wear?: number;
}) {
  const w = clamp01(wear);
  const broken = w > 0.35;
  const stucco = faded(MISSION_STUCCO, w, true);
  const shade = faded(MISSION_STUCCO_SHADE, w, true);
  const deep = faded(MISSION_STUCCO_DEEP, w, true);
  const red = faded(TILE_RED, w);
  const redDark = faded(TILE_RED_DARK, w);
  const orange = faded(CITRUS, w);
  const green = faded(PALM_DARK, w);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0.8" rx="66" ry="4.6" fill={SHADOW} />
      <PalmTree x={-56} y={-2} s={0.86} lean={-3} wear={w} />
      <PalmTree x={58} y={-2} s={0.78} lean={3} wear={w} flip />

      <g transform={w > 0 ? `rotate(${r2(-4.2 * w)} -40 -10)` : undefined}>
        <rect x="-44" y="-24" width="6" height="16" fill={shade} />
        <rect x="38" y="-24" width="6" height="16" fill={shade} />
        <path d={missionParapet(0, -66, 92, 22)} fill={stucco} />
        <path d={missionParapet(0, -66, 92, 22)} stroke={shade} strokeWidth="1.2" fill="none" />
        <rect x="-46" y="-66" width="92" height="44" fill={stucco} />
        <rect x="-46" y="-66" width="3.4" height="44" fill={shade} />
        <rect x="-46" y="-25" width="92" height="3" fill={deep} />
        <TileRoof x1={-50} x2={50} y={-64} h={7} inset={2} wear={w} broken={broken} pitch={3} />
        <circle cx="0" cy="-77" r="4.4" fill={shade} />
        <circle cx="0" cy="-77" r="3" fill={orange} />
        <path d="M0 -79.6v-1.6" stroke={green} strokeWidth="0.8" strokeLinecap="round" />
        <path d="M0.4 -80.6c1.4-0.8 2.6-0.6 3 0.2-1.2 0.6-2.2 0.6-3-0.2z" fill={green} />

        <text
          x="0"
          y="-49"
          textAnchor="middle"
          fontSize="8.4"
          fontStyle="italic"
          fontWeight="700"
          fontFamily={SERIF}
          fill={green}
          opacity={broken ? 0.65 : 1}
        >
          Welcome to
        </text>
        <text
          x="0.6"
          y="-34.6"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          letterSpacing="1.2"
          fontFamily={SERIF}
          fill={red}
        >
          {broken ? (
            <>
              HARM<tspan fillOpacity="0.14">O</tspan>NY
            </>
          ) : (
            "HARMONY"
          )}
        </text>
        <path d="M-30 -30.4H30" stroke={orange} strokeWidth="1" opacity={broken ? 0.4 : 0.9} />
        <text
          x="0.6"
          y="-26"
          textAnchor="middle"
          fontSize="3.6"
          fontWeight="800"
          letterSpacing="1"
          fontFamily={SANS}
          fill={redDark}
          opacity={broken ? 0.5 : 0.85}
        >
          COUNTY SEAT · CITRUS COUNTRY
        </text>
        {broken && (
          <g>
            <StuccoCracks x={-38} y={-62} s={1.1} />
            <StuccoCracks x={28} y={-48} s={1} />
            <path
              d="M-20 -64l-3 9 4 5-2 6"
              stroke={HOLE}
              strokeWidth="0.8"
              fill="none"
              opacity="0.7"
            />
            <path d="M32 -40h9v8h-9zM-42 -40h5v6h-5z" fill={deep} />
          </g>
        )}
      </g>

      <path d="M-50 0V-10H50V0Z" fill={stucco} />
      <path d="M-52 -12H52V-9H-52Z" fill={shade} />
      <path
        d="M-50 -4H50"
        stroke={faded("#3f7aa8", w)}
        strokeWidth="1.6"
        strokeDasharray="2.6 1.4"
      />
      {broken ? (
        <>
          <DryWeeds x={-32} y={-11} s={0.7} />
          <DryWeeds x={-6} y={-11} s={0.6} flip />
          <DryWeeds x={26} y={-11} s={0.7} />
          <CitrusTree x={14} y={-11} s={0.42} wear={1} />
          <path d="M-36 -10l2 3-1.4 3M20 -10l-1.6 4" stroke={HOLE} strokeWidth="0.6" fill="none" />
        </>
      ) : (
        <>
          <Oleander x={-34} y={-11} s={0.62} bloom />
          <CitrusTree x={-12} y={-11} s={0.42} />
          <CitrusTree x={12} y={-11} s={0.42} fruit="lemon" />
          <Oleander x={34} y={-11} s={0.62} bloom />
        </>
      )}
    </g>
  );
}
