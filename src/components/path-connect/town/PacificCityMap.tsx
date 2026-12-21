import type { ComponentType, ReactNode, SVGProps } from "react";
import {
  BeachUmbrella,
  Bunting,
  BulbRow,
  Piling,
  Ripples,
  Sailboat,
  Sparkles,
} from "./bluebird-lake-kit";
import { PalmTree, PeriodSedan } from "./harmony-kit";
import { WorkTruck } from "./kit";
import { RestoredAmbient } from "./ambient";
import { buildingJobs } from "./maple-falls";
import { GLOW, GLOW_DEEP, GLOW_SOFT, GOLD, GRAY, mix, useMapSvgId } from "./palette";
import { StringLights } from "./riverton-kit";
import { CarFront, CarRear, FinnedSedan } from "./sagebrush-flats-kit";
import {
  CITY_CREAM,
  CITY_STONE,
  CITY_STONE_LIGHT,
  CITY_STONE_SHADE,
  DECO_GOLD,
  DECO_GOLD_DARK,
  DEEP_TEAL,
  DEEP_TEAL_DARK,
  DEEP_TEAL_LIGHT,
  MARQUEE_RED,
  MEDIAN_GREEN,
  MEDIAN_GREEN_DARK,
  MIDNIGHT,
  MIDNIGHT_LIGHT,
  PACIFIC,
  PACIFIC_CITY,
  PACIFIC_CITY_BUILDINGS,
  PACIFIC_CITY_LEVELS,
  PACIFIC_DEEP,
  PACIFIC_FOAM,
  PACIFIC_SHALLOW,
  PACIFIC_SKY,
  PACIFIC_SKY_LIGHT,
} from "./pacific-city";
import {
  CITY_FESTIVE,
  CityLitter,
  CityPill,
  CornerCafe,
  DecoStreetlight,
  DecoTower,
  DepartmentStore,
  SANS,
  SERIF,
  SidewalkWeeds,
  Streetcar,
  StreetcarFront,
} from "./pacific-city-kit";
import { BijouPicturePalace } from "./BijouPicturePalace";
import { CivicAuditorium } from "./CivicAuditorium";
import { CountyMuseum } from "./CountyMuseum";
import { GrandHotel } from "./GrandHotel";
import { PacificCityTownSquare } from "./PacificCityTownSquare";
import { PacificCityWelcomeSign } from "./PacificCityWelcomeSign";
import { LifeguardStand, Seagull } from "./starlight-beach-kit";

