import { useBuilding, wornPaint } from "./building";
import type { BuildingProps } from "./building";
import { ChippedPaint, CrackedPane, MissingShingles, WindowGlow } from "./cedar-hollow-kit";
import { LampPost } from "./kit";
import {
  BRASS,
  BRASS_LIGHT,
  CHROME,
  CREAM,
  CREAM_LIGHT,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  TIRE,
  WATER_SOFT,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BrickCourses,
  GlowSpot,
  GooseneckLight,
  Grime,
  HeatDetector,
  Intercom,
  NeonWord,
  Pendant,
  PullStation,
  Sash,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
  WaterPipe,
  type GlassState,
} from "./parts";
import {
  CABIN_MINT,
  CABIN_PINK,
  CABIN_YELLOW,
  CACTUS_DARK,
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  DUSK_PINK,
  MESA,
  MESA_DARK,
  STUCCO,
  STUCCO_SHADE,
} from "./sagebrush-flats";
import {
  DesertBuildingSvg,
  DesertGrass,
  FinnedSedan,
  NEON_ROSE,
  NEON_TURQUOISE,
  NeonStar,
  PricklyPear,
  SANS,
  SERIF,
  Sagebrush,
  Saguaro,
  SandDrift,
  Starburst,
  TrailwaysCoach,
  Tumbleweed,
} from "./sagebrush-flats-kit";

/**
 * Sagebrush Flats buildings 22–25 in miniature: the same `0 0 320 280` contract as the full
 * building art (run-down base, `overlay-1`…`overlay-8` in paint order), drawn with fewer
 * details so the town map is complete until each full building lands. Each mini's overlays
 * follow its eight job labels in `sagebrush-flats.ts`; job 8 always adds the signature finish
 * and sweeps the grounds.
 */

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const PLANK = "#a99c86";
const APRON = "#e8dcc6";
const APRON_WORN = "#cdbfa6";
const FIRE_RED = "#b23a2e";
const FIRE_RED_DARK = "#8a2a22";
const GOLD_LEAF = "#e8c46a";
const WALK = "M10 236H312L316 252H4Z";

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

function useMini(completedJobs: number) {
  const ids = useBuilding(completedJobs);
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  return { ids, until };
}

function WornApron() {
  return (
    <g>
      <path d={WALK} fill={APRON_WORN} />
      <path d="M10 236H312" stroke={GRAY} strokeWidth="1.2" />
      <path
        d="M46 238l5 5 4-1 3 7M150 237l-3 6 5 5M238 240l6 3 2 7M292 238l-4 6"
        stroke={HOLE}
        strokeWidth="0.8"
        fill="none"
        opacity="0.65"
      />
      <SandDrift x1={14} x2={92} y={244} h={5} />
      <SandDrift x1={196} x2={286} y={248} h={4} />
    </g>
  );
}

function FreshApron() {
  return (
    <g>
      <path d={WALK} fill={APRON} />
      <path d="M10 236H312" stroke={STUCCO_SHADE} strokeWidth="1.6" />
      <path
        d="M60 236l-2 16M120 236l-1 16M180 236l1 16M240 236l2 16M296 236l3 16"
        stroke={STUCCO_SHADE}
        strokeWidth="0.6"
      />
      <path d="M12 236.6h298" stroke="white" strokeWidth="0.6" opacity="0.5" />
    </g>
  );
}

function DryScrub({ spots }: { spots: [number, number, number][] }) {
  return (
    <g>
      {spots.map(([x, y, s], i) =>
        i % 3 === 0 ? (
          <Sagebrush key={`${x}-${y}`} x={x} y={y} s={s} dry flip={i % 2 === 1} />
        ) : i % 3 === 1 ? (
          <DesertGrass key={`${x}-${y}`} x={x} y={y} s={s} flip />
        ) : (
          <Tumbleweed key={`${x}-${y}`} x={x} y={y} s={s * 0.8} />
        ),
      )}
    </g>
  );
}

function CactusPot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="6" ry="1.4" fill={SHADOW} />
      <path d="M-5 -6H5L4 0H-4Z" fill={MESA} />
      <rect x="-5.6" y="-7.2" width="11.2" height="1.8" rx="0.6" fill={MESA_DARK} />
      <path
        d="M-2.4 -7v-6q0-2.4 2.4-2.4t2.4 2.4v6Z"
        fill={CACTUS_DARK}
        stroke="#3f5a33"
        strokeWidth="0.4"
      />
      <path d="M0 -15v8" stroke="#8fae73" strokeWidth="0.5" />
    </g>
  );
}

