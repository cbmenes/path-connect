import { type ComponentType, type ReactNode, type SVGProps } from "react";
import { BeachUmbrella, Bunting, Piling, Ripples, Sailboat, Sparkles } from "./bluebird-lake-kit";
import { PalmTree, PeriodSedan } from "./harmony-kit";
import { WorkTruck } from "./kit";
import { RestoredAmbient } from "./ambient";
import { buildingJobs } from "./maple-falls";
import { GLOW, GLOW_DEEP, GLOW_SOFT, GOLD, GRAY, mix, useMapSvgId } from "./palette";
import { StringLights } from "./riverton-kit";
import { CarFront, CarRear, FinnedSedan } from "./sagebrush-flats-kit";
import {
  BEACH_CORAL,
  BEACH_CORAL_DARK,
  BEACH_SAND,
  BEACH_SAND_DARK,
  BLUFF,
  BLUFF_DARK,
  BOARDWALK,
  BOARDWALK_DARK,
  BOARDWALK_LIGHT,
  COAST_SKY,
  COAST_SKY_LIGHT,
  DUNE_GRASS,
  DUNE_GRASS_DARK,
  OCEAN,
  OCEAN_DEEP,
  OCEAN_SHALLOW,
  OVERCAST_SEA,
  OVERCAST_SEA_DARK,
  OVERCAST_SEA_SHALLOW,
  SEA,
  SEA_DARK,
  SEA_DEEP,
  SEA_FOAM,
  SEA_LIGHT,
  SEASIDE_STUCCO,
  SEASIDE_STUCCO_SHADE,
  STARLIGHT_BEACH,
  STARLIGHT_BEACH_BUILDINGS,
  STARLIGHT_BEACH_LEVELS,
  SUNSET,
  SUNSET_LIGHT,
} from "./starlight-beach";
import {
  BEACH_FESTIVE,
  BeachCottage,
  BeachLitter,
  BoardwalkBench,
  BoardwalkLamp,
  DuneGrass,
  LifeguardStand,
  Lighthouse,
  SANS,
  SERIF,
  Seagull,
  SnackBooth,
  StarlightPill,
  SurfPavilion,
  Woodie,
} from "./starlight-beach-kit";
import { BoardwalkGrandstand } from "./BoardwalkGrandstand";
import { FerrisWheelCarousel } from "./FerrisWheelCarousel";
import { RollerRink } from "./RollerRink";
import { StarlightBeachArcade } from "./StarlightBeachArcade";
import { StarlightBeachBallroom } from "./StarlightBeachBallroom";
import { StarlightBeachWelcomeSign } from "./StarlightBeachWelcomeSign";

