import { useBuilding, wornPaint, type BuildingProps } from "./building";
import { Bunting, BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { CrackedPane } from "./cedar-hollow-kit";
import { PalmTree } from "./harmony-kit";
import { BROWN, CHROME, GLOW, GLOW_SOFT, GRAY, GRAY_LIGHT } from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  NeonWord,
  PullStation,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
  WallSpeaker,
  WaterPipe,
} from "./parts";
import { StringLights } from "./riverton-kit";
import {
  BEACH_CORAL,
  BEACH_CORAL_DARK,
  BEACH_CORAL_LIGHT,
  BOARDWALK,
  BOARDWALK_DARK,
  SEA,
  SEA_DARK,
  SEA_DEEP,
  SEA_LIGHT,
  SEASIDE_STUCCO,
  SEASIDE_STUCCO_DEEP,
  SEASIDE_STUCCO_SHADE,
  SUNSET,
  SUNSET_DARK,
} from "./starlight-beach";
import {
  BEACH_FESTIVE,
  BeachBuildingSvg,
  BeachLitter,
  BoardwalkBench,
  BoardwalkLamp,
  DuneGrass,
  NEON_CORAL,
  NEON_SEA,
  NEON_SUNSET,
  PeeledStucco,
  PerchedGull,
  SANS,
  SERIF,
  Seagull,
} from "./starlight-beach-kit";

/**
 * Starlight Beach buildings 32–35 in miniature: the same `0 0 320 280` contract as the full
 * building art (run-down base, `overlay-1`…`overlay-8` in paint order), drawn with fewer details
 * so the town map is complete until each full building lands. Each mini's overlays follow its
 * eight job labels in `starlight-beach.ts`; job 1 repaints the building, and job 8 always adds
 * the signature finish and sweeps the boardwalk.
 */

const r2 = (n: number) => +n.toFixed(2);
const DIM = "#7d786e";
const PLANK = "#a99c86";
const CONDUIT = "#b23a2e";
const GROUND = 232;

function useMini(completedJobs: number) {
  const ids = useBuilding(completedJobs);
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  return { ids, until, palmWear: r2(1 - ids.jobs / 8) };
}

const STUCCO = {
  wall: SEASIDE_STUCCO,
  shade: SEASIDE_STUCCO_SHADE,
  deep: SEASIDE_STUCCO_DEEP,
  coral: BEACH_CORAL,
  coralDark: BEACH_CORAL_DARK,
  coralLight: BEACH_CORAL_LIGHT,
  sea: SEA,
  seaDark: SEA_DARK,
  seaDeep: SEA_DEEP,
  sunset: SUNSET,
  frame: "#2f6f6c",
  glass: "#cfe6e6",
  wood: BOARDWALK,
  woodDark: BOARDWALK_DARK,
};
type Paint = typeof STUCCO;
const STUCCO_WORN: Paint = { ...wornPaint(STUCCO), glass: "#8f968f" };

/** Dead neon `text` with the letters at `ghosts` burned away as ghost tspans. */
function DeadNeon({
  x,
  y,
  text,
  size,
  ghosts,
  spacing = 0,
  font = SANS,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  ghosts: number[];
  spacing?: number;
  font?: string;
}) {
  return (
    <text
      x={x + spacing / 2}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight="800"
      letterSpacing={spacing || undefined}
      fill="none"
      stroke={GRAY}
      strokeWidth="1.2"
      opacity="0.8"
      fontFamily={font}
    >
      {text.split("").map((ch, i) => (
        <tspan key={`${ch}-${i}`} strokeOpacity={ghosts.includes(i) ? 0.15 : undefined}>
          {ch}
        </tspan>
      ))}
    </text>
  );
}

/** A warm lit pane over the window rectangle, with its glow. */
function LitPane({
  x,
  y,
  w,
  h,
  glow,
  fill = "#f6dda4",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  glow: string;
  fill?: string;
}) {
  return (
    <g>
      <GlowSpot cx={x + w / 2} cy={y + h / 2} r={Math.max(w, h) * 0.9} glow={glow} />
      <rect x={x} y={y} width={w} height={h} fill={fill} />
    </g>
  );
}

/* =============================================================================================
 * Building 32: Roller Rink
 * ===========================================================================================*/

const RINK_ARCH = "M30 152Q160 56 290 152";
const RINK_BODY = `${RINK_ARCH}V${GROUND}H30Z`;
const RINK_HIGH = [44, 72, 100, 200, 228, 256] as const;
const RINK_HIGH_Y = 160;
const SKATES = { x: 46, y: 198, w: 40, h: 22 };
const SNACK = { x: 234, y: 198, w: 40, h: 22 };
const RINK_WASH = { x: 104, y: 202, w: 12, h: 12 };
const BOOTH = { x: 148, y: 158, w: 24, h: 16 };
const RINK_BULBS: [number, number][] = Array.from({ length: 17 }, (_, i) => {
  const u = (i + 0.5) / 17;
  const x = (1 - u) ** 2 * 30 + 2 * (1 - u) * u * 160 + u ** 2 * 290;
  const y = (1 - u) ** 2 * 152 + 2 * (1 - u) * u * 56 + u ** 2 * 152;
  return [r2(x), r2(y - 1)];
});

function RinkBody({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d={RINK_BODY} fill={p.coral} />
      <path d="M30 152Q160 72 290 152V160H30Z" fill={p.coralLight} opacity="0.35" />
      <path d={RINK_ARCH} stroke={p.sea} strokeWidth="8" fill="none" />
      <path
        d={RINK_ARCH}
        stroke={p.seaDark}
        strokeWidth="1"
        fill="none"
        transform="translate(0 4)"
      />
      <path
        d="M58 152Q160 82 262 152"
        stroke={p.coralDark}
        strokeWidth="0.8"
        fill="none"
        opacity="0.6"
      />
      <rect x="28" y="150" width="264" height="6" fill={p.wall} />
      <rect x="30" y="184" width="260" height="3" fill={p.wall} />
      <rect x="30" y="189" width="260" height="1.6" fill={p.wall} />
      <rect x="30" y={GROUND - 7} width="260" height="7" fill={p.coralDark} />
      {RINK_HIGH.map((x) => (
        <g key={x}>
          <rect x={x - 1.6} y={RINK_HIGH_Y - 1.6} width="23.2" height="17.2" fill={p.wall} />
          <rect x={x} y={RINK_HIGH_Y} width="20" height="14" fill={p.glass} />
          <path
            d={`M${x + 5} ${RINK_HIGH_Y}v14M${x + 10} ${RINK_HIGH_Y}v14M${x + 15} ${RINK_HIGH_Y}v14M${x} ${RINK_HIGH_Y + 7}h20`}
            stroke={p.frame}
            strokeWidth="0.5"
            opacity="0.7"
          />
        </g>
      ))}
      {[SKATES, SNACK].map((r) => (
        <g key={r.x}>
          <rect x={r.x - 2} y={r.y - 2} width={r.w + 4} height={r.h + 4} fill={p.wall} />
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={p.glass} />
          <rect x={r.x - 3} y={r.y + r.h} width={r.w + 6} height="3" fill={p.wood} />
        </g>
      ))}
      <text
        x={SKATES.x + SKATES.w / 2}
        y={SKATES.y - 4}
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        letterSpacing="0.6"
        fill={p.wall}
        fontFamily={SANS}
      >
        SKATES
      </text>
      <text
        x={SNACK.x + SNACK.w / 2}
        y={SNACK.y - 4}
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        letterSpacing="0.6"
        fill={p.wall}
        fontFamily={SANS}
      >
        SNACK BAR
      </text>
      <rect
        x={RINK_WASH.x - 1.4}
        y={RINK_WASH.y - 1.4}
        width={RINK_WASH.w + 2.8}
        height={RINK_WASH.h + 2.8}
        fill={p.wall}
      />
      <rect
        x={RINK_WASH.x}
        y={RINK_WASH.y}
        width={RINK_WASH.w}
        height={RINK_WASH.h}
        fill={p.glass}
      />

      <rect x="132" y="150" width="56" height={GROUND - 150} fill={p.wall} />
      <rect x="132" y="150" width="3" height={GROUND - 150} fill={p.shade} />
      <rect x="185" y="150" width="3" height={GROUND - 150} fill={p.deep} opacity="0.6" />
      <rect
        x={BOOTH.x - 2}
        y={BOOTH.y - 2}
        width={BOOTH.w + 4}
        height={BOOTH.h + 4}
        fill={p.seaDark}
      />
      <rect x={BOOTH.x} y={BOOTH.y} width={BOOTH.w} height={BOOTH.h} fill={p.glass} />
      <path d="M126 186h68l4 6h-76z" fill={p.sea} />
      <path d="M122 192h76" stroke={p.seaDark} strokeWidth="1.4" />
      <rect x="140" y="198" width="40" height={GROUND - 198} fill={p.seaDark} />
      <rect x="143" y="201" width="16" height={GROUND - 201} fill={p.glass} />
      <rect x="161" y="201" width="16" height={GROUND - 201} fill={p.glass} />
      <path
        d="M156 216v6M164 216v6"
        stroke={worn ? DIM : "#e3c27a"}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {worn && (
        <g>
          <PeeledStucco x={60} y={130} s={1} wall={p.coralDark} />
          <PeeledStucco x={240} y={168} s={0.9} wall={p.coralDark} />
          <Grime
            streaks="M46 150v70M120 124v90M210 120v100M284 150v70"
            flecks={[
              [96, 186],
              [216, 188],
            ]}
          />
          <path d="M94 124l8 -4 2 6-7 2zM214 120l6 2-1 5-6-2z" fill="#4f4338" opacity="0.8" />
          <CrackedPane x={RINK_HIGH[1]} y={RINK_HIGH_Y} w={20} h={14} />
          <CrackedPane x={RINK_HIGH[4]} y={RINK_HIGH_Y} w={20} h={14} />
          <rect
            x={RINK_HIGH[5]}
            y={RINK_HIGH_Y}
            width="20"
            height="14"
            fill="#4f4338"
            opacity="0.8"
          />
        </g>
      )}
    </g>
  );
}

