import { useId, type ComponentType, type ReactNode, type SVGProps } from "react";
import { Bunting, Ripples, Rowboat, Sparkles } from "./bluebird-lake-kit";
import { ScrubTuft } from "./cedar-hollow-kit";
import { LampPost, Sedan, WorkTruck } from "./kit";
import { buildingJobs } from "./maple-falls";
import { GLOW_DEEP, GLOW_SOFT, GOLD, GRAY, LAWN, LAWN_DARK, mix, svgId } from "./palette";
import { RiversideCafe } from "./RiversideCafe";
import {
  BRICK_RED,
  BRICK_RED_DARK,
  COTTONWOOD,
  NAVY,
  NAVY_DARK,
  PLAINS_SKY,
  PRAIRIE,
  PRAIRIE_DARK,
  PRAIRIE_LIGHT,
  RIVER,
  RIVER_DEEP,
  RIVER_LIGHT,
  RIVERTON,
  RIVERTON_BUILDINGS,
  RIVERTON_LEVELS,
  ROPE,
  SANDBAR,
  STEAMBOAT,
} from "./riverton";
import {
  Barrel,
  Bollard,
  Boxcar,
  BrickWarehouse,
  CargoCrate,
  CobblePattern,
  CottonBale,
  Cottonwood,
  Crossbuck,
  GrainElevator,
  MooringLine,
  PrairieTuft,
  RailTrack,
  RIVERTON_FESTIVE,
  RivertonPill,
  RopeCoil,
  SANS,
  SERIF,
  StakeTruck,
  Wharf,
  Windmill,
} from "./riverton-kit";
import {
  RivertonDepot,
  RivertonFishMarket,
  RivertonInn,
  RivertonSteamboatLanding,
} from "./riverton-minis";
import { RivertonWelcomeSign } from "./RivertonWelcomeSign";