type BuildingArt = ComponentType<
  { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">
>;

const MAP_W = 390;
const MAP_H = 1180;
const HORIZON = 150;
const NEAR = 236;
/** Ocean Avenue's center line; the boardwalk runs along its seaward curb. */
const ROAD_X = 176;
/** The boardwalk, as (inland edge, seaward edge), below `NEAR`. */
const WALK_L = 190;
const WALK_R = 222;
/** The pier deck across the beach and out over the sea, as (top, bottom). */
const PIER = [546, 566] as const;
/** The two side streets running inland off Ocean Avenue, as (top, bottom) of the pavement. */
const STREET_A = [410, 428] as const;
const STREET_B = [942, 960] as const;

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const FOG = "#d9d6cf";
const DULL_SAND = "#d3c6ab";
const DULL_SAND_DARK = "#bcae92";
const DRY_SCRUB = "#b5a982";
const ASPHALT = "#6f6d6a";
const ASPHALT_DARK = "#4f4d4b";
const FADED_ASPHALT = "#9a948a";
const WALK = "#ece2cf";
const WALK_WORN = "#c9bca4";
const GRAY_WOOD = "#a59d8e";
const GRAY_WOOD_DARK = "#857d70";
const HOLE = "#5b4535";
const LANE = "#f3e3a8";

/** Half of Ocean Avenue's width at `y`: 24 wide at the bottom, pinching toward the point. */
const roadHalf = (y: number) =>
  y >= NEAR
    ? r2(10 + (2 * (y - NEAR)) / (MAP_H - NEAR))
    : r2(2 + (8 * (y - HORIZON)) / (NEAR - HORIZON));
const roadL = (y: number) => r2(ROAD_X - roadHalf(y));
const roadR = (y: number) => r2(ROAD_X + roadHalf(y));
const roadPath = (pad: number) =>
  `M${roadL(MAP_H) - pad} ${MAP_H}L${roadL(NEAR) - pad} ${NEAR}L${ROAD_X - 2 - pad * 0.3} ${HORIZON + 2}H${ROAD_X + 2 + pad * 0.3}L${roadR(NEAR) + pad} ${NEAR}L${roadR(MAP_H) + pad} ${MAP_H}Z`;

/** The boardwalk's edges at `y`: full width from `NEAR` down, tapering off toward the point. */
const walkL = (y: number) =>
  y >= NEAR
    ? WALK_L
    : r2(roadR(y) + 0.5 + (WALK_L - roadR(NEAR) - 0.5) * ((y - 190) / (NEAR - 190)));
const walkR = (y: number) =>
  y >= NEAR ? WALK_R : r2(walkL(y) + 6 + ((WALK_R - WALK_L - 6) * (y - 190)) / (NEAR - 190));
const WALK_TOP = 190;

/** The shoreline at `y`, the wet sand's seaward edge: a gentle wave line that cups the pier. */
const shoreX = (y: number) => {
  const cove = 20 * Math.exp(-(((y - 556) / 70) ** 2));
  const point = y < 260 ? 30 * ((260 - y) / 110) : 0;
  return r2(268 + 7 * Math.sin(y / 46) + 4 * Math.sin(y / 17 + 1) - cove + point);
};
const shorePath = (offset: number, y0 = HORIZON + 6) => {
  const pts: string[] = [];
  for (let y = y0; y <= MAP_H; y += 10) pts.push(`${r2(shoreX(y) + offset)} ${y}`);
  return pts;
};

/** Slot `i` holds Starlight Beach building `i`, from the ballroom up to the grandstand. */
const SLOTS: {
  art: BuildingArt;
  cx: number;
  width: number;
  groundY: number;
  side: -1 | 1;
}[] = [
  { art: StarlightBeachBallroom, cx: 84, width: 164, groundY: 1110, side: -1 },
  { art: RollerRink, cx: 84, width: 160, groundY: 896, side: -1 },
  { art: StarlightBeachArcade, cx: 84, width: 160, groundY: 712, side: -1 },
  { art: FerrisWheelCarousel, cx: 312, width: 148, groundY: 560, side: 1 },
  { art: BoardwalkGrandstand, cx: 86, width: 156, groundY: 352, side: -1 },
];

/** Boardwalk lamps along the seaward rail, as (y); one in three leans or is dark at 0/40. */
const LAMPS = [262, 340, 432, 520, 616, 702, 790, 876, 968, 1056, 1140] as const;
const LEANS: Record<number, number> = { 340: -12, 702: 10, 968: -8 };

/** Planks missing from the boardwalk at 0/40, as (y, from x, plank count). */
const MISSING_PLANKS: [y: number, x: number, n: number][] = [
  [296, 196, 2],
  [468, 204, 3],
  [648, 192, 2],
  [834, 208, 2],
  [1012, 196, 3],
  [1162, 200, 2],
];
/** Cracks across Ocean Avenue at 0/40, as (y), and across the side streets, as (x). */
const ROAD_CRACKS = [270, 318, 460, 506, 640, 776, 830, 990, 1050, 1150] as const;
const STREET_CRACKS = [22, 64, 118, 150] as const;

/** Driftwood, kelp and trash washed up at 0/40, as (x, y). */
const WRACK: [number, number][] = [
  [244, 330],
  [258, 474],
  [236, 668],
  [250, 916],
  [262, 1036],
  [238, 1110],
];

/** The wave lines on the sea, as (x, y, width); they thin out toward the horizon. */
const WAVES: [number, number, number][] = [
  [296, 176, 18],
  [340, 168, 16],
  [318, 214, 22],
  [366, 236, 14],
  [300, 290, 24],
  [350, 330, 22],
  [304, 384, 26],
  [354, 440, 24],
  [300, 494, 24],
  [276, 612, 22],
  [334, 650, 28],
  [296, 726, 26],
  [352, 780, 26],
  [300, 842, 28],
  [348, 904, 26],
  [304, 972, 28],
  [350, 1032, 26],
  [306, 1094, 28],
  [348, 1150, 26],
];

/** The rocky point the lighthouse stands on, at the top of the board. */
function Point({ progress }: { progress: number }) {
  const rock = mix("#9d968a", BLUFF, progress);
  const rockDark = mix("#7e776c", BLUFF_DARK, progress);
  const grass = mix(DRY_SCRUB, DUNE_GRASS, progress);
  return (
    <g>
      <path
        d="M286 236Q300 206 326 196Q350 186 376 190Q390 192 392 196V246Q372 252 346 246Q316 240 286 236Z"
        fill={rock}
      />
      <path
        d="M292 232Q312 214 334 210M340 232q14-8 30-6M356 206q10 6 22 4"
        stroke={rockDark}
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M310 206Q334 190 362 190Q380 190 392 194V204Q366 200 340 206Q324 210 310 206Z"
        fill={grass}
      />
      {[
        [298, 244, 6],
        [318, 248, 8],
        [352, 252, 9],
        [378, 250, 7],
      ].map(([x, y, rx]) => (
        <ellipse key={x} cx={x} cy={y} rx={rx} ry={r2(rx! * 0.5)} fill={rockDark} />
      ))}
      <path
        d="M290 252q10-3 20 0M312 256q10-3 22 0M344 260q14-3 26 0M372 258q8-2 18 0"
        stroke={SEA_FOAM}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity={r2(0.4 + 0.5 * progress)}
      />
    </g>
  );
}

/** Soft green coastal hills inland along the horizon, with the town's far rooftops. */
function Hills({ progress, decay }: { progress: number; decay: number }) {
  const far = mix("#c4c2bb", "#a9c2c4", progress);
  const mid = mix("#bdb59f", mix(DUNE_GRASS, "#b9c09c", 0.5), progress);
  const near = mix("#b2a98f", mix(DUNE_GRASS, BEACH_SAND_DARK, 0.4), progress);
  return (
    <g>
      <path d="M0 118Q28 100 60 108T120 100Q150 92 178 106T232 112Q256 122 280 151H0Z" fill={far} />
      <path d="M0 136Q40 120 82 130T158 126Q196 118 230 134Q246 140 256 150V160H0Z" fill={mid} />
      <path d="M0 156Q48 142 96 150T190 150Q214 148 236 160V170H0Z" fill={near} />
      {[
        [26, 140],
        [64, 134],
        [110, 138],
        [150, 132],
        [196, 140],
        [44, 154],
        [128, 152],
      ].map(([x, y]) => (
        <g
          key={`${x}-${y}`}
          fill={mix("#a59e86", DUNE_GRASS_DARK, progress)}
          opacity={r2(0.45 + 0.35 * progress)}
        >
          <ellipse cx={x} cy={y} rx="3" ry="1.6" />
          <ellipse cx={x! + 5} cy={y! + 1.4} rx="2.2" ry="1.2" />
        </g>
      ))}
      {decay > 0 && <path d="M0 90H390V172H0Z" fill={FOG} opacity={r2(0.4 * decay)} />}
    </g>
  );
}

/** A paved pull-in off Ocean Avenue in front of a building, `y0` to `y1`, with angled stalls. */
function PullIn({ x, y0, y1, worn }: { x: number; y0: number; y1: number; worn: boolean }) {
  const e0 = roadL(y0);
  const e1 = roadL(y1);
  const d = `M${e0} ${y0}H${x + 4}q-4 0 -4 4V${y1 - 4}q0 4 4 4H${e1}Z`;
  return (
    <g>
      <path d={d} fill={worn ? FADED_ASPHALT : "#8c8984"} />
      <path d={d} stroke={worn ? DULL_SAND_DARK : WALK} strokeWidth="1.2" fill="none" />
      {[0.2, 0.4, 0.6, 0.8].map((f, k) => {
        const sx = r2(x + (e0 - x) * f);
        return (
          <path
            key={f}
            d={`M${sx} ${y0 + 3}l6 ${y1 - y0 - 6}`}
            stroke="#f6efe2"
            strokeWidth="0.8"
            opacity={worn ? (k % 2 ? 0.15 : 0.35) : 0.85}
          />
        );
      })}
      {worn && (
        <g>
          <path
            d={`M${r2((x + e0) / 2)} ${y0 + 5}l3 3-1 3 3 3M${r2(x + (e0 - x) * 0.2)} ${y1 - 6}l3-2 2 2`}
            stroke={HOLE}
            strokeWidth="0.7"
            fill="none"
            opacity="0.7"
          />
          <ellipse
            cx={r2(x + (e0 - x) * 0.7)}
            cy={y0 + 12}
            rx="3.6"
            ry="1.6"
            fill={ASPHALT_DARK}
            opacity="0.6"
          />
          <path
            d={`M${r2(x + 6)} ${y1 - 2}q6 -4 14 -1q-4 3 -12 3z`}
            fill={DULL_SAND}
            opacity="0.9"
          />
        </g>
      )}
    </g>
  );
}

export interface StarlightBeachMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Starlight Beach levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 7, Starlight Beach, as a 1950s illustrated board of a California boardwalk town: the
 * turquoise Pacific rolls in along the right side onto a sandy beach, with a long plank boardwalk
 * running up the shore beside Ocean Avenue to the lighthouse on the point. The pier reaches out
 * over the sea at the middle of the board with the Ferris wheel and carousel at its end, and the
 * ballroom, roller rink, arcade and grandstand face the boardwalk on the inland side, with pull-in
 * parking off the avenue and beach cottages, taffy and snack booths and surf pavilions in
 * between. At 0/40 the sea is gray under the fog, the boardwalk is missing planks, the lamps are
 * dark and the beach is strewn with wrack. The crew's truck parks at the building being worked
 * on. Sized for a 390 px phone.
 */
export function StarlightBeachMap({ completedLevels, ...svg }: StarlightBeachMapProps) {
  const levels = Math.max(0, Math.min(STARLIGHT_BEACH_LEVELS, Math.floor(completedLevels)));
  const id = useMapSvgId("starlight-beach", levels);
  const progress = levels / STARLIGHT_BEACH_LEVELS;
  const current = Math.min(SLOTS.length - 1, Math.floor(levels / 8));
  const decay = 1 - progress;
  /** Neglect that is fully cleaned up once the town reaches `done` (0–1) of its progress. */
  const wearUntil = (done: number) => r2(clamp01(1 - progress / done));
  const sand = mix(DULL_SAND, BEACH_SAND, r2(progress));
  const sandDark = mix(DULL_SAND_DARK, BEACH_SAND_DARK, r2(progress));
  const sea = mix(OVERCAST_SEA, OCEAN, r2(progress));
  const seaDark = mix(OVERCAST_SEA_DARK, OCEAN_DEEP, r2(progress));
  const asphalt = mix(FADED_ASPHALT, ASPHALT, r2(progress));
  const walk = mix(WALK_WORN, WALK, r2(progress));
  const plank = mix(GRAY_WOOD, BOARDWALK, r2(progress));
  const plankDark = mix(GRAY_WOOD_DARK, BOARDWALK_DARK, r2(progress));
  const roadWorn = progress < 0.4;
  const walkWorn = progress < 0.35;
  const glow = `${id}-glow`;

  const items: { y: number; node: ReactNode }[] = [];
  const add = (y: number, node: ReactNode) => items.push({ y, node });

  SLOTS.forEach((slot, i) => {
    const building = STARLIGHT_BEACH_BUILDINGS[i]!;
    const h = slot.width * 0.875;
    const top = slot.groundY - h * 0.9;
    const Art = slot.art;
    const jobs = buildingJobs(i, levels);
    const left = slot.cx - slot.width / 2;
    add(
      slot.groundY,
      <g key={building.id} data-building={building.id} data-jobs={jobs}>
        <ellipse
          cx={slot.cx}
          cy={slot.groundY - 2}
          rx={slot.width * 0.47}
          ry="6"
          fill={slot.side > 0 ? "rgb(20 60 62 / 0.2)" : "rgb(80 56 36 / 0.2)"}
        />
        <Art completedJobs={jobs} x={left} y={top} width={slot.width} height={h} />
        <RestoredAmbient
          buildingId={building.id}
          jobs={jobs}
          cx={slot.cx}
          top={top}
          width={slot.width}
          height={h}
        />
      </g>,
    );
    add(
      MAP_H + 10,
      <StarlightPill
        key={`${building.id}-label`}
        x={slot.cx}
        y={slot.groundY + 6}
        label={`${building.shortName} · ${jobs}/8`}
        done={jobs === 8}
      />,
    );
    if (jobs < 8 && slot.side < 0) {
      add(
        slot.groundY + 1,
        <g key={`${building.id}-weeds`} opacity={r2(1 - jobs / 8)}>
          <DuneGrass x={r2(slot.cx - slot.width * 0.46)} y={slot.groundY + 1} s={0.7} dry />
          <DuneGrass x={r2(slot.cx + slot.width * 0.44)} y={slot.groundY + 1} s={0.6} dry flip />
          <BeachLitter x={r2(slot.cx + slot.width * 0.3)} y={slot.groundY + 3} s={0.5} />
        </g>,
      );
    }
    if (jobs === 8 && i !== current) {
      const y = slot.groundY + 31;
      if (slot.side < 0) {
        add(
          y,
          <Woodie
            key={`parked-${i}`}
            x={r2(roadL(y) - 30)}
            y={y}
            scale={0.32}
            body={["#d9cfb4", BEACH_CORAL, SEA_LIGHT, "#f1e3c2", SUNSET_LIGHT][i]}
            bodyDark={["#b3a88c", BEACH_CORAL_DARK, SEA, "#cdbd99", SUNSET][i]}
            board={[SEA, "#f6efe2", BEACH_CORAL, SUNSET, SEA][i]}
          />,
        );
      } else {
        add(
          PIER[0] + 6,
          <g key={`parked-${i}`}>
            <BoardwalkBench x={232} y={PIER[0] + 8} s={0.5} />
          </g>,
        );
      }
    }
  });

  LAMPS.forEach((y, i) => {
    const lit = i < Math.round(progress * LAMPS.length);
    const broken = !lit && LEANS[y] !== undefined && progress < 0.5;
    add(
      y,
      <g
        key={`lamp-${y}`}
        transform={broken ? `rotate(${LEANS[y]} ${WALK_R - 2} ${y})` : undefined}
      >
        <BoardwalkLamp
          x={WALK_R - 2}
          y={y}
          s={0.52}
          lit={lit}
          glow={glow}
          worn={!lit && progress < 0.5}
        />
      </g>,
    );
  });

  const lighthouseWear = wearUntil(0.7);
  add(
    230,
    <Lighthouse
      key="lighthouse"
      x={346}
      y={214}
      s={1.08}
      lit={progress >= 0.7}
      wear={lighthouseWear}
      glow={glow}
    />,
  );

  // The far end of town by the point, small and soft.
  add(
    192,
    <g key="far-row">
      <BeachCottage x={30} y={190} w={22} h={10} soft wear={wearUntil(0.9)} />
      <BeachCottage x={62} y={186} w={20} h={9} soft wear={wearUntil(0.9)} wall="#f3dccd" flip />
      <BeachCottage x={100} y={192} w={24} h={11} soft wear={wearUntil(0.9)} trim={BEACH_CORAL} />
      <BeachCottage x={140} y={188} w={20} h={9} soft wear={wearUntil(0.9)} wall="#e2efe9" flip />
    </g>,
  );
  add(
    214,
    <g key="far-palms">
      {[
        [14, 214],
        [82, 210],
        [122, 214],
        [160, 206],
      ].map(([x, y], k) => (
        <PalmTree
          key={x}
          x={x!}
          y={y!}
          s={0.36}
          height={1.16}
          soft
          wear={clamp01(wearUntil(0.6 + k * 0.1))}
        />
      ))}
    </g>,
  );
  add(
    246,
    <g key="north-row">
      <BeachCottage x={22} y={246} w={30} h={14} wear={wearUntil(0.85)} />
      <BeachCottage
        x={150}
        y={242}
        w={28}
        h={13}
        wear={wearUntil(0.85)}
        wall="#f1e0cc"
        trim={BEACH_CORAL}
        flip
      />
      <SurfPavilion x={250} y={262} w={30} wear={wearUntil(0.8)} soft />
    </g>,
  );

  // Between the grandstand and the arcade: a side street, cottages and the taffy booths.
  add(
    468,
    <g key="block-a">
      <BeachCottage x={26} y={468} w={38} h={18} wear={wearUntil(0.75)} />
      <BeachCottage
        x={74}
        y={472}
        w={34}
        h={16}
        wear={wearUntil(0.75)}
        wall="#e2efe9"
        trim={SEA_DARK}
        flip
      />
      <BeachCottage
        x={122}
        y={468}
        w={36}
        h={17}
        wear={wearUntil(0.75)}
        wall="#f3dccd"
        trim={BEACH_CORAL_DARK}
      />
    </g>,
  );
  add(
    536,
    <g key="booths-a">
      <SnackBooth x={30} y={536} w={34} label="TAFFY" wear={wearUntil(0.65)} />
      <SnackBooth
        x={76}
        y={538}
        w={30}
        label="HOT DOGS"
        a={SEA}
        board={BEACH_CORAL}
        wear={wearUntil(0.65)}
      />
      <SnackBooth
        x={124}
        y={536}
        w={34}
        label="POPCORN"
        a={SUNSET}
        board={SEA_DARK}
        wear={wearUntil(0.7)}
      />
    </g>,
  );
  [
    [r2(roadL(262) - 8), 262, 0.55],
    [r2(roadL(456) - 8), 456, 0.7],
    [12, 1172, 0.8],
  ].forEach(([x, y, done], k) =>
    add(
      y!,
      <PalmTree
        key={`curb-palm-${y}`}
        x={x!}
        y={y!}
        s={0.52}
        height={1.16}
        lean={r2(-2 - (k % 3) * 3 * wearUntil(done!))}
        wear={clamp01(wearUntil(done!))}
      />,
    ),
  );
  add(
    560,
    <g key="block-a-palms">
      <PalmTree x={8} y={560} s={0.5} height={1.16} wear={clamp01(wearUntil(0.6))} />
      <PalmTree x={156} y={562} s={0.48} height={1.16} wear={clamp01(wearUntil(0.7))} flip />
    </g>,
  );

  // On the beach, seaward of the boardwalk.
  add(
    388,
    <SurfPavilion
      key="pav-a"
      x={250}
      y={388}
      w={36}
      wear={wearUntil(0.6)}
      roof={BEACH_CORAL_DARK}
    />,
  );
  add(
    696,
    <SnackBooth
      key="booth-b"
      x={246}
      y={696}
      w={30}
      label="SNO-CONES"
      a={SEA}
      board={SUNSET}
      wear={wearUntil(0.55)}
    />,
  );
  add(862, <SurfPavilion key="pav-b" x={252} y={862} w={38} wear={wearUntil(0.65)} />);
  add(
    1004,
    <SnackBooth key="booth-c" x={246} y={1004} w={32} label="TAFFY" wear={wearUntil(0.5)} />,
  );
  [
    [304, 0.7],
    [758, 0.6],
    [1094, 0.5],
  ].forEach(([y, done]) =>
    add(
      y!,
      <LifeguardStand
        key={`guard-${y}`}
        x={r2(shoreX(y!) - 12)}
        y={y!}
        s={0.78}
        worn={progress < done!}
      />,
    ),
  );
  const umbrellas: [number, number, string, string][] = [
    [250, 326, BEACH_CORAL, "#fbf6ee"],
    [240, 470, SEA, "#fbf6ee"],
    [252, 628, SUNSET, "#fbf6ee"],
    [238, 790, BEACH_CORAL, SEA_FOAM],
    [244, 936, SEA, "#fbf6ee"],
    [250, 1066, SUNSET, BEACH_CORAL],
  ];
  umbrellas.forEach(([x, y, a, b], i) => {
    const out = progress >= 0.25 + (i % 3) * 0.2;
    add(
      y,
      <g key={`umbrella-${y}`}>
        <BeachUmbrella
          x={x}
          y={y}
          s={0.5}
          a={a}
          b={b}
          furled={!out}
          tilt={out ? (i % 2 ? 8 : -6) : 0}
        />
        {out && (
          <rect
            x={x + 3}
            y={y - 2}
            width="9"
            height="4"
            rx="0.6"
            fill={i % 2 ? BEACH_CORAL : SEA_LIGHT}
            transform={`rotate(${i % 2 ? 8 : -6} ${x + 7} ${y})`}
          />
        )}
      </g>,
    );
  });
  [
    [234, 1124, false],
    [236, 280, true],
    [240, 600, false],
    [234, 818, true],
  ].forEach(([x, y, flip], i) =>
    add(
      y as number,
      <DuneGrass
        key={`dune-${y}`}
        x={x as number}
        y={y as number}
        s={0.8}
        dry={progress < 0.5 + i * 0.1}
        flip={flip as boolean}
      />,
    ),
  );

  add(
    1166,
    <StarlightBeachWelcomeSign key="welcome" x={252} y={1170} scale={0.4} wear={wearUntil(0.9)} />,
  );

  if (decay > 0) {
    WRACK.forEach(([x, y], i) =>
      add(
        y,
        <g key={`wrack-${y}`} opacity={r2(decay)}>
          <path
            d={`M${x - 8} ${y}l16 -2.4`}
            stroke="#9b8b74"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d={`M${x - 4} ${y + 2}q4 -3 8 0t8 0`}
            stroke="#5f6b4a"
            strokeWidth="1.2"
            fill="none"
          />
          {i % 2 === 0 && <BeachLitter x={x + 10} y={y + 2} s={0.6} />}
        </g>,
      ),
    );
  }
  if (progress < 0.5) {
    add(
      1158,
      <PeriodSedan
        key="wreck"
        x={130}
        y={1158}
        scale={0.36}
        body="#9aa3a0"
        wear={r2(clamp01(1 - progress / 0.5))}
      />,
    );
  }
  if (progress >= 0.3) {
    add(
      820,
      <CarRear key="car-up" x={r2(ROAD_X + 5)} y={820} s={0.76} body={BEACH_CORAL} top="#f4f1ea" />,
    );
    add(300, <CarRear key="car-up-far" x={r2(ROAD_X + 3)} y={300} s={0.5} body={SEA_LIGHT} />);
    add(
      STREET_B[1] - 4,
      <FinnedSedan
        key="car-b"
        x={44}
        y={STREET_B[1] - 4}
        scale={0.34}
        body={SEA}
        bodyDark={SEA_DARK}
        flip
      />,
    );
  }
  if (progress >= 0.6) {
    add(
      612,
      <CarFront key="car-down" x={r2(ROAD_X - 5)} y={612} s={0.72} body={SUNSET} top="#f4f1ea" />,
    );
    add(
      1060,
      <CarFront
        key="car-down-near"
        x={r2(ROAD_X - 6)}
        y={1060}
        s={0.86}
        body={SEA_LIGHT}
        top="#f4f1ea"
      />,
    );
    add(
      STREET_A[1] - 3,
      <Woodie
        key="car-a"
        x={110}
        y={STREET_A[1] - 3}
        scale={0.3}
        body="#f1e3c2"
        bodyDark="#cdbd99"
      />,
    );
  }
  if (progress > 0) {
    [
      [300, 120, 0.9, 0.2],
      [244, 420, 0.8, 0.7],
      [352, 700, 1, 0.4],
      [282, 1000, 0.9, 0.9],
      [120, 640, 0.7, 0.5],
    ].forEach(([x, y, s, flap], i) => {
      if (i < Math.ceil(progress * 5)) {
        add(MAP_H, <Seagull key={`gull-${x}-${y}`} x={x!} y={y!} s={s!} flap={flap} />);
      }
    });
  }

  const truckSlot = SLOTS[current]!;
  const ty = truckSlot.side < 0 ? truckSlot.groundY + 30 : PIER[1] + 22;
  add(
    ty,
    <WorkTruck
      key="truck"
      x={truckSlot.side < 0 ? r2(roadL(ty) - 28) : r2(roadR(ty) + 4)}
      y={ty}
      scale={0.5}
      flip={truckSlot.side < 0}
      marker
    />,
  );
  items.sort((a, b) => a.y - b.y);

  const dashes = roadWorn ? "6 7 3 16 8 8 2 20" : "9 8";
  const sideStreet = ([y0, y1]: readonly [number, number]) => {
    const end = roadL(y1);
    return (
      <g key={`street-${y0}`}>
        <rect x="0" y={y0 - 5} width={end} height={y1 - y0 + 10} fill={walk} />
        <path
          d={`M0 ${y0 - 5}H${end}M0 ${y1 + 5}H${end}`}
          stroke={SEASIDE_STUCCO_SHADE}
          strokeWidth="0.8"
        />
        <rect x="0" y={y0} width={end + 2} height={y1 - y0} fill={asphalt} />
        <path
          d={`M0 ${(y0 + y1) / 2}H${end - 10}`}
          stroke={LANE}
          strokeWidth="1"
          strokeDasharray={roadWorn ? "5 9 2 14" : "7 6"}
          opacity={roadWorn ? 0.4 : 0.9}
        />
        {Array.from({ length: 4 }, (_, k) => (
          <rect
            key={k}
            x={end - 9}
            y={r2(y0 + 2 + k * 4)}
            width="7"
            height="2"
            fill="#f6efe2"
            opacity={roadWorn && k % 2 ? 0.25 : 0.95}
          />
        ))}
      </g>
    );
  };

  /** Cross planks over the boardwalk, every 4 px from the point down to the bottom of the board. */
  const planks: string[] = [];
  for (let y = WALK_TOP + 4; y < MAP_H; y += y < NEAR ? 3 : 4) {
    planks.push(`M${walkL(y)} ${y}H${walkR(y)}`);
  }
  const walkOutline = [
    `M${walkL(WALK_TOP)} ${WALK_TOP}`,
    ...Array.from({ length: 12 }, (_, k) => {
      const y = WALK_TOP + ((NEAR - WALK_TOP) * (k + 1)) / 12;
      return `L${walkL(y)} ${r2(y)}`;
    }),
    `L${WALK_L} ${MAP_H}H${WALK_R}`,
    ...Array.from({ length: 13 }, (_, k) => {
      const y = NEAR - ((NEAR - WALK_TOP) * k) / 12;
      return `L${walkR(y)} ${r2(y)}`;
    }),
    "Z",
  ].join("");
  const sandPath = `M${WALK_R - 2} ${MAP_H}V${NEAR}L${walkR(WALK_TOP)} ${WALK_TOP}L${shoreX(WALK_TOP - 30)} ${HORIZON + 6}L${shorePath(0).join("L")}V${MAP_H}Z`;
  const wetPath = `M${shorePath(-8).join("L")}L${shoreX(MAP_H)} ${MAP_H}L${shorePath(0).reverse().join("L")}Z`;
  const pierPlanks = Array.from(
    { length: Math.ceil((MAP_W - WALK_R) / 4) },
    (_, k) => `M${WALK_R + 2 + k * 4} ${PIER[0]}V${PIER[1]}`,
  ).join("");

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label={`${STARLIGHT_BEACH.name} town map, ${levels} of ${STARLIGHT_BEACH_LEVELS} levels done`}
      {...svg}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(FOG, "#7fbfd2", progress)} />
          <stop offset="0.55" stopColor={mix("#e2ded6", COAST_SKY, progress)} />
          <stop offset="0.85" stopColor={mix("#e6e1d8", COAST_SKY_LIGHT, progress)} />
          <stop offset="1" stopColor={mix("#e9e2d6", SUNSET_LIGHT, progress)} />
        </linearGradient>
        <linearGradient
          id={`${id}-sea`}
          gradientUnits="userSpaceOnUse"
          x1="230"
          x2={MAP_W}
          y1="0"
          y2="0"
        >
          <stop offset="0" stopColor={mix(OVERCAST_SEA_SHALLOW, OCEAN_SHALLOW, progress)} />
          <stop offset="0.3" stopColor={sea} />
          <stop offset="1" stopColor={seaDark} />
        </linearGradient>
        <linearGradient id={`${id}-land`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(sandDark, DUNE_GRASS, r2(0.25 * progress))} />
          <stop offset="0.2" stopColor={sand} />
          <stop offset="1" stopColor={mix(sand, SEASIDE_STUCCO, 0.3)} />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-sun`} cx="0.82" cy="0.12" r="0.9">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.55" />
          <stop offset="0.5" stopColor={SUNSET} stopOpacity="0.06" />
          <stop offset="1" stopColor={SUNSET} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-tint`} x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="saturate" values={(0.66 + 0.34 * progress).toFixed(3)} />
          <feComponentTransfer>
            <feFuncR type="linear" slope={(0.95 + 0.07 * progress).toFixed(3)} />
            <feFuncG type="linear" slope={(0.93 + 0.06 * progress).toFixed(3)} />
            <feFuncB type="linear" slope={(0.92 + 0.05 * progress).toFixed(3)} />
          </feComponentTransfer>
        </filter>
      </defs>
      <g filter={`url(#${id}-tint)`}>
        <rect width={MAP_W} height={MAP_H} fill={`url(#${id}-land)`} />
        <rect width={MAP_W} height={HORIZON + 2} fill={`url(#${id}-sky)`} />
        {progress > 0 && (
          <g opacity={r2(progress)}>
            <circle cx="338" cy="138" r="14" fill="#fde0b0" />
            <circle cx="338" cy="138" r="22" fill="#fde0b0" opacity="0.35" />
            <path
              d="M22 52h40M110 38h30M200 64h34M300 82h28"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        )}
        <rect x="0" y={HORIZON} width={MAP_W} height={MAP_H - HORIZON} fill={`url(#${id}-sea)`} />
        <path
          d={`M200 ${HORIZON}H${MAP_W}`}
          stroke={mix("#c9ccc6", SUNSET_LIGHT, progress)}
          strokeWidth="1.2"
          opacity="0.8"
        />
        {progress > 0 && (
          <path
            d={`M326 ${HORIZON + 3}h24M320 ${HORIZON + 7}h36M330 ${HORIZON + 11}h18`}
            stroke={SUNSET_LIGHT}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity={r2(0.7 * progress)}
          />
        )}
        <Hills progress={progress} decay={decay} />
        <path
          d={`M0 168Q60 160 120 166Q180 170 ${walkL(WALK_TOP)} ${WALK_TOP}H0Z`}
          fill={mix(DRY_SCRUB, DUNE_GRASS, r2(progress * 0.7))}
          opacity="0.55"
        />
        <path
          d={`M0 166H${shoreX(HORIZON + 16) - 20}L${shoreX(HORIZON + 16)} ${HORIZON + 16}L${walkR(WALK_TOP)} ${WALK_TOP}L${WALK_R} ${NEAR}V${MAP_H}H0Z`}
          fill={`url(#${id}-land)`}
        />
        <path d={sandPath} fill={sand} />
        <path d={wetPath} fill={mix(DULL_SAND_DARK, BEACH_SAND_DARK, r2(progress))} />
        <path
          d={`M${shorePath(0).join("L")}`}
          stroke={SEA_FOAM}
          strokeWidth="2.4"
          fill="none"
          opacity={r2(0.55 + 0.4 * progress)}
        />
        <path
          d={`M${shorePath(10).join("L")}`}
          stroke={SEA_FOAM}
          strokeWidth="1"
          strokeDasharray="12 8 20 10"
          fill="none"
          opacity={r2(0.35 + 0.4 * progress)}
        />
        <Ripples
          lines={WAVES}
          color={mix("#c8d0cc", SEA_FOAM, progress)}
          opacity={r2(0.5 + 0.35 * progress)}
          width={1}
        />
        {progress > 0.4 && (
          <Sparkles
            points={[
              [322, 196, 0.8],
              [368, 300, 1],
              [330, 470, 0.9],
              [372, 856, 1],
              [318, 1124, 0.9],
            ]}
            opacity={r2((progress - 0.4) * 1.6)}
          />
        )}
        <Sailboat x={364} y={392} s={0.5} a={BEACH_CORAL} b="#fbf6ee" worn={wearUntil(0.5)} />
        {progress >= 0.5 && (
          <Sailboat x={356} y={1010} s={0.6} a={SEA_DEEP} b={SUNSET_LIGHT} flip />
        )}
        {decay > 0 && (
          <g fill={FOG} opacity={r2(0.45 * decay)}>
            <ellipse cx="310" cy={HORIZON + 14} rx="110" ry="22" />
            <ellipse cx="350" cy={HORIZON + 44} rx="70" ry="16" opacity="0.7" />
          </g>
        )}
        <Point progress={progress} />

        {decay > 0 && (
          <g opacity={r2(decay)}>
            {[
              [30, 600, 26, 5],
              [124, 586, 20, 4],
              [40, 1160, 28, 5],
              [150, 444, 18, 4],
            ].map(([x, y, rx, ry]) => (
              <ellipse
                key={`bare-${x}-${y}`}
                cx={x}
                cy={y}
                rx={rx}
                ry={ry}
                fill={sandDark}
                opacity="0.7"
              />
            ))}
          </g>
        )}

        {sideStreet(STREET_A)}
        {sideStreet(STREET_B)}
        <path d={roadPath(5)} fill={walk} />
        <path d={roadPath(5)} stroke={SEASIDE_STUCCO_SHADE} strokeWidth="0.8" fill="none" />
        {SLOTS.filter((s) => s.side < 0).map((slot) => (
          <PullIn
            key={`pull-${slot.groundY}`}
            x={r2(roadL(slot.groundY + 24) - 62)}
            y0={slot.groundY + 13}
            y1={slot.groundY + 35}
            worn={roadWorn}
          />
        ))}
        <path d={roadPath(0)} fill={asphalt} />
        {[STREET_A, STREET_B].map(([y0, y1]) => (
          <rect
            key={`join-${y0}`}
            x={roadL(y1) - 4}
            y={y0}
            width={roadHalf(y1) * 2 + 4}
            height={y1 - y0}
            fill={asphalt}
          />
        ))}
        <path
          d={`M${ROAD_X} ${MAP_H}V${STREET_B[1] + 6}M${ROAD_X} ${STREET_B[0] - 6}V${STREET_A[1] + 6}M${ROAD_X} ${STREET_A[0] - 6}V${NEAR}`}
          stroke={LANE}
          strokeWidth="1.4"
          strokeDasharray={dashes}
          opacity={roadWorn ? 0.4 : 0.95}
        />
        <path
          d={`M${ROAD_X} ${NEAR}V${HORIZON + 24}`}
          stroke={LANE}
          strokeWidth="0.7"
          strokeDasharray="4 5"
          opacity={roadWorn ? 0.3 : 0.85}
        />

        <path d={`M${WALK_R} ${PIER[1]}H${MAP_W}`} stroke={seaDark} strokeWidth="5" opacity="0.3" />
        {Array.from({ length: 10 }, (_, k) => {
          const x = WALK_R + 6 + k * 18;
          return (
            <Piling
              key={`pile-${k}`}
              x={x}
              y={PIER[1] + 12}
              h={12}
              lean={walkWorn && k % 4 === 2 ? 6 : 0}
              worn={walkWorn}
            />
          );
        })}
        <rect
          x={WALK_R - 2}
          y={PIER[0]}
          width={MAP_W - WALK_R + 2}
          height={PIER[1] - PIER[0]}
          fill={plank}
        />
        <path d={pierPlanks} stroke={plankDark} strokeWidth="0.5" opacity="0.7" />
        <path d={`M${WALK_R - 2} ${PIER[1]}H${MAP_W}`} stroke={plankDark} strokeWidth="2" />
        <path
          d={`M${WALK_R} ${PIER[0] - 4}H${MAP_W}M${WALK_R} ${PIER[0] - 0.6}H${MAP_W}`}
          stroke={mix("#bdb3a2", "#f6efe2", progress)}
          strokeWidth="0.9"
          strokeDasharray={walkWorn ? "30 6 40 10 22 8" : undefined}
        />
        {walkWorn && (
          <path
            d={`M${WALK_R + 34} ${PIER[0] + 6}h8v5h-8zM${WALK_R + 54} ${PIER[0] + 12}h4v6h-4z`}
            fill={HOLE}
            opacity={r2(0.6 + 0.4 * decay)}
          />
        )}

        <path d={walkOutline} fill={plank} />
        <path d={planks.join("")} stroke={plankDark} strokeWidth="0.5" opacity="0.7" />
        <path d={`M${WALK_R} ${NEAR}V${MAP_H}`} stroke={plankDark} strokeWidth="1.6" />
        <path
          d={`M${WALK_R - 1} ${NEAR}V${MAP_H}`}
          stroke={mix("#bdb3a2", BOARDWALK_LIGHT, progress)}
          strokeWidth="0.8"
          strokeDasharray={walkWorn ? "24 5 36 8 18 6" : undefined}
        />
        <path
          d={Array.from(
            { length: Math.floor((MAP_H - NEAR) / 20) },
            (_, k) => `M${WALK_R - 1} ${NEAR + 10 + k * 20}v-4`,
          ).join("")}
          stroke={plankDark}
          strokeWidth="1.2"
        />
        {walkWorn && (
          <g opacity={r2(0.6 + 0.4 * decay)}>
            {MISSING_PLANKS.map(([y, x, n]) => (
              <rect key={`gap-${y}`} x={x} y={y} width={n * 4 + 2} height="3.4" fill={HOLE} />
            ))}
            {MISSING_PLANKS.map(([y, x]) => (
              <path
                key={`crack-${y}`}
                d={`M${x + 12} ${y + 14}l3 2-1 3 4 1`}
                stroke={HOLE}
                strokeWidth="0.6"
                fill="none"
              />
            ))}
            {[322, 744, 1088].map((y) => (
              <path key={`drift-${y}`} d={`M${WALK_R} ${y}q-10 -4 -18 0q8 4 18 3z`} fill={sand} />
            ))}
          </g>
        )}

        {roadWorn && (
          <g>
            {ROAD_CRACKS.map((y, i) => {
              const x = r2(ROAD_X + (i % 2 ? 5 : -6));
              return (
                <path
                  key={`crack-${y}`}
                  d={`M${x - 5} ${y - 3}l3 3 2-1 1 4 3 1`}
                  stroke={ASPHALT_DARK}
                  strokeWidth="0.9"
                  fill="none"
                />
              );
            })}
            {ROAD_CRACKS.filter((_, i) => i % 3 === 1).map((y, i) => (
              <ellipse
                key={`hole-${y}`}
                cx={r2(ROAD_X + (i % 2 ? 5 : -4))}
                cy={y + 9}
                rx="3.6"
                ry="1.6"
                fill={ASPHALT_DARK}
              />
            ))}
            {[STREET_A, STREET_B].map(([y0]) =>
              STREET_CRACKS.map((x, i) => (
                <path
                  key={`scrack-${y0}-${x}`}
                  d={`M${x} ${y0 + 2}l2 4-3 4 2 5${i % 2 ? "l4 2" : ""}`}
                  stroke={ASPHALT_DARK}
                  strokeWidth="0.8"
                  fill="none"
                />
              )),
            )}
            {[
              [ROAD_X - 12, 520],
              [ROAD_X + 2, 880],
              [ROAD_X - 12, 1130],
            ].map(([x, y]) => (
              <path
                key={`sand-${y}`}
                d={`M${x} ${y}q8 -4 16 -1q-5 4 -13 3z`}
                fill={sand}
                opacity="0.85"
              />
            ))}
          </g>
        )}

        {progress >= 0.5 && (
          <g>
            <StringLights
              x1={WALK_R - 2}
              y1={PIER[0] - 16}
              x2={MAP_W}
              y2={PIER[0] - 16}
              sag={6}
              count={12}
              lit
              glow={glow}
              r={1}
            />
          </g>
        )}
        {progress >= 0.75 && (
          <g>
            <Bunting
              x1={roadL(STREET_A[0]) - 40}
              y1={STREET_A[0] - 10}
              x2={WALK_R}
              y2={STREET_A[0] - 12}
              sag={6}
              count={9}
              size={3}
              colors={BEACH_FESTIVE}
            />
            <Bunting
              x1={roadL(STREET_B[0]) - 40}
              y1={STREET_B[0] - 10}
              x2={WALK_R}
              y2={STREET_B[0] - 12}
              sag={6}
              count={9}
              size={3.2}
              colors={BEACH_FESTIVE}
            />
          </g>
        )}
        {items.map((item) => item.node)}
        <rect width={MAP_W} height={MAP_H} fill={`url(#${id}-sun)`} opacity={progress} />
      </g>
      <rect
        width={MAP_W}
        height={MAP_H}
        fill={GRAY}
        opacity={((1 - progress) * 0.12).toFixed(3)}
        style={{ mixBlendMode: "multiply" }}
      />
      <rect
        width={MAP_W}
        height={MAP_H}
        fill={GOLD}
        opacity={(progress * 0.12).toFixed(3)}
        style={{ mixBlendMode: "soft-light" }}
      />
      <text
        x={MAP_W / 2}
        y="24"
        textAnchor="middle"
        fontSize="16"
        fontWeight="800"
        letterSpacing="2"
        fill={BEACH_CORAL_DARK}
        opacity="0.92"
        fontFamily={SERIF}
      >
        STARLIGHT BEACH
      </text>
      <text
        x={MAP_W / 2}
        y="36"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
        fill={SEA_DEEP}
        fontFamily={SANS}
      >
        CALIFORNIA BOARDWALK · TOWN 7
      </text>
    </svg>
  );
}
