import { BRICK_RED, NAVY, NAVY_DARK, ROPE_LIGHT, STEAMBOAT, STEAMBOAT_SHADE } from "./riverton";
import { Bollard, MooringLine, PaddleWheel, PrairieTuft, Rope, SANS, SERIF } from "./riverton-kit";
import { GOLD, GRAY, GRAY_LIGHT, mix, SHADOW, WOOD, WOOD_DARK, WOOD_LIGHT } from "./palette";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HOLE = "#5b4535";

/** Paint `hex` faded toward sun-bleached gray by `wear` (0 fresh, 1 fully faded). */
const faded = (hex: string, wear: number, light = false) =>
  mix(hex, light ? GRAY_LIGHT : GRAY, r2(0.72 * wear));

const POST_X = 46;
const POST_TOP = -70;
const PLANK_TOP = -62;
const PLANK_BOTTOM = -26;

/** One timber piling post with an iron cap and a rope wrap where the plank is lashed on. */
function Piling({ x, wear }: { x: number; wear: number }) {
  const wood = faded(WOOD, wear);
  const dark = faded(WOOD_DARK, wear);
  return (
    <g>
      <rect x={x - 5} y={POST_TOP} width="10" height={-POST_TOP} rx="1.6" fill={wood} />
      <path
        d={`M${x - 2.4} ${POST_TOP + 4}V-2`}
        stroke={faded(WOOD_LIGHT, wear, true)}
        strokeWidth="1"
        opacity="0.7"
      />
      <path
        d={`M${x - 5} -14h10M${x - 5} -40h10M${x + 2} ${POST_TOP + 10}v20`}
        stroke={dark}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <ellipse cx={x} cy={POST_TOP} rx="6.4" ry="2.4" fill={faded("#2c333d", wear)} />
      <ellipse cx={x} cy={POST_TOP - 0.8} rx="5" ry="1.4" fill={faded("#55606e", wear, true)} />
      {[PLANK_TOP + 6, PLANK_BOTTOM - 6].map((ry) => (
        <Rope
          key={ry}
          d={`M${x - 5.4} ${ry - 2}l10.8 2M${x - 5.4} ${ry}l10.8 2M${x - 5.4} ${ry + 2}l10.8 2`}
          width={1.4}
          worn={wear > 0.5}
        />
      ))}
    </g>
  );
}

/**
 * The Riverton Landing welcome sign: a painted plank lashed between two capped timber pilings,
 * a red stern wheel mounted on top, and mooring rope swagged to iron bollards at its feet.
 * Drawn in local coordinates with the ground at (0, 0), about 132 wide and 104 tall.
 */
