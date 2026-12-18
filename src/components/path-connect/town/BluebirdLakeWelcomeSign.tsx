import {
  BIRCH,
  BIRCH_SHADE,
  LAKE,
  LAKE_DARK,
  LAKE_LIGHT,
  PENNANT,
  PENNANT_DARK,
  PENNANT_LIGHT,
  PINE,
  PINE_DARK,
  RED_SOIL,
  RED_SOIL_DARK,
  RED_SOIL_LIGHT,
} from "./bluebird-lake";
import { SANS, SERIF } from "./bluebird-lake-kit";
import { ScrubTuft } from "./cedar-hollow-kit";
import { BROWN, CHROME, GOLD, GRAY, GRAY_LIGHT, mix, SHADOW } from "./palette";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HOLE = "#5b4535";
const SCRUB_STROKE = "#8f7a52";

/** Paint `hex` faded toward sun-bleached gray by `wear` (0 fresh, 1 fully faded). */
const faded = (hex: string, wear: number, light = false) =>
  mix(hex, light ? GRAY_LIGHT : GRAY, r2(0.72 * wear));

const HOIST_X = -38;
const TOP_Y = -108;
const BOTTOM_Y = -56;
const TIP_X = 94;
const MID_Y = (TOP_Y + BOTTOM_Y) / 2;

/** The bluebird painted on the pennant's hoist: lake-blue back, rusty breast, birch belly. */
export function PaintedBluebird({
  x,
  y,
  s = 1,
  wear = 0,
  flip,
}: {
  x: number;
  y: number;
  s?: number;
  wear?: number;
  flip?: boolean;
}) {
  const blue = faded(LAKE, wear);
  const blueDark = faded(LAKE_DARK, wear);
  const breast = faded("#d9784e", wear);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-11 2l-6 3 1-4-3-2 7-1z" fill={blueDark} />
      <ellipse cx="0" cy="0" rx="10" ry="6.6" fill={blue} />
      <path d="M-1 -1c4 0 8 2 9 6-3 3-8 3-12 1z" fill={breast} />
      <path d="M2 3c3 1 5 1 6 0-1 2-4 3-6 2z" fill={faded(BIRCH, wear, true)} />
      <circle cx="7.4" cy="-3.4" r="4.4" fill={blue} />
      <path d="M-8 -2c4-4 10-4 13 0-4 3-9 4-13 0z" fill={blueDark} />
      <path
        d="M-6 -1.4c3-2 6-2 8 0"
        stroke={faded(LAKE_LIGHT, wear, true)}
        strokeWidth="0.6"
        fill="none"
      />
      <path d="M11.4 -4l3.4 1-3.4 1.2z" fill={faded(GOLD, wear)} />
      <circle cx="8.6" cy="-4.2" r="1" fill={BROWN} />
      <circle cx="8.9" cy="-4.5" r="0.3" fill="white" />
    </g>
  );
}

/**
 * The Bluebird Lake welcome sign: a felt pennant in pennant red flown from a birch-white flagpole
 * set in a red sandstone cairn, a bluebird painted at the hoist and a lake-blue plank hung below.
 */
