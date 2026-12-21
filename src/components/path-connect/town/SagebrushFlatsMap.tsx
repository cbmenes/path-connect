import { type ComponentType, type ReactNode, type SVGProps } from "react";
import { Bunting } from "./bluebird-lake-kit";
import { WorkTruck } from "./kit";
import { RestoredAmbient } from "./ambient";
import { buildingJobs } from "./maple-falls";
import { FreightHouse } from "./FreightHouse";
import { FireStationNo1 } from "./FireStationNo1";
import { GLOW, GLOW_DEEP, GLOW_SOFT, GOLD, GRAY, mix, useMapSvgId } from "./palette";
import { Boxcar, Crossbuck, RailTrack, Windmill } from "./riverton-kit";
import {
  ASPHALT,
  ASPHALT_DARK,
  CABIN_MINT,
  CABIN_PINK,
  CABIN_YELLOW,
  DESERT_SAND,
  DESERT_SAND_DARK,
  DESERT_SAND_LIGHT,
  DESERT_SKY,
  DESERT_TURQUOISE,
  DUSK_PINK,
  DUSK_PINK_LIGHT,
  DUSK_SKY,
  MESA,
  MESA_DARK,
  MESA_LIGHT,
  SAGEBRUSH_FLATS,
  SAGEBRUSH_FLATS_BUILDINGS,
  SAGEBRUSH_FLATS_LEVELS,
} from "./sagebrush-flats";
import {
  AdobeHouse,
  CactusPylon,
  CarFront,
  CarRear,
  DesertGrass,
  FinnedSedan,
  HighwayLamp,
  PricklyPear,
  RailFence,
  SAGEBRUSH_FESTIVE,
  Sagebrush,
  SagebrushPill,
  Saguaro,
  SANS,
  SERIF,
  ServiceStation,
  TelephonePole,
  Tumbleweed,
  WaterTower,
} from "./sagebrush-flats-kit";
import { SagebrushFlatsWelcomeSign } from "./SagebrushFlatsWelcomeSign";
import { StarlightDriveIn } from "./StarlightDriveIn";
import { StarlightMotorCourt } from "./StarlightMotorCourt";
import { TrailwaysBusStation } from "./TrailwaysBusStation";

