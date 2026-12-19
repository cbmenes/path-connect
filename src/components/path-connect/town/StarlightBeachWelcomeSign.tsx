import { GRAY, GRAY_LIGHT, mix, SHADOW } from "./palette";
import {
  BEACH_CORAL,
  BEACH_CORAL_DARK,
  BEACH_CORAL_LIGHT,
  BEACH_SAND,
  BEACH_SAND_DARK,
  BOARDWALK,
  BOARDWALK_DARK,
  SEA,
  SEA_DARK,
  SEA_DEEP,
  SEA_FOAM,
  SUNSET,
} from "./starlight-beach";
import { DuneGrass, SANS, SERIF } from "./starlight-beach-kit";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HOLE = "#5b4535";

/** Paint `hex` salt-faded toward gray by `wear` (0 fresh, 1 fully faded). */
const faded = (hex: string, wear: number, light = false) =>
  mix(hex, light ? GRAY_LIGHT : GRAY, r2(0.7 * wear));

/** A board outline from `x0` to `x1` with rolling wave crests along its top and bottom edges. */
function wavyBoard(
  x0: number,
  x1: number,
  top: number,
  bottom: number,
  waves: number,
  amp: number,
) {
  const seg = (x1 - x0) / waves;
  const half = r2(seg / 2);
  const crest = Array.from({ length: waves }, () => `q${r2(seg / 4)} ${-amp} ${half} 0t${half} 0`);
  const trough = Array.from(
    { length: waves },
    () => `q${r2(-seg / 4)} ${amp} ${-half} 0t${-half} 0`,
  );
  return `M${x0} ${top}${crest.join("")}q4 ${r2((bottom - top) / 2)} 0 ${bottom - top}${trough.join("")}q-4 ${r2((top - bottom) / 2)} 0 ${top - bottom}Z`;
}

/** A fanned scallop shell centered on (`x`, `y`) at its hinge, `s` × 22 wide. */
function Scallop({
  x,
  y,
  s = 1,
  fill,
  rib,
  chipped,
}: {
  x: number;
  y: number;
  s?: number;
  fill: string;
  rib: string;
  chipped?: boolean;
}) {
  const ribs: [deg: number, len: number][] = [
    [-44, 12.4],
    [-26, 15.8],
    [-9, 18.4],
    [9, 18.4],
    [26, 15.8],
    [44, 12.4],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d={
          chipped
            ? "M0 0L-11 -9Q-11 -17 -4 -19L-1 -16L2 -19Q11 -17 11 -9Z"
            : "M0 0L-11 -9Q-11 -18 0 -20Q11 -18 11 -9Z"
        }
        fill={fill}
      />
      <path
        d="M-11 -9q1.8 1.6 3.6 0t3.6 0 3.8 0 3.6 0 3.6 0 3.6 0"
        stroke={rib}
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d={ribs
          .map(([deg, len]) => {
            const a = ((deg - 90) * Math.PI) / 180;
            return `M0 0L${r2(Math.cos(a) * len)} ${r2(Math.sin(a) * len)}`;
          })
          .join("")}
        stroke={rib}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path d="M-4 0.4h8l-1.4 2.6h-5.2z" fill={rib} />
    </g>
  );
}

/** A small five-armed starfish at (`x`, `y`), `s` × 8 across. */
function Starfish({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M0 -4.4L1.2 -1.4 4.4 -1.2 1.9 0.8 2.8 3.9 0 2.2-2.8 3.9-1.9 0.8-4.4 -1.2-1.2 -1.4Z"
        fill={fill}
        stroke={mix(fill, "#000", 0.2)}
        strokeWidth="0.4"
        strokeLinejoin="round"
      />
    </g>
  );
}

/**
 * The Starlight Beach welcome sign: a wavy-edged painted board on two driftwood posts in a sand
 * dune, a coral surround with rolling wave crests along its top and bottom around a sea-turquoise
 * panel, a coral scallop shell crowning the top and little starfish at the corners, reading
 * "Welcome to STARLIGHT BEACH" in cream. Drawn in local coordinates with the ground at (0, 0),
 * about 140 wide and 112 tall.
 */