/** The neon roller skate over the sign: a laced boot on a plate with two wheels. */
function SkateOutline({ lit, neon }: { lit?: boolean; neon?: string }) {
  const d = "M150 116V100h8l2 6 10 2c4 1 6 3 6 8zM150 116h26M154 100v-2h6M156 104h4M156 108h6";
  const wheels =
    "M155 121m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M171 121m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0";
  if (!lit) {
    return (
      <g stroke={GRAY} strokeWidth="1.2" fill="none" opacity="0.75" strokeLinejoin="round">
        <path d={d} />
        <path d={wheels} strokeOpacity="0.4" />
      </g>
    );
  }
  return (
    <g fill="none" strokeLinejoin="round">
      {neon && (
        <g stroke={NEON_SEA.tube} strokeWidth="3" filter={`url(#${neon})`}>
          <path d={d} />
          <path d={wheels} />
        </g>
      )}
      <g stroke={NEON_SEA.tube} strokeWidth="1.8">
        <path d={d} />
        <path d={wheels} />
      </g>
      <g stroke={NEON_SEA.core} strokeWidth="0.7">
        <path d={d} />
        <path d={wheels} />
      </g>
    </g>
  );
}

/**
 * Building 32: the Roller Rink, a wide coral hall under a turquoise barrel roof with clerestory
 * glass blocks, the SKATES rental window and the SNACK BAR either side of a cream entrance with
 * the announcer's booth over a canopy. Run-down, it is peeling, the glass is broken, the windows
 * and doors are boarded and the ROLLER RINK neon is dead with a letter gone; restored, the rink
 * glows, bulbs trace the roof arch and the neon sign and its skate outline light up.
 */
export function RollerRink({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until, palmWear } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <BeachBuildingSvg name="Roller Rink" ids={ids} svg={svg}>
      <PalmTree x={22} y={234} s={0.96} wear={palmWear} lean={-4} />
      <PalmTree x={300} y={234} s={0.9} wear={palmWear} lean={4} flip />
      <RinkBody p={STUCCO_WORN} worn />
      <g {...until(1)}>
        <DeadNeon x={160} y={140} text="ROLLER RINK" size={15} spacing={1.2} ghosts={[8]} />
        <SkateOutline />
        <BulbRow points={RINK_BULBS} lit={false} r={1.3} />
        <Boards x={SKATES.x} y={SKATES.y} w={SKATES.w} h={SKATES.h} />
        <Boards x={SNACK.x} y={SNACK.y} w={SNACK.w} h={SNACK.h} />
        <path d="M138 202l44 22M138 226l44 -18" stroke={PLANK} strokeWidth="3.4" />
      </g>

      <g {...overlay(1)}>
        <RinkBody p={STUCCO} />
        <NeonWord
          x={160}
          y={140}
          text="ROLLER RINK"
          size={15}
          spacing={1.2}
          lit={false}
          font={SANS}
        />
        <SkateOutline />
        <BulbRow points={RINK_BULBS} lit={false} r={1.3} />
        {RINK_HIGH.map((x) => (
          <LitPane key={x} x={x} y={RINK_HIGH_Y} w={20} h={14} glow={glow} />
        ))}
        {RINK_HIGH.map((x) => (
          <path
            key={`m${x}`}
            d={`M${x + 5} ${RINK_HIGH_Y}v14M${x + 10} ${RINK_HIGH_Y}v14M${x + 15} ${RINK_HIGH_Y}v14M${x} ${RINK_HIGH_Y + 7}h20`}
            stroke="#e3c088"
            strokeWidth="0.5"
          />
        ))}
      </g>
      <g {...overlay(2)}>
        <LitPane x={SKATES.x} y={SKATES.y} w={SKATES.w} h={SKATES.h} glow={glow} />
        {[0, 1].map((row) =>
          [0, 1, 2, 3, 4].map((k) => (
            <g key={`${row}-${k}`}>
              <path
                d={`M${SKATES.x + 4 + k * 7} ${SKATES.y + 8 + row * 9}v-4h3l1 2 2 1v1z`}
                fill={k % 2 ? "#f4efe4" : "#5a3d2e"}
              />
              <circle
                cx={SKATES.x + 5 + k * 7}
                cy={SKATES.y + 9 + row * 9}
                r="0.8"
                fill="#3a3530"
              />
              <circle
                cx={SKATES.x + 9 + k * 7}
                cy={SKATES.y + 9 + row * 9}
                r="0.8"
                fill="#3a3530"
              />
            </g>
          )),
        )}
        <path
          d={`M${SKATES.x} ${SKATES.y + 10}h${SKATES.w}`}
          stroke={BOARDWALK_DARK}
          strokeWidth="0.8"
        />
      </g>
      <g {...overlay(3)}>
        <LitPane
          x={RINK_WASH.x}
          y={RINK_WASH.y}
          w={RINK_WASH.w}
          h={RINK_WASH.h}
          glow={glow}
          fill="#eef3ef"
        />
        <path
          d={`M${RINK_WASH.x} ${RINK_WASH.y + 6}h${RINK_WASH.w}`}
          stroke={SEA_LIGHT}
          strokeWidth="1"
        />
        <WaterPipe d={`M124 ${GROUND}v-20h-6`} valve={[124, 224]} />
      </g>
      <g {...overlay(4)}>
        <LitPane x={SNACK.x} y={SNACK.y} w={SNACK.w} h={SNACK.h} glow={glow} />
        <g transform={`translate(${SNACK.x + 4} ${SNACK.y + 12}) scale(0.9)`}>
          <Sink x={0} y={0} w={14} />
        </g>
        <rect
          x={SNACK.x + 24}
          y={SNACK.y + 6}
          width="10"
          height="12"
          rx="1"
          fill={BEACH_CORAL_LIGHT}
        />
        <path
          d={`M${SNACK.x + 26} ${SNACK.y + 10}h6M${SNACK.x + 26} ${SNACK.y + 13}h6`}
          stroke={BEACH_CORAL_DARK}
          strokeWidth="0.6"
        />
        <WaterPipe d={`M282 ${GROUND}v-16h-${282 - SNACK.x - SNACK.w - 2}`} valve={[282, 224]} />
      </g>
      <g {...overlay(5)}>
        <LitPane x={BOOTH.x} y={BOOTH.y} w={BOOTH.w} h={BOOTH.h} glow={glow} />
        <path d={`M${BOOTH.x + 12} ${BOOTH.y + BOOTH.h}v-7`} stroke="#8e8e8a" strokeWidth="0.8" />
        <rect
          x={BOOTH.x + 10.4}
          y={BOOTH.y + 4}
          width="3.2"
          height="5"
          rx="1.4"
          fill="#d9d8d2"
          stroke="#6b6b66"
          strokeWidth="0.4"
        />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={124} y={160} dir={-1} s={0.5} />
        <SpeakerHorn x={196} y={160} s={0.5} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={116} y={160} dir={-1} s={0.4} />
        <SoundWaves x={204} y={160} s={0.4} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={RINK_HIGH[1] + 10} y={RINK_HIGH_Y + 1.6} r={2} />
        <SmokeAlarm x={RINK_HIGH[4] + 10} y={RINK_HIGH_Y + 1.6} r={2} />
        <path d={`M196 ${GROUND}V210`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={196} y={206} />
      </g>

      <g {...ids.clutter()}>
        <DuneGrass x={34} y={234} s={1} dry />
        <DuneGrass x={130} y={234} s={0.8} dry flip />
        <DuneGrass x={292} y={236} s={1} dry />
        <BeachLitter x={96} y={248} s={0.9} />
        <PerchedGull x={226} y={150} s={1} />
      </g>
      <g {...overlay(8)}>
        <path d="M100 184v4" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={100} y={180} s={0.34} />
        <GlowSpot cx={160} cy={126} r={50} glow={glow} />
        <NeonWord
          x={160}
          y={140}
          text="ROLLER RINK"
          size={15}
          spacing={1.2}
          lit
          neon={neon}
          tube={NEON_CORAL.tube}
          core={NEON_CORAL.core}
          font={SANS}
        />
        <SkateOutline lit neon={neon} />
        <BulbRow points={RINK_BULBS} lit glow={glow} r={1.3} />
        <LitPane x={143} y={201} w={16} h={GROUND - 201} glow={glow} fill="#f6e2b4" />
        <LitPane x={161} y={201} w={16} h={GROUND - 201} glow={glow} fill="#f6e2b4" />
        <BoardwalkLamp x={108} y={246} s={0.86} lit glow={glow} />
        <BoardwalkLamp x={212} y={246} s={0.86} lit glow={glow} />
        <BoardwalkBench x={74} y={250} s={0.9} />
        <BoardwalkBench x={250} y={250} s={0.9} />
        <Seagull x={60} y={74} s={1.2} flap={0.5} />
      </g>
    </BeachBuildingSvg>
  );
}