type BuildingArt = ComponentType<
  { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">
>;
type Pt = [number, number];

const MAP_W = 390;
const MAP_H = 980;
const HORIZON = 136;
const RAIL_Y = 842;
const SIDE_Y = 452;

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HAZE = "#efe3d2";
const soft = (hex: string, amount = 0.36) => mix(hex, HAZE, amount);

const DUST_SKY = "#ddd3c4";
const BLEACHED = "#d8cbb4";
const BLEACHED_DARK = "#c2b399";
const WORN_MESA = "#b89a88";
const FADED_ASPHALT = "#8d8780";
const HOLE = "#5b4535";
const DASH = "#f3dc96";

/** The highway centerline: dead straight, leaning from lower left toward the mesa gap. */
const roadX = (y: number) => r2(140 + 0.14 * (MAP_H - y));
/** Half the highway's width at `y`, pinching to a point where it meets the mesas. */
const roadHalf = (y: number) =>
  y >= 220
    ? r2(15 + (7 * (y - 220)) / (MAP_H - 220))
    : r2(3 + (12 * (y - HORIZON)) / (220 - HORIZON));
const roadL = (y: number) => r2(roadX(y) - roadHalf(y));
const roadR = (y: number) => r2(roadX(y) + roadHalf(y));

const ROAD_D = `M${roadL(MAP_H)} ${MAP_H}L${roadL(220)} 220L${roadL(HORIZON + 2)} ${HORIZON + 2}H${roadR(HORIZON + 2)}L${roadR(220)} 220L${roadR(MAP_H)} ${MAP_H}Z`;

/** The rail line: across the desert, over the highway, then curving into the freight siding. */
const RAIL: Pt[] = [
  [-4, RAIL_Y],
  [176, RAIL_Y],
  [186, 845],
  [193, 853],
  [197, 866],
  [198, 900],
  [201, 912],
  [212, 919],
  [240, 919],
];

/** Slot `i` holds Sagebrush Flats building `i`, from the freight house up to the fire station. */
const SLOTS: {
  art: BuildingArt;
  cx: number;
  width: number;
  groundY: number;
  side: -1 | 1;
  truck: [x: number, y: number, flip: boolean];
}[] = [
  { art: FreightHouse, cx: 290, width: 176, groundY: 920, side: 1, truck: [184, 948, false] },
  {
    art: TrailwaysBusStation,
    cx: 288,
    width: 150,
    groundY: 772,
    side: 1,
    truck: [206, 800, false],
  },
  { art: StarlightMotorCourt, cx: 78, width: 152, groundY: 630, side: -1, truck: [150, 660, true] },
  { art: StarlightDriveIn, cx: 94, width: 176, groundY: 470, side: -1, truck: [176, 500, true] },
  { art: FireStationNo1, cx: 96, width: 164, groundY: 300, side: -1, truck: [198, 330, true] },
];

/** Telephone poles along the east shoulder as (y); the wires sag pole to pole. */
const POLES = [178, 262, 352, 548, 640] as const;

/** Highway lamps on the west shoulder as (y). */
const LAMPS = [356, 540, 712, 884] as const;
const TILTED_LAMPS: Record<number, number> = { 540: -10, 884: 8 };

/** Saguaros as (x, y, scale, arms, soft). */
const SAGUAROS: [
  x: number,
  y: number,
  s: number,
  arms: "both" | "left" | "right" | "none",
  soft: boolean,
][] = [
  [22, 186, 0.32, "both", true],
  [128, 172, 0.26, "left", true],
  [300, 176, 0.28, "right", true],
  [372, 300, 0.42, "both", false],
  [244, 396, 0.36, "left", false],
  [370, 690, 0.4, "right", false],
  [118, 740, 0.38, "both", false],
  [24, 960, 0.44, "left", false],
  [178, 552, 0.3, "none", false],
];

/** Sagebrush and grass clumps as (x, y, scale). */
const BRUSH: [x: number, y: number, s: number][] = [
  [60, 214, 0.5],
  [172, 232, 0.44],
  [290, 230, 0.5],
  [354, 384, 0.5],
  [262, 520, 0.44],
  [370, 590, 0.5],
  [16, 700, 0.5],
  [92, 818, 0.54],
  [138, 900, 0.5],
  [372, 806, 0.5],
  [20, 540, 0.44],
  [196, 680, 0.4],
  [250, 300, 0.42],
  [60, 380, 0.4],
];

/** Bare, blown-out patches at 0/40, as (x, y, rx, ry). */
const DRY_PATCHES: [x: number, y: number, rx: number, ry: number][] = [
  [70, 222, 34, 6],
  [300, 236, 26, 5],
  [330, 392, 22, 5],
  [40, 706, 24, 5],
  [340, 820, 20, 4],
  [96, 910, 26, 5],
  [270, 580, 18, 4],
];

/** Cracks, potholes and blown sand across the highway at 0/40, as (y). */
const CRACKS = [248, 330, 410, 498, 586, 668, 742, 816, 884, 952] as const;
const DRIFTS = [286, 524, 700, 904] as const;

/** A paved pull-in off the highway shoulder in front of a building, `y0` to `y1`. */
function PullIn({
  x,
  y0,
  y1,
  side,
  worn,
}: {
  x: number;
  y0: number;
  y1: number;
  side: -1 | 1;
  worn: boolean;
}) {
  const e0 = side < 0 ? roadL(y0) : roadR(y0);
  const e1 = side < 0 ? roadL(y1) : roadR(y1);
  const q = side < 0 ? 4 : -4;
  const d = `M${e0} ${y0}H${x + q}q${-q} 0 ${-q} 4V${y1 - 4}q0 4 ${q} 4H${e1}Z`;
  return (
    <g>
      <path d={d} fill={worn ? BLEACHED_DARK : "#a49c94"} />
      <path d={d} stroke={worn ? "#a89a82" : "#e6dccb"} strokeWidth="1" fill="none" />
      {!worn &&
        [0.3, 0.62].map((f) => {
          const sx = r2(e0 + (x - e0) * f);
          return (
            <path
              key={f}
              d={`M${sx} ${y0 + 3}V${y1 - 3}`}
              stroke="#f3ead8"
              strokeWidth="0.8"
              opacity="0.8"
            />
          );
        })}
      {worn && (
        <path
          d={`M${r2((x + e0) / 2)} ${y0 + 5}l3 3-1 3 3 3M${r2(x + (e0 - x) * 0.2)} ${y1 - 6}l3-2 2 2`}
          stroke={HOLE}
          strokeWidth="0.7"
          fill="none"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/** A roadside billboard on two timber legs, ground center (`x`, `y`), 60 wide at `s` 1. */
function Billboard({ x, y, s = 1, wear }: { x: number; y: number; s?: number; wear: number }) {
  const t = clamp01(wear);
  const torn = t > 0.4;
  const board = mix("#f6ecd8", "#cfc4b2", r2(t));
  const ink = mix(MESA, GRAY, r2(0.7 * t));
  const band = mix(DESERT_TURQUOISE, GRAY, r2(0.7 * t));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.4" rx="30" ry="2" fill="rgb(80 48 28 / 0.2)" />
      {[-20, 20].map((lx) => (
        <rect
          key={lx}
          x={lx - 1.4}
          y="-26"
          width="2.8"
          height="26"
          fill={torn ? "#9a8a74" : "#7a5e44"}
        />
      ))}
      <path
        d="M-20 -12L20 -20M-20 -20L20 -12"
        stroke={torn ? "#9a8a74" : "#7a5e44"}
        strokeWidth="1"
      />
      <g transform={torn ? "rotate(3 -30 -26)" : undefined}>
        <rect
          x="-31"
          y="-46"
          width="62"
          height="22"
          fill={board}
          stroke={mix("#7a5e44", GRAY, r2(t))}
          strokeWidth="1"
        />
        <rect x="-31" y="-31" width="62" height="7" fill={band} />
        <text
          x="0"
          y="-38"
          textAnchor="middle"
          fontSize="6.6"
          fontWeight="800"
          fontStyle="italic"
          fontFamily={SERIF}
          fill={ink}
        >
          Starlight Motor Court
        </text>
        <text
          x="0"
          y="-26"
          textAnchor="middle"
          fontSize="4.2"
          fontWeight="800"
          letterSpacing="0.6"
          fontFamily={SANS}
          fill={board}
        >
          {torn ? (
            <>
              CAFÉ · P<tspan fillOpacity="0.2">O</tspan>OL · 2 MI
            </>
          ) : (
            "CAFÉ · POOL · 2 MI"
          )}
        </text>
        {torn && <path d="M10 -46l4 8-6 4 8 6v4h12v-22z" fill="#cfc4b2" />}
      </g>
    </g>
  );
}

/** Red mesas and buttes along the horizon, and the far ranges behind them. */
function Mesas({ progress, decay }: { progress: number; decay: number }) {
  const near = mix(WORN_MESA, MESA, progress);
  const nearDark = mix("#9c8072", MESA_DARK, progress);
  const rim = mix("#cdb6a6", MESA_LIGHT, progress);
  const far = soft(mix("#c4ad9e", DUSK_PINK, progress), 0.45);
  return (
    <g>
      <path
        d={`M0 ${HORIZON}V112L22 106L40 110L64 102L90 108H120L150 100L176 106L210 112L240 104L262 110L290 98L322 104L350 100L372 106L390 102V${HORIZON}Z`}
        fill={far}
      />
      <path d={`M0 ${HORIZON}V108H14L20 98H62L68 108H84L90 116H108L112 ${HORIZON}Z`} fill={near} />
      <path d={`M62 98L68 108H84L90 116H108L112 ${HORIZON}H72Z`} fill={nearDark} opacity="0.55" />
      <path d="M20 98H62" stroke={rim} strokeWidth="1.2" />
      <path
        d={`M150 ${HORIZON}L156 122H170L174 114H196L200 122H212L218 ${HORIZON}Z`}
        fill={soft(near, 0.25)}
      />
      <path
        d={`M272 ${HORIZON}L280 112L286 106H330L336 96H364L370 106H384L390 110V${HORIZON}Z`}
        fill={near}
      />
      <path d={`M364 96L370 106H384L390 110V${HORIZON}H352Z`} fill={nearDark} opacity="0.55" />
      <path d="M286 106H330M336 96H364" stroke={rim} strokeWidth="1.2" />
      <path
        d={`M228 ${HORIZON}L236 124L240 116H248L252 124L258 ${HORIZON}Z`}
        fill={soft(nearDark, 0.3)}
      />
      <path
        d="M24 112h30M30 120h40M296 116h22M300 124h40M344 112h24"
        stroke={nearDark}
        strokeWidth="0.8"
        opacity="0.45"
      />
      {decay > 0 && (
        <path
          d={`M0 ${HORIZON - 6}H${MAP_W}`}
          stroke={DUST_SKY}
          strokeWidth="10"
          opacity={r2(0.5 * decay)}
        />
      )}
    </g>
  );
}

export interface SagebrushFlatsMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Sagebrush Flats levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 5, Sagebrush Flats, as a 1950s illustrated board of a desert motor-court stop on the old
 * highway: red mesas and a dusk-pink sky along the top, and the straight two-lane highway with
 * its dashed center line running up the board from the lower left into the gap in the mesas.
 * The buildings spread along the roadside strip with open desert between them: the freight
 * house on its rail siding, the Trailways bus station, the Starlight Motor Court around its
 * courtyard with the giant cactus neon pylon beside it, the Starlight Drive-In screen tower and
 * Fire Station No. 1, with adobe homes on a side street, a service station and the water tower
 * set back softer behind. The crew's truck parks at the building being worked on. Sized for a
 * 390 px phone.
 */
export function SagebrushFlatsMap({ completedLevels, ...svg }: SagebrushFlatsMapProps) {
  const levels = Math.max(0, Math.min(SAGEBRUSH_FLATS_LEVELS, Math.floor(completedLevels)));
  const id = useMapSvgId("sagebrush-flats", levels);
  const progress = levels / SAGEBRUSH_FLATS_LEVELS;
  const current = Math.min(SLOTS.length - 1, Math.floor(levels / 8));
  const decay = 1 - progress;
  /** Neglect that is fully cleaned up once the town reaches `done` (0–1) of its progress. */
  const wearUntil = (done: number) => r2(clamp01(1 - progress / done));
  const sand = mix(BLEACHED, DESERT_SAND, r2(progress));
  const sandDark = mix(BLEACHED_DARK, DESERT_SAND_DARK, r2(progress));
  const asphalt = mix(FADED_ASPHALT, ASPHALT, r2(progress));
  const roadWorn = progress < 0.4;
  const railWorn = progress < 0.25;
  const pylonWear = wearUntil(0.6);
  const courtJobs = buildingJobs(2, levels);

  const items: { y: number; node: ReactNode }[] = [];
  SLOTS.forEach((slot, i) => {
    const building = SAGEBRUSH_FLATS_BUILDINGS[i]!;
    const h = slot.width * 0.875;
    const top = slot.groundY - h * 0.9;
    const Art = slot.art;
    const jobs = buildingJobs(i, levels);
    const left = slot.cx - slot.width / 2;
    items.push({
      y: slot.groundY,
      node: (
        <g key={building.id} data-building={building.id} data-jobs={jobs}>
          <ellipse
            cx={slot.cx}
            cy={slot.groundY - 2}
            rx={slot.width * 0.47}
            ry="6"
            fill="rgb(80 48 28 / 0.22)"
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
        </g>
      ),
    });
    items.push({
      y: MAP_H + 10,
      node: (
        <SagebrushPill
          key={`${building.id}-label`}
          x={slot.cx}
          y={slot.groundY + 6}
          label={`${building.shortName} · ${jobs}/8`}
          done={jobs === 8}
        />
      ),
    });
    if (jobs < 8) {
      const weeds = r2(1 - jobs / 8);
      items.push({
        y: slot.groundY + 1,
        node: (
          <g key={`${building.id}-weeds`} opacity={weeds}>
            <Sagebrush x={r2(slot.cx - slot.width * 0.47)} y={slot.groundY + 1} s={0.5} dry />
            <Tumbleweed x={r2(slot.cx + slot.width * 0.45)} y={slot.groundY + 1} s={0.5} />
          </g>
        ),
      });
    }
    if (jobs === 8 && i !== current) {
      const px =
        slot.side < 0 ? r2(roadL(slot.groundY + 30) - 22) : r2(roadR(slot.groundY + 30) + 22);
      items.push({
        y: slot.groundY + 30,
        node: (
          <FinnedSedan
            key={`parked-${i}`}
            x={px}
            y={slot.groundY + 30}
            scale={0.36}
            flip={slot.side > 0}
            body={[DUSK_PINK, DESERT_TURQUOISE, "#e9d8a6", "#c9503f", CABIN_MINT][i]}
          />
        ),
      });
    }
  });

  items.push({
    y: 642,
    node: (
      <CactusPylon
        key="pylon"
        x={162}
        y={642}
        s={0.62}
        dir={-1}
        wear={pylonWear}
        lit={courtJobs === 8}
        neon={`${id}-neon`}
        glow={`${id}-glow`}
      />
    ),
  });

  const litLamps = Math.round(progress * LAMPS.length);
  LAMPS.forEach((y, i) => {
    const x = r2(roadL(y) - 7);
    const lit = i < litLamps;
    const tilt = lit ? 0 : (TILTED_LAMPS[y] ?? 0);
    items.push({
      y,
      node: (
        <HighwayLamp
          key={`lamp-${y}`}
          x={x}
          y={y}
          s={0.62}
          dir={1}
          lit={lit}
          lean={tilt}
          glow={`${id}-glow`}
        />
      ),
    });
  });

  const poleTops: Pt[] = POLES.map((y) => [r2(roadR(y) + 22), r2(y - 42 * 0.6)]);
  POLES.forEach((y, i) => {
    const worn = progress < 0.3 + (i % 3) * 0.12;
    items.push({
      y,
      node: (
        <TelephonePole
          key={`pole-${y}`}
          x={r2(roadR(y) + 22)}
          y={y}
          s={0.6}
          lean={worn && i % 2 ? 6 : 0}
          worn={worn}
        />
      ),
    });
  });

  SAGUAROS.forEach(([x, y, s, arms, isSoft], i) => {
    items.push({
      y,
      node: (
        <Saguaro
          key={`saguaro-${x}-${y}`}
          x={x}
          y={y}
          s={s}
          arms={arms}
          soft={isSoft}
          wither={isSoft ? r2(wearUntil(0.8) * 0.7) : wearUntil(0.5 + (i % 4) * 0.12)}
          bloom={progress >= 0.85 && !isSoft && i % 2 === 0}
          flip={i % 2 === 1}
        />
      ),
    });
  });

  BRUSH.forEach(([x, y, s], i) => {
    const dry = progress < 0.35 + (i % 4) * 0.12;
    items.push({
      y,
      node:
        i % 3 === 2 ? (
          <PricklyPear
            key={`brush-${x}-${y}`}
            x={x}
            y={y}
            s={s * 0.8}
            dry={dry}
            bloom={!dry && progress >= 0.8}
            flip={i % 2 === 1}
          />
        ) : i % 3 === 1 ? (
          <DesertGrass key={`brush-${x}-${y}`} x={x} y={y} s={s} green={!dry} flip={i % 2 === 0} />
        ) : (
          <Sagebrush key={`brush-${x}-${y}`} x={x} y={y} s={s} dry={dry} flip={i % 2 === 0} />
        ),
    });
  });

  if (decay > 0) {
    DRY_PATCHES.forEach(([x, y, rx], i) => {
      items.push({
        y,
        node: (
          <g key={`tumble-${x}-${y}`} opacity={r2(decay)}>
            <Tumbleweed x={r2(x - rx * 0.4)} y={y} s={0.5} />
            <Sagebrush x={r2(x + rx * 0.3)} y={y + 1} s={0.4} dry flip={i % 2 === 0} />
          </g>
        ),
      });
    });
  }

  items.push(
    {
      y: 432,
      node: (
        <AdobeHouse
          key="adobe-1"
          x={276}
          y={432}
          w={44}
          h={24}
          wear={wearUntil(0.7)}
          soft
          label="TRADING POST"
        />
      ),
    },
    {
      y: 436,
      node: <AdobeHouse key="adobe-2" x={340} y={436} w={38} h={22} wear={wearUntil(0.8)} soft />,
    },
    {
      y: 494,
      node: (
        <AdobeHouse
          key="adobe-3"
          x={302}
          y={494}
          w={40}
          h={22}
          wear={wearUntil(0.75)}
          soft
          wall="#e3c2a0"
          flip
        />
      ),
    },
    {
      y: 498,
      node: (
        <AdobeHouse
          key="adobe-4"
          x={362}
          y={498}
          w={34}
          h={20}
          wear={wearUntil(0.9)}
          soft
          door={MESA}
        />
      ),
    },
    {
      y: 606,
      node: (
        <ServiceStation
          key="gas"
          x={306}
          y={606}
          s={0.66}
          wear={wearUntil(0.65)}
          soft
          lit={progress >= 0.65}
        />
      ),
    },
    {
      y: 350,
      node: <WaterTower key="tower" x={334} y={350} s={0.74} wear={wearUntil(0.85)} />,
    },
    {
      y: 214,
      node: <Windmill key="windmill" x={360} y={214} s={0.36} wear={wearUntil(0.7)} soft />,
    },
    {
      y: 182,
      node: (
        <g key="village">
          <AdobeHouse x={44} y={172} w={26} h={14} wear={wearUntil(0.9)} soft />
          <AdobeHouse x={78} y={178} w={22} h={12} wear={wearUntil(0.9)} soft wall="#e0bf9c" />
          <AdobeHouse x={170} y={196} w={30} h={15} wear={wearUntil(0.8)} soft label="CAFE" />
          <AdobeHouse
            x={318}
            y={176}
            w={24}
            h={12}
            wear={wearUntil(0.9)}
            soft
            wall="#e0bf9c"
            flip
          />
        </g>
      ),
    },
    {
      y: 244,
      node: (
        <g key="east-row">
          <AdobeHouse x={318} y={236} w={34} h={18} wear={wearUntil(0.85)} soft door={MESA} />
          <AdobeHouse x={70} y={240} w={30} h={16} wear={wearUntil(0.85)} soft flip />
        </g>
      ),
    },
    {
      y: 284,
      node: <Billboard key="billboard" x={300} y={284} s={0.82} wear={wearUntil(0.7)} />,
    },
    {
      y: 748,
      node: (
        <SagebrushFlatsWelcomeSign key="welcome" x={60} y={748} scale={0.5} wear={wearUntil(0.9)} />
      ),
    },
    {
      y: 896,
      node: (
        <AdobeHouse
          key="curios"
          x={62}
          y={896}
          w={64}
          h={30}
          wear={wearUntil(0.55)}
          label="CURIOS · ROCKS"
          wall="#e6c49e"
        />
      ),
    },
    {
      y: 836,
      node: <Crossbuck key="xbuck-w" x={roadL(836) - 8} y={836} s={0.56} worn={railWorn} />,
    },
    {
      y: 856,
      node: <Crossbuck key="xbuck-e" x={roadR(856) + 7} y={856} s={0.56} worn={railWorn} />,
    },
    {
      y: RAIL_Y + 4,
      node: (
        <Boxcar
          key="boxcar"
          x={52}
          y={RAIL_Y + 4}
          s={0.5}
          wear={wearUntil(0.75)}
          label="SANTA FE"
        />
      ),
    },
  );

  if (progress < 0.5) {
    items.push({
      y: 970,
      node: (
        <FinnedSedan
          key="wreck"
          x={128}
          y={970}
          scale={0.38}
          body="#9aa3a0"
          wear={r2(clamp01(1 - progress / 0.5))}
        />
      ),
    });
  }
  if (progress >= 0.3) {
    items.push(
      {
        y: 600,
        node: <CarRear key="car-up" x={r2(roadX(600) + 7)} y={600} s={0.82} body={DUSK_PINK} />,
      },
      {
        y: 260,
        node: <CarRear key="car-up-far" x={r2(roadX(260) + 5)} y={260} s={0.6} body={CABIN_MINT} />,
      },
    );
  }
  if (progress >= 0.6) {
    items.push(
      {
        y: 392,
        node: (
          <CarFront
            key="car-down"
            x={r2(roadX(392) - 7)}
            y={392}
            s={0.74}
            body={DESERT_TURQUOISE}
          />
        ),
      },
      {
        y: 734,
        node: (
          <CarFront
            key="car-down-near"
            x={r2(roadX(734) - 8)}
            y={734}
            s={0.88}
            body={CABIN_YELLOW}
            top={CABIN_PINK}
          />
        ),
      },
    );
  }

  const [tx, ty, tflip] = SLOTS[current]!.truck;
  items.push({
    y: ty,
    node: <WorkTruck key="truck" x={tx} y={ty} scale={0.58} flip={tflip} marker />,
  });
  items.sort((a, b) => a.y - b.y);

  const dashes = roadWorn ? "7 6 4 14 9 7 3 18" : "9 8";
  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label={`${SAGEBRUSH_FLATS.name} town map, ${levels} of ${SAGEBRUSH_FLATS_LEVELS} levels done`}
      {...svg}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(DUST_SKY, "#a9cbd3", progress)} />
          <stop offset="0.45" stopColor={mix("#e2d8c9", DESERT_SKY, progress)} />
          <stop offset="0.78" stopColor={mix("#e9dccb", DUSK_SKY, progress)} />
          <stop offset="1" stopColor={mix("#ede2d2", DUSK_PINK_LIGHT, progress)} />
        </linearGradient>
        <linearGradient id={`${id}-land`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(sandDark, DUSK_PINK, r2(0.18 * progress))} />
          <stop offset="0.25" stopColor={sand} />
          <stop offset="1" stopColor={mix(sand, DESERT_SAND_LIGHT, 0.2)} />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-sun`} cx="0.24" cy="0.12" r="0.9">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.7" />
          <stop offset="0.5" stopColor={DUSK_PINK} stopOpacity="0.1" />
          <stop offset="1" stopColor={DUSK_PINK} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-neon`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id={`${id}-tint`} x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="saturate" values={(0.72 + 0.28 * progress).toFixed(3)} />
          <feComponentTransfer>
            <feFuncR type="linear" slope={(0.94 + 0.08 * progress).toFixed(3)} />
            <feFuncG type="linear" slope={(0.93 + 0.06 * progress).toFixed(3)} />
            <feFuncB type="linear" slope={(0.94 + 0.03 * progress).toFixed(3)} />
          </feComponentTransfer>
        </filter>
      </defs>
      <g filter={`url(#${id}-tint)`}>
        <rect width={MAP_W} height={MAP_H} fill={`url(#${id}-land)`} />
        <rect width={MAP_W} height={HORIZON} fill={`url(#${id}-sky)`} />
        {progress > 0 && (
          <g opacity={r2(progress)}>
            <path d={`M0 72H${MAP_W}V${HORIZON}H0Z`} fill={DUSK_PINK} opacity="0.22" />
            <circle cx="92" cy="104" r="16" fill="#fbe3b8" />
            <circle cx="92" cy="104" r="22" fill="#fbe3b8" opacity="0.35" />
            <path
              d="M28 58h34M300 64h46M220 52h28"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path
              d="M330 30l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z"
              fill="white"
              opacity="0.9"
            />
          </g>
        )}
        <Mesas progress={progress} decay={decay} />

        {decay > 0 && (
          <g opacity={r2(decay)}>
            {DRY_PATCHES.map(([x, y, rx, ry]) => (
              <ellipse
                key={`bare-${x}-${y}`}
                cx={x}
                cy={y + 2}
                rx={rx}
                ry={ry}
                fill={BLEACHED_DARK}
                opacity="0.7"
              />
            ))}
          </g>
        )}
        <path
          d="M14 260c10-2 22-2 30 0M320 280c10-2 18-2 26 0M240 640c12-2 22-2 30 0M30 820c10-2 20-2 28 0M330 930c10-2 20-2 28 0M150 470c8-2 14-2 20 0"
          stroke={sandDark}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />

        <path
          d={`M${roadR(SIDE_Y - 6)} ${SIDE_Y - 6}H${MAP_W}V${SIDE_Y + 6}H${roadR(SIDE_Y + 6)}Z`}
          fill={roadWorn ? BLEACHED_DARK : "#cdb48f"}
        />
        <path
          d={`M${roadR(SIDE_Y - 6)} ${SIDE_Y - 6}H${MAP_W}M${roadR(SIDE_Y + 6)} ${SIDE_Y + 6}H${MAP_W}`}
          stroke={roadWorn ? "#a89a82" : "#b89c76"}
          strokeWidth="0.8"
        />

        {SLOTS.map((slot, i) => (
          <PullIn
            key={`pull-${i}`}
            x={
              slot.side < 0 ? r2(roadL(slot.groundY + 24) - 60) : r2(roadR(slot.groundY + 24) + 60)
            }
            y0={slot.groundY + 13}
            y1={slot.groundY + 35}
            side={slot.side}
            worn={roadWorn}
          />
        ))}

        <path d={ROAD_D} fill={asphalt} />
        <path
          d={`M${roadL(MAP_H)} ${MAP_H}L${roadL(220)} 220L${roadL(HORIZON + 2)} ${HORIZON + 2}M${roadR(HORIZON + 2)} ${HORIZON + 2}L${roadR(220)} 220L${roadR(MAP_H)} ${MAP_H}`}
          stroke={roadWorn ? sandDark : mix(ASPHALT_DARK, "#e6dccb", 0.5)}
          strokeWidth="1.4"
          fill="none"
        />
        {!roadWorn && (
          <path
            d={`M${roadL(MAP_H) + 3} ${MAP_H}L${roadL(220) + 2} 220M${roadR(MAP_H) - 3} ${MAP_H}L${roadR(220) - 2} 220`}
            stroke="#ece4d4"
            strokeWidth="0.8"
            opacity={r2(0.4 + 0.5 * progress)}
          />
        )}
        <path
          d={`M${roadX(MAP_H)} ${MAP_H}L${roadX(220)} 220`}
          stroke={DASH}
          strokeWidth="1.6"
          strokeDasharray={dashes}
          opacity={roadWorn ? 0.45 : 0.95}
        />
        <path
          d={`M${roadX(220)} 220L${roadX(HORIZON + 4)} ${HORIZON + 4}`}
          stroke={DASH}
          strokeWidth="0.8"
          strokeDasharray="4 5"
          opacity={roadWorn ? 0.35 : 0.85}
        />
        {roadWorn && (
          <g>
            {CRACKS.map((y, i) => {
              const x = r2(roadX(y) + (i % 2 ? 7 : -8));
              return (
                <path
                  key={`crack-${y}`}
                  d={`M${x - 5} ${y - 3}l3 3 3-1 1 4 4 1`}
                  stroke={ASPHALT_DARK}
                  strokeWidth="0.9"
                  fill="none"
                />
              );
            })}
            {CRACKS.filter((_, i) => i % 3 === 1).map((y) => (
              <ellipse
                key={`hole-${y}`}
                cx={r2(roadX(y) - 4)}
                cy={y + 8}
                rx="4"
                ry="1.8"
                fill={ASPHALT_DARK}
              />
            ))}
            {DRIFTS.map((y, i) => (
              <path
                key={`drift-${y}`}
                d={`M${r2(roadL(y) - 6)} ${y}q${r2(roadHalf(y))} -5 ${r2(roadHalf(y) * 2 + 2)} -2q-${r2(roadHalf(y) * 0.6)} 6 -${r2(roadHalf(y) * 1.4)} 4z`}
                fill={sand}
                opacity={i % 2 ? 0.95 : 0.8}
              />
            ))}
            <Tumbleweed x={r2(roadX(612) + 4)} y={612} s={0.5} />
          </g>
        )}

        {RAIL.slice(1).map((p, i) => {
          const a = RAIL[i]!;
          return (
            <RailTrack key={`rail-${i}`} x1={a[0]} y1={a[1]} x2={p[0]} y2={p[1]} worn={railWorn} />
          );
        })}
        <RailFence x1={232} x2={MAP_W} y={SIDE_Y - 22} worn={progress < 0.45} />
        <RailFence x1={0} x2={88} y={RAIL_Y - 16} worn={progress < 0.45} />

        <path
          d={poleTops
            .slice(1)
            .map(([x, y], i) => {
              const [ax, ay] = poleTops[i]!;
              const sag = r2(Math.abs(y - ay) * 0.05 + 3);
              return `M${ax - 4} ${ay}Q${r2((ax + x) / 2 - 4)} ${r2((ay + y) / 2 + sag)} ${x - 4} ${y}M${ax + 4} ${ay}Q${r2((ax + x) / 2 + 4)} ${r2((ay + y) / 2 + sag)} ${x + 4} ${y}`;
            })
            .join("")}
          stroke="#4a3a2e"
          strokeWidth="0.5"
          fill="none"
          opacity={progress < 0.3 ? 0.35 : 0.6}
        />

        {progress >= 0.75 && (
          <Bunting
            x1={r2(roadR(SIDE_Y) + 4)}
            y1={SIDE_Y - 26}
            x2={300}
            y2={SIDE_Y - 30}
            sag={5}
            count={8}
            size={3.2}
            colors={SAGEBRUSH_FESTIVE}
          />
        )}
        {items.map((item) => item.node)}
        <rect width={MAP_W} height={MAP_H} fill={`url(#${id}-sun)`} opacity={progress} />
      </g>
      <rect
        width={MAP_W}
        height={MAP_H}
        fill={GRAY}
        opacity={((1 - progress) * 0.1).toFixed(3)}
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
        y="22"
        textAnchor="middle"
        fontSize="15"
        fontWeight="800"
        letterSpacing="1.4"
        fill={MESA_DARK}
        opacity="0.9"
        fontFamily={SERIF}
      >
        SAGEBRUSH FLATS
      </text>
      <text
        x={MAP_W / 2}
        y="34"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
        fill="#2f6b65"
        fontFamily={SANS}
      >
        DESERT MOTOR-COURT STOP · TOWN 5
      </text>
    </svg>
  );
}