/** Dead neon tubing with one burned-out letter, `ghost` the index of the letter to drop. */
function DeadNeon({
  x,
  y,
  text,
  size,
  ghost,
  font = SANS,
  spacing,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  ghost: number;
  font?: string;
  spacing?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight="800"
      fontFamily={font}
      letterSpacing={spacing}
      fill="none"
      stroke={GRAY_LIGHT}
      strokeWidth="1.1"
      opacity="0.8"
    >
      {text.slice(0, ghost)}
      <tspan strokeOpacity="0.15">{text[ghost]}</tspan>
      {text.slice(ghost + 1)}
    </text>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Trailways Bus Station
 * --------------------------------------------------------------------------------------------*/

const BUS = {
  wall: STUCCO,
  shade: STUCCO_SHADE,
  trim: DESERT_TURQUOISE,
  trimDark: DESERT_TURQUOISE_DARK,
  letter: MESA,
  door: DESERT_TURQUOISE_DARK,
  post: "#c9cdcf",
  slab: "#efe6d6",
};
type BusPaint = typeof BUS;
const BUS_WORN = wornPaint(BUS);

function BusBody({ p, worn }: { p: BusPaint; worn?: boolean }) {
  const glass = glassOf(worn);
  return (
    <g>
      <path d="M40 236V178Q40 158 60 158H222V236Z" fill={p.wall} />
      <rect x="40" y="228" width="182" height="8" fill={p.shade} />
      <path d="M36 178Q36 151 60 151H226V158H60Q42 158 42 178Z" fill={p.trim} />
      <path
        d="M38 177Q38 154 60 154H224"
        stroke="white"
        strokeWidth="0.6"
        fill="none"
        opacity="0.4"
      />
      {[164, 168, 172].map((ly) => (
        <path
          key={ly}
          d={`M54 ${ly}H104M190 ${ly}H218`}
          stroke={p.trim}
          strokeWidth="1.5"
          strokeDasharray={worn ? "12 3 20 5" : undefined}
        />
      ))}
      <text
        x="147"
        y="172"
        textAnchor="middle"
        fontSize="11"
        fontStyle="italic"
        fontWeight="800"
        fontFamily={SERIF}
        fill={p.letter}
        opacity={worn ? 0.75 : 1}
      >
        {worn ? (
          <>
            TRAIL<tspan fillOpacity="0.15">W</tspan>AYS
          </>
        ) : (
          "TRAILWAYS"
        )}
      </text>
      {Array.from({ length: 6 }, (_, i) => (
        <rect
          key={i}
          x="44"
          y={184 + i * 7}
          width="8"
          height="6"
          rx="0.8"
          fill={worn ? "#bdb6a6" : DESERT_TURQUOISE_LIGHT}
          opacity="0.85"
        />
      ))}
      <Sash x={58} y={184} w={34} h={38} frame={p.trim} state={glass} muntins="none" />
      <Sash x={96} y={184} w={34} h={38} frame={p.trim} state={glass} muntins="none" />
      <rect x="56" y="222" width="76" height="3" rx="1" fill={p.shade} />
      <rect x="136" y="184" width="24" height="52" rx="1" fill={p.trim} />
      <rect x="138" y="186" width="9.4" height="50" fill={p.door} />
      <rect x="148.6" y="186" width="9.4" height="50" fill={p.door} />
      <rect x="139.6" y="189" width="6.2" height="26" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <rect x="150.2" y="189" width="6.2" height="26" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <path d="M145 220h3M149 220h3" stroke={worn ? GRAY : CHROME} strokeWidth="1.2" />
      <Sash x={166} y={186} w={18} h={16} frame={p.trim} state={glass} muntins="horizontal" />
      <Sash x={194} y={188} w={12} h={10} frame={p.trim} state={glass} muntins="none" />
      <rect x="164" y="203" width="22" height="2.4" rx="0.8" fill={p.shade} />
      <rect x="192" y="199" width="16" height="2.2" rx="0.8" fill={p.shade} />
      <text
        x="175"
        y="214"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.3"
        fontFamily={SANS}
        fill={p.trimDark}
        opacity={worn ? 0.5 : 0.9}
      >
        DRIVERS
      </text>
      {worn && (
        <>
          <Boards x={58} y={184} w={34} h={38} />
          <CrackedPane x={96} y={184} w={34} h={38} />
          <path d="M140 196l16 30M156 196l-16 30" stroke={PLANK} strokeWidth="2" />
          <CrackedPane x={166} y={186} w={18} h={16} />
          <Boards x={194} y={188} w={12} h={10} />
          <path d="M120 158l-4 9 3 5M204 162l3 8" stroke={HOLE} strokeWidth="0.8" fill="none" />
          <Grime streaks="M64 226v8M118 226v8M212 206v24" flecks={[[180, 222]]} />
          <ChippedPaint
            spots={[
              [72, 162, 0.6],
              [208, 214, 0.5],
            ]}
          />
        </>
      )}
    </g>
  );
}

function BusCanopy({ p, worn }: { p: BusPaint; worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(2.4 222 172)" : undefined}>
      <path d="M222 170L316 160V166L222 178Z" fill={p.slab} />
      <path d="M222 178L316 166V170L222 182Z" fill={p.trim} />
      <path d="M222 182L316 170" stroke={p.trimDark} strokeWidth="0.8" />
      {[262, worn ? null : 306].map(
        (px) =>
          px !== null && (
            <rect
              key={px}
              x={px - 1.6}
              y={r2(176 - (px - 222) * 0.11)}
              width="3.2"
              height={r2(60 + (px - 222) * 0.11)}
              fill={p.post}
            />
          ),
      )}
      {worn && (
        <>
          <path d="M306 166l3 34 -6 22" stroke={p.post} strokeWidth="3" fill="none" />
          <path d="M280 163l-3 6M296 165l2 5" stroke={HOLE} strokeWidth="0.8" />
        </>
      )}
    </g>
  );
}

function BusFin({ worn, lit, neon }: { worn?: boolean; lit?: boolean; neon?: string }) {
  const p = worn ? BUS_WORN : BUS;
  return (
    <g>
      <path d="M24 236V100L38 92V236Z" fill={p.trim} />
      <path d="M38 92V236" stroke={p.trimDark} strokeWidth="1.4" />
      <path d="M26 104V234" stroke="white" strokeWidth="0.7" opacity="0.4" />
      <text
        transform="translate(33.4 170) rotate(-90)"
        textAnchor="middle"
        fontSize="7"
        fontWeight="800"
        letterSpacing="0.8"
        fontFamily={SANS}
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
      >
        {worn ? (
          <>
            TRAILWA<tspan fillOpacity="0.15">Y</tspan>S
          </>
        ) : (
          "TRAILWAYS"
        )}
      </text>
      <g transform={worn ? "rotate(16 31 84)" : undefined}>
        <circle cx="31" cy="84" r="17" fill={worn ? STUCCO_SHADE : CREAM_LIGHT} />
        <circle cx="31" cy="84" r="14.6" fill={p.letter} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={r2(31 + Math.cos(a) * 15.8)}
              cy={r2(84 + Math.sin(a) * 15.8)}
              r="0.9"
              fill={lit ? GLOW_SOFT : i % 4 === 1 && worn ? HOLE : DIM}
            />
          );
        })}
        {lit ? (
          <NeonWord
            x={31}
            y={88.4}
            text="BUS"
            size={12}
            lit
            neon={neon}
            tube={NEON_TURQUOISE.tube}
            core={NEON_TURQUOISE.core}
            font={SANS}
          />
        ) : worn ? (
          <DeadNeon x={31} y={88.4} text="BUS" size={12} ghost={1} />
        ) : (
          <NeonWord x={31} y={88.4} text="BUS" size={12} lit={false} font={SANS} />
        )}
      </g>
      <NeonStar
        x={31}
        y={60}
        r={7}
        lit={lit}
        neon={neon}
        tube={NEON_TURQUOISE.tube}
        core={NEON_TURQUOISE.core}
        broken={worn}
      />
    </g>
  );
}

/**
 * Building 22: the Trailways Bus Station, a streamline stucco depot with a rounded glass-block
 * corner, turquoise speed lines and a cantilevered platform canopy over the bus bay, signed by
 * a tall fin with the round BUS disc. Restored, the turquoise neon BUS sign and the platform
 * lights are on and a red-and-cream coach is in the bay.
 */