type BuildingArt = ComponentType<
  { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">
>;
type Pt = [number, number];

const MAP_W = 390;
const MAP_H = 900;
const HORIZON = 100;
const MAIN_Y = 212;
const ROAD_L = 192;
const ROAD_R = 208;
const SPUR_Y = 390;
const STREET_TOP = 400;
const STREET_BOTTOM = 424;
const WHARF_Y = 726;
const RIVER_TOP = 736;
const GRAIN_Y = 202;

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HAZE = "#e3e4da";
const soft = (hex: string, amount = 0.36) => mix(hex, HAZE, amount);

const MURK = "#7f8a78";
const MURK_DARK = "#6d7866";
const SCUM = "#8f9a62";
const DRY_GRASS = "#cdbd8c";
const DRY_GRASS_DARK = "#b5a274";
const BARE = "#cbb489";
const DUST_SKY = "#dcd5c4";
const HOLE = "#5b4535";

function LandingOnRiver(
  props: { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">,
) {
  return <RivertonSteamboatLanding {...props} water={false} />;
}

/**
 * Slot `i` holds Riverton building `i`. Looking west across the river, the café and the landing
 * stand on the wharf, the fish market just behind them, the inn on the mid-town street and the
 * depot by the main line at the top. `pillY` overrides the name pill for the landing on the water.
 */
const SLOTS: {
  art: BuildingArt;
  cx: number;
  width: number;
  groundY: number;
  pillY?: number;
  truck: [x: number, y: number, flip: boolean];
}[] = [
  { art: RiversideCafe, cx: 92, width: 176, groundY: 712, truck: [164, 731, false] },
  {
    art: LandingOnRiver,
    cx: 290,
    width: 200,
    groundY: 752,
    pillY: 762,
    truck: [164, 731, false],
  },
  { art: RivertonFishMarket, cx: 270, width: 170, groundY: 580, truck: [350, 624, true] },
  { art: RivertonInn, cx: 90, width: 150, groundY: 360, truck: [150, 420, true] },
  { art: RivertonDepot, cx: 98, width: 170, groundY: 184, truck: [240, 196, false] },
];

/** Street and wharf lamps as (x, y). */
const LAMPS: Pt[] = [
  [118, 436],
  [176, 436],
  [364, 436],
  [8, 733],
];
const TILTED_LAMPS: Record<number, number> = { 176: -9, 364: 8 };

/** Mooring bollards along the wharf's river edge, west of the landing. */
const BOLLARDS = [14, 46, 78, 110, 142, 176] as const;

/** Cottonwoods as (x, y, scale, soft): plains, mid-town, the levee and the near east bank. */
const TREES: [x: number, y: number, scale: number, soft: boolean][] = [
  [16, 150, 0.5, true],
  [196, 138, 0.46, true],
  [262, 152, 0.44, true],
  [182, 300, 0.42, false],
  [222, 302, 0.5, false],
  [12, 560, 0.55, false],
  [162, 574, 0.6, false],
  [24, 902, 0.62, false],
  [206, 906, 0.48, false],
  [372, 904, 0.66, false],
];

/** Bare, dusty patches at 0/40, as (x, y, rx, ry). */
const DRY_PATCHES: [x: number, y: number, rx: number, ry: number][] = [
  [60, 252, 30, 6],
  [300, 262, 24, 5],
  [40, 300, 20, 4],
  [150, 540, 22, 5],
  [262, 692, 18, 4],
  [340, 470, 16, 4],
];

/** Cracks in the Front Street cobbles at 0/40, as (x, y). */
const CRACKS: Pt[] = [
  [20, 410],
  [70, 416],
  [130, 406],
  [222, 414],
  [262, 408],
  [312, 418],
  [352, 410],
];

/** A cotton barge pushed upriver by a little diesel towboat; `derelict` is a half-sunk hulk. */
function CottonBarge({ x, y, derelict }: { x: number; y: number; derelict?: boolean }) {
  if (derelict) {
    return (
      <g transform={`rotate(-5 ${x} ${y})`}>
        <path d={`M${x - 20} ${y - 3}h34l4 3H${x - 22}z`} fill="#6e5a48" />
        <path d={`M${x - 18} ${y - 3}l2 -3h26l2 3`} stroke="#5a4a3c" strokeWidth="1" fill="none" />
        <path d={`M${x - 24} ${y + 1}h46`} stroke={MURK_DARK} strokeWidth="1.6" opacity="0.8" />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={x + 4} cy={y + 1} rx="30" ry="2" fill={RIVER_DEEP} opacity="0.6" />
      <path d={`M${x - 24} ${y - 5}h36v5H${x - 22}z`} fill="#5d5650" />
      <path d={`M${x - 24} ${y - 5}h36`} stroke={ROPE} strokeWidth="0.8" />
      {[-20, -12, -4, 4].map((dx) => (
        <CottonBale key={dx} x={x + dx + 2} y={y - 5} s={0.42} />
      ))}
      <path d={`M${x + 12} ${y}V${y - 8}h14l4 4v4z`} fill={STEAMBOAT} />
      <path d={`M${x + 12} ${y}h18`} stroke={NAVY} strokeWidth="1.6" />
      <rect
        x={x + 16}
        y={y - 13}
        width="8"
        height="5"
        fill={STEAMBOAT}
        stroke={NAVY}
        strokeWidth="0.5"
      />
      <rect x={x + 17} y={y - 12} width="2.4" height="2" fill={NAVY} />
      <rect x={x + 20.6} y={y - 12} width="2.4" height="2" fill={NAVY} />
      <path d={`M${x + 26} ${y - 8}v-7`} stroke="#2c333d" strokeWidth="1.6" />
      <path
        d={`M${x + 27} ${y - 16}c3-2 6-2 8-5`}
        stroke="#cfc8bc"
        strokeWidth="1.4"
        fill="none"
        opacity="0.7"
      />
      <path d={`M${x + 32} ${y - 1}c4 0 6 1 8 2`} stroke={RIVER_LIGHT} strokeWidth="0.8" />
    </g>
  );
}

export interface RivertonMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Riverton levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 4, Riverton, as a 1950s illustrated board of a Panhandle plains river port, seen looking
 * west from the east bank: the broad river runs across the foreground with the PRAIRIE BELLE
 * moored lengthwise at the landing, the plank wharf and the café and fish market face the
 * water, cobbled Front Street and the rail spur cross the town in front of the inn and the brick
 * cotton warehouses, and the main line and union depot run along the top against the open
 * plains. The crew's truck parks at the building being worked on. Sized for a 390 px phone.
 */
export function RivertonMap({ completedLevels, ...svg }: RivertonMapProps) {
  const id = svgId(useId());
  const levels = Math.max(0, Math.min(RIVERTON_LEVELS, Math.floor(completedLevels)));
  const progress = levels / RIVERTON_LEVELS;
  const current = Math.min(SLOTS.length - 1, Math.floor(levels / 8));
  const decay = 1 - progress;
  /** Neglect that is fully cleaned up once the town reaches `done` (0–1) of its progress. */
  const wearUntil = (done: number) => r2(clamp01(1 - progress / done));
  const river = mix(MURK, RIVER, r2(Math.pow(progress, 0.8)));
  const riverDeep = mix(MURK_DARK, RIVER_DEEP, r2(progress));
  const green = mix(PRAIRIE, LAWN, 0.45);
  const grass = mix(DRY_GRASS, green, r2(progress));
  const grassDark = mix(DRY_GRASS_DARK, mix(PRAIRIE_DARK, LAWN_DARK, 0.45), r2(progress));
  const wharfWorn = progress < 0.5;
  const spurWorn = progress < 0.6;
  const mainWorn = progress < 0.9;
  const streetWorn = progress < 0.4;

  const items: { y: number; node: ReactNode }[] = [];
  SLOTS.forEach((slot, i) => {
    const building = RIVERTON_BUILDINGS[i]!;
    const h = slot.width * 0.875;
    const top = slot.groundY - h * 0.9;
    const Art = slot.art;
    const jobs = buildingJobs(i, levels);
    const onWater = slot.art === LandingOnRiver;
    const left = slot.cx - slot.width / 2;
    const k = slot.width / 320;
    const waterline = r2(top + 256 * k);
    items.push({
      y: slot.groundY,
      node: (
        <g key={building.id} data-building={building.id} data-jobs={jobs}>
          {onWater ? (
            <ellipse
              cx={r2(left + 210 * k)}
              cy={waterline + 1}
              rx={r2(84 * k)}
              ry="2.6"
              fill={riverDeep}
              opacity="0.7"
            />
          ) : (
            <ellipse
              cx={slot.cx}
              cy={slot.groundY - 2}
              rx={slot.width * 0.47}
              ry="6"
              fill="rgb(60 38 24 / 0.26)"
            />
          )}
          <Art completedJobs={jobs} x={left} y={top} width={slot.width} height={h} />
        </g>
      ),
    });
    items.push({
      y: MAP_H,
      node: (
        <RivertonPill
          key={`${building.id}-label`}
          x={slot.cx}
          y={slot.pillY ?? slot.groundY + 6}
          label={`${building.shortName} · ${jobs}/8`}
          done={jobs === 8}
        />
      ),
    });
    if (jobs < 8 && !onWater) {
      const weeds = r2(1 - jobs / 8);
      items.push({
        y: slot.groundY + 1,
        node: (
          <g key={`${building.id}-weeds`} opacity={weeds}>
            <PrairieTuft x={r2(slot.cx - slot.width * 0.47)} y={slot.groundY + 1} s={0.6} dry />
            <ScrubTuft x={r2(slot.cx + slot.width * 0.46)} y={slot.groundY + 1} s={0.56} flip />
          </g>
        ),
      });
    }
  });

  const litLamps = Math.round(progress * LAMPS.length);
  LAMPS.forEach(([x, y], i) => {
    const lit = i < litLamps;
    const tilt = lit ? 0 : (TILTED_LAMPS[x] ?? 0);
    items.push({
      y,
      node: (
        <g key={`lamp-${x}-${y}`} transform={tilt ? `rotate(${tilt} ${x} ${y})` : undefined}>
          <LampPost x={x} y={y} lit={lit} scale={0.5} />
        </g>
      ),
    });
  });

  const ropesUp = progress >= 0.5;
  BOLLARDS.forEach((x, i) => {
    const y = WHARF_Y + 7;
    const worn = progress < 0.35 + (i % 4) * 0.08;
    const next = BOLLARDS[i + 1];
    items.push({
      y,
      node: (
        <g key={`bollard-${x}`}>
          <Bollard x={x} y={y} s={0.6} worn={worn} lean={worn ? (i % 2 ? 10 : -7) : 0} />
          {next !== undefined && (ropesUp || i % 3 !== 1) && (
            <MooringLine
              x1={x}
              y1={y - 5}
              x2={ropesUp ? next : r2(x + (next - x) * 0.45)}
              y2={ropesUp ? y - 5 : y - 1}
              sag={ropesUp ? 4 : 1}
              width={1}
              frayed={!ropesUp}
            />
          )}
        </g>
      ),
    });
  });

  TREES.forEach(([x, y, scale, isSoft], i) => {
    const wither = isSoft
      ? r2(wearUntil(0.6 + (i % 3) * 0.2) * 0.8)
      : wearUntil(0.5 + (i % 4) * 0.15);
    items.push({
      y,
      node: (
        <Cottonwood
          key={`tree-${x}-${y}`}
          x={x}
          y={y}
          scale={scale}
          soft={isSoft}
          wither={wither}
          flip={i % 2 === 1}
        />
      ),
    });
  });

  items.push({
    y: 351,
    node: (
      <BrickWarehouse
        key="wh-feed"
        x={366}
        y={352}
        w={46}
        h={40}
        label="FEED & SEED"
        wear={wearUntil(0.7)}
        soft
      />
    ),
  });
  items.push({
    y: 352,
    node: (
      <BrickWarehouse
        key="wh-cotton"
        x={280}
        y={352}
        w={120}
        h={60}
        label="PANHANDLE COTTON CO."
        wear={wearUntil(0.85)}
        soft
      />
    ),
  });
  items.push({
    y: 490,
    node: <RivertonWelcomeSign key="welcome" x={64} y={490} scale={0.6} wear={wearUntil(0.9)} />,
  });
  items.push({ y: 206, node: <Crossbuck key="xb-main" x={185} y={206} s={0.6} worn={mainWorn} /> });
  items.push({
    y: SPUR_Y - 6,
    node: <Crossbuck key="xb-spur" x={185} y={SPUR_Y - 6} s={0.6} worn={spurWorn} />,
  });
  items.push({
    y: SPUR_Y,
    node: (
      <Boxcar key="boxcar" x={318} y={SPUR_Y} s={0.62} wear={wearUntil(0.75)} label="ROCK ISLAND" />
    ),
  });
  items.push({
    y: GRAIN_Y,
    node: <GrainElevator key="elevator" x={304} y={GRAIN_Y} s={0.66} wear={wearUntil(0.8)} />,
  });
  items.push({
    y: 198,
    node: <Windmill key="windpump" x={370} y={198} s={0.5} wear={wearUntil(0.7)} />,
  });

  const cargo: { y: number; node: ReactNode }[] = [
    { y: 640, node: <CargoCrate key="c1" x={212} y={640} w={10} h={8} worn={wharfWorn} /> },
    { y: 642, node: <CargoCrate key="c2" x={224} y={642} w={9} h={7} worn={wharfWorn} /> },
    { y: 640, node: <CottonBale key="cb1" x={316} y={640} s={0.6} worn={wharfWorn} /> },
    { y: 642, node: <CottonBale key="cb2" x={328} y={642} s={0.6} worn={wharfWorn} /> },
    {
      y: 650,
      node: <Barrel key="b1" x={366} y={650} s={0.55} worn={wharfWorn} tipped={wharfWorn} />,
    },
    { y: 652, node: <Barrel key="b2" x={376} y={652} s={0.55} worn={wharfWorn} /> },
    { y: 506, node: <CottonBale key="cb3" x={128} y={506} s={0.6} worn={wharfWorn} /> },
    { y: 508, node: <CargoCrate key="c3" x={142} y={508} w={10} h={8} worn={wharfWorn} /> },
    { y: 510, node: <RopeCoil key="rc" x={114} y={510} s={0.55} worn={wharfWorn} /> },
  ];
  items.push(...cargo);

  if (decay > 0) {
    DRY_PATCHES.forEach(([x, y, rx], i) => {
      items.push({
        y,
        node: (
          <g key={`tuft-${x}-${y}`} opacity={r2(decay)}>
            <PrairieTuft x={r2(x - rx * 0.4)} y={y} s={0.55} dry />
            <PrairieTuft x={r2(x + rx * 0.3)} y={y + 1} s={0.46} dry flip={i % 2 === 0} />
          </g>
        ),
      });
    });
  }

  items.push({
    y: STREET_BOTTOM - 3,
    node: (
      <StakeTruck key="stake" x={282} y={STREET_BOTTOM - 3} scale={0.46} wear={wearUntil(0.65)} />
    ),
  });
  items.push({
    y: STREET_BOTTOM - 2,
    node: (
      <Sedan
        key="sedan"
        x={58}
        y={STREET_BOTTOM - 2}
        scale={0.44}
        flip
        body={progress >= 0.5 ? NAVY : "#8f9496"}
        bodyDark={progress >= 0.5 ? NAVY_DARK : "#75797b"}
      />
    ),
  });
  const [tx, ty, tflip] = SLOTS[current]!.truck;
  items.push({
    y: ty,
    node: <WorkTruck key="truck" x={tx} y={ty} scale={0.62} flip={tflip} marker />,
  });
  items.sort((a, b) => a.y - b.y);

  const boatsOut = progress >= 0.45;
  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label={`${RIVERTON.name} town map, ${levels} of ${RIVERTON_LEVELS} levels done`}
      {...svg}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(DUST_SKY, PLAINS_SKY, progress)} />
          <stop offset="1" stopColor={mix("#ece2cc", "#f3ead2", progress)} />
        </linearGradient>
        <linearGradient id={`${id}-land`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={grassDark} />
          <stop offset="0.25" stopColor={grass} />
          <stop offset="1" stopColor={grass} />
        </linearGradient>
        <linearGradient id={`${id}-river`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(river, RIVER_DEEP, 0.25)} />
          <stop offset="0.35" stopColor={river} />
          <stop offset="1" stopColor={riverDeep} />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.06" r="0.9">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.8" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.12" />
          <stop offset="1" stopColor={GLOW_DEEP} stopOpacity="0" />
        </radialGradient>
        <CobblePattern id={`${id}-cobble`} worn={streetWorn} />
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
        <path
          d={`M0 ${HORIZON}c40-5 80-6 120-3s90 2 130-2 100-3 140 1v8H0z`}
          fill={soft(PRAIRIE_LIGHT, 0.3)}
        />
        <path
          d={Array.from({ length: 16 }, (_, i) => {
            const x = 6 + i * 25 + (i % 3) * 4;
            return `M${x - 7} ${HORIZON}c0-6 4-9 7-9s7 3 7 9z`;
          }).join("")}
          fill={soft(COTTONWOOD, 0.55)}
        />

        {decay > 0 && (
          <g opacity={r2(decay)}>
            {DRY_PATCHES.map(([x, y, rx, ry]) => (
              <ellipse
                key={`bare-${x}-${y}`}
                cx={x}
                cy={y + 2}
                rx={rx}
                ry={ry}
                fill={BARE}
                opacity="0.85"
              />
            ))}
          </g>
        )}

        <path d={`M178 170H262V${MAIN_Y - 8}H178Z`} fill={`url(#${id}-cobble)`} opacity="0.9" />
        <rect
          x={ROAD_L}
          y={MAIN_Y - 8}
          width={ROAD_R - ROAD_L}
          height={STREET_TOP - MAIN_Y + 8}
          fill={`url(#${id}-cobble)`}
        />
        <path
          d={`M${ROAD_L} ${MAIN_Y - 8}V${STREET_TOP}M${ROAD_R} ${MAIN_Y - 8}V${STREET_TOP}`}
          stroke={streetWorn ? "#a39883" : "#e2d8c6"}
          strokeWidth="1.2"
        />
        <rect
          x="0"
          y={STREET_TOP}
          width={MAP_W}
          height={STREET_BOTTOM - STREET_TOP}
          fill={`url(#${id}-cobble)`}
        />
        <path
          d={`M0 ${STREET_TOP}H${MAP_W}M0 ${STREET_BOTTOM}H${MAP_W}`}
          stroke={streetWorn ? "#a39883" : "#e2d8c6"}
          strokeWidth="1.6"
        />
        {streetWorn && (
          <g>
            {CRACKS.map(([x, y]) => (
              <path
                key={`crack-${x}`}
                d={`M${x - 5} ${y - 2}l3 2 2-1 3 3 3-1`}
                stroke={HOLE}
                strokeWidth="0.8"
                fill="none"
                opacity="0.7"
              />
            ))}
            {CRACKS.filter((_, i) => i % 2 === 0).map(([x, y]) => (
              <ScrubTuft key={`cweed-${x}`} x={x + 4} y={y + 5} s={0.4} />
            ))}
            <path
              d="M96 408h8l1 5h-9zM240 414h7l-1 4h-6zM334 404h9l-1 5h-8zM198 300h6v4h-6z"
              fill="#7e735f"
              opacity="0.8"
            />
          </g>
        )}

        <RailTrack x1={-4} y1={MAIN_Y} x2={MAP_W + 4} y2={MAIN_Y} worn={mainWorn} />
        <RailTrack x1={-4} y1={SPUR_Y} x2={384} y2={SPUR_Y} worn={spurWorn} />
        <g>
          <rect x="384" y={SPUR_Y - 8} width="4" height="9" fill={spurWorn ? GRAY : BRICK_RED} />
          <path
            d={`M382 ${SPUR_Y - 7}h8`}
            stroke={spurWorn ? GRAY : BRICK_RED_DARK}
            strokeWidth="1.6"
          />
        </g>

        <rect
          x="0"
          y={RIVER_TOP}
          width={MAP_W}
          height={MAP_H - RIVER_TOP}
          fill={`url(#${id}-river)`}
        />
        <ellipse cx="330" cy="842" rx="26" ry="4" fill={mix("#cdbf9c", SANDBAR, progress)} />
        {decay > 0 && (
          <g opacity={r2(decay)}>
            <path
              d="M40 770c10-3 22-2 26 2-8 3-18 3-26-2zM180 800c10-3 18-2 22 2-6 3-16 3-22-2zM270 852c12-3 24-2 30 2-10 3-22 3-30-2zM120 856c8-2 14-1 18 2-6 2-12 2-18-2z"
              fill={SCUM}
              opacity="0.8"
            />
            <path
              d="M326 840l-6 -10M326 840l8 -8M320 830l-4 -2"
              stroke="#7a6a58"
              strokeWidth="1.2"
            />
          </g>
        )}
        {progress > 0 && (
          <g opacity={r2(progress)}>
            <Ripples
              lines={[
                [30, 790, 18],
                [96, 830, 16],
                [176, 772, 14],
                [214, 822, 20],
                [290, 800, 16],
                [360, 776, 14],
                [70, 864, 18],
                [262, 864, 16],
              ]}
              color={RIVER_LIGHT}
            />
            <Sparkles
              points={[
                [60, 806, 0.9],
                [200, 844, 1],
                [344, 818, 0.8],
              ]}
            />
          </g>
        )}
        <Wharf
          x={-2}
          y={WHARF_Y}
          w={MAP_W + 4}
          depth={7}
          legs={10}
          plank={3.4}
          worn={wharfWorn}
          broken={wharfWorn ? [9, 10, 31, 52, 77, 78] : []}
          water={riverDeep}
        />
        <CottonBarge
          x={progress >= 0.6 ? 132 : 62}
          y={progress >= 0.6 ? 810 : 792}
          derelict={progress < 0.6}
        />
        {boatsOut ? (
          <g>
            <Rowboat x={40} y={848} s={0.62} color={BRICK_RED} />
            <Rowboat x={236} y={854} s={0.6} color={NAVY} flip />
          </g>
        ) : (
          <g>
            <Rowboat x={300} y={884} s={0.6} beached />
            <path d="M226 852c6 2 14 2 20 0" stroke={MURK_DARK} strokeWidth="2" opacity="0.7" />
          </g>
        )}
        <path
          d={`M0 876c50-5 110-3 170-1s120 3 220-2V${MAP_H}H0Z`}
          fill={mix("#cbbd92", mix(PRAIRIE, LAWN, 0.35), progress)}
        />
        <path
          d="M0 876c50-5 110-3 170-1s120 3 220-2"
          stroke={mix("#bfae8a", SANDBAR, progress)}
          strokeWidth="3.4"
          fill="none"
        />

        {progress >= 0.75 && (
          <Bunting
            x1={118}
            y1={408}
            x2={364}
            y2={408}
            sag={8}
            count={22}
            size={3.4}
            colors={RIVERTON_FESTIVE}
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
        fill={NAVY_DARK}
        opacity="0.9"
        fontFamily={SERIF}
      >
        RIVERTON
      </text>
      <text
        x={MAP_W / 2}
        y="34"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
        fill={BRICK_RED_DARK}
        fontFamily={SANS}
      >
        PANHANDLE PLAINS RIVER PORT · TOWN 4
      </text>
    </svg>
  );
}