type BuildingArt = ComponentType<
  { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">
>;

const MAP_W = 390;
const MAP_H = 1180;
const HORIZON = 58;
/** The boulevard's center line, from the town square down to the gateway arch. */
const BLVD_X = 195;
/** Where the boulevard leaves the town square's front sidewalk. */
const BLVD_TOP = 474;
const CURB = 9;
/** Ocean Avenue along the seafront, as (top, bottom) of the pavement. */
const OCEAN_AVE = [370, 394] as const;
const PROMENADE = 364;
/** The pier's deck from the promenade out over the sea, as (left, right) and its head. */
const PIER = [303, 315] as const;
const PIER_HEAD = 132;
/** The palm-lined cross streets, as (top, bottom) of the pavement. */
const CROSS_STREETS = [
  [610, 624],
  [752, 764],
  [914, 928],
  [1076, 1090],
] as const;

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const FOG = "#d9d6cf";
const SLATE_SEA = "#7896b0";
const SLATE_SEA_MID = "#64849f";
const SLATE_SEA_DEEP = "#55738f";
const DULL_SAND = "#d6cdb8";
const DULL_SAND_DARK = "#bfb49d";
const BEACH_SAND = "#f0dfb6";
const BEACH_SAND_DARK = "#dcc596";
const DRY_MEDIAN = "#b3a983";
const ASPHALT = "#6f6d6a";
const ASPHALT_DARK = "#4f4d4b";
const FADED_ASPHALT = "#9a948a";
const WALK = "#ece5d6";
const WALK_WORN = "#c9c0ae";
const RAIL = "#9aa1a4";
const RUST = "#8d6f58";
const HOLE = "#5b4f45";
const LANE = "#f3e3a8";
const DECK = "#c8ab82";
const DECK_DARK = "#9a7f5c";
const GRAY_DECK = "#a59d8e";
const GRAY_DECK_DARK = "#857d70";

/** The boulevard's geometry at `y`: 60 wide at the square, opening to 76 at the bottom. */
const along = (y: number) => clamp01((y - BLVD_TOP) / (MAP_H - BLVD_TOP));
const roadHalf = (y: number) => r2(30 + 8 * along(y));
const medianHalf = (y: number) => r2(5 + 1.6 * along(y));
const roadL = (y: number) => r2(BLVD_X - roadHalf(y));
const roadR = (y: number) => r2(BLVD_X + roadHalf(y));
/** The center of the streetcar track on `side` (-1 down the left, 1 up the right) at `y`. */
const trackX = (side: -1 | 1, y: number) => r2(BLVD_X + side * (medianHalf(y) + 7));
const band = (pad: number, half: (y: number) => number, y0 = BLVD_TOP) =>
  `M${r2(BLVD_X - half(y0) - pad)} ${y0}L${r2(BLVD_X - half(MAP_H) - pad)} ${MAP_H}H${r2(BLVD_X + half(MAP_H) + pad)}L${r2(BLVD_X + half(y0) + pad)} ${y0}Z`;

/** The shoreline at `x`: a gentle wave line along the top of the beach, cupped at the pier. */
const shoreY = (x: number) => {
  const cove = 6 * Math.exp(-(((x - 308) / 40) ** 2));
  return r2(316 + 4 * Math.sin(x / 34) + 2.4 * Math.sin(x / 13 + 1) + cove);
};
const shorePoints = (offset: number) => {
  const pts: string[] = [];
  for (let x = 0; x <= MAP_W; x += 10) pts.push(`${x} ${r2(shoreY(x) + offset)}`);
  return pts;
};

/** Slot `i` holds Pacific City building `i`, from the Grand Hotel up to the town square. */
const SLOTS: {
  art: BuildingArt;
  cx: number;
  width: number;
  groundY: number;
  side: -1 | 0 | 1;
}[] = [
  { art: GrandHotel, cx: 76, width: 150, groundY: 1040, side: -1 },
  { art: BijouPicturePalace, cx: 314, width: 148, groundY: 880, side: 1 },
  { art: CountyMuseum, cx: 76, width: 150, groundY: 720, side: -1 },
  { art: CivicAuditorium, cx: 314, width: 150, groundY: 570, side: 1 },
  { art: PacificCityTownSquare, cx: BLVD_X, width: 214, groundY: 462, side: 0 },
];

/** Boulevard streetlights on both curbs, as (y); a few lean or are dark at 0/40. */
const LAMPS = [500, 566, 648, 704, 790, 858, 954, 1012, 1110] as const;
const LEANS: Record<number, number> = { 566: -10, 858: 9, 1012: -8 };
/** Palms down the planted median, as (y). */
const MEDIAN_PALMS = [528, 596, 672, 740, 812, 884, 952, 1030, 1104, 1170] as const;
/** Cracks across the boulevard at 0/40, as (y, side). */
const ROAD_CRACKS: [number, -1 | 1][] = [
  [520, -1],
  [588, 1],
  [676, -1],
  [736, 1],
  [828, -1],
  [870, 1],
  [988, -1],
  [1046, 1],
  [1130, -1],
];

/** Wave lines on the Pacific, as (x, y, width); they thin out toward the horizon. */
const WAVES: [number, number, number][] = [
  [40, 70, 14],
  [130, 66, 12],
  [250, 72, 14],
  [350, 68, 12],
  [70, 98, 18],
  [190, 94, 16],
  [372, 104, 16],
  [24, 132, 20],
  [140, 128, 22],
  [240, 140, 20],
  [96, 170, 24],
  [208, 176, 24],
  [354, 166, 22],
  [36, 208, 26],
  [160, 214, 26],
  [260, 222, 24],
  [374, 214, 20],
  [92, 254, 28],
  [214, 262, 28],
  [348, 258, 26],
  [30, 290, 26],
  [150, 294, 30],
  [266, 292, 22],
];

/** Driftwood, kelp and trash washed up at 0/40, as (x, y). */
const WRACK: [number, number][] = [
  [40, 330],
  [126, 336],
  [212, 328],
  [262, 342],
  [352, 334],
];

/** The headland up the coast on the horizon, with its soft green bluffs. */
function Headland({ progress }: { progress: number }) {
  const far = mix("#b9bdbd", "#8fb6b8", progress);
  const near = mix("#a9a796", mix(MEDIAN_GREEN, "#b9c09c", 0.4), progress);
  return (
    <g>
      <path d="M0 50Q30 42 58 46Q86 50 108 58H0Z" fill={far} />
      <path d="M0 58V54Q22 50 44 53Q66 56 82 60Z" fill={near} />
      <path
        d="M0 60H96"
        stroke={mix("#d8dbd8", PACIFIC_FOAM, progress)}
        strokeWidth="1"
        opacity="0.7"
      />
    </g>
  );
}

/** A coastal steamer far out on the horizon. */
function Steamer({ x, y, worn }: { x: number; y: number; worn: boolean }) {
  return (
    <g opacity={worn ? 0.5 : 0.85}>
      <path d={`M${x - 14} ${y}h28l-3 3.4h-22z`} fill={worn ? "#7b8286" : MIDNIGHT} />
      <rect x={x - 8} y={y - 3.4} width="14" height="3.4" fill={worn ? "#c9c6bd" : CITY_CREAM} />
      <rect x={x - 1} y={y - 7.6} width="3" height="4.2" fill={worn ? "#8e8a80" : MARQUEE_RED} />
      {!worn && (
        <path
          d={`M${x + 0.6} ${y - 8.6}q4 -2.4 10 -1.6`}
          stroke="#e6e9ea"
          strokeWidth="1.4"
          fill="none"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/** The pier's head over the sea: a little deco pavilion with a teal roof, gold trim and lamps. */
function PierHead({ progress, worn, glow }: { progress: number; worn: boolean; glow: string }) {
  const deck = mix(GRAY_DECK, DECK, progress);
  const deckDark = mix(GRAY_DECK_DARK, DECK_DARK, progress);
  const wall = mix("#cfcac0", CITY_CREAM, progress);
  const roof = mix("#7f8a88", DEEP_TEAL, progress);
  const trim = mix("#a8a294", DECO_GOLD, progress);
  const cx = (PIER[0] + PIER[1]) / 2;
  return (
    <g>
      <rect x={cx - 24} y={PIER_HEAD} width="48" height="30" fill={deck} />
      <path
        d={Array.from({ length: 7 }, (_, k) => `M${cx - 24} ${PIER_HEAD + 4 + k * 4}h48`).join("")}
        stroke={deckDark}
        strokeWidth="0.5"
        opacity="0.7"
      />
      <path d={`M${cx - 24} ${PIER_HEAD + 30}h48`} stroke={deckDark} strokeWidth="2" />
      <path
        d={`M${cx - 24} ${PIER_HEAD + 0.6}h48M${cx - 24} ${PIER_HEAD}v30M${cx + 24} ${PIER_HEAD}v30`}
        stroke={mix("#bdb3a2", "#f6efe2", progress)}
        strokeWidth="1"
      />
      <rect x={cx - 18} y={PIER_HEAD + 6} width="36" height="14" fill={wall} />
      <path d={`M${cx - 21} ${PIER_HEAD + 7}h42l-4 -6h-34z`} fill={roof} />
      <path d={`M${cx - 7} ${PIER_HEAD + 1}h14l-2 -4h-10z`} fill={roof} />
      <path d={`M${cx} ${PIER_HEAD - 3}v-5`} stroke={trim} strokeWidth="0.9" />
      <path
        d={`M${cx - 21} ${PIER_HEAD + 7}h42M${cx - 18} ${PIER_HEAD + 10}h36`}
        stroke={trim}
        strokeWidth="1"
      />
      {[-14, -7, 2, 9].map((dx) => (
        <rect
          key={dx}
          x={cx + dx}
          y={PIER_HEAD + 12}
          width="5"
          height="7"
          fill={progress > 0.5 ? "#f6dda4" : worn ? "#7c8184" : "#cfe2ea"}
        />
      ))}
      {progress > 0.5 && (
        <circle cx={cx} cy={PIER_HEAD + 14} r="16" fill={`url(#${glow})`} opacity="0.7" />
      )}
      {worn && (
        <path
          d={`M${cx - 22} ${PIER_HEAD + 23}h6v3h-6zM${cx + 12} ${PIER_HEAD + 25}h8v3h-8z`}
          fill={HOLE}
          opacity="0.75"
        />
      )}
    </g>
  );
}

/** Angled parking stalls cut in off the boulevard in front of a building, `y0` to `y1`. */
function PullIn({ side, y0, y1, worn }: { side: -1 | 1; y0: number; y1: number; worn: boolean }) {
  const edge0 = side < 0 ? roadL(y0) - CURB : roadR(y0) + CURB;
  const edge1 = side < 0 ? roadL(y1) - CURB : roadR(y1) + CURB;
  const outer = side < 0 ? 14 : MAP_W - 14;
  const d =
    side < 0
      ? `M${edge0 + CURB} ${y0}H${outer + 4}q-4 0 -4 4V${y1 - 4}q0 4 4 4H${edge1 + CURB}Z`
      : `M${edge0 - CURB} ${y0}H${outer - 4}q4 0 4 4V${y1 - 4}q0 4 -4 4H${edge1 - CURB}Z`;
  return (
    <g>
      <path d={d} fill={worn ? FADED_ASPHALT : "#8c8984"} />
      <path d={d} stroke={worn ? DULL_SAND_DARK : WALK} strokeWidth="1.2" fill="none" />
      {[0.2, 0.4, 0.6, 0.8].map((f, k) => {
        const sx = r2(outer + (edge0 - outer) * f);
        return (
          <path
            key={f}
            d={`M${sx} ${y0 + 3}l${side * -6} ${y1 - y0 - 6}`}
            stroke="#f6efe2"
            strokeWidth="0.8"
            opacity={worn ? (k % 2 ? 0.15 : 0.35) : 0.85}
          />
        );
      })}
      {worn && (
        <g>
          <path
            d={`M${r2((outer + edge0) / 2)} ${y0 + 5}l3 3-1 3 3 3`}
            stroke={HOLE}
            strokeWidth="0.7"
            fill="none"
            opacity="0.7"
          />
          <ellipse
            cx={r2(outer + (edge0 - outer) * 0.7)}
            cy={y0 + 11}
            rx="3.6"
            ry="1.6"
            fill={ASPHALT_DARK}
            opacity="0.6"
          />
        </g>
      )}
    </g>
  );
}

export interface PacificCityMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Pacific City levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 8, Pacific City, as a 1950s illustrated board of the big coastal city at the end of the
 * route: the clear blue Pacific fills the top of the board with a long pier and its pavilion
 * reaching out to sea, a beach and the seafront Ocean Avenue with its streetcar line, and the
 * town square with its clock tower facing the ocean between the downtown deco towers. A wide
 * palm-lined boulevard runs straight down from the square, with a planted median and streetcar
 * tracks that loop at the square, palm-lined cross streets with crosswalks, and the Grand Hotel,
 * Bijou, Museum and Auditorium on alternating sides among softer department stores, cafés and
 * high-rises, with pull-in parking at each landmark. The gateway arch spans the boulevard at the
 * bottom. At 0/40 the sea is slate under the fog, the median is dry, the tracks rust, the lamps
 * are dark and the beach is strewn with wrack. The crew's truck parks at the building being
 * worked on. Sized for a 390 px phone.
 */
export function PacificCityMap({ completedLevels, ...svg }: PacificCityMapProps) {
  const levels = Math.max(0, Math.min(PACIFIC_CITY_LEVELS, Math.floor(completedLevels)));
  const id = useMapSvgId("pacific-city", levels);
  const progress = levels / PACIFIC_CITY_LEVELS;
  const current = Math.min(SLOTS.length - 1, Math.floor(levels / 8));
  const decay = 1 - progress;
  /** Neglect that is fully cleaned up once the town reaches `done` (0–1) of its progress. */
  const wearUntil = (done: number) => r2(clamp01(1 - progress / done));
  const p = r2(progress);
  const sand = mix(DULL_SAND, BEACH_SAND, p);
  const sandDark = mix(DULL_SAND_DARK, BEACH_SAND_DARK, p);
  const asphalt = mix(FADED_ASPHALT, ASPHALT, p);
  const walk = mix(WALK_WORN, WALK, p);
  const median = mix(DRY_MEDIAN, MEDIAN_GREEN, p);
  const medianDark = mix("#9a906c", MEDIAN_GREEN_DARK, p);
  const rail = mix(RUST, RAIL, p);
  const deck = mix(GRAY_DECK, DECK, p);
  const deckDark = mix(GRAY_DECK_DARK, DECK_DARK, p);
  const roadWorn = progress < 0.4;
  const pierWorn = progress < 0.35;
  const glow = `${id}-glow`;

  const items: { y: number; node: ReactNode }[] = [];
  const add = (y: number, node: ReactNode) => items.push({ y, node });

  SLOTS.forEach((slot, i) => {
    const building = PACIFIC_CITY_BUILDINGS[i]!;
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
          fill="rgb(40 46 60 / 0.18)"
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
      <CityPill
        key={`${building.id}-label`}
        x={slot.cx}
        y={slot.groundY + 6}
        label={`${building.shortName} · ${jobs}/8`}
        done={jobs === 8}
      />,
    );
    if (jobs < 8) {
      add(
        slot.groundY + 1,
        <g key={`${building.id}-weeds`} opacity={r2(1 - jobs / 8)}>
          <SidewalkWeeds x={r2(slot.cx - slot.width * 0.44)} y={slot.groundY - 2} s={0.6} />
          <SidewalkWeeds x={r2(slot.cx + slot.width * 0.42)} y={slot.groundY - 2} s={0.5} flip />
          <CityLitter x={r2(slot.cx + slot.width * 0.26)} y={slot.groundY} s={0.45} />
        </g>,
      );
    }
    if (jobs === 8 && i !== current && slot.side !== 0) {
      const y = slot.groundY + 22;
      const x = slot.side < 0 ? r2(roadL(y) - CURB - 52) : r2(roadR(y) + CURB + 52);
      add(
        y,
        <FinnedSedan
          key={`parked-${i}`}
          x={x}
          y={y}
          scale={0.3}
          body={[MIDNIGHT_LIGHT, MARQUEE_RED, DEEP_TEAL_LIGHT, CITY_CREAM][i]}
          bodyDark={[MIDNIGHT, "#a33a30", DEEP_TEAL, CITY_STONE_SHADE][i]}
          flip={slot.side > 0}
        />,
      );
    }
  });

  LAMPS.forEach((y, i) => {
    const lit = i < Math.round(progress * LAMPS.length);
    const broken = !lit && LEANS[y] !== undefined && progress < 0.5;
    ([-1, 1] as const).forEach((side) => {
      const x = side < 0 ? r2(roadL(y) - 4) : r2(roadR(y) + 4);
      add(
        y,
        <g
          key={`lamp-${y}-${side}`}
          transform={broken && side < 0 ? `rotate(${LEANS[y]} ${x} ${y})` : undefined}
        >
          <DecoStreetlight
            x={x}
            y={y}
            s={0.4}
            lit={lit}
            glow={glow}
            worn={!lit && progress < 0.5}
            twin={i % 2 === 0}
          />
        </g>,
      );
    });
  });

  MEDIAN_PALMS.forEach((y, k) =>
    add(
      y,
      <PalmTree
        key={`median-palm-${y}`}
        x={BLVD_X}
        y={y}
        s={0.42}
        height={1.3}
        lean={k % 2 ? 2 : -2}
        flip={k % 2 === 1}
        wear={clamp01(wearUntil(0.5 + (k % 4) * 0.12))}
      />,
    ),
  );

  CROSS_STREETS.forEach(([y0], k) => {
    const y = y0 - 2;
    [
      [r2(roadL(y) - CURB - 8), -1],
      [r2(roadR(y) + CURB + 8), 1],
      [k % 2 ? 22 : 40, -1],
      [k % 2 ? 368 : 350, 1],
    ].forEach(([x, side], j) =>
      add(
        y,
        <PalmTree
          key={`cross-palm-${y0}-${j}`}
          x={x!}
          y={y}
          s={0.38}
          height={1.2}
          lean={side! * 3}
          flip={side! > 0}
          wear={clamp01(wearUntil(0.55 + ((k + j) % 3) * 0.12))}
        />,
      ),
    );
  });

  const tw = wearUntil(0.8);
  // The downtown skyline: deco towers flanking the town square, rising against the sea.
  add(
    452,
    <g key="skyline-back">
      <DecoTower
        x={66}
        y={452}
        w={30}
        h={110}
        crown="fin"
        lit={r2(0.5 * progress)}
        wear={tw}
        soft
        beacon={MARQUEE_RED}
      />
      <DecoTower
        x={326}
        y={448}
        w={30}
        h={120}
        crown="fin"
        lit={r2(0.5 * progress)}
        wear={tw}
        soft
        beacon={MARQUEE_RED}
      />
    </g>,
  );
  add(
    470,
    <g key="skyline-front">
      <DecoTower
        x={28}
        y={470}
        w={40}
        h={160}
        crown="spire"
        lit={r2(0.6 * progress)}
        wear={tw}
        beacon={MARQUEE_RED}
      />
      <DecoTower
        x={362}
        y={470}
        w={42}
        h={176}
        crown="step"
        lit={r2(0.6 * progress)}
        wear={tw}
        wall={CITY_CREAM}
        spandrel={MIDNIGHT_LIGHT}
        beacon={MARQUEE_RED}
      />
    </g>,
  );

  // Softer blocks opposite each landmark, so the boulevard reads as one dense downtown.
  add(
    572,
    <g key="block-auditorium">
      <CornerCafe
        x={34}
        y={572}
        w={44}
        label="CAFE"
        wear={wearUntil(0.7)}
        lit={progress >= 0.7}
        soft
      />
      <DepartmentStore
        x={112}
        y={576}
        w={62}
        h={44}
        name="EMPORIUM"
        wear={wearUntil(0.75)}
        lit={progress >= 0.75}
        soft
      />
    </g>,
  );
  add(
    712,
    <DecoTower
      key="tower-museum"
      x={362}
      y={712}
      w={32}
      h={78}
      crown="step"
      lit={r2(0.5 * progress)}
      wear={wearUntil(0.6)}
      soft
    />,
  );
  add(
    726,
    <DepartmentStore
      key="store-museum"
      x={298}
      y={726}
      w={72}
      h={50}
      name="HARLOW'S"
      wall={CITY_STONE_LIGHT}
      trim={MIDNIGHT_LIGHT}
      wear={wearUntil(0.6)}
      lit={progress >= 0.6}
      soft
    />,
  );
  add(
    862,
    <DecoTower
      key="tower-bijou"
      x={104}
      y={862}
      w={36}
      h={94}
      crown="spire"
      lit={r2(0.5 * progress)}
      wear={wearUntil(0.45)}
      soft
      beacon={MARQUEE_RED}
    />,
  );
  add(
    870,
    <CornerCafe
      key="cafe-bijou"
      x={40}
      y={870}
      w={44}
      label="EATS"
      awning={DEEP_TEAL}
      wear={wearUntil(0.45)}
      lit={progress >= 0.45}
      flip
      soft
    />,
  );
  add(
    984,
    <DecoTower
      key="tower-hotel"
      x={336}
      y={984}
      w={30}
      h={72}
      crown="fin"
      lit={r2(0.5 * progress)}
      wear={wearUntil(0.3)}
      soft
    />,
  );
  add(
    1042,
    <g key="block-hotel">
      <DepartmentStore
        x={296}
        y={1042}
        w={76}
        h={54}
        name="MAYFAIR"
        wear={wearUntil(0.3)}
        lit={progress >= 0.3}
        soft
      />
      <CornerCafe
        x={366}
        y={1046}
        w={36}
        label="CAFE"
        wear={wearUntil(0.3)}
        lit={progress >= 0.3}
        soft
      />
    </g>,
  );
  add(
    1150,
    <g key="block-gate">
      <CornerCafe
        x={50}
        y={1150}
        w={40}
        label="DRUGS"
        awning={DEEP_TEAL}
        wear={wearUntil(0.25)}
        lit={progress >= 0.25}
        flip
        soft
      />
      <CornerCafe
        x={344}
        y={1150}
        w={40}
        label="SODA"
        wear={wearUntil(0.25)}
        lit={progress >= 0.25}
        soft
      />
    </g>,
  );

  // The seafront: palms along the promenade and the beach below the sea wall.
  [
    [16, 404],
    [58, 400],
    [338, 402],
    [376, 398],
  ].forEach(([x, y], k) =>
    add(
      y!,
      <PalmTree
        key={`promenade-palm-${x}`}
        x={x!}
        y={y!}
        s={0.44}
        height={1.3}
        lean={k < 2 ? -3 : 3}
        flip={k >= 2}
        wear={clamp01(wearUntil(0.9))}
      />,
    ),
  );
  add(
    PROMENADE - 2,
    <g key="promenade-lamps">
      {[90, 160, 230, 270, 350].map((x, i) => (
        <DecoStreetlight
          key={x}
          x={x}
          y={PROMENADE - 2}
          s={0.36}
          lit={progress >= 0.85 - i * 0.04}
          glow={glow}
          worn={progress < 0.4}
        />
      ))}
    </g>,
  );
  const umbrellas: [number, number, string, string][] = [
    [36, 344, MARQUEE_RED, "#fbf6ee"],
    [96, 352, DEEP_TEAL, "#fbf6ee"],
    [168, 340, DECO_GOLD, "#fbf6ee"],
    [236, 350, MARQUEE_RED, PACIFIC_FOAM],
    [348, 346, DEEP_TEAL_LIGHT, "#fbf6ee"],
  ];
  umbrellas.forEach(([x, y, a, b], i) => {
    const out = progress >= 0.2 + (i % 3) * 0.2;
    add(
      y,
      <g key={`umbrella-${x}`}>
        <BeachUmbrella
          x={x}
          y={y}
          s={0.44}
          a={a}
          b={b}
          furled={!out}
          tilt={out ? (i % 2 ? 8 : -6) : 0}
        />
        {out && (
          <rect
            x={x + 3}
            y={y - 2}
            width="8"
            height="3.6"
            rx="0.6"
            fill={i % 2 ? MARQUEE_RED : PACIFIC_SHALLOW}
            transform={`rotate(${i % 2 ? 8 : -6} ${x + 7} ${y})`}
          />
        )}
      </g>,
    );
  });
  add(338, <LifeguardStand key="guard" x={270} y={338} s={0.62} worn={progress < 0.6} />);
  add(
    OCEAN_AVE[1] - 6,
    <Streetcar
      key="ocean-car"
      x={progress >= 0.4 ? 104 : 70}
      y={OCEAN_AVE[1] - 6}
      s={0.56}
      route="8"
      lit={progress >= 0.4}
      wear={wearUntil(0.4)}
    />,
  );

  if (decay > 0) {
    WRACK.forEach(([x, y], i) =>
      add(
        y,
        <g key={`wrack-${x}`} opacity={r2(decay)}>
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
          {i % 2 === 0 && <CityLitter x={x + 10} y={y + 2} s={0.5} />}
        </g>,
      ),
    );
  }
  if (progress < 0.5) {
    add(
      1084,
      <PeriodSedan
        key="wreck"
        x={56}
        y={1086}
        scale={0.34}
        body="#9aa3a0"
        wear={r2(clamp01(1 - progress / 0.5))}
      />,
    );
    add(
      968,
      <StreetcarFront
        key="derelict-car"
        x={trackX(-1, 968)}
        y={968}
        s={0.86}
        route="8"
        wear={wearUntil(0.5)}
      />,
    );
  }
  if (progress >= 0.3) {
    add(
      842,
      <StreetcarFront key="car-down-tram" x={trackX(-1, 842)} y={842} s={0.9} route="8" lit />,
    );
    add(
      806,
      <CarRear
        key="car-up"
        x={r2(roadR(806) - 9)}
        y={806}
        s={0.62}
        body={MARQUEE_RED}
        top="#f4f1ea"
      />,
    );
    add(
      CROSS_STREETS[1][1] - 3,
      <FinnedSedan
        key="cross-car"
        x={40}
        y={CROSS_STREETS[1][1] - 3}
        scale={0.3}
        body={DEEP_TEAL_LIGHT}
        bodyDark={DEEP_TEAL}
        flip
      />,
    );
  }
  if (progress >= 0.6) {
    add(
      636,
      <StreetcarFront key="car-up-tram" x={trackX(1, 636)} y={636} s={0.78} route="8" lit rear />,
    );
    add(
      560,
      <CarFront
        key="car-down"
        x={r2(roadL(560) + 9)}
        y={560}
        s={0.58}
        body={MIDNIGHT_LIGHT}
        top="#f4f1ea"
      />,
    );
    add(
      1124,
      <CarFront
        key="car-down-near"
        x={r2(roadL(1124) + 9)}
        y={1124}
        s={0.72}
        body={CITY_CREAM}
        top={DEEP_TEAL}
      />,
    );
    add(
      CROSS_STREETS[2][1] - 3,
      <FinnedSedan
        key="cross-car-b"
        x={350}
        y={CROSS_STREETS[2][1] - 3}
        scale={0.3}
        body={DECO_GOLD}
        bodyDark={DECO_GOLD_DARK}
      />,
    );
  }
  if (progress > 0) {
    [
      [80, 110, 0.9, 0.2],
      [250, 180, 0.8, 0.7],
      [340, 270, 1, 0.4],
      [130, 520, 0.7, 0.9],
      [280, 820, 0.7, 0.5],
    ].forEach(([x, y, s, flap], i) => {
      if (i < Math.ceil(progress * 5)) {
        add(MAP_H, <Seagull key={`gull-${x}-${y}`} x={x!} y={y!} s={s!} flap={flap} />);
      }
    });
  }

  add(
    1150,
    <g key="gate">
      <PalmTree x={110} y={1164} s={0.5} height={1.3} lean={-3} wear={clamp01(wearUntil(0.9))} />
      <PalmTree
        x={280}
        y={1164}
        s={0.5}
        height={1.3}
        lean={3}
        flip
        wear={clamp01(wearUntil(0.9))}
      />
      <PacificCityWelcomeSign x={BLVD_X} y={1150} scale={0.66} wear={wearUntil(0.9)} />
    </g>,
  );

  const truckSlot = SLOTS[current]!;
  const ty = truckSlot.side === 0 ? BLVD_TOP + 14 : truckSlot.groundY + 18;
  add(
    ty + 4,
    <WorkTruck
      key="truck"
      x={
        truckSlot.side === 0
          ? BLVD_X + 44
          : truckSlot.side < 0
            ? r2(roadL(ty) - CURB - 22)
            : r2(roadR(ty) + CURB + 22)
      }
      y={ty}
      scale={0.46}
      flip={truckSlot.side < 0}
      marker
    />,
  );
  items.sort((a, b) => a.y - b.y);

  const dashes = roadWorn ? "6 7 3 16 8 8 2 20" : "9 8";
  const crossStreet = ([y0, y1]: readonly [number, number]) => {
    const l = roadL(y1) - CURB;
    const r = roadR(y1) + CURB;
    return (
      <g key={`street-${y0}`}>
        <rect x="0" y={y0 - 4} width={MAP_W} height={y1 - y0 + 8} fill={walk} />
        <path
          d={`M0 ${y0 - 4}H${l}M${r} ${y0 - 4}H${MAP_W}M0 ${y1 + 4}H${l}M${r} ${y1 + 4}H${MAP_W}`}
          stroke={CITY_STONE_SHADE}
          strokeWidth="0.8"
        />
        <rect x="0" y={y0} width={MAP_W} height={y1 - y0} fill={asphalt} />
        <path
          d={`M0 ${(y0 + y1) / 2}H${l - 12}M${r + 12} ${(y0 + y1) / 2}H${MAP_W}`}
          stroke={LANE}
          strokeWidth="1"
          strokeDasharray={roadWorn ? "5 9 2 14" : "7 6"}
          opacity={roadWorn ? 0.4 : 0.9}
        />
      </g>
    );
  };
  const crosswalk = ([y0, y1]: readonly [number, number], k: number) => {
    const l = roadL(y1);
    const r = roadR(y1);
    const n = Math.floor((r - l) / 5);
    return (
      <g key={`walk-${k}`}>
        {Array.from({ length: n }, (_, j) => (
          <rect
            key={j}
            x={r2(l + 1 + j * 5)}
            y={y0 + 1}
            width="2.6"
            height={y1 - y0 - 2}
            fill="#f6efe2"
            opacity={roadWorn && j % 3 ? 0.25 : 0.85}
          />
        ))}
      </g>
    );
  };

  const loopY = BLVD_TOP + 22;
  const loopR = r2(medianHalf(loopY) + 7);
  const trackPath = `M${trackX(-1, MAP_H)} ${MAP_H}L${trackX(-1, loopY)} ${loopY}A${loopR} ${loopR} 0 0 1 ${trackX(1, loopY)} ${loopY}L${trackX(1, MAP_H)} ${MAP_H}`;
  const pierPlanks = Array.from(
    { length: Math.ceil((PROMENADE - PIER_HEAD - 30) / 4) },
    (_, k) => `M${PIER[0]} ${PIER_HEAD + 32 + k * 4}H${PIER[1]}`,
  ).join("");
  const seaPath = `M0 ${HORIZON}H${MAP_W}V${shoreY(MAP_W)}L${shorePoints(0).reverse().join("L")}Z`;
  const wetPath = `M${shorePoints(0).join("L")}L${shorePoints(7).reverse().join("L")}Z`;

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label={`${PACIFIC_CITY.name} town map, ${levels} of ${PACIFIC_CITY_LEVELS} levels done`}
      {...svg}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(FOG, "#5fb0e4", progress)} />
          <stop offset="0.6" stopColor={mix("#e2ded6", PACIFIC_SKY, progress)} />
          <stop offset="1" stopColor={mix("#e6e1d8", PACIFIC_SKY_LIGHT, progress)} />
        </linearGradient>
        <linearGradient
          id={`${id}-sea`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          x2="0"
          y1={HORIZON}
          y2="320"
        >
          <stop offset="0" stopColor={mix(SLATE_SEA_DEEP, PACIFIC_DEEP, progress)} />
          <stop offset="0.45" stopColor={mix(SLATE_SEA_MID, PACIFIC, progress)} />
          <stop offset="0.85" stopColor={mix(SLATE_SEA, "#2f9ee0", progress)} />
          <stop offset="1" stopColor={mix(SLATE_SEA, PACIFIC_SHALLOW, progress)} />
        </linearGradient>
        <linearGradient id={`${id}-land`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix("#cfc8bb", CITY_STONE_LIGHT, progress)} />
          <stop offset="1" stopColor={mix("#c8c0b0", mix(CITY_STONE, CITY_CREAM, 0.5), progress)} />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-sun`} cx="0.78" cy="0.06" r="0.7">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.5" />
          <stop offset="0.45" stopColor={DECO_GOLD} stopOpacity="0.06" />
          <stop offset="1" stopColor={DECO_GOLD} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-tint`} x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="saturate" values={(0.66 + 0.34 * progress).toFixed(3)} />
          <feComponentTransfer>
            <feFuncR type="linear" slope={(0.95 + 0.06 * progress).toFixed(3)} />
            <feFuncG type="linear" slope={(0.93 + 0.07 * progress).toFixed(3)} />
            <feFuncB type="linear" slope={(0.92 + 0.1 * progress).toFixed(3)} />
          </feComponentTransfer>
        </filter>
      </defs>
      <g filter={`url(#${id}-tint)`}>
        <rect width={MAP_W} height={MAP_H} fill={`url(#${id}-land)`} />
        <rect width={MAP_W} height={HORIZON + 2} fill={`url(#${id}-sky)`} />
        {progress > 0 && (
          <g opacity={r2(progress)}>
            <circle cx="306" cy="46" r="10" fill="#fff1c9" />
            <circle cx="306" cy="46" r="17" fill="#fff1c9" opacity="0.35" />
            <path
              d="M24 18h34M120 12h24M218 26h30"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        )}
        <path d={seaPath} fill={`url(#${id}-sea)`} />
        <path
          d={`M96 ${HORIZON}H${MAP_W}`}
          stroke={mix("#c9ccc6", PACIFIC_SKY_LIGHT, progress)}
          strokeWidth="1.2"
          opacity="0.8"
        />
        {progress > 0 && (
          <path
            d={`M292 ${HORIZON + 4}h28M286 ${HORIZON + 9}h40M296 ${HORIZON + 14}h20`}
            stroke="#fff1c9"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity={r2(0.75 * progress)}
          />
        )}
        <Headland progress={progress} />
        <Steamer x={170} y={HORIZON + 8} worn={progress < 0.3} />
        <Ripples
          lines={WAVES}
          color={mix("#c3cdd4", PACIFIC_FOAM, progress)}
          opacity={r2(0.45 + 0.4 * progress)}
          width={1}
        />
        {progress > 0.4 && (
          <Sparkles
            points={[
              [60, 150, 0.9],
              [180, 120, 1],
              [250, 250, 0.9],
              [360, 140, 1],
              [120, 230, 0.8],
            ]}
            opacity={r2((progress - 0.4) * 1.6)}
          />
        )}
        <Sailboat x={70} y={196} s={0.5} a={MARQUEE_RED} b="#fbf6ee" worn={wearUntil(0.5)} />
        {progress >= 0.5 && <Sailboat x={214} y={128} s={0.42} a={DEEP_TEAL} b={CITY_CREAM} flip />}
        {progress >= 0.75 && <Sailboat x={366} y={232} s={0.5} a={DECO_GOLD} b="#fbf6ee" />}

        <path d={`M${shorePoints(0).join("L")}L${MAP_W} ${PROMENADE}H0Z`} fill={sand} />
        <path d={wetPath} fill={mix(DULL_SAND_DARK, BEACH_SAND_DARK, p)} />
        <path
          d={`M${shorePoints(0).join("L")}`}
          stroke={PACIFIC_FOAM}
          strokeWidth="2.4"
          fill="none"
          opacity={r2(0.55 + 0.4 * progress)}
        />
        <path
          d={`M${shorePoints(-8).join("L")}`}
          stroke={PACIFIC_FOAM}
          strokeWidth="1"
          strokeDasharray="12 8 20 10"
          fill="none"
          opacity={r2(0.35 + 0.45 * progress)}
        />
        <path
          d={`M0 ${PROMENADE - 8}q60 -4 120 -1t120 0 150 -2`}
          stroke={sandDark}
          strokeWidth="0.8"
          fill="none"
          opacity="0.7"
        />

        <path
          d={`M${PIER[1]} ${PIER_HEAD + 30}V${shoreY(PIER[1])}`}
          stroke={mix(SLATE_SEA_DEEP, PACIFIC_DEEP, progress)}
          strokeWidth="6"
          opacity="0.35"
        />
        {Array.from({ length: 9 }, (_, k) => {
          const y = PIER_HEAD + 44 + k * 18;
          return (
            <g key={`pile-${k}`}>
              <Piling
                x={PIER[0] + 2}
                y={y + 6}
                h={6}
                lean={pierWorn && k % 4 === 2 ? 6 : 0}
                worn={pierWorn}
              />
              <Piling x={PIER[1] - 2} y={y + 6} h={6} worn={pierWorn} />
            </g>
          );
        })}
        <rect
          x={PIER[0]}
          y={PIER_HEAD + 30}
          width={PIER[1] - PIER[0]}
          height={PROMENADE - PIER_HEAD - 30}
          fill={deck}
        />
        <path d={pierPlanks} stroke={deckDark} strokeWidth="0.5" opacity="0.7" />
        <path
          d={`M${PIER[0] - 0.6} ${PIER_HEAD + 30}V${PROMENADE}M${PIER[1] + 0.6} ${PIER_HEAD + 30}V${PROMENADE}`}
          stroke={mix("#bdb3a2", "#f6efe2", progress)}
          strokeWidth="1"
          strokeDasharray={pierWorn ? "30 6 40 10 22 8" : undefined}
        />
        <path
          d={Array.from({ length: 23 }, (_, k) => {
            const y = PIER_HEAD + 36 + k * 9;
            return `M${PIER[0] - 0.6} ${y}v-2.4M${PIER[1] + 0.6} ${y}v-2.4`;
          }).join("")}
          stroke={deckDark}
          strokeWidth="0.8"
          strokeDasharray={pierWorn ? "2.4 6.6 2.4 15.6" : undefined}
        />
        {pierWorn && (
          <path
            d={`M${PIER[0] + 3} 196h7v4h-7zM${PIER[0] + 6} 262h8v3h-8zM${PIER[0] + 2} 318h6v4h-6z`}
            fill={HOLE}
            opacity={r2(0.6 + 0.4 * decay)}
          />
        )}
        {progress >= 0.5 && (
          <g>
            <BulbRow
              points={Array.from(
                { length: 11 },
                (_, k) => [PIER[0] - 1, PIER_HEAD + 40 + k * 18] as [number, number],
              )}
              lit
              glow={glow}
              r={0.8}
            />
            <BulbRow
              points={Array.from(
                { length: 11 },
                (_, k) => [PIER[1] + 1, PIER_HEAD + 40 + k * 18] as [number, number],
              )}
              lit
              glow={glow}
              r={0.8}
            />
          </g>
        )}
        <PierHead progress={progress} worn={pierWorn} glow={glow} />

        {decay > 0 && (
          <g fill={FOG} opacity={r2(0.5 * decay)}>
            <ellipse cx="120" cy={HORIZON + 20} rx="140" ry="24" />
            <ellipse cx="320" cy={HORIZON + 50} rx="110" ry="20" opacity="0.8" />
            <ellipse cx="200" cy={HORIZON + 120} rx="160" ry="22" opacity="0.5" />
          </g>
        )}

        <rect x="0" y={PROMENADE} width={MAP_W} height={OCEAN_AVE[0] - PROMENADE} fill={walk} />
        <path
          d={`M0 ${PROMENADE}H${MAP_W}`}
          stroke={mix("#b6ad9d", CITY_STONE, progress)}
          strokeWidth="2"
        />
        <rect
          x="0"
          y={OCEAN_AVE[0]}
          width={MAP_W}
          height={OCEAN_AVE[1] - OCEAN_AVE[0]}
          fill={asphalt}
        />
        <rect x="0" y={OCEAN_AVE[1]} width={MAP_W} height="8" fill={walk} />
        <path d={`M0 ${OCEAN_AVE[1] + 8}H${MAP_W}`} stroke={CITY_STONE_SHADE} strokeWidth="0.8" />
        <path
          d={`M0 ${OCEAN_AVE[1] - 8.6}H${MAP_W}M0 ${OCEAN_AVE[1] - 4.4}H${MAP_W}`}
          stroke={rail}
          strokeWidth="0.9"
        />
        <path
          d={`M0 ${OCEAN_AVE[0] + 5}H${MAP_W}`}
          stroke={LANE}
          strokeWidth="1"
          strokeDasharray={dashes}
          opacity={roadWorn ? 0.4 : 0.9}
        />
        <path
          d={`M0 ${r2(OCEAN_AVE[1] - 6 - 44 * 0.56)}H${MAP_W}`}
          stroke="#3c3f42"
          strokeWidth="0.5"
          opacity={roadWorn ? 0.25 : 0.55}
          strokeDasharray={roadWorn ? "60 14 90 20" : undefined}
        />
        <rect
          x="0"
          y={OCEAN_AVE[1] + 9}
          width={MAP_W}
          height={BLVD_TOP - OCEAN_AVE[1] - 9}
          fill={mix("#c4bea8", MEDIAN_GREEN, r2(0.7 * progress))}
          opacity="0.55"
        />

        {CROSS_STREETS.map(crossStreet)}
        <path d={band(CURB, roadHalf, OCEAN_AVE[1] + 8)} fill={walk} />
        <path
          d={band(CURB, roadHalf, OCEAN_AVE[1] + 8)}
          stroke={CITY_STONE_SHADE}
          strokeWidth="0.8"
          fill="none"
        />
        {SLOTS.filter((s) => s.side !== 0).map((slot) => (
          <PullIn
            key={`pull-${slot.groundY}`}
            side={slot.side as -1 | 1}
            y0={slot.groundY + 8}
            y1={slot.groundY + 28}
            worn={roadWorn}
          />
        ))}
        <path d={band(0, roadHalf)} fill={asphalt} />
        {CROSS_STREETS.map(([y0, y1]) => (
          <rect
            key={`join-${y0}`}
            x={roadL(y1) - CURB - 1}
            y={y0}
            width={roadHalf(y1) * 2 + 2 * CURB + 2}
            height={y1 - y0}
            fill={asphalt}
          />
        ))}
        {CROSS_STREETS.map(crosswalk)}
        <path
          d={`${band(0, medianHalf, loopY + 2)}`}
          fill={median}
          stroke={mix("#b6ad9d", CITY_STONE_LIGHT, progress)}
          strokeWidth="1.4"
        />
        <circle cx={BLVD_X} cy={loopY + 2} r={medianHalf(loopY + 2)} fill={median} />
        <path
          d={Array.from({ length: 22 }, (_, k) => {
            const y = loopY + 20 + k * 30;
            return `M${r2(BLVD_X - medianHalf(y) + 1.6)} ${y}q2 -3 4 0M${r2(BLVD_X + 1)} ${y + 12}q2 -3 4 0`;
          }).join("")}
          stroke={medianDark}
          strokeWidth="1"
          fill="none"
          opacity="0.7"
        />
        {progress > 0.5 && (
          <path
            d={Array.from({ length: 16 }, (_, k) => {
              const y = loopY + 34 + k * 42;
              return `M${r2(BLVD_X - 2.4)} ${y}h1.6M${r2(BLVD_X + 1.4)} ${y + 18}h1.6`;
            }).join("")}
            stroke={MARQUEE_RED}
            strokeWidth="2"
            strokeLinecap="round"
            opacity={r2((progress - 0.5) * 2)}
          />
        )}
        <path
          d={trackPath}
          stroke={mix("#a39d92", "#8a8883", progress)}
          strokeWidth="9"
          fill="none"
        />
        <path d={trackPath} stroke={rail} strokeWidth="6.6" fill="none" />
        <path
          d={trackPath}
          stroke={mix("#a39d92", "#8a8883", progress)}
          strokeWidth="5"
          fill="none"
        />
        <path
          d={`M${trackX(-1, MAP_H)} ${MAP_H}L${trackX(-1, loopY)} ${loopY}M${trackX(1, MAP_H)} ${MAP_H}L${trackX(1, loopY)} ${loopY}`}
          stroke="#3c3f42"
          strokeWidth="0.45"
          opacity={roadWorn ? 0.2 : 0.45}
          strokeDasharray={roadWorn ? "80 16 120 30" : undefined}
        />
        {([-1, 1] as const).map((side) => (
          <path
            key={`lane-${side}`}
            d={`M${r2(BLVD_X + side * (medianHalf(MAP_H) + 15))} ${MAP_H}L${r2(BLVD_X + side * (medianHalf(BLVD_TOP + 30) + 15))} ${BLVD_TOP + 30}`}
            stroke={LANE}
            strokeWidth="1"
            strokeDasharray={dashes}
            opacity={roadWorn ? 0.35 : 0.85}
          />
        ))}

        {roadWorn && (
          <g>
            {ROAD_CRACKS.map(([y, side]) => {
              const x = r2(side < 0 ? roadL(y) + 9 : roadR(y) - 12);
              return (
                <path
                  key={`crack-${y}`}
                  d={`M${x - 3} ${y - 3}l3 3 2-1 1 4 3 1`}
                  stroke={ASPHALT_DARK}
                  strokeWidth="0.9"
                  fill="none"
                />
              );
            })}
            {ROAD_CRACKS.filter((_, i) => i % 3 === 1).map(([y, side]) => (
              <ellipse
                key={`hole-${y}`}
                cx={r2(side < 0 ? roadL(y) + 12 : roadR(y) - 10)}
                cy={y + 9}
                rx="3.4"
                ry="1.5"
                fill={ASPHALT_DARK}
              />
            ))}
            {CROSS_STREETS.map(([y0]) =>
              [24, 70, 330, 364].map((x, i) => (
                <path
                  key={`scrack-${y0}-${x}`}
                  d={`M${x} ${y0 + 2}l2 4-3 3 2 3${i % 2 ? "l4 1" : ""}`}
                  stroke={ASPHALT_DARK}
                  strokeWidth="0.8"
                  fill="none"
                />
              )),
            )}
            {[
              [40, OCEAN_AVE[0] + 6],
              [250, OCEAN_AVE[0] + 12],
            ].map(([x, y]) => (
              <path
                key={`sand-${x}`}
                d={`M${x} ${y}q8 -4 16 -1q-5 4 -13 3z`}
                fill={sand}
                opacity="0.85"
              />
            ))}
          </g>
        )}

        {progress >= 0.5 && (
          <StringLights
            x1={roadL(BLVD_TOP + 6) - CURB}
            y1={BLVD_TOP - 8}
            x2={roadR(BLVD_TOP + 6) + CURB}
            y2={BLVD_TOP - 8}
            sag={5}
            count={12}
            lit
            glow={glow}
            r={1}
          />
        )}
        {progress >= 0.75 && (
          <g>
            {CROSS_STREETS.slice(0, 3).map(([y0], k) => (
              <Bunting
                key={`bunting-${y0}`}
                x1={roadL(y0) - CURB}
                y1={y0 - 16}
                x2={roadR(y0) + CURB}
                y2={y0 - 16}
                sag={5}
                count={9}
                size={3}
                colors={k % 2 ? [DECO_GOLD, DEEP_TEAL, CITY_CREAM] : CITY_FESTIVE}
              />
            ))}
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
        fill={DEEP_TEAL_DARK}
        opacity="0.92"
        fontFamily={SERIF}
      >
        PACIFIC CITY
      </text>
      <text
        x={MAP_W / 2}
        y="36"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
        fill={MIDNIGHT}
        fontFamily={SANS}
      >
        END OF THE ROUTE · TOWN 8
      </text>
    </svg>
  );
}
