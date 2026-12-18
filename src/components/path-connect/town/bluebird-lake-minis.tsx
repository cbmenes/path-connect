import { useBuilding, wornPaint, type BuildingProps } from "./building";
import {
  BIRCH,
  BIRCH_SHADE,
  LAKE,
  LAKE_DARK,
  LAKE_DEEP,
  LAKE_LIGHT,
  PENNANT,
  PINE_DARK,
  PINE_LIGHT,
  RED_SOIL_DARK,
} from "./bluebird-lake";
import {
  BeachUmbrella,
  BulbRow,
  Bunting,
  FESTIVE,
  LanternString,
  PennantFlag,
  Piling,
  PineTree,
  PostOak,
  RedDirt,
  Reeds,
  Ripples,
  Rowboat,
  SERIF,
  Sparkles,
} from "./bluebird-lake-kit";
import {
  Bench,
  ChippedPaint,
  CrackedPane,
  Flag,
  Flagpole,
  MissingShingles,
  Overgrowth,
  ScrubTuft,
  TaperedShingles,
  WindowGlow,
} from "./cedar-hollow-kit";
import { LampPost } from "./kit";
import {
  AQUA,
  BRASS,
  BROWN,
  CHROME,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BuildingSvg,
  Grime,
  Intercom,
  Lantern,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
  WaterPipe,
  type GlassState,
} from "./parts";

/**
 * Bluebird Lake's buildings 12–15 in miniature: the same `0 0 320 280` contract as the full
 * building art (run-down base, `overlay-1`…`overlay-8` in paint order), drawn with fewer details
 * so the town map is complete until each full building lands.
 *
 * Every mini paints its jobs the same way: 4 the side wing, 3 the main body, 1 the room lights,
 * 2 the outdoor lamp, 5 and 6 the PA pieces, 7 the alarm seen through a window, then 8 the
 * signature finish and the swept grounds.
 */

const r2 = (n: number) => +n.toFixed(2);
const SANDSTONE = "#b9694b";
const SANDSTONE_DARK = "#96503a";
const HOLE = "#5b4535";
const PLANK = "#a99c86";

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

/** Worn pieces that stick out past their fresh replacement fade away once `job` is done. */
function useMini(completedJobs: number) {
  const ids = useBuilding(completedJobs);
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  return { ids, until };
}

function WornPath({ d }: { d: string }) {
  return (
    <g>
      <path d={d} fill="#cdbfa6" />
      <path
        d="M70 240l6 5 7 2M210 241l-4 6 6 3M150 238l2 5"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
    </g>
  );
}

function FreshPath({ d }: { d: string }) {
  return (
    <g>
      <path d={d} fill={CREAM_SHADE} />
      <path d={d} fill="none" stroke={CREAM_EDGE} strokeWidth="1" />
    </g>
  );
}

function Litter() {
  return (
    <g>
      <path d="M118 246c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
      <path d="M236 248l8-2 3 3-9 2z" fill={GRAY_LIGHT} />
    </g>
  );
}