/* =============================================================================================
 * Building 33: Starlight Beach Arcade
 * ===========================================================================================*/

const BAYS = [26, 82, 138, 194, 250] as const;
const BAY_W = 46;
const BAY_TOP = 166;
const ARC_ROOF = 120;
const ARC_FRONT = "M90 120V96Q90 84 102 84H218Q230 84 230 96V120Z";
const ARC_WASH = { x: 34, y: 128, w: 12, h: 12 };
const ARC_BULBS: [number, number][] = [
  ...Array.from({ length: 13 }, (_, i): [number, number] => [r2(100 + i * 10), 82]),
  ...Array.from({ length: 28 }, (_, i): [number, number] => [r2(22 + i * 10.2), ARC_ROOF - 3]),
];
const BOOTH_SIGNS = [
  { x: 49, text: "SKEE-BALL", neon: NEON_SEA },
  { x: 105, text: "CRANES", neon: NEON_SUNSET },
  { x: 217, text: "PINBALL", neon: NEON_CORAL },
  { x: 273, text: "SNO-CONE", neon: NEON_SEA },
] as const;

const bayArch = (x: number) =>
  `M${x} ${GROUND}V${BAY_TOP + 8}Q${x} ${BAY_TOP} ${x + 8} ${BAY_TOP}H${x + BAY_W - 8}Q${x + BAY_W} ${BAY_TOP} ${x + BAY_W} ${BAY_TOP + 8}V${GROUND}Z`;

function ArcadeBody({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d={ARC_FRONT} fill={p.wall} />
      <path d={ARC_FRONT} stroke={p.sea} strokeWidth="2" fill="none" />
      <text
        x="160"
        y="96"
        textAnchor="middle"
        fontSize="6"
        fontWeight="800"
        letterSpacing="1.4"
        fill={p.seaDark}
        fontFamily={SANS}
      >
        STARLIGHT BEACH
      </text>
      <rect x="18" y={ARC_ROOF} width="284" height={GROUND - ARC_ROOF} fill={p.wall} />
      <rect x="16" y={ARC_ROOF - 2} width="288" height="4" fill={p.seaDark} />
      <rect x="18" y="150" width="284" height="4" fill={p.sea} />
      <rect x="18" y={ARC_ROOF + 2} width="4" height={GROUND - ARC_ROOF - 2} fill={p.shade} />
      <rect
        x="298"
        y={ARC_ROOF + 2}
        width="4"
        height={GROUND - ARC_ROOF - 2}
        fill={p.deep}
        opacity="0.6"
      />
      {BOOTH_SIGNS.map((b) => (
        <rect key={b.x} x={b.x - 22} y="129" width="44" height="14" rx="2" fill={p.seaDeep} />
      ))}
      <rect
        x={ARC_WASH.x - 1.4}
        y={ARC_WASH.y - 1.4}
        width={ARC_WASH.w + 2.8}
        height={ARC_WASH.h + 2.8}
        fill={p.seaDark}
      />
      <rect x={ARC_WASH.x} y={ARC_WASH.y} width={ARC_WASH.w} height={ARC_WASH.h} fill={p.glass} />
      {BAYS.map((x) => (
        <g key={x}>
          <path d={bayArch(x - 2)} transform={`translate(0 -2)`} fill={p.seaDark} />
          <path d={bayArch(x)} fill={worn ? "#5f5a52" : "#6f5a48"} />
        </g>
      ))}
      <rect x="18" y={GROUND - 5} width="284" height="5" fill={p.deep} />
      {worn && (
        <g>
          <PeeledStucco x={60} y={104} s={0.6} wall={p.deep} />
          <PeeledStucco x={150} y={124} s={0.8} wall={p.deep} />
          <PeeledStucco x={258} y={156} s={0.8} wall={p.deep} />
          <Grime streaks="M80 124v40M136 124v40M192 124v40M248 124v40" flecks={[[120, 156]]} />
        </g>
      )}
    </g>
  );
}

/** A corrugated roll-down shutter pulled over bay `x`, dented and rust-streaked. */
function Shutter({ x }: { x: number }) {
  return (
    <g>
      <path d={bayArch(x)} fill="#9c968b" />
      <path
        d={Array.from({ length: 12 }, (_, i) => `M${x} ${BAY_TOP + 6 + i * 5}h${BAY_W}`).join("")}
        stroke="#7f796f"
        strokeWidth="0.8"
      />
      <path
        d={`M${x + 10} ${BAY_TOP + 10}v40M${x + 30} ${BAY_TOP + 16}v30`}
        stroke="#a8754e"
        strokeWidth="1.4"
        opacity="0.4"
      />
      <rect x={x + BAY_W / 2 - 3} y={GROUND - 6} width="6" height="3" rx="1" fill="#6f6a62" />
    </g>
  );
}