export function RivertonWelcomeSign({
  x,
  y,
  scale = 1,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  /**
   * 0–1 neglect: the frame leans, the plank slips askew and sun-fades with a missing letter, the
   * paddle wheel loses buckets, a rope swag parts and hangs, and dry grass grows up the posts.
   */
  wear?: number;
}) {
  const w = clamp01(wear);
  const cream = faded(STEAMBOAT, w, true);
  const navy = faded(NAVY, w);
  const red = faded(BRICK_RED, w);
  const broken = w > 0.35;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0.8" rx="66" ry="4.6" fill={SHADOW} />
      <g transform={w > 0 ? `rotate(${r2(-4 * w)} 0 0)` : undefined}>
        <g transform={w > 0 ? `rotate(${r2(-10 * w)} 0 ${PLANK_TOP})` : undefined}>
          <path
            d={`M-9 ${PLANK_TOP}L0 ${PLANK_TOP - 18}L9 ${PLANK_TOP}`}
            stroke={faded(WOOD_DARK, w)}
            strokeWidth="2.4"
            strokeLinejoin="round"
            fill="none"
          />
          <PaddleWheel x={0} y={PLANK_TOP - 18} r={15} buckets={10} wear={w} color={BRICK_RED} />
        </g>
        <Piling x={-POST_X} wear={w} />
        <Piling x={POST_X} wear={w} />
        <g transform={broken ? `rotate(${r2(5 * w)} ${-POST_X} ${PLANK_TOP + 6})` : undefined}>
          <rect
            x={-POST_X + 2}
            y={PLANK_TOP}
            width={POST_X * 2 - 4}
            height={PLANK_BOTTOM - PLANK_TOP}
            rx="2.4"
            fill={faded(NAVY_DARK, w)}
          />
          <rect
            x={-POST_X + 4}
            y={PLANK_TOP + 2}
            width={POST_X * 2 - 8}
            height={PLANK_BOTTOM - PLANK_TOP - 4}
            rx="1.6"
            fill={cream}
          />
          <path
            d={`M${-POST_X + 4} ${PLANK_TOP + 13}H${POST_X - 4}M${-POST_X + 4} ${PLANK_TOP + 24}H${POST_X - 4}`}
            stroke={faded(STEAMBOAT_SHADE, w, true)}
            strokeWidth="0.8"
          />
          <text
            x="0"
            y={PLANK_TOP + 15.4}
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            letterSpacing="1"
            fill={navy}
            opacity={r2(1 - 0.3 * w)}
            fontFamily={SERIF}
          >
            {broken ? (
              <>
                RIVERT<tspan fillOpacity="0.14">O</tspan>N
              </>
            ) : (
              "RIVERTON"
            )}
          </text>
          <path
            d={`M-38 ${PLANK_TOP + 19.6}h12M26 ${PLANK_TOP + 19.6}h12`}
            stroke={red}
            strokeWidth="1"
          />
          <text
            x="0"
            y={PLANK_TOP + 22.2}
            textAnchor="middle"
            fontSize="6.4"
            fontWeight="800"
            letterSpacing="1.6"
            fill={red}
            opacity={r2(1 - 0.3 * w)}
            fontFamily={SANS}
          >
            LANDING
          </text>
          <text
            x="0"
            y={PLANK_TOP + 31}
            textAnchor="middle"
            fontSize="4.2"
            fontWeight="700"
            letterSpacing="0.5"
            fill={navy}
            opacity={r2(0.85 - 0.3 * w)}
            fontFamily={SANS}
          >
            EST. 1889 · POP. 2,400
          </text>
          {w > 0 && (
            <g opacity={r2(w)}>
              <path
                d="M-38 -58c5 0 8 2 9 5l-5 1c-2-1-3-3-4-6zM24 -40c4 0 7 2 7 5l-5 1zM-10 -32c4 0 6 1 7 3l-5 1zM34 -58c3 0 5 1 6 3l-4 1z"
                fill={GRAY_LIGHT}
                opacity="0.85"
              />
              <path
                d="M-20 -60l4 6-2 4M30 -48l5 3M8 -30l-3 4"
                stroke={HOLE}
                strokeWidth="0.7"
                fill="none"
                opacity="0.6"
              />
              <circle cx="-34" cy="-34" r="1.4" fill={HOLE} opacity="0.6" />
            </g>
          )}
        </g>

        {broken ? (
          <>
            <MooringLine x1={-POST_X} y1={-18} x2={-4} y2={-8} sag={3} width={1.6} frayed />
            <MooringLine x1={POST_X} y1={-18} x2={POST_X - 4} y2={-3} sag={1} width={1.6} frayed />
          </>
        ) : (
          <MooringLine x1={-POST_X} y1={-18} x2={POST_X} y2={-18} sag={8} width={1.8} />
        )}
      </g>

      <Bollard x={-60} y={0} s={1.1} worn={broken} />
      <Bollard x={60} y={0} s={1.1} worn={broken} lean={broken ? -8 : 0} />
      <MooringLine
        x1={-60}
        y1={-10}
        x2={-POST_X - 5}
        y2={-24}
        sag={3}
        width={1.6}
        frayed={broken}
      />
      {broken ? (
        <MooringLine x1={60} y1={-10} x2={64} y2={-1} sag={1} width={1.6} frayed />
      ) : (
        <MooringLine x1={60} y1={-10} x2={POST_X + 5} y2={-24} sag={3} width={1.6} />
      )}

      {w > 0 ? (
        <g opacity={r2(w)}>
          {[-54, -40, -28, 26, 40, 54].map((fx, i) => (
            <PrairieTuft key={fx} x={fx} y={0} s={0.9 + (i % 3) * 0.2} dry flip={i % 2 === 1} />
          ))}
          <path
            d="M-44 0c-1-8-2-14-4-18M44 0c0-7 1-12 3-16"
            stroke="#9a8748"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        <g>
          <path d="M-36 0c0-4 4-6 8-6s8 2 8 6zM20 0c0-4 4-6 8-6s8 2 8 6z" fill="#7f9a58" />
          {[-32, -26, 24, 30].map((fx) => (
            <circle key={fx} cx={fx} cy="-4.6" r="1.4" fill={GOLD} />
          ))}
          <circle cx="-28" cy="-6" r="1" fill={ROPE_LIGHT} />
        </g>
      )}
    </g>
  );
}
