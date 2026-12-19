import { GRAY, GRAY_LIGHT, mix, SHADOW } from "./palette";
import {
  CITY_CREAM,
  CITY_STONE,
  CITY_STONE_DEEP,
  CITY_STONE_LIGHT,
  CITY_STONE_SHADE,
  DECO_GOLD,
  DECO_GOLD_DARK,
  DECO_GOLD_LIGHT,
  DEEP_TEAL,
  DEEP_TEAL_DARK,
  DEEP_TEAL_LIGHT,
  MIDNIGHT,
  MIDNIGHT_DARK,
} from "./pacific-city";
import { DecoPlanter, SANS, SERIF, SidewalkWeeds, StoneCracks } from "./pacific-city-kit";

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HOLE = "#5b4f45";

/** Paint `hex` sea-air faded toward gray by `wear` (0 fresh, 1 fully faded). */
const faded = (hex: string, wear: number, light = false) =>
  mix(hex, light ? GRAY_LIGHT : GRAY, r2(0.7 * wear));

const PYLON = { inner: 74, outer: 96, top: -126 };
const BEAM = { top: -116, bottom: -84 };
const UNDER = { spring: -60, crown: -80 };

/** A point on the left half of the span's arched underside, `t` 0 at the pylon to 1 at the crown. */
function underPoint(t: number): [number, number] {
  const u = 1 - t;
  const x = u * u * -PYLON.inner + 2 * u * t * (-PYLON.inner + 14);
  const y = u * u * UNDER.spring + 2 * u * t * UNDER.crown + t * t * UNDER.crown;
  return [x, y];
}

/** The underside's height at `x`, found by bisecting the left half and mirroring. */
function underY(x: number) {
  const target = -Math.abs(x);
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i += 1) {
    const mid = (lo + hi) / 2;
    if (underPoint(mid)[0] < target) lo = mid;
    else hi = mid;
  }
  return underPoint((lo + hi) / 2)[1];
}

const ARCH_BULBS: [number, number][] = [
  -66, -56, -46, -36, -26, -16, -6, 6, 16, 26, 36, 46, 56, 66,
].map((bx) => [bx, r2(underY(bx) + 2.6)]);

/** A cut-out US 66 highway shield, center (`x`, `y`), about 14 wide. */
function Shield66({ x, y, ink, face }: { x: number; y: number; ink: string; face: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-7 -8Q-3.6 -9.6 0 -8Q3.6 -9.6 7 -8V0Q7 6 0 9Q-7 6 -7 0Z" fill={ink} />
      <path
        d="M-5.8 -6.8Q-3 -8.2 0 -6.8Q3 -8.2 5.8 -6.8V-0.2Q5.8 5 0 7.6Q-5.8 5 -5.8 -0.2Z"
        fill={face}
      />
      <path d="M-5.8 -3.4H5.8" stroke={ink} strokeWidth="0.6" />
      <text
        x="0"
        y="-4.2"
        textAnchor="middle"
        fontSize="2.8"
        fontWeight="800"
        fill={ink}
        fontFamily={SANS}
      >
        US
      </text>
      <text
        x="0"
        y="3.6"
        textAnchor="middle"
        fontSize="7"
        fontWeight="800"
        fill={ink}
        fontFamily={SANS}
      >
        66
      </text>
    </g>
  );
}

/**
 * The Pacific City gateway: two stepped city-stone pylons with deep-teal fluting, gold bands and
 * finial globes, US 66 shields on their faces, spanned over the boulevard by a midnight-blue deco
 * beam reading "Welcome to PACIFIC CITY" in tall gold Fraunces letters under a stepped gold crest
 * and star, with a teal arched valance strung with bulbs beneath it. Drawn in local coordinates
 * with the boulevard's ground at (0, 0), about 210 wide and 150 tall.
 */