/** The lit interior of bay `i`: skee-ball lanes, crane cabinets, the change booth, pinball, snacks. */
function BayInterior({ i, glow }: { i: number; glow: string }) {
  const x = BAYS[i]!;
  const cx = x + BAY_W / 2;
  return (
    <g>
      <GlowSpot cx={cx} cy={BAY_TOP + 26} r={34} glow={glow} />
      <path d={bayArch(x)} fill="#f4d9a2" />
      <rect x={x} y={GROUND - 16} width={BAY_W} height="16" fill="#d9b27a" />
      {i === 0 &&
        [0, 1, 2].map((k) => (
          <g key={k}>
            <path d={`M${x + 4 + k * 14} ${GROUND}l3 -22h6l3 22z`} fill={BOARDWALK} />
            <circle cx={x + 10 + k * 14} cy={GROUND - 22} r="3" fill="#3f3a36" />
            <circle cx={x + 10 + k * 14} cy={GROUND - 22} r="1.4" fill={BEACH_CORAL} />
          </g>
        ))}
      {i === 1 &&
        [0, 1].map((k) => (
          <g key={k}>
            <rect
              x={x + 5 + k * 20}
              y={BAY_TOP + 14}
              width="16"
              height="52"
              rx="1.4"
              fill={k ? SEA : BEACH_CORAL}
            />
            <rect x={x + 7 + k * 20} y={BAY_TOP + 17} width="12" height="18" fill="#e8f4f2" />
            <path
              d={`M${x + 13 + k * 20} ${BAY_TOP + 17}v6l-2 3M${x + 13 + k * 20} ${BAY_TOP + 23}l2 3`}
              stroke={CHROME}
              strokeWidth="0.7"
              fill="none"
            />
            <circle cx={x + 10 + k * 20} cy={BAY_TOP + 32} r="1.6" fill={SUNSET} />
            <circle cx={x + 15 + k * 20} cy={BAY_TOP + 33} r="1.6" fill="#f6efe2" />
          </g>
        ))}
      {i === 2 && (
        <g>
          <rect x={x + 10} y={BAY_TOP + 26} width="26" height="40" fill={BOARDWALK_DARK} />
          <rect x={x + 13} y={BAY_TOP + 30} width="20" height="12" fill="#e8f4f2" />
          <rect x={x + 8} y={BAY_TOP + 20} width="30" height="7" rx="1" fill={SEA_DEEP} />
          <text
            x={cx}
            y={BAY_TOP + 25.4}
            textAnchor="middle"
            fontSize="4.6"
            fontWeight="800"
            letterSpacing="0.4"
            fill={GLOW_SOFT}
            fontFamily={SANS}
          >
            CHANGE
          </text>
        </g>
      )}
      {i === 3 &&
        [0, 1].map((k) => (
          <g key={k}>
            <rect
              x={x + 5 + k * 20}
              y={BAY_TOP + 18}
              width="16"
              height="12"
              rx="1"
              fill={k ? SUNSET : SEA_DARK}
            />
            <path d={`M${x + 4 + k * 20} ${BAY_TOP + 44}l2 -14h14l2 14z`} fill="#3f3a36" />
            <path
              d={`M${x + 7 + k * 20} ${BAY_TOP + 33}h12`}
              stroke={BEACH_CORAL_LIGHT}
              strokeWidth="1"
            />
            <path
              d={`M${x + 6 + k * 20} ${BAY_TOP + 44}v22M${x + 20 + k * 20} ${BAY_TOP + 44}v22`}
              stroke="#3f3a36"
              strokeWidth="1"
            />
          </g>
        ))}
      {i === 4 && (
        <g>
          <rect x={x + 4} y={BAY_TOP + 36} width="38" height="30" fill={BOARDWALK} />
          <path d={`M${x + 4} ${BAY_TOP + 36}h38`} stroke={BOARDWALK_DARK} strokeWidth="1.2" />
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <path d={`M${x + 9 + k * 10} ${BAY_TOP + 34}l2 -6h4l2 6z`} fill="#f6efe2" />
              <circle
                cx={x + 13 + k * 10}
                cy={BAY_TOP + 27}
                r="3"
                fill={[BEACH_CORAL, SEA_LIGHT, SUNSET][k]}
              />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

/**
 * Building 33: the Starlight Beach Arcade, a long open-fronted penny arcade on the boardwalk: a
 * cream stucco front with a rounded false-front ARCADE sign, five arched bays under alternating
 * striped awnings and a row of game-booth signs (SKEE-BALL, CRANES, PINBALL, SNO-CONE). Run-down,
 * the bays are shuttered, the awnings torn and the bulbs dead; restored, bulbs trace the roofline,
 * the booth signs glow in neon and the bays are full of games.
 */
export function StarlightBeachArcade({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const awnings = (worn?: boolean) =>
    BAYS.map((x, i) => (
      <g
        key={x}
        transform={worn && i % 2 ? `rotate(${i === 1 ? 4 : -3} ${x + BAY_W / 2} 156)` : undefined}
      >
        <StripedAwning
          x={x}
          y={156}
          w={BAY_W}
          h={9}
          stripes={7}
          a={i % 2 ? (worn ? STUCCO_WORN.sea : SEA) : worn ? STUCCO_WORN.coral : BEACH_CORAL}
          b={worn ? "#e9e3d6" : "#fbf6ee"}
          lean={3}
          worn={worn}
        />
      </g>
    ));
  return (
    <BeachBuildingSvg name="Starlight Beach Arcade" ids={ids} svg={svg}>
      <ArcadeBody p={STUCCO_WORN} worn />
      <g {...until(1)}>
        {BAYS.map((x) => (
          <Shutter key={x} x={x} />
        ))}
        <DeadNeon x={160} y={114} text="ARCADE" size={18} spacing={2} ghosts={[2]} font={SERIF} />
        {awnings(true)}
        <BulbRow points={ARC_BULBS} lit={false} r={1.2} />
        {BOOTH_SIGNS.map((b, i) => (
          <DeadNeon key={b.x} x={b.x} y={139.4} text={b.text} size={7} ghosts={[i + 1]} />
        ))}
      </g>

      <g {...overlay(1)}>
        <ArcadeBody p={STUCCO} />
        {BAYS.map((x, i) => (
          <BayInterior key={x} i={i} glow={glow} />
        ))}
        <NeonWord x={160} y={114} text="ARCADE" size={18} spacing={2} lit={false} font={SERIF} />
        {awnings()}
        <BulbRow points={ARC_BULBS} lit={false} r={1.2} />
        {BOOTH_SIGNS.map((b) => (
          <NeonWord key={b.x} x={b.x} y={139.4} text={b.text} size={7} lit={false} font={SANS} />
        ))}
      </g>
      <g {...overlay(2)}>
        <BoardwalkLamp x={78} y={248} s={0.86} lit glow={glow} />
        <BoardwalkLamp x={242} y={248} s={0.86} lit glow={glow} />
        <StringLights
          x1={78}
          y1={210}
          x2={242}
          y2={210}
          sag={5}
          count={14}
          lit
          glow={glow}
          r={1.1}
        />
      </g>
      <g {...overlay(3)}>
        <LitPane
          x={ARC_WASH.x}
          y={ARC_WASH.y}
          w={ARC_WASH.w}
          h={ARC_WASH.h}
          glow={glow}
          fill="#eef3ef"
        />
        <path
          d={`M${ARC_WASH.x} ${ARC_WASH.y + 6}h${ARC_WASH.w}M${ARC_WASH.x + 6} ${ARC_WASH.y}v${ARC_WASH.h}`}
          stroke={STUCCO.frame}
          strokeWidth="0.6"
        />
        <WaterPipe
          d={`M22 ${GROUND}v-${GROUND - ARC_WASH.y - 8}h${ARC_WASH.x - 22 - 1.4}`}
          valve={[22, 200]}
        />
      </g>
      <g {...overlay(4)}>
        <g transform={`translate(${BAYS[4] + 15} ${BAY_TOP + 46}) scale(0.9)`}>
          <Sink x={0} y={0} w={14} />
        </g>
        <WaterPipe d={`M300 ${GROUND}v-14h-4`} valve={[300, 224]} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={96} y={92} dir={-1} s={0.5} />
        <SpeakerHorn x={224} y={92} s={0.5} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={88} y={92} dir={-1} s={0.4} />
        <SoundWaves x={232} y={92} s={0.4} />
      </g>
      <g {...overlay(6)}>
        {BAYS.slice(1).map((x) => (
          <WallSpeaker key={x} x={x - 5} y={176} r={2.4} />
        ))}
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={BAYS[1] + BAY_W / 2} y={BAY_TOP + 2} r={2} />
        <SmokeAlarm x={BAYS[3] + BAY_W / 2} y={BAY_TOP + 2} r={2} />
        <path
          d={`M${BAYS[2] - 5} ${GROUND}V210`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={BAYS[2] - 5} y={206} />
      </g>

      <g {...ids.clutter()}>
        <DuneGrass x={14} y={236} s={1} dry />
        <DuneGrass x={306} y={236} s={1} dry flip />
        <BeachLitter x={150} y={248} s={0.9} />
        <BeachLitter x={262} y={252} s={0.8} />
        <PerchedGull x={226} y={84} s={1} />
        <PerchedGull x={104} y={84} s={0.9} flip />
      </g>
      <g {...overlay(8)}>
        <path d="M300 160v6" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={300} y={170} s={0.32} />
        <GlowSpot cx={160} cy={104} r={48} glow={glow} />
        <NeonWord
          x={160}
          y={114}
          text="ARCADE"
          size={18}
          spacing={2}
          lit
          neon={neon}
          tube={NEON_SUNSET.tube}
          core={NEON_SUNSET.core}
          font={SERIF}
        />
        <BulbRow points={ARC_BULBS} lit glow={glow} r={1.2} />
        {BOOTH_SIGNS.map((b) => (
          <NeonWord
            key={b.x}
            x={b.x}
            y={139.4}
            text={b.text}
            size={7}
            lit
            neon={neon}
            tube={b.neon.tube}
            core={b.neon.core}
            font={SANS}
          />
        ))}
        <Bunting
          x1={20}
          y1={ARC_ROOF + 1}
          x2={90}
          y2={ARC_ROOF + 1}
          sag={3}
          count={6}
          size={3.2}
          colors={BEACH_FESTIVE}
        />
        <Bunting
          x1={230}
          y1={ARC_ROOF + 1}
          x2={300}
          y2={ARC_ROOF + 1}
          sag={3}
          count={6}
          size={3.2}
          colors={BEACH_FESTIVE}
        />
        <Seagull x={52} y={70} s={1.1} flap={0.4} />
        <Seagull x={276} y={62} s={0.9} flap={0.8} />
      </g>
    </BeachBuildingSvg>
  );
}

/* =============================================================================================
 * Building 34: Ferris Wheel & Carousel
 * ===========================================================================================*/

const WHEEL = { cx: 100, cy: 116, r: 68 };
const SPOKES = 12;
const rimAt = (k: number, r = WHEEL.r): [number, number] => {
  const a = (k / SPOKES) * Math.PI * 2 - Math.PI / 2;
  return [r2(WHEEL.cx + Math.cos(a) * r), r2(WHEEL.cy + Math.sin(a) * r)];
};
const WHEEL_BULBS: [number, number][] = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  return [
    r2(WHEEL.cx + Math.cos(a) * (WHEEL.r - 3)),
    r2(WHEEL.cy + Math.sin(a) * (WHEEL.r - 3) - 1.6),
  ];
});
const CAROUSEL = { cx: 236, peak: 122, eave: 160, rx: 58, deck: 222 };
const CAR_BULBS: [number, number][] = Array.from({ length: 15 }, (_, i): [number, number] => [
  r2(CAROUSEL.cx - CAROUSEL.rx + 4 + i * ((CAROUSEL.rx * 2 - 8) / 14)),
  CAROUSEL.eave + 6,
]);
const GONDOLA = [BEACH_CORAL, SEA, SUNSET, "#f6efe2"] as const;
const KIOSK = { x: 8, y: 196, w: 26 };
const TICKET = { x: 150, y: 202, w: 22 };

function Wheel({ worn }: { worn?: boolean }) {
  const steel = worn ? "#a49c90" : "#f6f2ea";
  const steelDark = worn ? "#857d72" : "#cfc8bc";
  const missing = worn ? [2, 5, 9] : [];
  return (
    <g>
      <path
        d={`M${WHEEL.cx} ${WHEEL.cy}L${WHEEL.cx - 34} ${GROUND}M${WHEEL.cx} ${WHEEL.cy}L${WHEEL.cx + 34} ${GROUND}M${WHEEL.cx - 22} 190H${WHEEL.cx + 22}`}
        stroke={steelDark}
        strokeWidth="3"
      />
      <circle
        cx={WHEEL.cx}
        cy={WHEEL.cy}
        r={WHEEL.r}
        stroke={steel}
        strokeWidth="2.6"
        fill="none"
      />
      <circle
        cx={WHEEL.cx}
        cy={WHEEL.cy}
        r={WHEEL.r - 8}
        stroke={steel}
        strokeWidth="1.2"
        fill="none"
      />
      {Array.from({ length: SPOKES }, (_, k) => {
        if (worn && k === 7) return null;
        const [x, y] = rimAt(k);
        return (
          <path key={k} d={`M${WHEEL.cx} ${WHEEL.cy}L${x} ${y}`} stroke={steel} strokeWidth="0.9" />
        );
      })}
      {Array.from({ length: SPOKES }, (_, k) => {
        const [x, y] = rimAt(k);
        const [x2, y2] = rimAt(k + 1);
        const [ix, iy] = rimAt(k + 0.5, WHEEL.r - 8);
        return (
          <path
            key={`t${k}`}
            d={`M${x} ${y}L${ix} ${iy}L${x2} ${y2}`}
            stroke={steel}
            strokeWidth="0.5"
            fill="none"
            opacity="0.8"
          />
        );
      })}
      <circle cx={WHEEL.cx} cy={WHEEL.cy} r="5" fill={worn ? "#8a8276" : SEA_DARK} />
      <circle cx={WHEEL.cx} cy={WHEEL.cy} r="2" fill={worn ? GRAY_LIGHT : SUNSET} />
      {Array.from({ length: SPOKES }, (_, k) => {
        if (missing.includes(k)) return null;
        const [x, y] = rimAt(k);
        const tilt = worn && k === 4 ? 28 : 0;
        const c = worn ? ["#b9a59a", "#98aaa6", "#c4b294", "#dcd6ca"][k % 4]! : GONDOLA[k % 4];
        return (
          <g key={`g${k}`} transform={tilt ? `rotate(${tilt} ${x} ${y})` : undefined}>
            <path d={`M${x} ${y}v4`} stroke={steelDark} strokeWidth="0.7" />
            <path d={`M${x - 6} ${y + 4}h12l-1.4 8h-9.2z`} fill={c} />
            <path d={`M${x - 7} ${y + 4}q7 -4 14 0z`} fill={worn ? "#9a948a" : "#fbf6ee"} />
          </g>
        );
      })}
      {worn && (
        <path
          d={`M${WHEEL.cx - 40} ${WHEEL.cy - 40}l6 10M${WHEEL.cx + 46} ${WHEEL.cy + 10}l-2 12`}
          stroke="#a8754e"
          strokeWidth="1.6"
          opacity="0.45"
        />
      )}
    </g>
  );
}

function Carousel({ worn }: { worn?: boolean }) {
  const { cx, peak, eave, rx, deck } = CAROUSEL;
  const a = worn ? STUCCO_WORN.coral : BEACH_CORAL;
  const b = worn ? "#e2dbcd" : "#fbf6ee";
  const panels = 10;
  return (
    <g>
      <ellipse cx={cx} cy={deck + 4} rx={rx - 2} ry="7" fill={worn ? "#8a8276" : BOARDWALK_DARK} />
      <ellipse cx={cx} cy={deck} rx={rx - 2} ry="7" fill={worn ? "#b3a796" : BOARDWALK} />
      <rect x={cx - 3} y={eave} width="6" height={deck - eave} fill={worn ? "#a49c90" : SEA_DARK} />
      <rect
        x={cx - 26}
        y={eave + 4}
        width="52"
        height="18"
        fill={worn ? "#9c968b" : "#e8c88a"}
        opacity="0.9"
      />
      {[-40, -16, 16, 40].map((dx, i) => {
        if (worn && (i === 1 || i === 3)) {
          return (
            <path
              key={dx}
              d={`M${cx + dx} ${eave + 8}V${deck - 2}`}
              stroke="#b0a898"
              strokeWidth="0.9"
            />
          );
        }
        const up = i % 2 ? 6 : 0;
        const hx = cx + dx;
        const hy = deck - 14 - up;
        return (
          <g key={dx}>
            <path
              d={`M${hx} ${eave + 8}V${deck - 2}`}
              stroke={worn ? "#b0a898" : "#e3c27a"}
              strokeWidth="1"
            />
            <path
              d={`M${hx - 8} ${hy}q2 -5 8 -5h4l3 -4 2 1-1 5q1 4-2 6h-12q-3 0-2 -3z`}
              fill={worn ? "#d6cfc2" : i % 2 ? "#fbf6ee" : "#f3d9a8"}
            />
            <path
              d={`M${hx - 6} ${hy + 3}v5M${hx + 4} ${hy + 3}l2 5`}
              stroke={worn ? "#b0a898" : "#c9a77a"}
              strokeWidth="1"
            />
            {!worn && (
              <path
                d={`M${hx - 2} ${hy - 4}q2 2 4 0`}
                stroke={i % 2 ? SEA : BEACH_CORAL}
                strokeWidth="1.6"
                fill="none"
              />
            )}
          </g>
        );
      })}
      {Array.from({ length: panels }, (_, i) => {
        if (worn && (i === 3 || i === 7)) return null;
        const x0 = cx - rx + (i * rx * 2) / panels;
        const x1 = cx - rx + ((i + 1) * rx * 2) / panels;
        return (
          <path key={i} d={`M${cx} ${peak}L${r2(x0)} ${eave}H${r2(x1)}Z`} fill={i % 2 ? b : a} />
        );
      })}
      <path
        d={`M${cx} ${peak}L${cx - rx} ${eave}H${cx + rx}Z`}
        fill={BROWN}
        opacity={worn ? 0.14 : 0.05}
      />
      <rect x={cx - rx} y={eave} width={rx * 2} height="10" fill={worn ? "#b7ad9c" : SEA} />
      <path
        d={
          `M${cx - rx} ${eave + 10}` +
          Array.from({ length: 14 }, () => `q${r2((rx * 2) / 28)} 5 ${r2((rx * 2) / 14)} 0`).join(
            "",
          )
        }
        fill={worn ? "#d2c9b8" : "#fbf6ee"}
      />
      <text
        x={cx}
        y={eave + 7.6}
        textAnchor="middle"
        fontSize="6"
        fontWeight="800"
        letterSpacing="1.6"
        fill={worn ? "#e9e3d6" : GLOW_SOFT}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            CAR<tspan fillOpacity="0.15">O</tspan>USEL
          </>
        ) : (
          "CAROUSEL"
        )}
      </text>
      <path d={`M${cx} ${peak}v-8`} stroke={worn ? DIM : SEA_DEEP} strokeWidth="1" />
      <circle cx={cx} cy={peak - 9} r="1.8" fill={worn ? DIM : SUNSET} />
    </g>
  );
}

function PierStands({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={KIOSK.x} y={KIOSK.y} width={KIOSK.w} height={GROUND - KIOSK.y} fill={p.wall} />
      <path d={`M${KIOSK.x - 3} ${KIOSK.y}h${KIOSK.w + 6}l-3 -8h${-KIOSK.w}z`} fill={p.seaDark} />
      <rect x={KIOSK.x + 4} y={KIOSK.y + 8} width="8" height="8" fill={p.glass} />
      <rect
        x={KIOSK.x + 15}
        y={KIOSK.y + 10}
        width="8"
        height={GROUND - KIOSK.y - 10}
        fill={p.sea}
      />
      <rect x={TICKET.x} y={TICKET.y} width={TICKET.w} height={GROUND - TICKET.y} fill={p.coral} />
      <path
        d={`M${TICKET.x - 3} ${TICKET.y}h${TICKET.w + 6}l-${TICKET.w / 2 + 3} -9z`}
        fill={p.sea}
      />
      <rect x={TICKET.x + 4} y={TICKET.y + 5} width={TICKET.w - 8} height="10" fill={p.glass} />
      <text
        x={TICKET.x + TICKET.w / 2}
        y={TICKET.y + 22}
        textAnchor="middle"
        fontSize="4.2"
        fontWeight="800"
        fill={p.wall}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            TICK<tspan fillOpacity="0.15">E</tspan>TS
          </>
        ) : (
          "TICKETS"
        )}
      </text>
    </g>
  );
}

