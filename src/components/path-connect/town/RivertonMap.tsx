import { useId, type ComponentType, type ReactNode, type SVGProps } from "react";
import { Bunting, Ripples, Rowboat, Sparkles } from "./bluebird-lake-kit";
import { ScrubTuft } from "./cedar-hollow-kit";
import { LampPost, Sedan, WorkTruck } from "./kit";
import { buildingJobs } from "./maple-falls";
import {
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  LAWN,
  LAWN_DARK,
  mix,
  svgId,
  WOOD,
  WOOD_DARK,
} from "./palette";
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
  RIVER_DARK,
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
const MAIN_Y = 254;
const STREET_L = 178;
const STREET_R = 200;
const STREET_TOP = 244;
const SPUR_X = 216;
const STRIP_L = 224;
const BANK_X = 256;
const STRIP_TOP = 292;
const STRIP_BOTTOM = 850;
const ROAD_Y = 392;
const APRON_Y = 620;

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
const PLANK = "#b9a98d";
const PLANK_DARK = "#9a8a70";
const HOLE = "#5b4535";
const STEEL = "#56606e";
const RUST = "#8a5a3a";

/** The rail spur off the main line, curving down behind the wharf to the barge-transfer slip. */
const SPUR: Pt[] = [
  [270, MAIN_Y],
  [254, 254],
  [240, 262],
  [229, 274],
  [221, 288],
  [SPUR_X, 304],
  [SPUR_X, 800],
  [218, 818],
  [225, 836],
  [238, 851],
  [254, 860],
  [270, 864],
  [338, 864],
];

const RIVER_D = `M304 ${HORIZON}C292 150 262 196 ${BANK_X + 2} ${MAIN_Y + 12}L${BANK_X} ${MAP_H}H364L362 ${MAIN_Y + 12}C360 196 352 150 346 ${HORIZON}Z`;
const FAR_BANK_D = `M346 ${HORIZON}C352 150 360 196 362 ${MAIN_Y + 12}L364 ${MAP_H}H${MAP_W}V${HORIZON}Z`;

/** Slot `i` holds Riverton building `i`, from the café at the foot of Front Street to the depot. */
const SLOTS: {
  art: BuildingArt;
  cx: number;
  width: number;
  groundY: number;
  truck: [x: number, y: number, flip: boolean];
}[] = [
  { art: RiversideCafe, cx: 88, width: 168, groundY: 852, truck: [150, 884, true] },
  { art: RivertonSteamboatLanding, cx: 306, width: 180, groundY: 652, truck: [212, 640, false] },
  { art: RivertonFishMarket, cx: 88, width: 162, groundY: 690, truck: [150, 718, true] },
  { art: RivertonInn, cx: 88, width: 160, groundY: 528, truck: [150, 552, true] },
  { art: RivertonDepot, cx: 98, width: 168, groundY: 224, truck: [222, 226, false] },
];

/** Wharf lamps along the river edge as (y), clear of the landing. */
const LAMPS = [326, 412, 492, 690, 766, 834] as const;
const TILTED_LAMPS: Record<number, number> = { 412: -9, 766: 8 };

/** Mooring bollards along the wharf edge as (y); neighbors are roped together. */
const BOLLARDS = [306, 346, 386, 436, 476, 516, 684, 724, 764, 804] as const;

/** Far-bank and riverside cottonwoods as (x, y, scale, soft). */
const TREES: [x: number, y: number, scale: number, soft: boolean][] = [
  [12, 134, 0.5, true],
  [206, 142, 0.5, true],
  [262, 196, 0.62, false],
  [280, 150, 0.46, true],
  [372, 140, 0.5, true],
  [380, 304, 0.6, true],
  [380, 392, 0.66, true],
  [376, 540, 0.62, true],
  [382, 690, 0.7, true],
  [378, 840, 0.66, true],
  [8, 332, 0.56, false],
  [166, 334, 0.5, false],
];

/** Bare, dusty patches on the plains at 0/40, as (x, y, rx, ry). */
const DRY_PATCHES: [x: number, y: number, rx: number, ry: number][] = [
  [60, 274, 30, 6],
  [150, 290, 22, 5],
  [120, 426, 28, 5],
  [30, 600, 18, 4],
  [240, 220, 22, 5],
  [376, 470, 10, 4],
];

/** Cracks and weed tufts in the cobbles at 0/40, as (x, y). */
const CRACKS: Pt[] = [
  [184, 300],
  [194, 362],
  [186, 448],
  [196, 520],
  [183, 604],
  [192, 700],
  [188, 770],
  [195, 846],
];