export function TrailwaysBusStation({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <DesertBuildingSvg name="Trailways Bus Station" ids={ids} svg={svg}>
      <WornApron />
      <g {...layer(8)}>
        <FreshApron />
      </g>
      <BusCanopy p={BUS_WORN} worn />
      <BusBody p={BUS_WORN} worn />
      <g {...until(8)}>
        <BusFin worn />
        <path d="M236 240c10-3 30-3 44 0-12 3-32 3-44 0z" fill="#8a8070" opacity="0.6" />
      </g>

      <g {...overlay(1)}>
        <BusBody p={BUS} />
        <WindowGlow x={58} y={184} w={34} h={38} glow={glow} />
        <WindowGlow x={96} y={184} w={34} h={38} glow={glow} />
        <GooseneckLight x={148} y={180} lit glow={glow} color={DESERT_TURQUOISE_DARK} />
      </g>
      <g {...overlay(2)}>
        <Sash x={166} y={186} w={18} h={16} frame={BUS.trim} state="lit" muntins="horizontal">
          <Pendant x={175} y={186} len={4} lit />
        </Sash>
        <GlowSpot cx={175} cy={194} r={14} glow={glow} />
      </g>
      <g {...overlay(3)}>
        <Sash x={194} y={188} w={12} h={10} frame={BUS.trim} state="clean" muntins="none" />
        <rect x="196" y="140" width="3" height="11" fill={GRAY} />
        <rect x="195" y="138" width="5" height="2.4" rx="0.6" fill={GRAY} />
        <WaterPipe d="M212 236v-34h-4" valve={[212, 222]} />
      </g>
      <g {...overlay(4)}>
        <BusCanopy p={BUS} />
        <WaterPipe d="M262 236v-18h4" valve={[262, 226]} />
        <circle
          cx="270"
          cy="212"
          r="5"
          fill="none"
          stroke={DESERT_TURQUOISE_DARK}
          strokeWidth="2"
        />
        <circle cx="270" cy="212" r="1.6" fill={BRASS} />
        <path
          d="M268 208c-6 6-4 14 8 22 8 5 14 4 20 2"
          stroke="#3a3530"
          strokeWidth="1"
          fill="none"
        />
        <ellipse cx="286" cy="244" rx="18" ry="2.4" fill={WATER_SOFT} opacity="0.6" />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={258} y={186} dir={-1} s={0.5} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={250} y={186} dir={-1} s={0.4} />
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={124} y={190} r={2.6} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={75} y={185.6} r={2.2} />
      </g>

      <g {...ids.clutter()}>
        <DryScrub
          spots={[
            [30, 236, 0.5],
            [106, 238, 0.5],
            [188, 236, 0.4],
            [300, 238, 0.5],
            [228, 244, 0.6],
          ]}
        />
        <path
          d="M64 236l8-6h22l6 6"
          stroke={PLANK}
          strokeWidth="2"
          fill="none"
          transform="rotate(4 80 234)"
        />
      </g>
      <g {...overlay(8)}>
        <AlarmBell x={214} y={214} s={0.42} />
        <BusFin lit neon={neon} />
        <GlowSpot cx={31} cy={84} r={34} glow={glow} />
        {[242, 286].map((px) => (
          <g key={px}>
            <Pendant x={px} y={r2(179 - (px - 222) * 0.13)} len={4} lit />
            <ellipse cx={px} cy="236" rx="14" ry="2.6" fill={GLOW} opacity="0.35" />
          </g>
        ))}
        <TrailwaysCoach x={268} y={238} s={0.68} lit />
        <CactusPot x={54} y={236} s={0.8} />
        <CactusPot x={124} y={236} s={0.8} />
        <PricklyPear x={10} y={238} s={0.4} bloom />
      </g>
    </DesertBuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Starlight Motor Court
 * --------------------------------------------------------------------------------------------*/

const MOTEL = {
  office: STUCCO,
  shade: STUCCO_SHADE,
  roof: DESERT_TURQUOISE,
  roofDark: DESERT_TURQUOISE_DARK,
  door: DESERT_TURQUOISE_DARK,
  mint: CABIN_MINT,
  pink: CABIN_PINK,
  yellow: CABIN_YELLOW,
  cabinRoof: MESA,
  cabinRoofDark: MESA_DARK,
  sign: MESA,
  gravel: "#e8d6b4",
};
type MotelPaint = typeof MOTEL;
const MOTEL_WORN = wornPaint(MOTEL);
const CABINS = [140, 196, 252] as const;
const CABIN_W = 46;
const CABIN_BASE = 212;

function Courtyard({ p, worn }: { p: MotelPaint; worn?: boolean }) {
  return (
    <g>
      <path d="M128 212H316V236H128Z" fill={p.gravel} />
      <path d="M128 212H316" stroke={worn ? GRAY : STUCCO_SHADE} strokeWidth="0.8" />
      <path
        d="M212 222q22-6 46 0q8 6 0 10q-24 5-46 0q-8-5 0-10z"
        fill={worn ? "#b9b2a2" : DESERT_TURQUOISE_LIGHT}
        stroke={worn ? GRAY : CREAM_LIGHT}
        strokeWidth="1.6"
      />
      {worn ? (
        <path d="M222 224l6 4 -2 4M246 223l-4 5 5 3" stroke={HOLE} strokeWidth="0.7" fill="none" />
      ) : (
        <path
          d="M222 226q8-2 14 0M240 229q6-2 12 0"
          stroke="white"
          strokeWidth="0.7"
          fill="none"
          opacity="0.8"
        />
      )}
    </g>
  );
}

function Cabin({
  x,
  wall,
  p,
  worn,
  n,
}: {
  x: number;
  wall: string;
  p: MotelPaint;
  worn?: boolean;
  n: number;
}) {
  const cx = x + CABIN_W / 2;
  const top = CABIN_BASE - 30;
  return (
    <g>
      <rect x={x} y={top} width={CABIN_W} height="30" fill={wall} />
      <rect x={x} y={CABIN_BASE - 4} width={CABIN_W} height="4" fill={p.shade} opacity="0.6" />
      <path
        d={`M${x - 4} ${top + 1}L${cx} ${top - 15}L${x + CABIN_W + 4} ${top + 1}Z`}
        fill={p.cabinRoof}
      />
      <path
        d={`M${x - 4} ${top + 1}L${cx} ${top - 15}L${x + CABIN_W + 4} ${top + 1}`}
        stroke={p.cabinRoofDark}
        strokeWidth="1"
        fill="none"
      />
      <rect x={x + 6} y={top + 8} width="11" height="22" rx="0.8" fill={p.door} />
      <circle cx={x + 15} cy={top + 20} r="0.7" fill={worn ? GRAY : BRASS} />
      <rect
        x={x + 8.4}
        y={top + 10}
        width="6"
        height="3"
        rx="0.6"
        fill={CREAM_LIGHT}
        opacity={worn ? 0.4 : 0.9}
      />
      <text
        x={x + 11.5}
        y={top + 12.4}
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        fontFamily={SANS}
        fill={p.door}
      >
        {n}
      </text>
      <Sash
        x={x + 24}
        y={top + 9}
        w={15}
        h={12}
        frame={CREAM_LIGHT}
        state={glassOf(worn)}
        muntins="vertical"
      />
      <path d={`M${x + 22} ${top + 9}h19l2 -4h-23z`} fill={worn ? p.cabinRoof : DESERT_TURQUOISE} />
      <rect x={x + 2} y={CABIN_BASE - 1} width={CABIN_W - 4} height="2" fill={p.shade} />
      {worn && (
        <>
          <Boards x={x + 24} y={top + 9} w={15} h={12} />
          <MissingShingles x={cx - 6} y={top - 8} w={12} h={5} angle={-18} />
          <Grime streaks={`M${x + 4} ${top + 4}v22M${x + CABIN_W - 4} ${top + 6}v20`} />
        </>
      )}
    </g>
  );
}

function MotelOffice({ p, worn }: { p: MotelPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="44" y="166" width="80" height="70" fill={p.office} />
      <rect x="44" y="228" width="80" height="8" fill={p.shade} />
      <path d="M36 170L134 152V158L38 176Z" fill={p.roof} />
      <path d="M38 176L134 158" stroke={p.roofDark} strokeWidth="1" />
      <path d="M40 172L132 155" stroke="white" strokeWidth="0.6" opacity={worn ? 0.15 : 0.45} />
      <Sash
        x={50}
        y={186}
        w={40}
        h={32}
        frame={p.roofDark}
        state={glassOf(worn)}
        muntins="vertical"
      />
      <rect x="48" y="218" width="44" height="2.6" rx="0.8" fill={p.shade} />
      <text
        x="70"
        y="196"
        textAnchor="middle"
        fontSize="6"
        fontStyle="italic"
        fontWeight="800"
        fontFamily={SERIF}
        fill={p.sign}
        opacity={worn ? 0.35 : 0.9}
      >
        Cafe
      </text>
      <rect x="98" y="190" width="18" height="46" rx="1" fill={p.roofDark} />
      <rect x="100" y="192" width="14" height="44" fill={p.door} />
      <rect x="102" y="195" width="10" height="16" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <circle cx="111.4" cy="218" r="0.9" fill={worn ? GRAY : BRASS} />
      <rect x="96" y="180" width="22" height="7" rx="1" fill={p.sign} />
      <text
        x="107"
        y="185.4"
        textAnchor="middle"
        fontSize="4.4"
        fontWeight="800"
        letterSpacing="0.4"
        fontFamily={SANS}
        fill={CREAM_LIGHT}
        opacity={worn ? 0.6 : 1}
      >
        {worn ? (
          <>
            OFF<tspan fillOpacity="0.15">I</tspan>CE
          </>
        ) : (
          "OFFICE"
        )}
      </text>
      {worn && (
        <>
          <CrackedPane x={50} y={186} w={20} h={32} />
          <Boards x={70} y={186} w={20} h={32} />
          <path d="M100 198l14 30M114 198l-14 30" stroke={PLANK} strokeWidth="1.8" />
          <path d="M84 160l-2 8 3 4" stroke={HOLE} strokeWidth="0.8" fill="none" />
          <ChippedPaint
            spots={[
              [56, 226, 0.6],
              [118, 172, 0.5],
            ]}
          />
        </>
      )}
    </g>
  );
}

function MotelSign({ worn, lit, neon }: { worn?: boolean; lit?: boolean; neon?: string }) {
  const p = worn ? MOTEL_WORN : MOTEL;
  const arrowTube = lit ? NEON_ROSE.tube : worn ? GRAY : DIM;
  return (
    <g transform={worn ? "rotate(-3 16 236)" : undefined}>
      <rect x="13.4" y="96" width="5" height="140" fill={worn ? GRAY : "#c9cdcf"} />
      <path d="M14 98V234" stroke="white" strokeWidth="0.6" opacity="0.4" />
      <g transform={worn ? "rotate(-6 36 78)" : undefined}>
        <path d="M4 64L68 54L64 94L8 100Z" fill={worn ? STUCCO_SHADE : CREAM_LIGHT} />
        <path d="M7.4 66.6L65 57.6L61.6 91.6L10.6 97.2Z" fill={p.sign} />
        <g transform="rotate(-8 36 78)">
          {lit ? (
            <NeonWord
              x={36}
              y={81}
              text="Starlight"
              size={13}
              lit
              neon={neon}
              tube={NEON_TURQUOISE.tube}
              core={NEON_TURQUOISE.core}
            />
          ) : worn ? (
            <DeadNeon x={36} y={81} text="Starlight" size={13} ghost={4} font={SERIF} />
          ) : (
            <NeonWord x={36} y={81} text="Starlight" size={13} lit={false} />
          )}
          <text
            x="36"
            y="90.4"
            textAnchor="middle"
            fontSize="5.4"
            fontWeight="800"
            letterSpacing="0.6"
            fontFamily={SANS}
            fill={lit ? CREAM_LIGHT : GRAY_LIGHT}
          >
            MOTOR COURT
          </text>
        </g>
      </g>
      <NeonStar
        x={60}
        y={46}
        r={7}
        lit={lit}
        neon={neon}
        tube={NEON_ROSE.tube}
        core={NEON_ROSE.core}
        broken={worn}
      />
      <path
        d="M22 104V134H46"
        stroke={arrowTube}
        strokeWidth={lit ? 2.4 : 1.6}
        fill="none"
        strokeDasharray={worn ? "8 4 12 6" : undefined}
      />
      <path
        d="M44 129L52 134L44 139"
        stroke={arrowTube}
        strokeWidth={lit ? 2.4 : 1.6}
        fill="none"
        opacity={worn ? 0.3 : 1}
      />
      {lit && neon && (
        <path
          d="M22 104V134H46M44 129L52 134L44 139"
          stroke={NEON_ROSE.tube}
          strokeWidth="4"
          fill="none"
          filter={`url(#${neon})`}
        />
      )}
      {lit && (
        <path
          d="M22 104V134H46M44 129L52 134L44 139"
          stroke={NEON_ROSE.core}
          strokeWidth="0.8"
          fill="none"
        />
      )}
      <rect
        x="25"
        y="110"
        width="30"
        height="10"
        rx="1.6"
        fill={worn ? STUCCO_SHADE : CREAM_LIGHT}
      />
      <text
        x="40"
        y="117.4"
        textAnchor="middle"
        fontSize="5.6"
        fontWeight="800"
        letterSpacing="0.3"
        fontFamily={SANS}
        fill={lit ? MESA : GRAY}
      >
        {worn ? (
          <>
            VAC<tspan fillOpacity="0.15">A</tspan>NCY
          </>
        ) : (
          "VACANCY"
        )}
      </text>
    </g>
  );
}

/**
 * Building 23: the Starlight Motor Court, a stucco office and café under an up-swept turquoise
 * roof with three pastel cabins set back around a gravel courtyard and kidney pool. Its pylon
 * carries the Starlight board, a star and the VACANCY arrow. Restored, the sign is lit, the
 * pool is filled and a guest's car is parked by cabin 3.
 */
export function StarlightMotorCourt({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const walls = (p: MotelPaint) => [p.mint, p.pink, p.yellow];
  return (
    <DesertBuildingSvg name="Starlight Motor Court" ids={ids} svg={svg}>
      <WornApron />
      <g {...layer(8)}>
        <FreshApron />
      </g>
      <Courtyard p={MOTEL_WORN} worn />
      <g {...layer(8)}>
        <Courtyard p={MOTEL} />
      </g>
      {CABINS.map((x, i) => (
        <Cabin key={x} x={x} wall={walls(MOTEL_WORN)[i]} p={MOTEL_WORN} worn n={i + 1} />
      ))}
      <MotelOffice p={MOTEL_WORN} worn />
      <g {...until(8)}>
        <MotelSign worn />
      </g>
      <g {...until(2)}>
        <path d="M134 236l2-40 8-6" stroke={GRAY} strokeWidth="2" fill="none" />
      </g>

      <g {...overlay(1)}>
        {CABINS.map((x, i) => (
          <g key={x}>
            <Cabin x={x} wall={walls(MOTEL)[i]} p={MOTEL} n={i + 1} />
            <GlowSpot cx={x + 11.5} cy={CABIN_BASE - 24} r={10} glow={glow} />
            <circle cx={x + 11.5} cy={CABIN_BASE - 25} r="1.6" fill={GLOW_SOFT} />
          </g>
        ))}
        <MotelOffice p={MOTEL} />
        <WindowGlow x={50} y={186} w={40} h={32} glow={glow} pendants={2} />
      </g>
      <g {...overlay(2)}>
        <LampPost x={134} y={234} lit scale={0.5} />
        <LampPost x={312} y={234} lit scale={0.5} />
      </g>
      <g {...overlay(3)}>
        {CABINS.map((x) => (
          <g key={x}>
            <rect x={x + 34} y={CABIN_BASE - 46} width="2.4" height="10" fill={GRAY} />
            <rect x={x + 33.4} y={CABIN_BASE - 47} width="3.6" height="1.6" rx="0.5" fill={GRAY} />
          </g>
        ))}
        <WaterPipe d="M136 212v-10h4" valve={[136, 206]} />
      </g>
      <g {...overlay(4)}>
        {CABINS.map((x) => (
          <Sash
            key={x}
            x={x + 24}
            y={CABIN_BASE - 21}
            w={15}
            h={12}
            frame={CREAM_LIGHT}
            state="lit"
            muntins="vertical"
          >
            <g transform={`translate(${x + 31.5} ${CABIN_BASE - 11}) scale(0.55)`}>
              <Sink x={0} y={0} w={12} />
            </g>
          </Sash>
        ))}
      </g>
      <g {...overlay(5)}>
        <Intercom x={120} y={204} s={0.42} />
      </g>
      <g {...overlay(6)}>
        <path d="M192 234V204" stroke={GRAY} strokeWidth="1.4" />
        <SpeakerHorn x={192} y={204} s={0.42} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={200} y={204} s={0.34} />
      </g>
      <g {...overlay(7)}>
        {CABINS.map((x) => (
          <SmokeAlarm key={x} x={x + 31.5} y={CABIN_BASE - 20.4} r={1.8} />
        ))}
      </g>

      <g {...ids.clutter()}>
        <DryScrub
          spots={[
            [150, 230, 0.4],
            [190, 222, 0.45],
            [272, 228, 0.5],
            [300, 216, 0.4],
            [32, 240, 0.55],
          ]}
        />
        <path d="M156 232h14l2-3" stroke={PLANK} strokeWidth="2" fill="none" />
      </g>
      <g {...overlay(8)}>
        <AlarmBell x={52} y={182} s={0.4} />
        <MotelSign lit neon={neon} />
        <GlowSpot cx={36} cy={78} r={42} glow={glow} />
        <FinnedSedan x={284} y={232} scale={0.42} body={DUSK_PINK} />
        <Saguaro x={180} y={232} s={0.34} arms="both" />
        <CactusPot x={132} y={236} s={0.7} />
        <PricklyPear x={300} y={238} s={0.35} bloom />
      </g>
    </DesertBuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Starlight Drive-In
 * --------------------------------------------------------------------------------------------*/

const DRIVE = {
  tower: STUCCO,
  towerShade: STUCCO_SHADE,
  fin: DESERT_TURQUOISE,
  finDark: DESERT_TURQUOISE_DARK,
  frame: "#9b938a",
  screen: "#f6f1e6",
  stand: CABIN_YELLOW,
  standRoof: MESA,
  board: CREAM_LIGHT,
  header: MESA,
};
type DrivePaint = typeof DRIVE;
const DRIVE_WORN = wornPaint(DRIVE);

function ScreenTower({ p, worn }: { p: DrivePaint; worn?: boolean }) {
  return (
    <g>
      {[170, 210, 250, 290].map((lx) => (
        <path
          key={lx}
          d={`M${lx} 176L${lx - 6} 236M${lx} 176L${lx + 6} 236`}
          stroke={p.frame}
          strokeWidth="2"
        />
      ))}
      <path d="M160 200H300M164 220H296" stroke={p.frame} strokeWidth="1.2" />
      <path d="M148 178V70L160 60H300L312 70V178Z" fill={p.tower} />
      <path
        d="M148 178V70L160 60H300L312 70V178"
        stroke={p.towerShade}
        strokeWidth="1.4"
        fill="none"
      />
      <path d="M144 76L160 60H300L316 76" stroke={p.fin} strokeWidth="4" fill="none" />
      <rect x="156" y="70" width="148" height="100" rx="1.4" fill={p.screen} />
      {[193, 230, 267].map((sx) => (
        <path key={sx} d={`M${sx} 70V170`} stroke={p.towerShade} strokeWidth="0.5" opacity="0.6" />
      ))}
      <rect x="148" y="174" width="164" height="5" fill={p.fin} />
      {worn && (
        <>
          <path d="M193 70H230V122L214 132L193 118Z" fill={p.frame} />
          <path
            d="M197 76l28 40M225 76l-28 40M200 92h26"
            stroke={HOLE}
            strokeWidth="1"
            opacity="0.6"
          />
          <path d="M267 120L304 108V170H284Z" fill={p.frame} opacity="0.9" />
          <path d="M276 130l20 30M300 126l-20 28" stroke={HOLE} strokeWidth="1" opacity="0.6" />
          <path d="M230 122c4 8 2 18 6 26" stroke={p.towerShade} strokeWidth="3" fill="none" />
          <Grime streaks="M160 74v90M240 132v34M300 74v28" />
        </>
      )}
    </g>
  );
}

function SnackBar({ p, worn }: { p: DrivePaint; worn?: boolean }) {
  return (
    <g>
      <rect x="178" y="196" width="104" height="40" fill={p.stand} />
      <rect x="178" y="230" width="104" height="6" fill={p.towerShade} />
      <path d="M170 198L290 186V192L172 204Z" fill={p.standRoof} />
      <path d="M172 204L290 192" stroke={MESA_DARK} strokeWidth="0.8" />
      <Sash
        x={186}
        y={208}
        w={40}
        h={16}
        frame={p.finDark}
        state={glassOf(worn)}
        muntins="vertical"
      />
      <rect x="184" y="224" width="44" height="3" rx="0.8" fill={p.towerShade} />
      <rect x="236" y="206" width="16" height="30" rx="0.8" fill={p.finDark} />
      <rect x="238" y="208" width="12" height="28" fill={p.fin} />
      <text
        x="244"
        y="216"
        textAnchor="middle"
        fontSize="2.8"
        fontWeight="800"
        fontFamily={SANS}
        fill={CREAM_LIGHT}
        opacity={worn ? 0.5 : 1}
      >
        REST
      </text>
      <Sash x={258} y={208} w={18} h={12} frame={p.finDark} state={glassOf(worn)} muntins="none" />
      <text
        x="206"
        y="199.6"
        textAnchor="middle"
        fontSize="4"
        fontWeight="800"
        letterSpacing="0.4"
        fontFamily={SANS}
        fill={CREAM_LIGHT}
        opacity={worn ? 0.55 : 1}
        transform="rotate(-5.6 206 202)"
      >
        {worn ? (
          <>
            SNACK B<tspan fillOpacity="0.15">A</tspan>R
          </>
        ) : (
          "SNACK BAR"
        )}
      </text>
      {worn && (
        <>
          <Boards x={186} y={208} w={40} h={16} />
          <CrackedPane x={258} y={208} w={18} h={12} />
          <path d="M240 210l8 22M248 210l-8 22" stroke={PLANK} strokeWidth="1.4" />
          <ChippedPaint spots={[[270, 226, 0.5]]} />
        </>
      )}
    </g>
  );
}

function Marquee({
  p,
  worn,
  lit,
  neon,
}: {
  p: DrivePaint;
  worn?: boolean;
  lit?: boolean;
  neon?: string;
}) {
  return (
    <g>
      <rect x="36" y="150" width="5" height="86" fill={worn ? GRAY : "#c9cdcf"} />
      <rect x="114" y="150" width="5" height="86" fill={worn ? GRAY : "#c9cdcf"} />
      <g transform={worn ? "rotate(-4 78 140)" : undefined}>
        <path d="M14 112L142 104L138 154H18Z" fill={p.fin} />
        <path d="M14 112L142 104L141 118L15 126Z" fill={p.header} />
        <g transform="rotate(-3.6 78 118)">
          {lit ? (
            <NeonWord
              x={78}
              y={120}
              text="STARLIGHT"
              size={11}
              spacing={0.6}
              lit
              neon={neon}
              tube={NEON_ROSE.tube}
              core={NEON_ROSE.core}
              font={SANS}
            />
          ) : worn ? (
            <DeadNeon x={78} y={120} text="STARLIGHT" size={11} ghost={2} spacing={0.6} />
          ) : (
            <NeonWord
              x={78}
              y={120}
              text="STARLIGHT"
              size={11}
              spacing={0.6}
              lit={false}
              font={SANS}
            />
          )}
        </g>
        <rect x="22" y="128" width="112" height="22" rx="1" fill={p.board} />
        <text
          x="78"
          y="136"
          textAnchor="middle"
          fontSize="5"
          fontWeight="800"
          letterSpacing="0.6"
          fontFamily={SANS}
          fill={p.finDark}
        >
          DRIVE-IN THEATRE
        </text>
        <text
          x="78"
          y="146"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="800"
          letterSpacing="0.3"
          fontFamily={SERIF}
          fill={worn ? GRAY : "#3a3530"}
        >
          {worn ? (
            <>
              CL<tspan fillOpacity="0.1">O</tspan>SED
            </>
          ) : (
            "TONIGHT · 2 FEATURES"
          )}
        </text>
        {Array.from({ length: 14 }, (_, i) => (
          <circle
            key={i}
            cx={r2(22 + i * 8.6)}
            cy={r2(111.5 - i * 0.5)}
            r="0.9"
            fill={lit ? GLOW_SOFT : worn && i % 3 === 0 ? HOLE : DIM}
          />
        ))}
      </g>
      <Starburst x={142} y={100} r={9} color={lit ? CABIN_YELLOW : GRAY_LIGHT} lit={lit} />
    </g>
  );
}

function TicketBooth({ p, worn }: { p: DrivePaint; worn?: boolean }) {
  return (
    <g>
      <rect x="54" y="198" width="44" height="38" fill={p.stand} />
      <path d="M48 200L104 190V196L50 206Z" fill={p.standRoof} />
      <Sash
        x={60}
        y={208}
        w={32}
        h={14}
        frame={p.finDark}
        state={glassOf(worn)}
        muntins="vertical"
      />
      <rect x="58" y="222" width="36" height="3" rx="0.8" fill={p.towerShade} />
      <text
        x="76"
        y="232"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.3"
        fontFamily={SANS}
        fill={p.finDark}
        opacity={worn ? 0.5 : 1}
      >
        TICKETS
      </text>
      {worn && <Boards x={60} y={208} w={32} h={14} />}
    </g>
  );
}

function CarSpeaker({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} 248V234`} stroke={GRAY} strokeWidth="1.2" />
      <rect x={x - 5} y="232" width="4" height="5" rx="1" fill={DESERT_TURQUOISE_DARK} />
      <rect x={x + 1} y="232" width="4" height="5" rx="1" fill={DESERT_TURQUOISE_DARK} />
      <path d={`M${x - 4.4} 234h2.8M${x + 1.6} 234h2.8`} stroke={CHROME} strokeWidth="0.5" />
    </g>
  );
}

/**
 * Building 24: the Starlight Drive-In, a stucco screen tower with a turquoise Googie crown on
 * a steel trestle, the yellow snack bar and projection booth below it, a ticket booth and the
 * tilted STARLIGHT marquee on two posts. Restored, the marquee is lit, the projector throws a
 * beam and the screen glows.
 */
export function StarlightDriveIn({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <DesertBuildingSvg name="Starlight Drive-In" ids={ids} svg={svg}>
      <WornApron />
      <g {...layer(8)}>
        <FreshApron />
      </g>
      <ScreenTower p={DRIVE_WORN} worn />
      <SnackBar p={DRIVE_WORN} worn />
      <TicketBooth p={DRIVE_WORN} worn />
      <g {...until(8)}>
        <Marquee p={DRIVE_WORN} worn />
      </g>
      <g {...until(5)}>
        <path d="M160 248V238l4-3M222 248l2-12" stroke={GRAY} strokeWidth="1.2" fill="none" />
      </g>

      <g {...overlay(1)}>
        <ScreenTower p={DRIVE} />
        <TicketBooth p={DRIVE} />
        <LampPost x={140} y={236} lit scale={0.5} />
        <LampPost x={312} y={236} lit scale={0.5} />
        <GooseneckLight x={30} y={160} lit glow={glow} color={DESERT_TURQUOISE_DARK} />
      </g>
      <g {...overlay(2)}>
        <SnackBar p={DRIVE} />
        <WindowGlow x={186} y={208} w={40} h={16} glow={glow} pendants={2} />
        <WindowGlow x={60} y={208} w={32} h={14} glow={glow} />
      </g>
      <g {...overlay(3)}>
        <Sash x={186} y={208} w={20} h={16} frame={DRIVE.finDark} state="lit" muntins="none">
          <g transform="translate(197 220) scale(0.6)">
            <Sink x={0} y={0} w={14} />
          </g>
        </Sash>
        <WaterPipe d="M180 236v-12h4" valve={[180, 230]} />
      </g>
      <g {...overlay(4)}>
        <Sash x={258} y={208} w={18} h={12} frame={DRIVE.finDark} state="clean" muntins="none" />
        <rect x="266" y="176" width="2.6" height="12" fill={GRAY} />
        <WaterPipe d="M280 236v-20h-3" valve={[280, 226]} />
      </g>
      <g {...overlay(5)}>
        {[160, 222, 284].map((x) => (
          <CarSpeaker key={x} x={x} />
        ))}
      </g>
      <g {...overlay(6)}>
        <Intercom x={100} y={216} s={0.4} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={104} y={214} s={0.3} />
      </g>
      <g {...overlay(7)}>
        <AlarmBell x={292} y={190} s={0.4} />
        <PullStation x={232} y={222} />
      </g>

      <g {...ids.clutter()}>
        <DryScrub
          spots={[
            [24, 238, 0.5],
            [130, 236, 0.45],
            [196, 246, 0.5],
            [262, 240, 0.4],
            [304, 236, 0.5],
          ]}
        />
        <path d="M150 230h18v-3h-18z" fill={PLANK} transform="rotate(-8 160 230)" />
      </g>
      <g {...overlay(8)}>
        <HeatDetector x={216} y={208.6} r={2} />
        <path d="M156 70H304V170H156Z" fill={GLOW_SOFT} opacity="0.55" />
        <path d="M156 70H304V170H156Z" fill={`url(#${glow})`} opacity="0.7" />
        <path d="M168 160l26-32 20 18 30-40 22 30 14-10 16 34Z" fill={DUSK_PINK} opacity="0.45" />
        <circle cx="270" cy="96" r="9" fill={GLOW} opacity="0.6" />
        <path d="M232 194L170 172H292Z" fill={GLOW_SOFT} opacity="0.18" />
        <circle cx="232" cy="194" r="1.6" fill={GLOW_SOFT} />
        <Marquee p={DRIVE} lit neon={neon} />
        <GlowSpot cx={78} cy={118} r={40} glow={glow} />
        <CactusPot x={46} y={236} s={0.7} />
        <PricklyPear x={130} y={240} s={0.35} bloom />
      </g>
    </DesertBuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Fire Station No. 1
 * --------------------------------------------------------------------------------------------*/

const FIRE = {
  brick: MESA,
  brickDark: MESA_DARK,
  coping: STUCCO,
  copingShade: STUCCO_SHADE,
  door: CREAM,
  doorFrame: STUCCO_SHADE,
  sign: FIRE_RED,
  trim: DESERT_TURQUOISE_DARK,
};
type FirePaint = typeof FIRE;
const FIRE_WORN = wornPaint(FIRE);
const BAYS = [56, 128] as const;
const BAY_W = 56;

function BayDoor({
  x,
  p,
  worn,
  open,
}: {
  x: number;
  p: FirePaint;
  worn?: boolean;
  open?: boolean;
}) {
  return (
    <g>
      <rect x={x - 3} y="170" width={BAY_W + 6} height="66" fill={p.doorFrame} />
      <rect x={x} y="173" width={BAY_W} height="63" fill={HOLE} />
      {!open &&
        Array.from({ length: 5 }, (_, i) => (
          <g key={i}>
            <rect x={x} y={173 + i * 12.6} width={BAY_W} height="12" fill={p.door} />
            {i === 1 &&
              Array.from({ length: 4 }, (_, k) => (
                <rect
                  key={k}
                  x={x + 3 + k * 13.4}
                  y={176.4 + i * 12.6}
                  width="10.4"
                  height="5.6"
                  rx="0.6"
                  fill={worn ? DIM : "#d3e8e3"}
                />
              ))}
          </g>
        ))}
      {open && <rect x={x} y="173" width={BAY_W} height="9" fill={p.door} />}
    </g>
  );
}

function EngineFront({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 236)`}>
      <ellipse cx="0" cy="0.4" rx="26" ry="2" fill={SHADOW} />
      <rect x="-20" y="-6" width="8" height="6" rx="1.4" fill={TIRE} />
      <rect x="12" y="-6" width="8" height="6" rx="1.4" fill={TIRE} />
      <path d="M-23 -6V-36Q-23 -42 -17 -42H17Q23 -42 23 -36V-6Z" fill={FIRE_RED} />
      <path d="M-18 -40H18L20 -30H-20Z" fill="#cfe3e6" />
      <path d="M0 -40V-30" stroke={FIRE_RED_DARK} strokeWidth="1.4" />
      <rect x="-9" y="-26" width="18" height="14" rx="1.6" fill={CHROME} />
      <path
        d="M-7 -24v10M-3.6 -24v10M0 -24v10M3.6 -24v10M7 -24v10"
        stroke="#8d9396"
        strokeWidth="0.8"
      />
      {[-16, 16].map((hx) => (
        <g key={hx}>
          <circle cx={hx} cy="-20" r="3.4" fill={CHROME} />
          <circle cx={hx} cy="-20" r="2.4" fill={GLOW_SOFT} />
        </g>
      ))}
      <circle cx="0" cy="-45" r="2.4" fill={FIRE_RED} />
      <rect x="-1.6" y="-44" width="3.2" height="2" fill={CHROME} />
      <path d="M-24 -6H24" stroke={CHROME} strokeWidth="2.4" strokeLinecap="round" />
      <text
        x="0"
        y="-8.4"
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="800"
        fontFamily={SANS}
        fill={GOLD_LEAF}
      >
        No. 1
      </text>
    </g>
  );
}

function FireHall({ p, worn }: { p: FirePaint; worn?: boolean }) {
  return (
    <g>
      <rect x="40" y="146" width="194" height="90" fill={p.brick} />
      <BrickCourses x={40} y={146} w={194} h={90} color={p.copingShade} />
      <rect x="232" y="70" width="42" height="166" fill={p.brick} />
      <BrickCourses x={232} y={70} w={42} h={166} color={p.copingShade} />
      <path d="M36 152V142H96V134H176V142H236V152Z" fill={p.coping} />
      <path d="M36 152H236" stroke={p.copingShade} strokeWidth="1.4" />
      <path d="M228 74V64H238V58H268V64H278V74Z" fill={p.coping} />
      <path d="M228 74H278" stroke={p.copingShade} strokeWidth="1.2" />
      <rect x="240" y="80" width="26" height="22" rx="1" fill={p.coping} />
      <Sash x={243} y={83} w={20} h={16} frame={p.trim} state={glassOf(worn)} muntins="cross" />
      <rect x="236" y="104" width="34" height="2.4" fill={p.coping} />
      <rect x="92" y="150" width="88" height="16" rx="1.4" fill={p.coping} />
      <rect x="95" y="152.4" width="82" height="11.2" rx="1" fill={p.sign} />
      <text
        x="136"
        y="140.6"
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        letterSpacing="0.4"
        fontFamily={SERIF}
        fill={p.brickDark}
      >
        No. 1
      </text>
      {BAYS.map((bx) => (
        <rect key={bx} x={bx - 5} y={167} width={BAY_W + 10} height="3.4" fill={p.coping} />
      ))}
      <Sash x={196} y={176} w={26} h={16} frame={p.trim} state={glassOf(worn)} muntins="vertical" />
      <rect x="194" y="192" width="30" height="2.6" fill={p.coping} />
      <rect x="202" y="198" width="16" height="38" rx="1" fill={p.coping} />
      <rect x="204" y="200" width="12" height="36" fill={p.sign} />
      <rect x="206" y="203" width="8" height="10" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <Sash x={241} y={196} w={12} h={10} frame={p.trim} state={glassOf(worn)} muntins="none" />
      {worn && (
        <>
          <CrackedPane x={243} y={83} w={20} h={16} />
          <Boards x={196} y={176} w={26} h={16} />
          <Boards x={241} y={196} w={12} h={10} />
          <path d="M204 204l12 28M216 204l-12 28" stroke={PLANK} strokeWidth="1.6" />
          <path
            d="M60 146l-3 10 4 6M250 120l4 12-3 8M180 150l3 8"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
          />
          <Grime streaks="M48 156v76M226 156v76M268 108v120" flecks={[[112, 212]]} />
          <ChippedPaint
            spots={[
              [120, 136, 0.5],
              [262, 66, 0.4],
            ]}
          />
        </>
      )}
    </g>
  );
}

function FireSign({ worn, lit, neon }: { worn?: boolean; lit?: boolean; neon?: string }) {
  if (lit) {
    return (
      <NeonWord
        x={136}
        y={161.4}
        text="FIRE STATION"
        size={8.6}
        spacing={0.5}
        lit
        neon={neon}
        tube={NEON_ROSE.tube}
        core={NEON_ROSE.core}
        font={SANS}
      />
    );
  }
  return (
    <text
      x="136"
      y="161.4"
      textAnchor="middle"
      fontSize="8.6"
      fontWeight="800"
      letterSpacing="0.5"
      fontFamily={SANS}
      fill={worn ? STUCCO_SHADE : CREAM_LIGHT}
      opacity={worn ? 0.6 : 1}
    >
      {worn ? (
        <>
          FIRE ST<tspan fillOpacity="0.15">A</tspan>TION
        </>
      ) : (
        "FIRE STATION"
      )}
    </text>
  );
}

function Hydrant({ x, worn }: { x: number; worn?: boolean }) {
  const red = worn ? "#a07a6e" : FIRE_RED;
  return (
    <g transform={`translate(${x} 240) ${worn ? "rotate(-8)" : ""}`}>
      <ellipse cx="0" cy="0.4" rx="5" ry="1.2" fill={SHADOW} />
      <rect x="-3" y="-12" width="6" height="12" rx="1" fill={red} />
      <path d="M-3.6 -12q3.6-5 7.2 0z" fill={red} />
      <rect x="-5" y="-9" width="10" height="2.6" rx="1" fill={worn ? GRAY : CHROME} />
      <rect x="-4" y="-1.4" width="8" height="1.6" rx="0.4" fill={worn ? GRAY : FIRE_RED_DARK} />
    </g>
  );
}

/**
 * Building 25: Fire Station No. 1, a red-brick two-bay firehouse with a stepped pueblo stucco
 * parapet, a tall hose tower with the watch room window and a side office. Restored, the red
 * FIRE STATION sign is lit, a brass bell hangs over the bay doors and the pumper noses out of
 * the open bay.
 */
export function FireStationNo1({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <DesertBuildingSvg name="Fire Station No. 1" ids={ids} svg={svg}>
      <WornApron />
      <g {...layer(8)}>
        <FreshApron />
      </g>
      <FireHall p={FIRE_WORN} worn />
      <BayDoor x={BAYS[0]} p={FIRE_WORN} worn />
      <BayDoor x={BAYS[1]} p={FIRE_WORN} worn />
      <g {...until(8)}>
        <FireSign worn />
        <Hydrant x={292} worn />
        <path d="M60 186h48M132 198h50" stroke={HOLE} strokeWidth="0.8" opacity="0.6" />
        <path d="M60 224l12-20 8 4 14-8" stroke={PLANK} strokeWidth="3" fill="none" />
      </g>

      <g {...overlay(1)}>
        <FireHall p={FIRE} />
        <BayDoor x={BAYS[1]} p={FIRE} />
        <BayDoor x={BAYS[0]} p={FIRE} open />
        <rect x={BAYS[0]} y="182" width={BAY_W} height="54" fill="#6b4c3a" />
        <Pendant x={84} y={182} len={5} lit />
        <GlowSpot cx={84} cy={196} r={22} glow={glow} />
        <FireSign />
        {BAYS.map((bx) => (
          <GooseneckLight
            key={bx}
            x={bx + BAY_W / 2}
            y={164}
            lit
            glow={glow}
            color={FIRE_RED_DARK}
          />
        ))}
        <circle cx="198" cy="206" r="2.6" fill={FIRE_RED} />
        <circle cx="198" cy="206" r="1.4" fill={GLOW_SOFT} />
      </g>
      <g {...overlay(2)}>
        <Sash x={243} y={83} w={20} h={16} frame={FIRE.trim} state="lit" muntins="cross" />
        <GlowSpot cx={253} cy={91} r={16} glow={glow} />
      </g>
      <g {...overlay(3)}>
        <Sash x={241} y={196} w={12} h={10} frame={FIRE.trim} state="clean" muntins="none" />
        <rect x="222" y="128" width="3" height="14" fill={GRAY} />
        <WaterPipe d="M256 236v-26h-2" valve={[256, 224]} />
      </g>
      <g {...overlay(4)}>
        <Sash x={196} y={176} w={26} h={16} frame={FIRE.trim} state="lit" muntins="vertical">
          <g transform="translate(210 188.4) scale(0.6)">
            <Sink x={0} y={0} w={14} />
          </g>
        </Sash>
      </g>
      <g {...overlay(5)}>
        <path d="M253 58V28M246 36h14M248 44h10" stroke={GRAY} strokeWidth="1.2" />
        <circle cx="253" cy="27" r="1.4" fill={FIRE_RED} />
      </g>
      <g {...layer(5)}>
        <path
          d="M260 24q4 3 0 6M264 21q7 6 0 12"
          stroke={GRAY_LIGHT}
          strokeWidth="0.8"
          fill="none"
        />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={276} y={116} s={0.5} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={284} y={116} s={0.4} />
      </g>
      <g {...overlay(7)}>
        <AlarmBell x={228} y={186} s={0.42} />
      </g>

      <g {...ids.clutter()}>
        <DryScrub
          spots={[
            [30, 236, 0.5],
            [120, 240, 0.45],
            [190, 236, 0.4],
            [300, 236, 0.5],
            [240, 246, 0.55],
          ]}
        />
      </g>
      <g {...overlay(8)}>
        <HeatDetector x={66} y={184} r={2.2} />
        <PullStation x={120} y={208} />
        <FireSign lit neon={neon} />
        <GlowSpot cx={136} cy={158} r={34} glow={glow} />
        <g transform="translate(120 169)">
          <path d="M-8 6V0H8V6" stroke={BRASS} strokeWidth="1.2" fill="none" />
          <path d="M-5 6q0-7 5-7t5 7l1.4 2h-12.8z" fill={BRASS} />
          <path d="M-3.4 4q0-4 3.4-5" stroke={BRASS_LIGHT} strokeWidth="0.8" fill="none" />
          <circle cx="0" cy="9" r="1.2" fill={GLOW_DEEP} />
        </g>
        <EngineFront x={84} />
        <Hydrant x={292} />
        <CactusPot x={36} y={236} s={0.7} />
        <Saguaro x={306} y={232} s={0.3} arms="right" />
      </g>
    </DesertBuildingSvg>
  );
}

export const SAGEBRUSH_FLATS_MINIS = {
  "trailways-bus-station": TrailwaysBusStation,
  "starlight-motor-court": StarlightMotorCourt,
  "starlight-drive-in": StarlightDriveIn,
  "fire-station-no-1": FireStationNo1,
} as const;