/**
 * Building 34: the Ferris Wheel & Carousel at the end of the pier: a white steel Ferris wheel
 * with coral, turquoise and sunset gondolas beside a striped-canopy carousel of painted horses,
 * with a ride washroom kiosk and the ticket booth, all on a plank deck over the sea. Run-down,
 * gondolas are missing or hanging askew, the steel is rusted, the canopy is torn and faded and
 * horses are gone; restored, every bulb on the wheel and the carousel is lit.
 */
export function FerrisWheelCarousel({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, overlay, layer } = ids;
  return (
    <BeachBuildingSvg name="Ferris Wheel & Carousel" ids={ids} svg={svg} pier>
      <Wheel worn />
      <Carousel worn />
      <PierStands p={STUCCO_WORN} worn />
      <g {...until(1)}>
        <BulbRow points={WHEEL_BULBS} lit={false} r={1.1} />
        <BulbRow points={CAR_BULBS} lit={false} r={1.2} />
        <Boards x={TICKET.x + 4} y={TICKET.y + 4} w={TICKET.w - 8} h={12} />
        <BoardwalkLamp x={44} y={244} s={0.86} worn />
        <BoardwalkLamp x={186} y={244} s={0.86} worn />
        <BoardwalkLamp x={300} y={244} s={0.86} worn />
      </g>

      <g {...overlay(1)}>
        <Wheel />
        <Carousel />
        <PierStands p={STUCCO} />
        <BulbRow points={WHEEL_BULBS} lit={false} r={1.1} />
        <BulbRow points={CAR_BULBS} lit={false} r={1.2} />
        <BoardwalkLamp x={44} y={244} s={0.86} lit glow={glow} />
        <BoardwalkLamp x={186} y={244} s={0.86} lit glow={glow} />
        <BoardwalkLamp x={300} y={244} s={0.86} lit glow={glow} />
      </g>
      <g {...overlay(2)}>
        <StringLights
          x1={44}
          y1={206}
          x2={186}
          y2={206}
          sag={5}
          count={12}
          lit
          glow={glow}
          r={1.1}
        />
        <StringLights
          x1={186}
          y1={206}
          x2={300}
          y2={206}
          sag={5}
          count={10}
          lit
          glow={glow}
          r={1.1}
        />
      </g>
      <g {...overlay(3)}>
        <LitPane x={KIOSK.x + 4} y={KIOSK.y + 8} w={8} h={8} glow={glow} fill="#eef3ef" />
        <WaterPipe d={`M6 ${GROUND}v-20h6`} valve={[6, 222]} />
      </g>
      <g {...overlay(4)}>
        <g>
          <rect x="196" y="228" width="8" height="4" fill="#9a9a92" />
          <rect x="198" y="216" width="4" height="12" fill="#b9b8b0" />
          <rect
            x="194"
            y="213"
            width="12"
            height="4"
            rx="1.4"
            fill={CHROME}
            stroke="#8a8a86"
            strokeWidth="0.4"
          />
          <path d="M200 213q2 -4 4 -1" stroke="#9fd0e6" strokeWidth="0.8" fill="none" />
        </g>
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={CAROUSEL.cx - 30} y={CAROUSEL.eave - 6} dir={-1} s={0.46} />
        <SpeakerHorn x={CAROUSEL.cx + 30} y={CAROUSEL.eave - 6} s={0.46} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={CAROUSEL.cx - 38} y={CAROUSEL.eave - 6} dir={-1} s={0.36} />
        <SoundWaves x={CAROUSEL.cx + 38} y={CAROUSEL.eave - 6} s={0.36} />
      </g>
      <g {...overlay(6)}>
        <LitPane x={TICKET.x + 4} y={TICKET.y + 5} w={TICKET.w - 8} h={10} glow={glow} />
        <path d={`M${TICKET.x + 11} ${TICKET.y + 15}v-5`} stroke="#8e8e8a" strokeWidth="0.7" />
        <rect
          x={TICKET.x + 9.6}
          y={TICKET.y + 6.4}
          width="2.8"
          height="4"
          rx="1.2"
          fill="#d9d8d2"
          stroke="#6b6b66"
          strokeWidth="0.4"
        />
      </g>
      <g {...overlay(7)}>
        <path
          d={`M${KIOSK.x + KIOSK.w - 2} ${GROUND}V218`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={KIOSK.x + KIOSK.w - 2} y={214} />
      </g>

      <g {...ids.clutter()}>
        <BeachLitter x={120} y={248} s={0.9} />
        <PerchedGull x={WHEEL.cx} y={WHEEL.cy - WHEEL.r - 1} s={1} />
        <PerchedGull x={CAROUSEL.cx} y={CAROUSEL.peak - 10} s={0.9} flip />
      </g>
      <g {...overlay(8)}>
        <path
          d={`M${CAROUSEL.cx} ${CAROUSEL.eave + 10}v4`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.7"
        />
        <AlarmBell x={CAROUSEL.cx} y={CAROUSEL.eave + 17} s={0.3} />
        <GlowSpot cx={WHEEL.cx} cy={WHEEL.cy} r={WHEEL.r + 12} glow={glow} />
        <BulbRow points={WHEEL_BULBS} lit glow={glow} r={1.1} />
        {Array.from({ length: SPOKES }, (_, k) => {
          const [x, y] = rimAt(k, WHEEL.r * 0.55);
          return <circle key={k} cx={x} cy={y} r="1.1" fill={GLOW_SOFT} />;
        })}
        <circle cx={WHEEL.cx} cy={WHEEL.cy} r="3" fill={GLOW} />
        <GlowSpot cx={CAROUSEL.cx} cy={CAROUSEL.eave} r={44} glow={glow} />
        <BulbRow points={CAR_BULBS} lit glow={glow} r={1.2} />
        <rect
          x={CAROUSEL.cx - 26}
          y={CAROUSEL.eave + 4}
          width="52"
          height="18"
          fill={GLOW_SOFT}
          opacity="0.45"
        />
        <path d={`M${CAROUSEL.cx} ${CAROUSEL.peak - 10}v-8`} stroke={SEA_DEEP} strokeWidth="0.6" />
        <path d={`M${CAROUSEL.cx} ${CAROUSEL.peak - 18}l8 2-8 2.4z`} fill={BEACH_CORAL} />
        <Seagull x={180} y={62} s={1.1} flap={0.5} />
        <Seagull x={284} y={84} s={0.9} flap={0.9} />
      </g>
    </BeachBuildingSvg>
  );
}

/* =============================================================================================
 * Building 35: Boardwalk Grandstand
 * ===========================================================================================*/

const STAND = { x: 24, w: 272 };
const FASCIA = { y: 100, h: 13 };
const COLS = [34, 98, 160, 222, 286] as const;
const TIERS = 7;
const TIER_TOP = 128;
const TIER_H = 9;
const BOX = { x: 142, y: 115, w: 36, h: 14 };
const UNDER = { y: 196 };
const BIRCH = { x: 52, y: 204, w: 30, h: 16 };
const STAND_WASH = { x: 236, y: 204, w: 14, h: 12 };
const PENNANTS = [44, 80, 116, 204, 240, 276] as const;

function StandBody({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path
        d={`M${STAND.x + 6} ${FASCIA.y}L${STAND.x + 20} 86H${STAND.x + STAND.w - 20}L${STAND.x + STAND.w - 6} ${FASCIA.y}Z`}
        fill={p.seaDark}
      />
      <path d={`M${STAND.x + 20} 86H${STAND.x + STAND.w - 20}`} stroke={p.sea} strokeWidth="1" />
      <rect
        x={STAND.x + 6}
        y={FASCIA.y + FASCIA.h}
        width={STAND.w - 12}
        height={UNDER.y - FASCIA.y - FASCIA.h}
        fill={p.deep}
        opacity="0.55"
      />
      {Array.from({ length: TIERS }, (_, i) => {
        const y = TIER_TOP + i * TIER_H;
        const inset = (TIERS - 1 - i) * 3;
        return (
          <g key={i}>
            <rect
              x={STAND.x + 8 + inset}
              y={y}
              width={STAND.w - 16 - inset * 2}
              height={TIER_H}
              fill={p.wall}
            />
            <rect
              x={STAND.x + 8 + inset}
              y={y}
              width={STAND.w - 16 - inset * 2}
              height="3"
              fill={worn && i % 3 === 1 ? "#8a8276" : p.sea}
            />
            <path
              d={`M${STAND.x + 8 + inset} ${y + TIER_H}h${STAND.w - 16 - inset * 2}`}
              stroke={p.deep}
              strokeWidth="0.6"
            />
          </g>
        );
      })}
      {[100, 220].map((ax) => (
        <rect
          key={ax}
          x={ax - 5}
          y={TIER_TOP}
          width="10"
          height={UNDER.y - TIER_TOP}
          fill={p.shade}
        />
      ))}
      {[100, 220].map((ax) => (
        <path
          key={`s${ax}`}
          d={Array.from({ length: 14 }, (_, i) => `M${ax - 5} ${TIER_TOP + 4.5 * i}h10`).join("")}
          stroke={p.deep}
          strokeWidth="0.5"
        />
      ))}
      <rect x={BOX.x - 2} y={BOX.y - 2} width={BOX.w + 4} height={BOX.h + 4} fill={p.coral} />
      <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill={p.glass} />
      <path
        d={`M${BOX.x + 12} ${BOX.y}v${BOX.h}M${BOX.x + 24} ${BOX.y}v${BOX.h}`}
        stroke={p.frame}
        strokeWidth="0.7"
      />
      {COLS.map((x) => (
        <rect
          key={x}
          x={x - 2}
          y={FASCIA.y + FASCIA.h}
          width="4"
          height={GROUND - FASCIA.y - FASCIA.h}
          fill={p.wall}
        />
      ))}
      <rect x={STAND.x} y={FASCIA.y} width={STAND.w} height={FASCIA.h} fill={p.wall} />
      <rect x={STAND.x} y={FASCIA.y} width={STAND.w} height="2.4" fill={p.coral} />
      <rect x={STAND.x} y={FASCIA.y + FASCIA.h - 2.4} width={STAND.w} height="2.4" fill={p.coral} />
      <path
        d={`M${STAND.x + 8} ${UNDER.y - 4}H${STAND.x + STAND.w - 8}M${STAND.x + 8} ${UNDER.y}H${STAND.x + STAND.w - 8}`}
        stroke={p.frame}
        strokeWidth="0.9"
      />
      <path
        d={Array.from({ length: 27 }, (_, i) => `M${STAND.x + 12 + i * 10} ${UNDER.y - 4}v4`).join(
          "",
        )}
        stroke={p.frame}
        strokeWidth="0.6"
      />
      <rect
        x={STAND.x + 6}
        y={UNDER.y}
        width={STAND.w - 12}
        height={GROUND - UNDER.y}
        fill={p.coral}
      />
      <path
        d={`M${STAND.x + 6} ${UNDER.y + 2}h${STAND.w - 12}`}
        stroke={p.coralDark}
        strokeWidth="1"
      />
      <rect
        x={BIRCH.x - 2}
        y={BIRCH.y - 2}
        width={BIRCH.w + 4}
        height={BIRCH.h + 4}
        fill={p.wall}
      />
      <rect x={BIRCH.x} y={BIRCH.y} width={BIRCH.w} height={BIRCH.h} fill={p.glass} />
      <rect
        x={STAND_WASH.x - 1.6}
        y={STAND_WASH.y - 1.6}
        width={STAND_WASH.w + 3.2}
        height={STAND_WASH.h + 3.2}
        fill={p.wall}
      />
      <rect
        x={STAND_WASH.x}
        y={STAND_WASH.y}
        width={STAND_WASH.w}
        height={STAND_WASH.h}
        fill={p.glass}
      />
      {[110, 186].map((dx) => (
        <g key={dx}>
          <rect x={dx} y="206" width="24" height={GROUND - 206} fill={p.seaDark} />
          <path d={`M${dx + 12} 206V${GROUND}`} stroke={p.seaDeep} strokeWidth="0.8" />
        </g>
      ))}
      {worn && (
        <g>
          <path
            d="M70 128h12v9H70zM180 146h14v9h-14zM240 164h10v9h-10z"
            fill="#4f4338"
            opacity="0.75"
          />
          <PeeledStucco x={268} y={208} s={0.8} wall={p.coralDark} />
          <PeeledStucco x={40} y={214} s={0.7} wall={p.coralDark} />
          <Grime streaks="M60 114v80M150 114v20M264 114v80" />
          <CrackedPane x={BOX.x + 24} y={BOX.y} w={12} h={BOX.h} />
        </g>
      )}
    </g>
  );
}

/** A colorful crowd of spectators, heads and shoulders along each tier. */
function Crowd() {
  const colors = [BEACH_CORAL, SEA, SUNSET, "#f6efe2", SEA_DEEP, SUNSET_DARK];
  return (
    <g>
      {Array.from({ length: TIERS - 1 }, (_, i) => {
        const y = TIER_TOP + i * TIER_H + 1;
        const inset = (TIERS - 1 - i) * 3;
        const n = 22;
        return Array.from({ length: n }, (_, k) => {
          const x = STAND.x + 16 + inset + k * ((STAND.w - 32 - inset * 2) / (n - 1));
          if (Math.abs(x - 100) < 7 || Math.abs(x - 220) < 7 || (k + i) % 5 === 0) return null;
          return (
            <g key={`${i}-${k}`}>
              <path
                d={`M${r2(x - 2.4)} ${y + 1}q2.4 -3 4.8 0z`}
                fill={colors[(k * 3 + i) % colors.length]}
              />
              <circle cx={r2(x)} cy={y - 2.4} r="1.5" fill={(k + i) % 3 ? "#e7b68f" : "#c98f68"} />
            </g>
          );
        });
      })}
    </g>
  );
}

/**
 * Building 35: the Boardwalk Grandstand facing the water, a roofed bank of turquoise-painted
 * bleachers under a cantilevered roof with a GRANDSTAND fascia, the announcer's box at the top
 * and coral under-stand rooms along the boardwalk, with pennants on the roofline. Run-down, seat
 * planks are missing, paint peels, the doors are boarded and the pennants hang in rags; restored,
 * the GRANDSTAND sign glows, pennants fly and the stands are full.
 */
export function BoardwalkGrandstand({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <BeachBuildingSvg name="Boardwalk Grandstand" ids={ids} svg={svg}>
      <StandBody p={STUCCO_WORN} worn />
      <g {...until(1)}>
        <DeadNeon
          x={160}
          y={FASCIA.y + 10.2}
          text="GRANDSTAND"
          size={9.4}
          spacing={2.4}
          ghosts={[5]}
          font={SERIF}
        />
        {PENNANTS.map((x) => (
          <g key={x}>
            <path d={`M${x} 86v-14`} stroke={DIM} strokeWidth="0.8" />
            <PennantFlag x={x} y={72} w={12} h={6} color={BEACH_CORAL} worn />
          </g>
        ))}
        <Boards x={BIRCH.x} y={BIRCH.y} w={BIRCH.w} h={BIRCH.h} />
        <path
          d="M110 210l24 16M186 210l24 16M110 226l24 -14M186 226l24 -14"
          stroke={PLANK}
          strokeWidth="3"
        />
      </g>

      <g {...overlay(1)}>
        <StandBody p={STUCCO} />
        <NeonWord
          x={160}
          y={FASCIA.y + 10.2}
          text="GRANDSTAND"
          size={9.4}
          spacing={2.4}
          lit={false}
          font={SERIF}
        />
        {PENNANTS.map((x) => (
          <path key={x} d={`M${x} 86v-14`} stroke={SEA_DEEP} strokeWidth="0.8" />
        ))}
        <LitPane x={BOX.x} y={BOX.y} w={BOX.w} h={BOX.h} glow={glow} />
        <path
          d={`M${BOX.x + 12} ${BOX.y}v${BOX.h}M${BOX.x + 24} ${BOX.y}v${BOX.h}`}
          stroke={STUCCO.frame}
          strokeWidth="0.7"
        />
      </g>
      <g {...overlay(2)}>
        <LitPane x={BIRCH.x} y={BIRCH.y} w={BIRCH.w} h={BIRCH.h} glow={glow} />
        <path
          d={`M${BIRCH.x + BIRCH.w / 2} ${BIRCH.y}v${BIRCH.h}`}
          stroke={STUCCO.frame}
          strokeWidth="0.7"
        />
        {[110, 186].map((dx) => (
          <LitPane key={dx} x={dx + 2} y={208} w={20} h={6} glow={glow} />
        ))}
      </g>
      <g {...overlay(3)}>
        <LitPane
          x={STAND_WASH.x}
          y={STAND_WASH.y}
          w={STAND_WASH.w}
          h={STAND_WASH.h}
          glow={glow}
          fill="#eef3ef"
        />
        <WaterPipe
          d={`M260 ${GROUND}v-${GROUND - STAND_WASH.y - 6}h-${260 - STAND_WASH.x - STAND_WASH.w - 1.6}`}
          valve={[260, 224]}
        />
      </g>
      <g {...overlay(4)}>
        <rect x="270" y="228" width="8" height="4" fill="#9a9a92" />
        <rect x="272" y="216" width="4" height="12" fill="#b9b8b0" />
        <rect
          x="268"
          y="213"
          width="12"
          height="4"
          rx="1.4"
          fill={CHROME}
          stroke="#8a8a86"
          strokeWidth="0.4"
        />
        <path d="M274 213q2 -4 4 -1" stroke="#9fd0e6" strokeWidth="0.8" fill="none" />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={COLS[1]} y={FASCIA.y + FASCIA.h + 6} dir={-1} s={0.5} />
        <SpeakerHorn x={COLS[3]} y={FASCIA.y + FASCIA.h + 6} s={0.5} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={COLS[1] - 8} y={FASCIA.y + FASCIA.h + 6} dir={-1} s={0.4} />
        <SoundWaves x={COLS[3] + 8} y={FASCIA.y + FASCIA.h + 6} s={0.4} />
      </g>
      <g {...overlay(6)}>
        <path d={`M${BOX.x + 18} ${BOX.y + BOX.h}v-6`} stroke="#8e8e8a" strokeWidth="0.8" />
        <rect
          x={BOX.x + 16.4}
          y={BOX.y + 3}
          width="3.2"
          height="5"
          rx="1.4"
          fill="#d9d8d2"
          stroke="#6b6b66"
          strokeWidth="0.4"
        />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={BIRCH.x + BIRCH.w / 2} y={BIRCH.y + 1.6} r={2} />
        <path
          d={`M${COLS[2] + 2} ${GROUND}V210`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={COLS[2] + 6} y={214} />
      </g>

      <g {...ids.clutter()}>
        <DuneGrass x={14} y={236} s={1} dry />
        <DuneGrass x={306} y={236} s={1} dry flip />
        <BeachLitter x={150} y={248} s={0.9} />
        <PerchedGull x={STAND.x + 40} y={86} s={1} />
      </g>
      <g {...overlay(8)}>
        <path d={`M${COLS[0]} 200v4`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={COLS[0] + 8} y={204} s={0.3} />
        <Crowd />
        <GlowSpot cx={160} cy={FASCIA.y + 6} r={46} glow={glow} />
        <NeonWord
          x={160}
          y={FASCIA.y + 10.2}
          text="GRANDSTAND"
          size={9.4}
          spacing={2.4}
          lit
          neon={neon}
          tube={NEON_CORAL.tube}
          core={NEON_CORAL.core}
          font={SERIF}
        />
        {PENNANTS.map((x, i) => (
          <PennantFlag key={x} x={x} y={72} w={12} h={6} color={BEACH_FESTIVE[i % 3]} />
        ))}
        <BoardwalkLamp x={16} y={248} s={0.86} lit glow={glow} />
        <BoardwalkLamp x={304} y={248} s={0.86} lit glow={glow} />
        <Seagull x={80} y={54} s={1.1} flap={0.4} />
        <Seagull x={250} y={46} s={0.9} flap={0.9} />
        <path
          d={`M${STAND.x + 6} ${GROUND + 1}h${STAND.w - 12}`}
          stroke={GLOW}
          strokeWidth="2"
          opacity="0.25"
        />
      </g>
    </BeachBuildingSvg>
  );
}

/** Temporary minis for buildings 32–35, keyed by building id, until the full art lands. */
export const STARLIGHT_BEACH_MINIS = {
  "roller-rink": RollerRink,
  "starlight-beach-arcade": StarlightBeachArcade,
  "ferris-wheel-carousel": FerrisWheelCarousel,
  "boardwalk-grandstand": BoardwalkGrandstand,
} as const;