export function BluebirdLakeWelcomeSign({
  x,
  y,
  scale = 1,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  /**
   * 0–1 neglect: the pole leans, the pennant droops, sun-fades and peels with a torn tip, the
   * plank hangs off one chain and scrub grows around the cairn instead of black-eyed Susans.
   */
  wear?: number;
}) {
  const w = clamp01(wear);
  const pennant = faded(PENNANT, w);
  const pennantDark = faded(PENNANT_DARK, w);
  const felt = faded(BIRCH, w, true);
  const pole = faded(BIRCH, w, true);
  const plank = faded(LAKE, w);
  const torn = w > 0.35;
  const pennantPath = torn
    ? `M${HOIST_X} ${TOP_Y}L${TIP_X - 12} ${MID_Y - 1.6}l-4 2.6 5 1-4 2.4L${HOIST_X} ${BOTTOM_Y}Z`
    : `M${HOIST_X} ${TOP_Y}L${TIP_X} ${MID_Y}L${HOIST_X} ${BOTTOM_Y}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="-36" cy="0.6" rx="34" ry="4.4" fill={SHADOW} />
      <g transform={w > 0 ? `rotate(${r2(-7 * w)} -42 -8)` : undefined}>
        <rect x="-45" y="-128" width="6" height="122" rx="2.4" fill={pole} />
        <path d="M-43.6 -124v114" stroke="white" strokeWidth="1" opacity={r2(0.6 - 0.45 * w)} />
        <path d="M-40.4 -124v114" stroke={BROWN} strokeWidth="0.8" opacity="0.14" />
        <circle cx="-42" cy="-131" r="4.4" fill={faded(GOLD, w)} />
        <circle cx="-43.4" cy="-132.4" r="1.4" fill="white" opacity={r2(0.7 - 0.5 * w)} />
        {[TOP_Y + 2, BOTTOM_Y - 2].map((ry) => (
          <rect
            key={ry}
            x="-46"
            y={ry - 1.4}
            width="8"
            height="2.8"
            rx="1.2"
            fill={CHROME}
            opacity="0.9"
          />
        ))}
        <g transform={w > 0 ? `rotate(${r2(9 * w)} ${HOIST_X} ${TOP_Y})` : undefined}>
          <path d={pennantPath} fill={pennant} />
          <path
            d={`M${HOIST_X} ${BOTTOM_Y}L${torn ? TIP_X - 14 : TIP_X} ${torn ? MID_Y + 3 : MID_Y}`}
            stroke={pennantDark}
            strokeWidth="2"
            opacity="0.5"
          />
          <path
            d={`M${HOIST_X + 4} ${TOP_Y + 4}L${TIP_X - 30} ${MID_Y - 9}`}
            stroke={faded(PENNANT_LIGHT, w)}
            strokeWidth="1"
            opacity={r2(0.7 - 0.5 * w)}
          />
          <rect x={HOIST_X} y={TOP_Y} width="7" height={BOTTOM_Y - TOP_Y} fill={felt} />
          <path
            d={`M${HOIST_X + 7} ${TOP_Y + 1.4}V${BOTTOM_Y - 1.4}`}
            stroke={faded(BIRCH_SHADE, w, true)}
            strokeWidth="1"
          />
          <PaintedBluebird x={-19} y={-83} s={0.82} wear={w} />
          <text
            x="30"
            y="-79.4"
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="800"
            letterSpacing="0.4"
            fill={felt}
            opacity={r2(1 - 0.35 * w)}
            fontFamily={SERIF}
          >
            BLUEBIRD LAKE
          </text>
          {w > 0 && (
            <g opacity={r2(w)}>
              <path
                d="M-20 -100c5-1 9 1 10 4l-4 3c-3-1-5-4-6-7zM40 -86c4 0 7 2 7 5l-5 1c-1-2-2-4-2-6zM14 -73c4 0 7 1 8 3l-4 2zM-4 -66c3 0 6 1 7 3l-5 1z"
                fill={GRAY_LIGHT}
                opacity="0.85"
              />
              <path
                d="M0 -98l4 6-2 4M56 -80l5 3M22 -70l-3 4"
                stroke={HOLE}
                strokeWidth="0.7"
                fill="none"
                opacity="0.6"
              />
              <circle cx="66" cy="-84" r="1.6" fill={HOLE} opacity="0.7" />
              <circle cx="-26" cy="-64" r="1.2" fill={HOLE} opacity="0.6" />
            </g>
          )}
        </g>

        <path d="M-39 -46H44" stroke={pole} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M-39 -40l10-6" stroke={pole} strokeWidth="1.6" />
        <path
          d={w > 0.35 ? "M-24 -45v6M38 -45l6 14" : "M-24 -45v6M38 -45v6"}
          stroke={GRAY}
          strokeWidth="1.2"
          strokeDasharray="1.6 1"
        />
        <g transform={w > 0.35 ? `rotate(${r2(22 * w)} -24 -39)` : undefined}>
          <rect x="-32" y="-39" width="80" height="13" rx="2" fill={faded(LAKE_DARK, w)} />
          <rect x="-30.6" y="-37.6" width="77.2" height="10.2" rx="1.4" fill={plank} />
          <text
            x="8"
            y="-30.4"
            textAnchor="middle"
            fontSize="4.8"
            fontWeight="800"
            letterSpacing="0.4"
            fill={felt}
            opacity={r2(1 - 0.35 * w)}
            fontFamily={SANS}
          >
            EST. 1924 · POP. 1,140
          </text>
          {w > 0 && (
            <path
              d="M-26 -36c4 0 6 1 7 3l-5 1zM30 -32c3 0 6 1 6 3l-4 1z"
              fill={GRAY_LIGHT}
              opacity={r2(0.8 * w)}
            />
          )}
        </g>
      </g>

      <path
        d="M-62 0c0-8 6-14 12-15 4-4 12-4 16 0 6 1 12 7 12 15z"
        fill={faded(RED_SOIL, w * 0.6)}
      />
      <path
        d="M-60 -6c6 0 10 2 14 0M-40 -10c4 2 8 2 12 0M-56 -2h30"
        stroke={RED_SOIL_DARK}
        strokeWidth="0.8"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M-52 -12c4-2 8-2 10 0"
        stroke={RED_SOIL_LIGHT}
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />

      {w > 0 && (
        <g opacity={r2(w)}>
          {[-70, -62, -12, -4, 6].map((fx, i) => (
            <ScrubTuft key={fx} x={fx} y={0} s={0.9 + (i % 3) * 0.2} flip={i % 2 === 1} />
          ))}
          <path
            d="M-66 0c-1-6-3-11-5-14M-8 0c0-7 1-12 3-16M2 0c1-5 3-9 5-11"
            stroke={SCRUB_STROKE}
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="-14" cy="1" rx="10" ry="2" fill={RED_SOIL} opacity="0.5" />
        </g>
      )}
      {w < 1 && (
        <g opacity={w > 0 ? r2(1 - w) : undefined}>
          {[-70, -10, 2].map((fx) => (
            <g key={fx}>
              <path d={`M${fx - 6} 0a6 5 0 0 1 12 0z`} fill={PINE} />
              <path d={`M${fx - 2} -1v-5M${fx + 2.4} -1v-6`} stroke={PINE_DARK} strokeWidth="0.8" />
              {[
                [fx - 2, -6.4],
                [fx + 2.4, -7.4],
              ].map(([cx, cy]) => (
                <g key={cx}>
                  <circle cx={cx} cy={cy} r="2.4" fill={GOLD} />
                  <circle cx={cx} cy={cy} r="1" fill={BROWN} />
                </g>
              ))}
            </g>
          ))}
        </g>
      )}
    </g>
  );
}