/** The steel Pratt-truss railroad bridge carrying the main line across the river. */
function TrussBridge({ wear }: { wear: number }) {
  const steel = mix(STEEL, RUST, wear);
  const deck = MAIN_Y + 4;
  const top = MAIN_Y - 18;
  const spans: [number, number][] = [
    [BANK_X + 2, 322],
    [322, 388],
  ];
  return (
    <g>
      {[322].map((px) => (
        <g key={px}>
          <path d={`M${px - 5} ${deck}h10l2 16h-14z`} fill={mix("#b8ad9c", "#a39886", wear)} />
          <path
            d={`M${px - 6} ${deck + 12}h12`}
            stroke={mix(RIVER_DARK, MURK_DARK, wear)}
            strokeWidth="1.6"
          />
        </g>
      ))}
      <path d={`M${BANK_X - 4} ${deck}h10l-2 12h-10z`} fill="#b8ad9c" />
      <rect
        x={BANK_X}
        y={deck - 1}
        width={MAP_W - BANK_X}
        height="4"
        fill={mix("#4a4d52", "#6a5848", wear)}
      />
      {spans.map(([a, b]) => {
        const n = 6;
        const step = (b - a) / n;
        let d = `M${a} ${deck}L${r2(a + step)} ${top}H${r2(b - step)}L${b} ${deck}`;
        for (let i = 1; i < n; i++) {
          const x = r2(a + step * i);
          d += `M${x} ${top}V${deck}`;
          if (i < n / 2) d += `M${x} ${top}L${r2(x + step)} ${deck}`;
          else if (i > n / 2) d += `M${x} ${top}L${r2(x - step)} ${deck}`;
        }
        return (
          <g key={a}>
            <path d={d} stroke={steel} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
            <path d={`M${r2(a + step)} ${top}H${r2(b - step)}`} stroke={steel} strokeWidth="2.6" />
          </g>
        );
      })}
      {wear > 0.5 && (
        <path d="M290 240l4 4M346 238l3 5" stroke={HOLE} strokeWidth="0.8" opacity="0.6" />
      )}
    </g>
  );
}