function Weedy({ spots }: { spots: [number, number, number][] }) {
  return (
    <g>
      {spots.map(([x, y, s], i) => (
        <ScrubTuft key={`${x}-${y}`} x={x} y={y} s={s} flip={i % 2 === 1} />
      ))}
    </g>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Bluebird Lake Bandstand
 * --------------------------------------------------------------------------------------------*/

const BAND = {
  roofA: PINE_DARK,
  roofB: "#557e55",
  roofEdge: BIRCH,
  post: BIRCH,
  shade: BIRCH_SHADE,
  base: SANDSTONE,
  baseDark: SANDSTONE_DARK,
  floor: WOOD,
  floorDark: WOOD_DARK,
  trim: LAKE_DARK,
  ceiling: "#7a6a58",
  shed: BIRCH,
  shedRoof: PINE_DARK,
  door: LAKE,
  step: WOOD_LIGHT,
};
type BandPaint = typeof BAND;
const BAND_WORN = wornPaint(BAND);

const BAND_POSTS = [70, 110, 140, 180, 210, 250];
const BAND_RAILS: [number, number][] = [
  [70, 110],
  [110, 140],
  [180, 210],
  [210, 250],
];
const eaveY = (x: number) => r2(144 + 6 * (1 - ((x - 160) / 98) ** 2));
const EAVE_XS = Array.from({ length: 9 }, (_, i) => 62 + i * 24.5);
const BAND_EAVE_BULBS: [number, number][] = EAVE_XS.slice(1, -1).map((x) => [x, eaveY(x) + 2]);
const FOOTLIGHTS: [number, number][] = Array.from({ length: 12 }, (_, i) => [74 + i * 16, 195]);

function ComfortStation({ p, worn }: { p: BandPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="12" y="188" width="50" height="48" fill={p.shed} />
      <path
        d={Array.from({ length: 7 }, (_, i) => `M${16 + i * 7} 190v44`).join("")}
        stroke={p.shade}
        strokeWidth="1.4"
      />
      <path d="M6 190L37 172L68 190V194L37 176L6 194Z" fill={p.shedRoof} />
      <path d="M12 188L37 175L62 188Z" fill={p.shade} />
      <rect x="12" y="231" width="50" height="5" fill={p.base} />
      <Sash x={17} y={198} w={10} h={10} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && <Sink x={22.4} y={206} w={7} />}
      </Sash>
      <rect x="37" y="204" width="16" height="27" rx="1" fill={p.trim} />
      <rect x="38.6" y="206" width="12.8" height="25" fill={p.door} />
      <circle cx="49" cy="219" r="0.9" fill={worn ? GRAY : BRASS} />
      <path d="M41 212h7M41 222h7" stroke={p.trim} strokeWidth="0.7" opacity="0.6" />
      {worn ? (
        <>
          <Boards x={17} y={198} w={10} h={10} />
          <path d="M38.6 206l12.8 25M51.4 206l-12.8 25" stroke={PLANK} strokeWidth="1.6" />
          <MissingShingles x={18} y={178} w={12} h={4} angle={-30} />
          <Grime streaks="M16 192v38M58 194v34" />
          <Overgrowth x={14} y={236} h={30} />
        </>
      ) : (
        <WaterPipe d="M64 236v-18h-2" valve={[64, 228]} />
      )}
    </g>
  );
}

function BandstandRoof({ p, worn }: { p: BandPaint; worn?: boolean }) {
  const apex: [number, number] = [160, 66];
  return (
    <g>
      {EAVE_XS.slice(0, -1).map((x0, i) => {
        const x1 = EAVE_XS[i + 1]!;
        const y0 = eaveY(x0);
        const y1 = eaveY(x1);
        const c0 = `${r2(160 + (x0 - 160) * 0.22)} ${r2(y0 - 12)}`;
        const c1 = `${r2(160 + (x1 - 160) * 0.22)} ${r2(y1 - 12)}`;
        return (
          <path
            key={x0}
            d={`M${apex[0]} ${apex[1]}Q${c0} ${x0} ${y0}L${x1} ${y1}Q${c1} ${apex[0]} ${apex[1]}Z`}
            fill={i % 2 ? p.roofB : p.roofA}
          />
        );
      })}
      <path
        d={`M62 ${eaveY(62)}Q160 ${eaveY(160) + 6} 258 ${eaveY(258)}`}
        stroke={p.roofEdge}
        strokeWidth="3"
        fill="none"
      />
      <path
        d={EAVE_XS.slice(0, -1)
          .map((x, i) => {
            const mid = x + 12.25;
            return `M${x} ${eaveY(x) + (i ? 0 : 0)}q6.1 5 12.25 ${r2(eaveY(mid) - eaveY(x))}q6.1 5 12.25 ${r2(eaveY(x + 24.5) - eaveY(mid))}`;
          })
          .join("")}
        stroke={p.post}
        strokeWidth="1.6"
        fill="none"
      />
      <rect x="157.6" y="52" width="4.8" height="15" rx="1.4" fill={worn ? GRAY : GOLD} />
      <circle cx="160" cy="51" r="3" fill={worn ? GRAY : GOLD} />
      {worn ? (
        <>
          <PennantFlag x={161} y={40} w={14} h={6} worn />
          <path d="M160 48l1 -9" stroke={GRAY} strokeWidth="1" />
          <MissingShingles x={124} y={112} w={12} h={6} angle={-40} />
          <MissingShingles x={182} y={116} w={10} h={5} angle={40} />
          <path d="M128 100l6 8-3 6M184 92l-4 10" stroke={GRAY} strokeWidth="0.9" fill="none" />
        </>
      ) : (
        <>
          <path d="M160 48v-9" stroke={GOLD} strokeWidth="1" />
          <PennantFlag x={161} y={39} w={16} h={7} />
          <path
            d="M152 76q-14 24-50 58"
            stroke="white"
            strokeWidth="1.2"
            fill="none"
            opacity="0.4"
          />
        </>
      )}
    </g>
  );
}

function BandstandBody({ p, worn }: { p: BandPaint; worn?: boolean }) {
  return (
    <g>
      <path d="M66 146H254V196H66Z" fill={p.ceiling} opacity="0.55" />
      <rect x="64" y="199" width="192" height="37" fill={p.base} />
      {[64, 104, 216, 248].map((x) => (
        <rect key={x} x={x} y="199" width="8" height="37" fill={p.baseDark} />
      ))}
      <path
        d={[72, 112, 224].map((x) => `M${x} 205h${x === 112 ? 24 : 24}v26h-24z`).join("")}
        fill={p.shade}
        opacity="0.7"
      />
      <path
        d={[72, 112, 224]
          .map((x) => `M${x} 205l24 26M${x + 24} 205l-24 26M${x + 12} 205v26`)
          .join("")}
        stroke={p.post}
        strokeWidth="1"
      />
      <path d="M180 205h36v26h-36z" fill={p.shade} opacity="0.7" />
      <path d="M180 205l36 26M216 205l-36 26M198 205v26" stroke={p.post} strokeWidth="1" />
      <rect x="62" y="193" width="196" height="6" fill={p.floor} />
      <path d="M62 198.4h196" stroke={p.floorDark} strokeWidth="0.8" />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={140 - i * 4}
          y={199 + i * 12.4}
          width={40 + i * 8}
          height="12.4"
          fill={i % 2 ? WOOD : p.step}
        />
      ))}
      {BAND_RAILS.map(([x0, x1]) => (
        <g key={x0}>
          <rect x={x0} y="176" width={x1 - x0} height="2.6" fill={p.post} />
          <rect x={x0} y="189" width={x1 - x0} height="2" fill={p.post} />
          <path
            d={Array.from(
              { length: Math.floor((x1 - x0) / 5) },
              (_, k) => `M${x0 + 4 + k * 5} 178.6v10.4`,
            ).join("")}
            stroke={p.post}
            strokeWidth="1.3"
          />
        </g>
      ))}
      {BAND_POSTS.map((x) => (
        <g key={x}>
          <rect
            x={x - 2.4}
            y={eaveY(x) - 1}
            width="4.8"
            height={r2(194 - eaveY(x) + 1)}
            fill={p.post}
          />
          <path d={`M${x - 6} ${eaveY(x) + 1}q6 3 6 10q0-7 6-10z`} fill={p.post} />
        </g>
      ))}
      {worn ? (
        <>
          <path d="M110 176h30v2.6h-30z" fill={HOLE} opacity="0.6" />
          <path d="M112 178l14 12" stroke={p.post} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M214 180v9M222 180v9" stroke={HOLE} strokeWidth="1.6" opacity="0.5" />
          <path d="M80 194h16v4H80zM196 194h12v4h-12z" fill={HOLE} opacity="0.8" />
          <path d="M136 223h48l-2 8h-44z" fill={HOLE} opacity="0.7" />
          <path d="M76 211l8 10-6 6M226 210l-6 10" stroke={HOLE} strokeWidth="1.6" fill="none" />
          <ChippedPaint
            spots={[
              [70, 160, 0.5],
              [206, 170, 0.5],
              [246, 182, 0.4],
            ]}
          />
        </>
      ) : (
        <path d="M62 193.6h196" stroke="white" strokeWidth="0.7" opacity="0.6" />
      )}
    </g>
  );
}

function DrinkingFountain({ x, worn }: { x: number; worn?: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy="236.6" rx="7" ry="1.8" fill={SHADOW} />
      <rect x={x - 3} y="214" width="6" height="22" fill={worn ? "#b7a99a" : SANDSTONE} />
      <rect
        x={x - 6}
        y="210"
        width="12"
        height="4.6"
        rx="2"
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
      />
      <rect x={x - 4} y="232" width="8" height="4" fill={worn ? GRAY : SANDSTONE_DARK} />
      {worn ? (
        <path d={`M${x - 2} 216l2 6-1 5`} stroke={HOLE} strokeWidth="0.8" fill="none" />
      ) : (
        <>
          <path d={`M${x - 1} 210c1-4 4-5 6-3`} stroke={AQUA} strokeWidth="1" fill="none" />
          <circle cx={x - 1} cy="210" r="0.9" fill={CHROME} />
        </>
      )}
    </g>
  );
}