export function PacificCityWelcomeSign({
  x,
  y,
  scale = 1,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  /**
   * 0–1 neglect: the span sags on a cracked right pylon, the paint and gold are faded, two
   * letters have fallen away as ghost `<tspan>`s, a finial is missing, the bulbs are dead and
   * weeds push up at the bases.
   */
  wear?: number;
}) {
  const w = clamp01(wear);
  const broken = w > 0.35;
  const stone = faded(CITY_STONE, w, true);
  const stoneLight = faded(CITY_STONE_LIGHT, w, true);
  const stoneShade = faded(CITY_STONE_SHADE, w);
  const stoneDeep = faded(CITY_STONE_DEEP, w);
  const teal = faded(DEEP_TEAL, w);
  const tealDark = faded(DEEP_TEAL_DARK, w);
  const tealLight = faded(DEEP_TEAL_LIGHT, w);
  const gold = faded(DECO_GOLD, w);
  const goldDark = faded(DECO_GOLD_DARK, w);
  const goldLight = faded(DECO_GOLD_LIGHT, w, true);
  const midnight = faded(MIDNIGHT, w);
  const midnightDark = faded(MIDNIGHT_DARK, w);
  const cream = faded(CITY_CREAM, w, true);
  const valance = `M${-PYLON.inner} ${BEAM.bottom}H${PYLON.inner}V${UNDER.spring}Q${PYLON.inner - 14} ${UNDER.crown} 0 ${UNDER.crown}Q${-PYLON.inner + 14} ${UNDER.crown} ${-PYLON.inner} ${UNDER.spring}Z`;
  const lettering = "PACIFIC CITY";
  const ghosts = broken ? [2, 9] : [];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="1" rx="112" ry="5" fill={SHADOW} />

      {[-1, 1].map((side) => {
        const x0 = side < 0 ? -PYLON.outer : PYLON.inner;
        const cx = side * ((PYLON.outer + PYLON.inner) / 2);
        const lost = broken && side > 0;
        return (
          <g key={side}>
            <rect
              x={x0 - 4}
              y={-10}
              width={PYLON.outer - PYLON.inner + 8}
              height="10"
              fill={stoneShade}
            />
            <rect
              x={x0 - 5}
              y={-12}
              width={PYLON.outer - PYLON.inner + 10}
              height="3"
              fill={stoneLight}
            />
            <rect
              x={x0}
              y={PYLON.top}
              width={PYLON.outer - PYLON.inner}
              height={PYLON.top * -1 - 10}
              fill={stone}
            />
            <rect
              x={side < 0 ? PYLON.inner * -1 - 4 : PYLON.inner}
              y={PYLON.top}
              width="4"
              height={PYLON.top * -1 - 10}
              fill={stoneShade}
              opacity="0.7"
            />
            <path
              d={`M${cx - 6} ${PYLON.top + 16}V-70M${cx} ${PYLON.top + 14}V-70M${cx + 6} ${PYLON.top + 16}V-70`}
              stroke={teal}
              strokeWidth="2"
            />
            <path
              d={`M${x0} ${PYLON.top + 8}h22M${x0} -66h22M${x0} -22h22`}
              stroke={gold}
              strokeWidth="1.8"
            />
            <Shield66 x={cx} y={-46} ink={midnightDark} face={cream} />
            <path
              d={`M${x0 + 2} ${PYLON.top}V${PYLON.top - 8}H${x0 + 20}V${PYLON.top}ZM${x0 + 5} ${PYLON.top - 8}V${PYLON.top - 15}H${x0 + 17}V${PYLON.top - 8}Z`}
              fill={stoneLight}
            />
            <path
              d={`M${x0 - 1} ${PYLON.top}h24M${x0 + 1} ${PYLON.top - 8}h20M${x0 + 4} ${PYLON.top - 15}h14`}
              stroke={gold}
              strokeWidth="1.6"
            />
            {lost ? (
              <path
                d={`M${cx - 1} ${PYLON.top - 15}v-4l2 -1.6`}
                stroke={GRAY}
                strokeWidth="1"
                fill="none"
              />
            ) : (
              <g>
                <path
                  d={`M${cx} ${PYLON.top - 15}V${PYLON.top - 24}`}
                  stroke={goldDark}
                  strokeWidth="1.4"
                />
                {!broken && (
                  <circle cx={cx} cy={PYLON.top - 27} r="7" fill="#ffe9a8" opacity="0.28" />
                )}
                <circle cx={cx} cy={PYLON.top - 27} r="3.6" fill={broken ? "#c8c3b8" : "#fff4d6"} />
                <circle
                  cx={cx}
                  cy={PYLON.top - 27}
                  r="3.6"
                  fill="none"
                  stroke={gold}
                  strokeWidth="0.8"
                />
              </g>
            )}
          </g>
        );
      })}

      <g transform={broken ? `rotate(${r2(2.4 * w)} ${-PYLON.inner} ${BEAM.top})` : undefined}>
        <path d={valance} fill={teal} />
        <path
          d={`M${PYLON.inner} ${UNDER.spring}Q${PYLON.inner - 14} ${UNDER.crown} 0 ${UNDER.crown}Q${-PYLON.inner + 14} ${UNDER.crown} ${-PYLON.inner} ${UNDER.spring}`}
          stroke={gold}
          strokeWidth="2"
          fill="none"
        />
        <path
          d={`M${-PYLON.inner + 8} ${BEAM.bottom + 4}H${PYLON.inner - 8}`}
          stroke={tealLight}
          strokeWidth="0.8"
        />
        {[-48, -24, 0, 24, 48].map((dx) => (
          <path
            key={dx}
            d={`M${dx} ${BEAM.bottom}V${r2(underY(dx) - 1)}`}
            stroke={tealDark}
            strokeWidth="1.2"
          />
        ))}
        {ARCH_BULBS.map(([bx, by]) => (
          <g key={bx}>
            {!broken && <circle cx={bx} cy={by} r="3.4" fill="#ffd77a" opacity="0.3" />}
            <circle cx={bx} cy={by} r="1.3" fill={broken ? "#8a8680" : "#fff1c4"} />
          </g>
        ))}

        <path
          d={`M-30 ${BEAM.top}V${BEAM.top - 6}H-20V${BEAM.top - 12}H-10V${BEAM.top - 18}H10V${BEAM.top - 12}H20V${BEAM.top - 6}H30V${BEAM.top}Z`}
          fill={gold}
        />
        <path
          d={`M-26 ${BEAM.top - 2}h52M-16 ${BEAM.top - 8}h32M-6 ${BEAM.top - 14}h12`}
          stroke={goldLight}
          strokeWidth="0.8"
        />
        <path
          d={`M0 ${BEAM.top - 29}l1.8 5.2h5.4l-4.4 3.2 1.7 5.2-4.5-3.2-4.5 3.2 1.7-5.2-4.4-3.2h5.4z`}
          fill={broken ? stoneDeep : goldLight}
          stroke={goldDark}
          strokeWidth="0.6"
        />

        <rect
          x={-PYLON.inner - 2}
          y={BEAM.top}
          width={2 * PYLON.inner + 4}
          height={BEAM.bottom - BEAM.top}
          fill={midnight}
        />
        <rect
          x={-PYLON.inner + 1.6}
          y={BEAM.top + 2.4}
          width={2 * PYLON.inner - 3.2}
          height={BEAM.bottom - BEAM.top - 4.8}
          fill="none"
          stroke={gold}
          strokeWidth="1.1"
        />
        <rect
          x={-PYLON.inner - 2}
          y={BEAM.top}
          width={2 * PYLON.inner + 4}
          height="2"
          fill={gold}
        />
        <rect
          x={-PYLON.inner - 2}
          y={BEAM.bottom - 2}
          width={2 * PYLON.inner + 4}
          height="2"
          fill={gold}
        />

        <text
          x="0.9"
          y={BEAM.top + 11}
          textAnchor="middle"
          fontSize="5.6"
          fontWeight="700"
          letterSpacing="1.8"
          fill={goldLight}
          fontFamily={SANS}
        >
          {"WELCOME TO".split("").map((ch, i) => (
            <tspan key={`${ch}-${i}`} fillOpacity={broken && i === 3 ? 0.12 : undefined}>
              {ch}
            </tspan>
          ))}
        </text>
        {!broken && (
          <text
            x="0.7"
            y={BEAM.bottom - 6}
            textAnchor="middle"
            fontSize="15"
            fontWeight="800"
            letterSpacing="1.4"
            fill="none"
            stroke="#ffd77a"
            strokeWidth="3.4"
            strokeOpacity="0.32"
            fontFamily={SERIF}
          >
            {lettering}
          </text>
        )}
        <text
          x="0.7"
          y={BEAM.bottom - 6}
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          letterSpacing="1.4"
          fill={broken ? stoneLight : "#ffe7a3"}
          fontFamily={SERIF}
        >
          {lettering.split("").map((ch, i) => (
            <tspan key={`${ch}-${i}`} fillOpacity={ghosts.includes(i) ? 0.12 : undefined}>
              {ch}
            </tspan>
          ))}
        </text>
      </g>

      {broken && (
        <g>
          <path
            d={`M${PYLON.inner + 6} -100l5 6-3 6 6 8-2 6M${-PYLON.outer + 6} -40l4 5-2 5`}
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
          />
          <path
            d={`M${PYLON.inner + 2} ${PYLON.top + 30}v40M${-PYLON.outer + 3} ${PYLON.top + 20}v50M${-12} ${BEAM.bottom + 2}v12M30 ${BEAM.bottom + 2}v8`}
            stroke={stoneDeep}
            strokeWidth="1.4"
            opacity="0.35"
          />
          <StoneCracks x={-PYLON.outer + 10} y={-16} s={0.6} />
          <SidewalkWeeds x={-PYLON.outer - 6} y={0} s={0.9} />
          <SidewalkWeeds x={PYLON.outer + 4} y={0} s={0.8} flip />
          <path d={`M${PYLON.inner + 14} -1l4 -3 3 1 -1 3z`} fill={stoneShade} />
        </g>
      )}
      <DecoPlanter x={-PYLON.outer - 12} y={0} s={0.8} dry={broken} />
      <DecoPlanter x={PYLON.outer + 12} y={0} s={0.8} dry={broken} />
    </g>
  );
}