export function StarlightBeachWelcomeSign({
  x,
  y,
  scale = 1,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  /**
   * 0–1 neglect: the board leans on a split post, the paint is salt-faded and flaking, two
   * letters have peeled away as ghost `<tspan>`s, the shell is chipped and the dune grass dries.
   */
  wear?: number;
}) {
  const w = clamp01(wear);
  const broken = w > 0.35;
  const coral = faded(BEACH_CORAL, w);
  const coralDark = faded(BEACH_CORAL_DARK, w);
  const coralLight = faded(BEACH_CORAL_LIGHT, w, true);
  const sea = faded(SEA, w);
  const seaDark = faded(SEA_DARK, w);
  const seaDeep = faded(SEA_DEEP, w);
  const cream = faded("#fbf4e6", w, true);
  const post = faded(BOARDWALK, w, true);
  const postDark = faded(BOARDWALK_DARK, w);
  const outer = wavyBoard(-62, 62, -86, -30, 6, 5);
  const inner = wavyBoard(-55, 55, -81, -35, 6, 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0.8" rx="70" ry="5" fill={SHADOW} />
      <path d="M-68 0q16-12 40-12t56 2 40 10z" fill={BEACH_SAND} />
      <path
        d="M-50 -6q10-3 22-3M14 -7q12-2 24 1"
        stroke={BEACH_SAND_DARK}
        strokeWidth="0.8"
        fill="none"
      />

      <g transform={w > 0 ? `rotate(${r2(3.6 * w)} 40 -6)` : undefined}>
        {[-40, 40].map((px) => (
          <g key={px}>
            <rect x={px - 3.4} y="-40" width="6.8" height="38" rx="1.4" fill={post} />
            <path
              d={`M${px - 1.6} -36v30M${px + 1.4} -30v20`}
              stroke={postDark}
              strokeWidth="0.6"
              opacity="0.6"
            />
            <circle cx={px} cy="-36" r="0.9" fill={postDark} />
          </g>
        ))}
        {broken && <path d="M-41 -18l3 4-2 3 3 4" stroke={HOLE} strokeWidth="0.8" fill="none" />}

        <path d={outer} fill={coral} />
        <path d={outer} stroke={coralDark} strokeWidth="1" fill="none" />
        <path d={inner} fill={sea} />
        <path
          d="M-50 -41q6-3 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0"
          stroke={broken ? faded(SEA_FOAM, w, true) : SEA_FOAM}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity={broken ? 0.4 : 0.8}
        />
        <path d="M-52 -38H52" stroke={seaDeep} strokeWidth="0.6" opacity="0.4" />

        <Scallop x={0} y={-82} s={0.95} fill={coral} rib={coralDark} chipped={broken} />
        <Starfish x={-50} y={-74} s={0.9} fill={faded(SUNSET, w)} />
        <Starfish x={50} y={-74} s={0.9} fill={faded(SUNSET, w)} />

        <text
          x="0"
          y="-68.6"
          textAnchor="middle"
          fontSize="7.6"
          fontStyle="italic"
          fontWeight="700"
          fontFamily={SERIF}
          fill={cream}
          opacity={broken ? 0.7 : 1}
        >
          Welcome to
        </text>
        <text
          x="0.9"
          y="-53.4"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          letterSpacing="1.8"
          fontFamily={SERIF}
          fill={seaDeep}
          opacity="0.5"
        >
          {broken ? (
            <>
              STARLI<tspan fillOpacity="0.14">G</tspan>HT
            </>
          ) : (
            "STARLIGHT"
          )}
        </text>
        <text
          x="0"
          y="-54.4"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          letterSpacing="1.8"
          fontFamily={SERIF}
          fill={cream}
        >
          {broken ? (
            <>
              STARLI<tspan fillOpacity="0.14">G</tspan>HT
            </>
          ) : (
            "STARLIGHT"
          )}
        </text>
        <text
          x="2"
          y="-43.4"
          textAnchor="middle"
          fontSize="9"
          fontWeight="800"
          letterSpacing="4"
          fontFamily={SANS}
          fill={coralLight}
        >
          {broken ? (
            <>
              BEA<tspan fillOpacity="0.14">C</tspan>H
            </>
          ) : (
            "BEACH"
          )}
        </text>
        {broken && (
          <g>
            <path
              d="M-30 -80l5 2 1 4-4 1zM34 -46l6-1 1 4-5 1zM-56 -52l4 1-1 5-3-1z"
              fill={faded("#e8e0cf", w, true)}
              opacity="0.9"
            />
            <path
              d="M18 -84l-2 8 3 5-1 7"
              stroke={HOLE}
              strokeWidth="0.7"
              fill="none"
              opacity="0.7"
            />
            <path
              d="M-60 -60v18M60 -66v14"
              stroke={GRAY}
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.35"
            />
          </g>
        )}
      </g>

      <DuneGrass x={-56} y={-4} s={1.1} dry={broken} />
      <DuneGrass x={-30} y={-6} s={0.8} dry={broken} flip />
      <DuneGrass x={28} y={-6} s={0.9} dry={broken} />
      <DuneGrass x={58} y={-3} s={1.1} dry={broken} flip />
      {!broken && (
        <g>
          <Scallop x={-12} y={-3} s={0.28} fill={BEACH_CORAL_LIGHT} rib={BEACH_CORAL_DARK} />
          <Starfish x={14} y={-4} s={0.6} fill={SUNSET} />
          <path d="M-6 -4.6q1.4-1.6 3 0" stroke={seaDark} strokeWidth="0.8" fill="none" />
        </g>
      )}
      {broken && <path d="M-8 -6l6 -1M6 -5l4 1" stroke={GRAY} strokeWidth="0.8" opacity="0.6" />}
    </g>
  );
}