function MicStand({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y}v-17M${x - 4} ${y}h8`} stroke={CHROME} strokeWidth="1" />
      <rect x={x - 1.8} y={y - 22} width="3.6" height="5.6" rx="1.8" fill={CHROME} />
      <path
        d={`M${x - 1.4} ${y - 20.4}h2.8M${x - 1.4} ${y - 19}h2.8`}
        stroke={GRAY}
        strokeWidth="0.4"
      />
    </g>
  );
}

function MusicStands({ fresh }: { fresh?: boolean }) {
  return (
    <g>
      {[88, 122, 198, 232].map((x, i) => (
        <g key={x}>
          {fresh && <rect x={x - 5} y="182" width="7" height="2" rx="0.6" fill={GOLD} />}
          {fresh && (
            <path d={`M${x - 4} 184v6M${x + 1} 184v6`} stroke={WOOD_DARK} strokeWidth="0.8" />
          )}
          {fresh ? (
            <g>
              <path d={`M${x + 6} 192v-12`} stroke={BROWN} strokeWidth="0.7" />
              <path d={`M${x + 3} 178h6l-1 4h-4z`} fill={i % 2 ? LAKE_DARK : BROWN} />
              <rect
                x={x + 3.6}
                y="178.4"
                width="4.8"
                height="2.6"
                fill={CREAM_LIGHT}
                opacity="0.85"
              />
            </g>
          ) : null}
        </g>
      ))}
    </g>
  );
}

/**
 * Building 12: the village-green bandstand, an octagonal 1920s bandstand on a red sandstone base
 * under a red-and-birch striped bell roof, with a comfort station beside it. Restored, its
 * footlights and eave bulbs glow, bunting runs from the finial and the band's chairs are set.
 */
export function BluebirdLakeBandstand({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, overlay } = ids;
  const path = "M140 236H180L196 252H124Z";
  return (
    <BuildingSvg name="Bluebird Lake Bandstand" ids={ids} svg={svg}>
      <ComfortStation p={BAND_WORN} worn />
      <BandstandBody p={BAND_WORN} worn />
      <BandstandRoof p={BAND_WORN} worn />
      <BulbRow points={FOOTLIGHTS} lit={false} r={1.4} />
      <g {...until(3)}>
        <g transform="rotate(9 250 194)">
          <rect x="247.6" y="146" width="4.8" height="48" fill={BAND_WORN.post} />
        </g>
        <DrinkingFountain x={284} worn />
      </g>
      <g {...until(2)}>
        <g transform="rotate(-10 296 236)">
          <LampPost x={296} y={236} lit={false} scale={0.72} />
        </g>
      </g>

      <g {...overlay(4)}>
        <ComfortStation p={BAND} />
      </g>
      <g {...overlay(3)}>
        <BandstandBody p={BAND} />
        <BandstandRoof p={BAND} />
        <BulbRow points={FOOTLIGHTS} lit={false} r={1.4} />
        <DrinkingFountain x={284} />
      </g>
      <g {...overlay(1)}>
        <BulbRow points={FOOTLIGHTS} lit glow={glow} r={1.4} />
        <rect x="70" y="150" width="180" height="42" fill={GLOW_SOFT} opacity="0.2" />
      </g>
      <g {...overlay(2)}>
        <LampPost x={296} y={236} lit scale={0.72} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={252} y={156} s={0.55} />
        <SpeakerHorn x={68} y={156} dir={-1} s={0.55} />
      </g>
      <g {...overlay(6)}>
        <MicStand x={160} y={193} />
        <SoundWaves x={164} y={172} s={0.5} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={22} y={199.4} r={2.2} />
      </g>

      <g {...ids.clutter()}>
        <WornPath d={path} />
        <RedDirt x={100} y={246} rx={22} ry={4} />
        <RedDirt x={232} y={248} rx={16} ry={3.4} />
        <Weedy
          spots={[
            [70, 238, 0.8],
            [110, 237, 0.6],
            [214, 238, 0.7],
            [252, 238, 0.8],
            [8, 240, 0.7],
            [300, 240, 0.6],
          ]}
        />
        <g transform="rotate(70 214 246)">
          <path
            d="M214 246v-12M210 234h8l-1 4h-6z"
            stroke={GRAY}
            strokeWidth="0.8"
            fill={GRAY_LIGHT}
          />
        </g>
        <path d="M150 248l6-2 2 3-6 2zM176 246l5 1-1 3-5-1z" fill={CREAM_SHADE} />
        <Bunting
          x1={62}
          y1={146}
          x2={258}
          y2={146}
          sag={4}
          count={14}
          size={5}
          colors={FESTIVE}
          torn={1}
        />
        <Litter />
      </g>
      <g {...overlay(8)}>
        <FreshPath d={path} />
        <MusicStands fresh />
        <BulbRow points={BAND_EAVE_BULBS} lit glow={glow} r={1.3} />
        {[66, 110, 210, 254].map((x) => (
          <Bunting
            key={x}
            x1={160}
            y1={66}
            x2={x}
            y2={eaveY(x)}
            sag={2}
            count={6}
            size={4}
            colors={FESTIVE}
          />
        ))}
        <Shrub x={84} y={242} r={7} flowers={[PENNANT, GOLD]} />
        <Shrub x={236} y={242} r={7} flowers={[GOLD, PENNANT]} />
        <Bench x={110} y={252} />
        <PostOak x={306} y={252} scale={0.6} />
      </g>
    </BuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Lakeside Swimming Pool
 * --------------------------------------------------------------------------------------------*/

const POOL = {
  wall: BIRCH,
  shade: BIRCH_SHADE,
  band: LAKE,
  bandDark: LAKE_DARK,
  trim: LAKE_DARK,
  roof: PINE_DARK,
  door: PENNANT,
  deck: CREAM_SHADE,
  coping: CREAM_LIGHT,
  tile: LAKE_LIGHT,
  base: SANDSTONE,
};
type PoolPaint = typeof POOL;
const POOL_WORN = wornPaint(POOL);
const POOL_RIM = "M28 214H292L304 248H16Z";
const POOL_WATER = "M38 219H282L291 243H29Z";

function SnackBar({ p, worn }: { p: PoolPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="230" y="150" width="56" height="54" fill={p.wall} />
      <rect x="226" y="144" width="64" height="7" rx="1.4" fill={p.roof} />
      <rect x="236" y="164" width="28" height="18" rx="1" fill={p.trim} />
      <rect x="238" y="166" width="24" height="14" fill={worn ? "#7d786e" : "#f3dfd2"} />
      {!worn && (
        <>
          <rect x="240" y="172" width="20" height="2" fill={WOOD} />
          {[243, 249, 255].map((x, i) => (
            <rect
              key={x}
              x={x - 1.6}
              y={167.4}
              width="3.2"
              height="4.6"
              rx="0.6"
              fill={[PENNANT, GOLD, LAKE][i]}
            />
          ))}
        </>
      )}
      <rect x="234" y="182" width="32" height="3" rx="1" fill={p.shade} />
      <rect x="270" y="170" width="11" height="34" rx="1" fill={p.door} />
      <rect x="230" y="200" width="56" height="4" fill={p.base} />
      {worn ? (
        <>
          <Boards x={238} y={166} w={24} h={14} />
          <Grime streaks="M234 152v46M282 154v40" />
          <Overgrowth x={284} y={204} h={30} flip />
        </>
      ) : (
        <g>
          <path d="M234 164l4 -6h24l4 6z" fill={PENNANT} />
          <path d="M238 158h24" stroke={BIRCH} strokeWidth="1" />
          {[240, 248, 256].map((x) => (
            <path key={x} d={`M${x} 158l4 6h-4z`} fill={BIRCH} />
          ))}
        </g>
      )}
    </g>
  );
}

function Bathhouse({ p, worn }: { p: PoolPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="34" y="150" width="196" height="54" fill={p.wall} />
      <rect x="30" y="144" width="204" height="7" rx="1.4" fill={p.roof} />
      <rect x="34" y="151" width="196" height="5" fill={p.band} />
      <rect x="130" y="112" width="60" height="92" fill={p.wall} />
      <rect x="126" y="106" width="68" height="8" rx="2" fill={p.roof} />
      <rect x="134" y="118" width="52" height="14" rx="2" fill={p.bandDark} />
      {[142, 152, 168, 178].map((x) => (
        <rect
          key={x}
          x={x - 3}
          y="138"
          width="6"
          height="16"
          rx="3"
          fill={worn ? "#7d786e" : LAKE_LIGHT}
        />
      ))}
      <rect x="146" y="166" width="28" height="38" rx="1" fill={p.trim} />
      <rect x="148" y="168" width="11.4" height="36" fill={p.door} />
      <rect x="160.6" y="168" width="11.4" height="36" fill={p.door} />
      {[46, 74, 102, 194].map((x) => (
        <Sash
          key={x}
          x={x}
          y={166}
          w={20}
          h={12}
          frame={p.trim}
          state={glassOf(worn)}
          muntins="vertical"
        />
      ))}
      <rect x="34" y="198" width="196" height="6" fill={p.base} />
      <path d="M128 112V204M192 112V204" stroke={BROWN} strokeWidth="1" opacity="0.12" />
      {worn ? (
        <>
          <Boards x={146} y={168} w={28} h={34} />
          <Boards x={74} y={166} w={20} h={12} />
          <CrackedPane x={194} y={166} w={20} h={12} />
          <path
            d="M60 158l6 10-4 8M118 160l-3 14M208 156l4 12"
            stroke={HOLE}
            strokeWidth="0.9"
            fill="none"
            opacity="0.6"
          />
          <Grime streaks="M40 158v40M120 158v40M136 114v84M184 116v82" />
          <ChippedPaint
            spots={[
              [60, 186, 0.6],
              [200, 188, 0.6],
              [176, 124, 0.5],
            ]}
          />
        </>
      ) : (
        <path d="M34 150.6h196M130 112.6h60" stroke="white" strokeWidth="0.8" opacity="0.6" />
      )}
    </g>
  );
}

function PoolBasin({ filled }: { filled?: boolean }) {
  return (
    <g>
      <path d={POOL_RIM} fill={filled ? CREAM_LIGHT : "#d6cdbd"} />
      <path d={POOL_WATER} fill={filled ? LAKE_LIGHT : "#b9b6aa"} />
      {filled ? (
        <g>
          <path d="M38 219H282L284 224H36Z" fill={LAKE} opacity="0.5" />
          <path
            d="M100 219l-4 24M160 219v24M220 219l4 24"
            stroke="white"
            strokeWidth="0.8"
            opacity="0.3"
          />
          {[226, 236].map((y) => (
            <path
              key={y}
              d={`M${y === 226 ? 35.4 : 32.2} ${y}H${y === 226 ? 284.6 : 287.8}`}
              stroke={PENNANT}
              strokeWidth="1.8"
              strokeDasharray="3 3"
            />
          ))}
          <Ripples
            lines={[
              [60, 230, 14],
              [140, 240, 16],
              [200, 231, 12],
              [250, 240, 14],
            ]}
            color="white"
            opacity={0.65}
          />
          <Sparkles
            points={[
              [80, 238, 0.8],
              [184, 228, 0.9],
              [262, 232, 0.7],
            ]}
          />
        </g>
      ) : (
        <g>
          <path d="M38 219H282L283 222H37Z" fill="#9a958a" opacity="0.7" />
          <path
            d="M70 230c10-3 22-2 28 2-8 3-20 3-28-2zM196 236c8-2 18-1 22 2-6 2-16 2-22-2z"
            fill="#8f9a62"
            opacity="0.6"
          />
          <path d="M120 224l8 6 2 7M232 222l-6 10 4 8" stroke={HOLE} strokeWidth="1" fill="none" />
          {[
            [90, 238],
            [150, 233],
            [212, 228],
            [258, 238],
            [176, 240],
          ].map(([x, y]) => (
            <ellipse
              key={x}
              cx={x}
              cy={y}
              rx="2.4"
              ry="1.2"
              fill="#a57a4a"
              transform={`rotate(${x! % 60} ${x} ${y})`}
            />
          ))}
        </g>
      )}
      <path d={POOL_RIM} fill="none" stroke={filled ? CREAM_EDGE : GRAY} strokeWidth="1" />
    </g>
  );
}

function LifeguardChair({ x, worn }: { x: number; worn?: boolean }) {
  const wood = worn ? "#a99c86" : BIRCH;
  return (
    <g transform={worn ? `rotate(8 ${x} 248)` : undefined}>
      <path
        d={`M${x - 8} 248l4-30M${x + 8} 248l-4-30M${x - 7} 238h14M${x - 6} 228h12`}
        stroke={wood}
        strokeWidth="2"
      />
      <rect x={x - 7} y="214" width="14" height="4" rx="1" fill={worn ? GRAY : PENNANT} />
      <path d={`M${x - 6} 214v-8h12v8`} stroke={wood} strokeWidth="1.6" fill="none" />
    </g>
  );
}

function PoolLettering({ worn }: { worn?: boolean }) {
  return (
    <text
      x="160"
      y="128.2"
      textAnchor="middle"
      fontSize="9"
      fontWeight="800"
      letterSpacing="1"
      fill={worn ? GRAY_LIGHT : BIRCH}
      opacity={worn ? 0.6 : 1}
      fontFamily={SERIF}
    >
      {worn ? (
        <>
          SW<tspan fillOpacity="0.15">I</tspan>M
        </>
      ) : (
        "SWIM"
      )}
    </text>
  );
}

/**
 * Building 13: the lakeside municipal swimming pool, a 1930s birch-white bathhouse with a lake-blue
 * band and porthole tower, a snack bar wing and the pool out front. Restored, the drained basin is
 * filled sparkling blue with lane ropes, umbrellas open on the deck and the lifeguard is on duty.
 */
export function LakesideSwimmingPool({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, overlay } = ids;
  return (
    <BuildingSvg name="Lakeside Swimming Pool" ids={ids} svg={svg}>
      <SnackBar p={POOL_WORN} worn />
      <Bathhouse p={POOL_WORN} worn />
      <g {...until(2)}>
        <g transform="rotate(8 20 214)">
          <LampPost x={20} y={214} lit={false} scale={0.6} />
        </g>
      </g>

      <g {...overlay(4)}>
        <SnackBar p={POOL} />
      </g>
      <g {...overlay(3)}>
        <Bathhouse p={POOL} />
        <path d="M232 204v-14h-4" stroke={AQUA} strokeWidth="1" fill="none" />
        <WaterPipe d="M36 204v-14h4" valve={[36, 198]} />
      </g>
      <g {...overlay(1)}>
        {[46, 74, 102, 194].map((x) => (
          <WindowGlow key={x} x={x} y={166} w={20} h={12} glow={glow} />
        ))}
        {[142, 152, 168, 178].map((x) => (
          <rect
            key={x}
            x={x - 3}
            y="138"
            width="6"
            height="16"
            rx="3"
            fill={GLOW_SOFT}
            opacity="0.75"
          />
        ))}
      </g>
      <g {...overlay(2)}>
        <LampPost x={20} y={214} lit scale={0.6} />
        <LampPost x={300} y={214} lit scale={0.6} />
      </g>
      <g {...overlay(6)}>
        <Intercom x={256} y={190} s={0.5} />
        <SoundWaves x={259} y={188} s={0.4} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={56} y={167.4} r={2.4} />
      </g>

      <g {...ids.clutter()}>
        <PoolLettering worn />
        <PoolBasin />
        <LifeguardChair x={300} worn />
        <g transform="rotate(-24 60 250)">
          <rect x="46" y="248" width="30" height="3" rx="1" fill="#b3a690" />
        </g>
        <BeachUmbrella x={104} y={252} s={0.5} furled />
        <Weedy
          spots={[
            [30, 214, 0.6],
            [126, 212, 0.5],
            [290, 214, 0.6],
            [16, 250, 0.6],
            [214, 252, 0.5],
          ]}
        />
      </g>
      <g {...overlay(8)}>
        <PoolLettering />
        <PoolBasin filled />
        <path d="M150 219v-6h20v6" stroke={CHROME} strokeWidth="1.2" fill="none" />
        <rect x="118" y="211" width="36" height="3" rx="1" fill={BIRCH} />
        <rect x="118" y="213.4" width="6" height="4" fill={GRAY} />
        <BeachUmbrella x={30} y={252} s={0.55} />
        <BeachUmbrella x={292} y={252} s={0.55} a={LAKE} />
        <circle cx="210" cy="250" r="3.6" fill="none" stroke={PENNANT} strokeWidth="2.2" />
        <circle
          cx="210"
          cy="250"
          r="3.6"
          fill="none"
          stroke={BIRCH}
          strokeWidth="2.2"
          strokeDasharray="2.8 2.8"
        />
        <Flagpole x={300} top={96} base={150} />
        <Flag x={301.4} y={98} w={18} />
      </g>
      <g {...overlay(5)}>
        <LifeguardChair x={268} />
        <SpeakerHorn x={276} y={200} s={0.5} />
      </g>
    </BuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Bluebird Lake Library
 * --------------------------------------------------------------------------------------------*/

const LIB = {
  stone: SANDSTONE,
  stoneDark: SANDSTONE_DARK,
  stoneLine: "#a65a3f",
  trim: BIRCH,
  shade: BIRCH_SHADE,
  roof: PINE_DARK,
  roofLine: "#35553a",
  door: LAKE_DARK,
  frame: LAKE_DARK,
  wing: BIRCH,
  batten: BIRCH_SHADE,
};
type LibPaint = typeof LIB;
const LIB_WORN = wornPaint(LIB);

function StoneCourses({
  x,
  y,
  w,
  h,
  color,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}) {
  let d = "";
  let row = 0;
  for (let cy = y + 7; cy < y + h; cy += 7, row++) {
    d += `M${x} ${cy}h${w}`;
    for (let bx = x + (row % 2 ? 7 : 14); bx < x + w; bx += 14) d += `M${bx} ${cy - 7}v7`;
  }
  return <path d={d} stroke={color} strokeWidth="0.8" opacity="0.6" />;
}

function ReadingWing({ p, worn }: { p: LibPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="232" y="160" width="62" height="76" fill={p.wing} />
      <path
        d={Array.from({ length: 9 }, (_, i) => `M${236 + i * 7} 162v70`).join("")}
        stroke={p.batten}
        strokeWidth="1.4"
      />
      <path d="M226 162L263 140L300 162V166L263 144L226 166Z" fill={p.roof} />
      <path d="M232 160L263 143L294 160Z" fill={p.shade} />
      <rect x="232" y="230" width="62" height="6" fill={p.stone} />
      <rect x="244" y="174" width="38" height="30" rx="1" fill={p.frame} />
      <Sash x={247} y={177} w={32} h={24} frame={p.frame} state={glassOf(worn)} muntins="grid" />
      <rect x="242" y="204" width="42" height="4" rx="1" fill={p.shade} />
      {worn ? (
        <>
          <Boards x={247} y={177} w={32} h={24} />
          <MissingShingles x={268} y={150} w={14} h={5} angle={30} />
          <Grime streaks="M238 166v62M290 168v58" />
          <Overgrowth x={292} y={236} h={40} flip />
        </>
      ) : (
        <WaterPipe d="M296 236v-30h-2" valve={[296, 222]} />
      )}
    </g>
  );
}

function LibraryHall({ p, worn }: { p: LibPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="40" y="142" width="196" height="94" fill={p.stone} />
      <StoneCourses x={40} y={142} w={196} h={94} color={p.stoneLine} />
      <path d="M28 144L84 100H192L248 144Z" fill={p.roof} />
      <TaperedShingles y={100} h={44} top={[84, 192]} bottom={[28, 248]} color={p.roofLine} />
      <rect x="26" y="142" width="224" height="5" rx="1" fill={p.trim} />
      <rect x="40" y="226" width="196" height="10" fill={p.stoneDark} />
      {[56, 92, 168, 204].map((x) => (
        <g key={x}>
          <path d={`M${x - 3} 214V178a13 13 0 0 1 26 0V214z`} fill={p.trim} />
          <Sash x={x} y={178} w={20} h={34} frame={p.frame} state={glassOf(worn)} muntins="grid" />
          <path d={`M${x} 178a10 10 0 0 1 20 0z`} fill={worn ? "#7d786e" : LAKE_LIGHT} />
          <rect x={x - 4} y="212" width="28" height="3.4" rx="1" fill={p.shade} />
        </g>
      ))}
      <path d="M112 150L138 128L164 150Z" fill={p.trim} />
      <path d="M116 150L138 131.6L160 150Z" fill={p.shade} />
      <rect x="112" y="150" width="52" height="8" fill={p.trim} />
      {[118, 158].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="158" width="6" height="60" fill={p.trim} />
          <rect x={x - 4.4} y="158" width="8.8" height="3" fill={p.shade} />
          <rect x={x - 4.4} y="215" width="8.8" height="3" fill={p.shade} />
        </g>
      ))}
      <rect x="126" y="170" width="24" height="48" rx="1" fill={p.frame} />
      <path d="M126 170a12 9 0 0 1 24 0z" fill={worn ? "#7d786e" : LAKE_LIGHT} />
      <rect x="128" y="172" width="9" height="46" fill={p.door} />
      <rect x="139" y="172" width="9" height="46" fill={p.door} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={110 - i * 4}
          y={218 + i * 6}
          width={56 + i * 8}
          height="6"
          fill={i % 2 ? p.shade : p.trim}
        />
      ))}
      {worn ? (
        <>
          <Boards x={128} y={174} w={20} h={42} />
          <Boards x={92} y={182} w={20} h={30} />
          <CrackedPane x={168} y={178} w={20} h={34} />
          <MissingShingles x={58} y={124} w={20} h={7} angle={-30} />
          <MissingShingles x={188} y={112} w={16} h={6} angle={30} />
          <path
            d="M70 148l6 14-4 8M222 152l-5 16M100 160l3 10"
            stroke={HOLE}
            strokeWidth="1"
            fill="none"
          />
          <Grime streaks="M50 150v70M86 152v60M196 150v66M230 152v64" />
          <path d="M108 224h20l-2 5h-16z" fill={HOLE} opacity="0.6" />
        </>
      ) : (
        <path d="M27 143.4h222" stroke="white" strokeWidth="0.8" opacity="0.6" />
      )}
    </g>
  );
}

function LibraryLettering({ worn }: { worn?: boolean }) {
  return (
    <text
      x="138"
      y="156.4"
      textAnchor="middle"
      fontSize="5.6"
      fontWeight="800"
      letterSpacing="0.4"
      fill={worn ? GRAY : LAKE_DARK}
      opacity={worn ? 0.6 : 1}
      fontFamily={SERIF}
    >
      {worn ? (
        <>
          LIB<tspan fillOpacity="0.2">R</tspan>ARY
        </>
      ) : (
        "LIBRARY"
      )}
    </text>
  );
}

/**
 * Building 14: the lake's public library, a 1916 red-sandstone reading hall with arched windows
 * under a pine-green hipped roof, a birch-trimmed pediment porch and a board-and-batten reading
 * wing. Restored, its arched windows glow warm, porch lamps light the steps and the flag flies.
 */
export function BluebirdLakeLibrary({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, overlay } = ids;
  const walk = "M110 236H166L180 252H96Z";
  return (
    <BuildingSvg name="Bluebird Lake Library" ids={ids} svg={svg}>
      <ReadingWing p={LIB_WORN} worn />
      <LibraryHall p={LIB_WORN} worn />
      <g {...until(8)}>
        <g transform="rotate(-7 22 236)">
          <Flagpole x={22} top={110} worn />
        </g>
      </g>

      <g {...overlay(4)}>
        <ReadingWing p={LIB} />
      </g>
      <g {...overlay(3)}>
        <LibraryHall p={LIB} />
      </g>
      <g {...overlay(1)}>
        {[56, 92, 168, 204].map((x) => (
          <WindowGlow key={x} x={x} y={178} w={20} h={34} glow={glow} />
        ))}
        <WindowGlow x={247} y={177} w={32} h={24} glow={glow} pendants={2} />
      </g>
      <g {...overlay(2)}>
        <Lantern x={112} y={170} lit glow={glow} s={0.7} />
        <g transform="translate(328 0) scale(-1 1)">
          <Lantern x={164} y={170} lit glow={glow} s={0.7} />
        </g>
      </g>
      <g {...overlay(5)}>
        <WallSpeaker x={138} y={164} r={2.4} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={294} y={176} s={0.5} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={66} y={186} r={2.4} />
      </g>

      <g {...ids.clutter()}>
        <WornPath d={walk} />
        <LibraryLettering worn />
        <RedDirt x={62} y={246} rx={20} ry={4} />
        <RedDirt x={236} y={246} rx={18} ry={3.6} />
        <Weedy
          spots={[
            [44, 238, 0.8],
            [100, 238, 0.6],
            [196, 238, 0.7],
            [232, 238, 0.8],
            [300, 240, 0.6],
          ]}
        />
        <g transform="rotate(14 196 248)">
          <rect x="188" y="242" width="14" height="5" rx="0.6" fill="#a67f6a" />
          <rect x="188" y="242" width="14" height="1.4" fill={CREAM_SHADE} />
        </g>
        <Litter />
      </g>
      <g {...overlay(8)}>
        <FreshPath d={walk} />
        <LibraryLettering />
        <Flagpole x={22} top={110} />
        <Flag x={23.4} y={112} w={20} />
        <Shrub x={70} y={244} r={8} flowers={[PENNANT, GOLD, BIRCH]} />
        <Shrub x={206} y={244} r={8} flowers={[GOLD, PENNANT, BIRCH]} />
        <Bench x={250} y={252} />
        <AlarmBell x={226} y={168} s={0.6} />
        <PineTree x={306} y={252} scale={0.62} />
      </g>
    </BuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Lakeside Boathouse
 * --------------------------------------------------------------------------------------------*/

const BOAT = {
  board: "#c98f5e",
  batten: "#a8714a",
  trim: BIRCH,
  shade: BIRCH_SHADE,
  roof: PINE_DARK,
  roofLine: "#35553a",
  door: LAKE,
  doorDark: LAKE_DARK,
  bay: "#3f4f58",
  deck: WOOD_LIGHT,
  frame: LAKE_DARK,
  sign: PENNANT,
};
type BoatPaint = typeof BOAT;
const BOAT_WORN = wornPaint(BOAT);
const BOAT_PILINGS = [24, 58, 92, 126, 160, 194, 228, 262, 296];

function Water({ murky }: { murky?: boolean }) {
  const water = murky ? "#7f8a78" : LAKE;
  return (
    <g>
      <path d="M0 222H320V280H0Z" fill={water} />
      <path d="M0 222H320V228H0Z" fill={murky ? "#6f7a62" : LAKE_DARK} opacity="0.5" />
      {murky ? (
        <g>
          <path
            d="M20 244c10-3 22-2 28 2-8 3-20 3-28-2zM240 258c10-3 20-2 26 2-8 3-18 2-26-2z"
            fill="#8f9a62"
            opacity="0.8"
          />
          <Reeds x={10} y={238} s={0.9} />
          <Reeds x={306} y={240} s={0.8} flip />
          <Reeds x={200} y={270} s={0.7} />
        </g>
      ) : (
        <g>
          <Ripples
            lines={[
              [20, 246, 18],
              [96, 262, 22],
              [180, 250, 16],
              [250, 266, 20],
              [140, 272, 14],
            ]}
          />
          <Sparkles
            points={[
              [60, 256, 0.9],
              [210, 262, 1],
              [286, 248, 0.8],
            ]}
          />
        </g>
      )}
    </g>
  );
}

function Dock({ worn }: { worn?: boolean }) {
  return (
    <g>
      {BOAT_PILINGS.map((x, i) => (
        <Piling
          key={x}
          x={x}
          y={234}
          h={12}
          lean={worn && i % 3 === 1 ? (i % 2 ? 10 : -12) : 0}
          worn={worn}
        />
      ))}
      <rect x="10" y="215" width="300" height="8" fill={worn ? "#bfae92" : WOOD_LIGHT} />
      <path
        d={Array.from({ length: 37 }, (_, i) => `M${14 + i * 8} 215v8`).join("")}
        stroke={worn ? "#9a8a72" : WOOD}
        strokeWidth="0.7"
      />
      <rect x="10" y="223" width="300" height="2.6" fill={worn ? "#8d7c66" : WOOD_DARK} />
      {worn && (
        <>
          <path d="M70 215h16v8H70zM206 215h10v8h-10z" fill="#4f5a52" />
          <path d="M86 215l10 4-2 4-8-2z" fill="#bfae92" />
        </>
      )}
    </g>
  );
}

function BaitShack({ p, worn }: { p: BoatPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="244" y="170" width="54" height="45" fill={p.board} />
      <path
        d={Array.from({ length: 8 }, (_, i) => `M${248 + i * 7} 172v42`).join("")}
        stroke={p.batten}
        strokeWidth="1.4"
      />
      <path d="M240 168L302 176V181L240 173Z" fill={p.roof} />
      <rect x="252" y="184" width="18" height="14" rx="1" fill={p.trim} />
      <rect x="254" y="186" width="14" height="10" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <rect x="276" y="186" width="14" height="29" rx="1" fill={p.door} />
      {worn ? (
        <>
          <Boards x={254} y={186} w={14} h={10} />
          <Grime streaks="M248 176v34M294 178v30" />
          <path d="M276 186l14 29" stroke={PLANK} strokeWidth="1.6" />
        </>
      ) : (
        <>
          <WaterPipe d="M296 215v-20h-4" valve={[296, 206]} />
          <path d="M292 195c-4 0-6 3-6 6" stroke={WOOD_DARK} strokeWidth="1" fill="none" />
        </>
      )}
    </g>
  );
}

function BoatShed({ p, worn }: { p: BoatPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="50" y="124" width="196" height="91" fill={p.board} />
      <path
        d={Array.from({ length: 27 }, (_, i) => `M${54 + i * 7.2} 126v88`).join("")}
        stroke={p.batten}
        strokeWidth="1.4"
      />
      <path d="M50 124L148 70L246 124Z" fill={p.board} />
      <path
        d={Array.from({ length: 13 }, (_, i) => {
          const x = 62 + i * 14;
          const top = r2(124 - 54 * (1 - Math.abs(x - 148) / 98));
          return `M${x} ${top}V124`;
        }).join("")}
        stroke={p.batten}
        strokeWidth="1.4"
      />
      <path
        d="M36 128L148 64L260 128"
        stroke={p.roof}
        strokeWidth="10"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M38 124L148 61L258 124"
        stroke={PINE_LIGHT}
        strokeWidth="1"
        fill="none"
        opacity={worn ? 0.2 : 0.5}
      />
      <rect x="112" y="96" width="72" height="16" rx="2" fill={p.trim} />
      <rect x="114" y="98" width="68" height="12" rx="1.4" fill={p.sign} />
      {[72, 202].map((x) => (
        <Sash
          key={x}
          x={x}
          y={132}
          w={22}
          h={14}
          frame={p.trim}
          state={glassOf(worn)}
          muntins="cross"
        />
      ))}
      {[
        [62, 116],
        [154, 230],
      ].map(([x0, x1]) => (
        <g key={x0}>
          <path
            d={`M${x0} 215V170a${(x1! - x0!) / 2} 12 0 0 1 ${x1! - x0!} 0V215z`}
            fill={p.trim}
          />
          <path
            d={`M${x0! + 4} 215V172a${(x1! - x0!) / 2 - 4} 9 0 0 1 ${x1! - x0! - 8} 0V215z`}
            fill={p.bay}
          />
        </g>
      ))}
      <rect x="126" y="176" width="16" height="39" rx="1" fill={p.door} />
      <circle cx="139" cy="196" r="0.9" fill={worn ? GRAY : BRASS} />
      <Sash x={128} y={150} w={12} h={12} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && <Sink x={134} y={160} w={8} />}
      </Sash>
      {worn ? (
        <>
          <g transform="rotate(-8 62 170)">
            <rect x="62" y="172" width="25" height="43" fill={p.door} />
            <path d="M62 172l25 43M87 172l-25 43" stroke={p.doorDark} strokeWidth="1.4" />
          </g>
          <rect x="91" y="172" width="25" height="43" fill={p.door} />
          <rect x="158" y="172" width="34" height="43" fill={p.door} />
          <g transform="rotate(12 230 172)">
            <rect x="196" y="176" width="32" height="40" fill={p.door} />
          </g>
          <path d="M91 172l25 43M158 172l34 43" stroke={p.doorDark} strokeWidth="1.4" />
          <Boards x={72} y={132} w={22} h={14} />
          <CrackedPane x={202} y={132} w={22} h={14} />
          <Boards x={126} y={180} w={16} h={30} />
          <MissingShingles x={80} y={96} w={20} h={7} angle={-28} />
          <MissingShingles x={196} y={92} w={18} h={6} angle={28} />
          <path d="M58 126h16v10H58zM228 150h10v14h-10z" fill={HOLE} opacity="0.75" />
          <Grime streaks="M60 130v80M110 128v84M186 128v84M238 130v80" />
          <ChippedPaint
            spots={[
              [150, 130, 0.6],
              [100, 150, 0.5],
            ]}
          />
        </>
      ) : (
        <g>
          <rect x="66" y="172" width="46" height="43" fill={LAKE_DEEP} opacity="0.5" />
          <rect x="158" y="172" width="68" height="43" fill={LAKE_DEEP} opacity="0.5" />
          <Rowboat x={90} y={212} s={0.6} color={PENNANT} />
          <Rowboat x={192} y={212} s={0.7} flip />
        </g>
      )}
    </g>
  );
}

function BoatLettering({ worn }: { worn?: boolean }) {
  return (
    <text
      x="148"
      y="107"
      textAnchor="middle"
      fontSize="7.8"
      fontWeight="800"
      letterSpacing="0.6"
      fill={worn ? GRAY_LIGHT : BIRCH}
      opacity={worn ? 0.65 : 1}
      fontFamily={SERIF}
    >
      {worn ? (
        <>
          BOAT<tspan fillOpacity="0.2">H</tspan>OUSE
        </>
      ) : (
        "BOATHOUSE"
      )}
    </text>
  );
}

/**
 * Building 15: the lakeside boathouse out on its dock, a 1920s two-bay board-and-batten boathouse
 * on tarred pilings with a pine-green gable roof, a bait shack lean-to and a long plank dock.
 * Restored, the bay doors stand open on lit boat slips, lanterns line the dock and boats bob
 * on clear blue water.
 */
export function LakesideBoathouse({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, overlay } = ids;
  return (
    <BuildingSvg name="Lakeside Boathouse" ids={ids} svg={svg}>
      <Water murky />
      <g {...overlay(8)}>
        <Water />
      </g>
      <BaitShack p={BOAT_WORN} worn />
      <BoatShed p={BOAT_WORN} worn />
      <Dock worn />
      <g {...until(8)}>
        <g transform="translate(40 252) rotate(-18)">
          <Rowboat x={0} y={0} s={0.7} beached />
        </g>
      </g>

      <g {...overlay(4)}>
        <BaitShack p={BOAT} />
      </g>
      <g {...overlay(3)}>
        <BoatShed p={BOAT} />
        <Dock />
      </g>
      <g {...overlay(1)}>
        <rect x="66" y="172" width="46" height="43" fill={GLOW_SOFT} opacity="0.3" />
        <rect x="158" y="172" width="68" height="43" fill={GLOW_SOFT} opacity="0.3" />
        <WindowGlow x={72} y={132} w={22} h={14} glow={glow} />
        <WindowGlow x={202} y={132} w={22} h={14} glow={glow} />
      </g>
      <g {...overlay(2)}>
        <LanternString x1={14} y1={204} x2={56} y2={204} sag={3} count={3} lit glow={glow} />
        <LanternString x1={242} y1={204} x2={306} y2={204} sag={3} count={4} lit glow={glow} />
        <path d="M14 204v11M56 204v11M242 204v11M306 204v11" stroke={WOOD_DARK} strokeWidth="1.6" />
      </g>
      <g {...overlay(5)}>
        <Intercom x={120} y={186} s={0.5} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={246} y={128} s={0.55} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={83} y={133.4} r={2.4} />
      </g>

      <g {...ids.clutter()}>
        <BoatLettering worn />
        <path d="M14 204v11M56 204l4 11M242 204l-3 11" stroke="#8d7c66" strokeWidth="1.6" />
        <Weedy
          spots={[
            [40, 216, 0.5],
            [250, 216, 0.5],
          ]}
        />
        <path d="M190 236l8 6M196 236l-4 8" stroke={RED_SOIL_DARK} strokeWidth="1" opacity="0.5" />
      </g>
      <g {...overlay(8)}>
        <BoatLettering />
        <PennantFlag x={149} y={50} w={16} h={7} />
        <path d="M148 64V50" stroke={GOLD} strokeWidth="1.2" />
        <Rowboat x={290} y={246} s={0.8} color={PENNANT} />
        <Rowboat x={40} y={250} s={0.8} flip />
        <circle cx="168" cy="200" r="5" fill="none" stroke={PENNANT} strokeWidth="2.4" />
        <circle
          cx="168"
          cy="200"
          r="5"
          fill="none"
          stroke={BIRCH}
          strokeWidth="2.4"
          strokeDasharray="3.9 3.9"
        />
        <AlarmBell x={236} y={160} s={0.55} />
        <Bunting x1={50} y1={124} x2={148} y2={70} sag={2} count={8} size={4} colors={FESTIVE} />
        <Bunting x1={148} y1={70} x2={246} y2={124} sag={2} count={8} size={4} colors={FESTIVE} />
      </g>
    </BuildingSvg>
  );
}

export const BLUEBIRD_LAKE_MINIS = {
  "bluebird-lake-bandstand": BluebirdLakeBandstand,
  "lakeside-swimming-pool": LakesideSwimmingPool,
  "bluebird-lake-library": BluebirdLakeLibrary,
  "lakeside-boathouse": LakesideBoathouse,
} as const;