/** A cotton barge pushed upriver by a little diesel towboat; `derelict` is a half-sunk hulk. */
function CottonBarge({ x, y, derelict }: { x: number; y: number; derelict?: boolean }) {
  if (derelict) {
    return (
      <g transform={`rotate(-8 ${x} ${y})`}>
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
    </g>
  );
}

/** The plank wharf strip along the left bank: planks laid across, a tarred fascia and piles. */
function WharfStrip({ worn }: { worn: boolean }) {
  const lines = Array.from(
    { length: Math.floor((STRIP_BOTTOM - STRIP_TOP) / 4) },
    (_, i) => `M${STRIP_L} ${STRIP_TOP + 2 + i * 4}H${BANK_X}`,
  ).join("");
  return (
    <g>
      <rect
        x={STRIP_L}
        y={STRIP_TOP}
        width={BANK_X - STRIP_L}
        height={STRIP_BOTTOM - STRIP_TOP}
        fill={worn ? PLANK : "#c8ab84"}
      />
      <path d={lines} stroke={worn ? PLANK_DARK : WOOD} strokeWidth="0.5" opacity="0.7" />
      <path d={`M${BANK_X} ${STRIP_TOP}V${STRIP_BOTTOM}`} stroke={WOOD_DARK} strokeWidth="2.4" />
      <path
        d={Array.from({ length: 28 }, (_, i) => `M${BANK_X + 1} ${STRIP_TOP + 6 + i * 20}v6`).join(
          "",
        )}
        stroke="#4a3a2e"
        strokeWidth="3"
      />
      {worn && (
        <path
          d="M232 342h12v4h-12zM240 458h14v4h-14zM228 586h10v4h-10zM236 742h16v4h-16zM230 820h12v4h-12z"
          fill={HOLE}
          opacity="0.7"
        />
      )}
    </g>
  );
}

export interface RivertonMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Riverton levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 4, Riverton, as a 1950s illustrated board of a Panhandle plains river port: the main
 * line along the top with the union depot and a steel truss bridge over the river, a cobbled
 * Front Street running down the left bank past brick warehouses, the café, fish market and
 * inn, a rail spur and plank wharf between the street and the water, the steamboat landing
 * with the PRAIRIE BELLE tied up, and a barge-transfer slip with a boxcar at the foot of the
 * spur. The crew's truck parks at the building being worked on. Sized for a 390 px phone.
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
    const onWater = slot.art === RivertonSteamboatLanding;
    const left = slot.cx - slot.width / 2;
    const deckLine = r2(top + (221 / 280) * h);
    const waterline = r2(top + (231 / 280) * h);
    items.push({
      y: slot.groundY,
      node: (
        <g key={building.id} data-building={building.id} data-jobs={jobs}>
          {onWater ? (
            <>
              <clipPath id={`${id}-landing`}>
                <path
                  d={`M${left} ${r2(top)}H${left + slot.width}V${waterline}H${BANK_X}V${deckLine}H${left}Z`}
                />
              </clipPath>
              <ellipse
                cx={r2(left + (222 / 320) * slot.width)}
                cy={waterline + 1.4}
                rx="48"
                ry="3"
                fill={riverDeep}
                opacity="0.7"
              />
            </>
          ) : (
            <ellipse
              cx={slot.cx}
              cy={slot.groundY - 2}
              rx={slot.width * 0.47}
              ry="6"
              fill="rgb(60 38 24 / 0.26)"
            />
          )}
          <g clipPath={onWater ? `url(#${id}-landing)` : undefined}>
            <Art completedJobs={jobs} x={left} y={top} width={slot.width} height={h} />
          </g>
          {onWater && (
            <path
              d={`M${BANK_X + 4} ${waterline + 1}h${r2(slot.width - 40)}`}
              stroke={mix(MURK_DARK, RIVER_LIGHT, progress)}
              strokeWidth="0.8"
              strokeDasharray="5 4"
              opacity="0.8"
            />
          )}
        </g>
      ),
    });
    items.push({
      y: MAP_H,
      node: (
        <RivertonPill
          key={`${building.id}-label`}
          x={slot.cx}
          y={slot.groundY + 6}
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
  LAMPS.forEach((y, i) => {
    const x = STRIP_L + 6;
    const lit = i < litLamps;
    const tilt = lit ? 0 : (TILTED_LAMPS[y] ?? 0);
    items.push({
      y,
      node: (
        <g key={`lamp-${y}`} transform={tilt ? `rotate(${tilt} ${x} ${y})` : undefined}>
          <LampPost x={x} y={y} lit={lit} scale={0.5} />
        </g>
      ),
    });
  });

  const ropesUp = progress >= 0.5;
  BOLLARDS.forEach((y, i) => {
    const x = BANK_X - 5;
    const worn = progress < 0.35 + (i % 4) * 0.08;
    const next = BOLLARDS[i + 1];
    items.push({
      y,
      node: (
        <g key={`bollard-${y}`}>
          <Bollard x={x} y={y} s={0.6} worn={worn} lean={worn ? (i % 2 ? 10 : -7) : 0} />
          {next !== undefined && next - y <= 50 && (ropesUp || i % 3 !== 1) && (
            <MooringLine
              x1={x}
              y1={y - 5}
              x2={x}
              y2={ropesUp ? next - 5 : r2(y + (next - y) * 0.45)}
              sag={0}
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
    y: 316,
    node: (
      <BrickWarehouse
        key="wh-feed"
        x={44}
        y={316}
        w={60}
        h={42}
        label="FEED & SEED"
        wear={wearUntil(0.7)}
        soft
      />
    ),
  });
  items.push({
    y: 322,
    node: (
      <BrickWarehouse
        key="wh-cotton"
        x={118}
        y={322}
        w={96}
        h={56}
        label="PANHANDLE COTTON CO."
        wear={wearUntil(0.85)}
        soft
      />
    ),
  });
  items.push({
    y: ROAD_Y - 4,
    node: (
      <RivertonWelcomeSign key="welcome" x={44} y={ROAD_Y - 4} scale={0.5} wear={wearUntil(0.9)} />
    ),
  });
  items.push({
    y: 274,
    node: <Crossbuck key="xbuck" x={172} y={274} s={0.6} worn={mainWorn} />,
  });

  const cargo: { y: number; node: ReactNode }[] = [
    {
      y: 372,
      node: <Barrel key="b1" x={232} y={372} s={0.55} worn={wharfWorn} tipped={wharfWorn} />,
    },
    { y: 374, node: <Barrel key="b2" x={241} y={374} s={0.55} worn={wharfWorn} /> },
    { y: 456, node: <CargoCrate key="c1" x={234} y={456} w={9} h={7} worn={wharfWorn} /> },
    { y: 458, node: <CargoCrate key="c2" x={244} y={458} w={8} h={6} worn={wharfWorn} /> },
    { y: 712, node: <CottonBale key="cb1" x={232} y={712} s={0.6} worn={wharfWorn} /> },
    { y: 714, node: <CottonBale key="cb2" x={242} y={714} s={0.6} worn={wharfWorn} /> },
    { y: 796, node: <Barrel key="b3" x={234} y={796} s={0.55} worn={wharfWorn} /> },
    { y: 798, node: <RopeCoil key="rc" x={244} y={798} s={0.55} worn={wharfWorn} /> },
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
    y: ROAD_Y + 12,
    node: <StakeTruck key="stake" x={120} y={ROAD_Y + 12} scale={0.46} wear={wearUntil(0.65)} />,
  });
  items.push({
    y: ROAD_Y + 13,
    node: (
      <Sedan
        key="sedan"
        x={154}
        y={ROAD_Y + 13}
        scale={0.44}
        flip
        body={progress >= 0.5 ? NAVY : "#8f9496"}
        bodyDark={progress >= 0.5 ? NAVY_DARK : "#75797b"}
      />
    ),
  });
  items.push({
    y: 864,
    node: (
      <Boxcar key="boxcar" x={306} y={864} s={0.62} wear={wearUntil(0.75)} label="ROCK ISLAND" />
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
          <stop offset="1" stopColor={mix("#ece2cc", "#eef1e6", progress)} />
        </linearGradient>
        <linearGradient id={`${id}-land`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={grassDark} />
          <stop offset="0.3" stopColor={grass} />
          <stop offset="1" stopColor={grass} />
        </linearGradient>
        <linearGradient id={`${id}-river`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(river, HAZE, 0.3)} />
          <stop offset="0.3" stopColor={river} />
          <stop offset="1" stopColor={riverDeep} />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.18" cy="0.04" r="0.9">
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
        <GrainElevator x={74} y={HORIZON + 4} s={0.5} wear={wearUntil(0.8)} soft />
        <Windmill x={236} y={HORIZON + 14} s={0.42} wear={wearUntil(0.7)} soft />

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

        <path d={FAR_BANK_D} fill={mix("#cbbd92", mix(PRAIRIE, LAWN, 0.35), progress)} />
        <path
          d={`M346 ${HORIZON}C352 150 360 196 362 ${MAIN_Y + 12}L364 ${MAP_H}`}
          stroke={SANDBAR}
          strokeWidth="7"
          fill="none"
        />
        <path d={RIVER_D} fill={`url(#${id}-river)`} />
        <path
          d={`M304 ${HORIZON}C292 150 262 196 ${BANK_X + 2} ${MAIN_Y + 12}L${BANK_X} ${STRIP_TOP}`}
          stroke={mix("#bfae8a", SANDBAR, progress)}
          strokeWidth="5"
          fill="none"
        />
        <ellipse cx="318" cy="404" rx="22" ry="5" fill={mix("#cdbf9c", SANDBAR, progress)} />
        <ellipse cx="334" cy="776" rx="16" ry="4" fill={mix("#cdbf9c", SANDBAR, progress)} />
        {decay > 0 && (
          <g opacity={r2(decay)}>
            <path
              d="M276 330c10-3 22-2 26 2-8 3-18 3-26-2zM300 590c10-3 18-2 22 2-6 3-16 3-22-2zM270 760c12-3 24-2 30 2-10 3-22 3-30-2zM330 470c8-2 14-1 18 2-6 2-12 2-18-2zM290 182c8-2 14-1 18 1-6 2-12 2-18-1z"
              fill={SCUM}
              opacity="0.8"
            />
            <path
              d="M312 402l-6 -10M312 402l8 -8M306 392l-4 -2"
              stroke="#7a6a58"
              strokeWidth="1.2"
            />
            <path d="M330 774l-5 -7M330 774l6 -5" stroke="#7a6a58" strokeWidth="1" />
          </g>
        )}
        {progress > 0 && (
          <g opacity={r2(progress)}>
            <Ripples
              lines={[
                [300, 300, 16],
                [334, 352, 14],
                [286, 440, 18],
                [340, 500, 12],
                [290, 700, 16],
                [336, 728, 14],
                [300, 820, 18],
                [312, 210, 10],
              ]}
              color={RIVER_LIGHT}
            />
            <Sparkles
              points={[
                [320, 330, 0.9],
                [296, 476, 1],
                [344, 610, 0.8],
                [306, 750, 1],
              ]}
            />
          </g>
        )}

        <path d={`M172 212H${BANK_X - 8}V242H172Z`} fill={`url(#${id}-cobble)`} opacity="0.9" />
        <path
          d={`M0 ${ROAD_Y}H${STREET_L}V${ROAD_Y + 16}H0Z`}
          fill={mix("#c8b48f", "#cbb89a", progress)}
        />
        <path
          d={`M0 ${ROAD_Y}H${STREET_L}M0 ${ROAD_Y + 16}H${STREET_L}`}
          stroke={mix("#b09c78", "#b8a689", progress)}
          strokeWidth="1"
        />
        {streetWorn && (
          <path
            d={`M20 ${ROAD_Y + 6}c6 2 10 2 14 0M90 ${ROAD_Y + 10}c5-2 9-2 12 0M140 ${ROAD_Y + 4}h8`}
            stroke="#a8916c"
            strokeWidth="1.2"
            fill="none"
          />
        )}
        <rect
          x={STREET_L}
          y={STREET_TOP}
          width={STREET_R - STREET_L}
          height={MAP_H - STREET_TOP}
          fill={`url(#${id}-cobble)`}
        />
        <path
          d={`M${STREET_L} ${STREET_TOP}V${MAP_H}M${STREET_R} ${STREET_TOP}V${MAP_H}`}
          stroke={streetWorn ? "#a39883" : "#e2d8c6"}
          strokeWidth="1.6"
        />
        <path
          d={`M${STREET_R} ${APRON_Y}H${STRIP_L + 10}V${APRON_Y + 16}H${STREET_R}Z`}
          fill={`url(#${id}-cobble)`}
        />
        {streetWorn && (
          <g>
            {CRACKS.map(([x, y]) => (
              <path
                key={`crack-${y}`}
                d={`M${x - 4} ${y - 3}l2 3 3-1 1 4 3 1`}
                stroke={HOLE}
                strokeWidth="0.8"
                fill="none"
                opacity="0.7"
              />
            ))}
            {CRACKS.filter((_, i) => i % 2 === 0).map(([x, y]) => (
              <ScrubTuft key={`cweed-${y}`} x={x + 3} y={y + 4} s={0.4} />
            ))}
            <path
              d="M182 498h8l1 5h-9zM190 642h7l-1 4h-6zM184 818h9l-1 5h-8z"
              fill="#7e735f"
              opacity="0.8"
            />
          </g>
        )}

        <WharfStrip worn={wharfWorn} />
        <Wharf
          x={BANK_X}
          y={466}
          w={34}
          depth={6}
          legs={8}
          plank={3}
          worn={wharfWorn}
          broken={wharfWorn ? [3, 4, 8] : []}
          water={riverDeep}
        />
        <Wharf
          x={BANK_X}
          y={788}
          w={44}
          depth={6}
          legs={8}
          plank={3}
          worn={wharfWorn}
          broken={wharfWorn ? [6, 11] : []}
          water={riverDeep}
        />
        <Wharf
          x={232}
          y={STRIP_BOTTOM + 6}
          w={116}
          depth={14}
          legs={10}
          plank={3.4}
          worn={spurWorn}
          water={riverDeep}
        />
        <CottonBarge
          x={progress >= 0.6 ? 304 : 276}
          y={progress >= 0.6 ? 336 : 560}
          derelict={progress < 0.6}
        />
        {boatsOut ? (
          <g>
            <Rowboat x={292} y={482} s={0.62} color={BRICK_RED} />
            <path d="M286 476l-24 -6" stroke={ROPE} strokeWidth="0.6" />
            <Rowboat x={318} y={808} s={0.6} color={NAVY} flip />
          </g>
        ) : (
          <g>
            <Rowboat x={366} y={598} s={0.6} beached />
            <path d="M286 480c6 2 14 2 20 0" stroke={MURK_DARK} strokeWidth="2" opacity="0.7" />
          </g>
        )}

        <RailTrack x1={-4} y1={MAIN_Y} x2={BANK_X + 2} y2={MAIN_Y} worn={mainWorn} />
        <TrussBridge wear={wearUntil(0.95)} />
        <RailTrack x1={BANK_X + 2} y1={MAIN_Y} x2={MAP_W + 4} y2={MAIN_Y} worn={mainWorn} />
        {SPUR.slice(1).map((p, i) => {
          const a = SPUR[i]!;
          return (
            <RailTrack key={`spur-${i}`} x1={a[0]} y1={a[1]} x2={p[0]} y2={p[1]} worn={spurWorn} />
          );
        })}
        <g>
          <rect x="336" y="856" width="4" height="9" fill={spurWorn ? GRAY : BRICK_RED} />
          <path d="M334 857h8" stroke={spurWorn ? GRAY : BRICK_RED_DARK} strokeWidth="1.6" />
        </g>

        {progress >= 0.75 && (
          <Bunting
            x1={166}
            y1={292}
            x2={232}
            y2={292}
            sag={6}
            count={9}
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
