import { type ComponentType, type ReactNode, type SVGProps } from "react";
import { Bunting } from "./bluebird-lake-kit";
import { WorkTruck } from "./kit";
import { RestoredAmbient } from "./ambient";
import { buildingJobs } from "./maple-falls";
import { GLOW, GLOW_DEEP, GLOW_SOFT, GOLD, GRAY, mix, useMapSvgId } from "./palette";
import { Boxcar, RailTrack } from "./riverton-kit";
import { CarFront, CarRear, Tumbleweed } from "./sagebrush-flats-kit";
import {
  CITRUS,
  CIVIC_LAWN,
  CIVIC_LAWN_DARK,
  FOOTHILL_TAN,
  FOOTHILL_TAN_DARK,
  FOOTHILL_TAN_LIGHT,
  HARMONY,
  HARMONY_BUILDINGS,
  HARMONY_LEVELS,
  HARMONY_SKY,
  HARMONY_SKY_LIGHT,
  LEMON,
  MISSION_STUCCO,
  MISSION_STUCCO_SHADE,
  PALM,
  PALM_DARK,
  POLICE_BLUE,
  TILE_RED,
  TILE_RED_DARK,
} from "./harmony";
import {
  CitrusGrove,
  CivicStreetlight,
  DepotTower,
  DryWeeds,
  Flagpole,
  HARMONY_FESTIVE,
  HarmonyPill,
  MissionShop,
  Oleander,
  PalmTree,
  PeriodSedan,
  RailroadCrossing,
  SANS,
  SERIF,
  StuccoBungalow,
  TiledFountain,
} from "./harmony-kit";
import { CountyFairgrounds } from "./CountyFairgrounds";
import { HarmonyHospital } from "./HarmonyHospital";
import { HarmonyPoliceStation } from "./HarmonyPoliceStation";
import { HarmonyTownHall } from "./HarmonyTownHall";
import { HarmonyWelcomeSign } from "./HarmonyWelcomeSign";
import { KhmyRadioStation } from "./KhmyRadioStation";

type BuildingArt = ComponentType<
  { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">
>;

const MAP_W = 390;
const MAP_H = 1180;
const HORIZON = 168;
const NEAR = 240;
const MAIN_X = 195;
const RAIL_Y = 618;
/** The two cross streets, as (top, bottom) of the pavement. */
const STREET_A = [376, 398] as const;
const STREET_B = [904, 926] as const;

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const SMOG = "#ddd6c8";
const DRY_DIRT = "#cbb999";
const DRY_DIRT_DARK = "#b09c7a";
const SOIL = "#dcc7a0";
const SOIL_DARK = "#c4aa7f";
const DEAD_LAWN = "#b8aa7c";
const ASPHALT = "#6f6d6a";
const ASPHALT_DARK = "#4f4d4b";
const FADED_ASPHALT = "#9a948a";
const WALK = "#e6dac4";
const WALK_WORN = "#c9bca4";
const HOLE = "#5b4535";
const LANE = "#f3e3a8";

/** Half of Main Street's width at `y`: 26 wide at the bottom, pinching to the mountains. */
const mainHalf = (y: number) =>
  y >= NEAR
    ? r2(18 + (8 * (y - NEAR)) / (MAP_H - NEAR))
    : r2(3 + (15 * (y - HORIZON)) / (NEAR - HORIZON));
const mainL = (y: number) => r2(MAIN_X - mainHalf(y));
const mainR = (y: number) => r2(MAIN_X + mainHalf(y));
const mainPath = (pad: number) =>
  `M${mainL(MAP_H) - pad} ${MAP_H}L${mainL(NEAR) - pad} ${NEAR}L${MAIN_X - 3 - pad * 0.3} ${HORIZON + 2}H${MAIN_X + 3 + pad * 0.3}L${mainR(NEAR) + pad} ${NEAR}L${mainR(MAP_H) + pad} ${MAP_H}Z`;

/** Slot `i` holds Harmony building `i`, from the police station up to the county fairgrounds. */
const SLOTS: {
  art: BuildingArt;
  cx: number;
  width: number;
  groundY: number;
  side: -1 | 1;
}[] = [
  { art: HarmonyPoliceStation, cx: 88, width: 166, groundY: 1064, side: -1 },
  { art: HarmonyHospital, cx: 302, width: 160, groundY: 840, side: 1 },
  { art: KhmyRadioStation, cx: 300, width: 156, groundY: 520, side: 1 },
  { art: HarmonyTownHall, cx: 88, width: 166, groundY: 790, side: -1 },
  { art: CountyFairgrounds, cx: 88, width: 166, groundY: 336, side: -1 },
];

/** Main Street's palm rows, as (y); a palm stands on each curb at every one. */
const PALM_ROWS = [214, 252, 296, 352, 446, 500, 566, 678, 738, 868, 962, 1010, 1124] as const;

/** Civic streetlights at the street corners, as (x side, y). */
const LIGHTS: [side: -1 | 1, y: number][] = [
  [-1, 370],
  [1, 406],
  [-1, 596],
  [1, 650],
  [-1, 898],
  [1, 934],
  [1, 1086],
];
const LEANS: Record<number, number> = { 406: -12, 898: 10, 1086: -8 };

/** Cracks across Main Street at 0/40, as (y), and across the cross streets, as (x). */
const MAIN_CRACKS = [262, 318, 428, 472, 548, 664, 712, 770, 858, 962, 1034, 1108, 1160] as const;
const STREET_CRACKS = [34, 92, 128, 252, 296, 352] as const;

/** Dead lots and blown sand at 0/40, as (x, y, rx, ry). */
const DRY_PATCHES: [x: number, y: number, rx: number, ry: number][] = [
  [34, 440, 26, 5],
  [332, 360, 24, 5],
  [120, 650, 22, 4],
  [348, 688, 20, 4],
  [40, 1150, 30, 5],
  [262, 1108, 20, 4],
];

/** A paved pull-in off Main Street in front of a building, `y0` to `y1`. */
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
  const e0 = side < 0 ? mainL(y0) : mainR(y0);
  const e1 = side < 0 ? mainL(y1) : mainR(y1);
  const q = side < 0 ? 4 : -4;
  const d = `M${e0} ${y0}H${x + q}q${-q} 0 ${-q} 4V${y1 - 4}q0 4 ${q} 4H${e1}Z`;
  return (
    <g>
      <path d={d} fill={worn ? FADED_ASPHALT : "#8c8984"} />
      <path d={d} stroke={worn ? DRY_DIRT_DARK : WALK} strokeWidth="1.2" fill="none" />
      {!worn &&
        [0.25, 0.5, 0.75].map((f) => {
          const sx = r2(e0 + (x - e0) * f);
          return (
            <path
              key={f}
              d={`M${sx} ${y0 + 3}V${y1 - 3}`}
              stroke="#f6efe2"
              strokeWidth="0.8"
              opacity="0.85"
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
        </g>
      )}
    </g>
  );
}

/** A projecting blade sign on an iron bracket; worn, it hangs by one chain with a dead letter. */
function BladeSign({
  x,
  y,
  text,
  dir = 1,
  wear,
}: {
  x: number;
  y: number;
  text: string;
  dir?: 1 | -1;
  wear: number;
}) {
  const broken = wear > 0.5;
  const ghost = Math.floor(text.length / 2);
  const board = mix(TILE_RED, "#a89a8c", r2(0.8 * wear));
  return (
    <g>
      <path d={`M${x} ${y}h${dir * 12}`} stroke="#2f3336" strokeWidth="0.9" />
      <g transform={broken ? `rotate(${dir * 24} ${x + dir * 3} ${y})` : undefined}>
        <path
          d={`M${x + dir * 3} ${y}v2M${x + dir * 10} ${y}v2`}
          stroke="#2f3336"
          strokeWidth="0.5"
        />
        <rect
          x={dir > 0 ? x + 1 : x - 13}
          y={y + 2}
          width="12"
          height={text.length * 5 + 3}
          rx="1"
          fill={board}
          stroke={mix(TILE_RED_DARK, GRAY, r2(wear))}
          strokeWidth="0.6"
        />
        <text
          x={x + dir * 7}
          y={y + 7.6}
          textAnchor="middle"
          fontSize="4.6"
          fontWeight="800"
          fill={mix("#f6efe2", "#d8cfc2", r2(wear))}
          fontFamily={SANS}
        >
          {text.split("").map((ch, i) => (
            <tspan
              key={`${ch}-${i}`}
              x={x + dir * 7}
              dy={i === 0 ? 0 : 5}
              fillOpacity={broken && i === ghost ? 0.15 : undefined}
            >
              {ch}
            </tspan>
          ))}
        </text>
      </g>
    </g>
  );
}

/** Layered tan mountains along the horizon, a far blue range behind softer foothills. */
function Mountains({ progress, decay }: { progress: number; decay: number }) {
  const far = mix("#c8c4bc", "#a9b8c4", progress);
  const mid = mix("#cbbca4", mix(FOOTHILL_TAN_LIGHT, "#c4bba6", 0.6), progress);
  const near = mix("#bfae92", mix(FOOTHILL_TAN, "#a9a07f", 0.5), progress);
  const ridge = mix("#a8977c", FOOTHILL_TAN_DARK, progress);
  const sage = mix("#a59e86", PALM, r2(progress * 0.8));
  return (
    <g>
      <path
        d="M0 128L26 104L52 112L84 86L112 100L140 92L170 70L196 84L222 78L252 94L284 72L316 88L344 80L372 96L390 90V170H0Z"
        fill={far}
      />
      {progress > 0.5 && (
        <path
          d="M164 76L170 70L176 75L172 74L169 77ZM280 76L284 72L289 77L285 76L283 78Z"
          fill="#f6f4ef"
          opacity={r2((progress - 0.5) * 1.6)}
        />
      )}
      <path
        d="M0 146Q30 120 62 132T122 124Q150 112 176 128T236 122Q266 108 300 126T356 118Q376 114 390 124V170H0Z"
        fill={mid}
      />
      <path
        d="M0 160Q40 142 84 152T164 150Q196 140 226 152T300 148Q340 138 390 152V170H0Z"
        fill={near}
      />
      <path
        d="M22 138q8-6 16 0M98 128q10-8 20 0M256 120q10-8 20 0M330 128q8-6 16 0"
        stroke={ridge}
        strokeWidth="0.9"
        fill="none"
        opacity="0.6"
      />
      {[
        [30, 156],
        [56, 152],
        [76, 160],
        [120, 154],
        [150, 152],
        [204, 156],
        [244, 152],
        [272, 150],
        [296, 158],
        [320, 148],
        [360, 152],
        [96, 134],
        [190, 132],
        [312, 128],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} fill={sage} opacity={r2(0.5 + 0.35 * progress)}>
          <ellipse cx={x} cy={y} rx="3" ry="1.6" />
          <ellipse cx={x + 5} cy={y + 1.4} rx="2.2" ry="1.2" />
          <ellipse cx={x - 4.4} cy={y + 1.8} rx="1.8" ry="1" />
        </g>
      ))}
      {decay > 0 && <path d="M0 98H390V170H0Z" fill="#d9cfbf" opacity={r2(0.35 * decay)} />}
    </g>
  );
}

export interface HarmonyMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Harmony levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 6, Harmony, as a 1950s illustrated board of a Southern California citrus county seat:
 * tan mountains and orange groves along the top, and wide palm-lined Main Street running up
 * the board through a grid of cross streets, with the railroad crossing at its middle and the
 * mission depot tower beside the tracks. The civic buildings gather around the courthouse
 * square: Town Hall over its lawn and tiled fountain, the hospital across Main Street and the
 * police station to the south, with KHMY radio up the street and the county fairgrounds gate
 * at the edge of town. Softer stucco shops and Spanish bungalows fill the blocks between. At
 * 0/40 the streets are cracked, the palms droop, the storefronts are boarded and the groves
 * have gone dry. The crew's truck parks at the building being worked on. Sized for a 390 px
 * phone.
 */
export function HarmonyMap({ completedLevels, ...svg }: HarmonyMapProps) {
  const levels = Math.max(0, Math.min(HARMONY_LEVELS, Math.floor(completedLevels)));
  const id = useMapSvgId("harmony", levels);
  const progress = levels / HARMONY_LEVELS;
  const current = Math.min(SLOTS.length - 1, Math.floor(levels / 8));
  const decay = 1 - progress;
  /** Neglect that is fully cleaned up once the town reaches `done` (0–1) of its progress. */
  const wearUntil = (done: number) => r2(clamp01(1 - progress / done));
  const soil = mix(DRY_DIRT, SOIL, r2(progress));
  const soilDark = mix(DRY_DIRT_DARK, SOIL_DARK, r2(progress));
  const asphalt = mix(FADED_ASPHALT, ASPHALT, r2(progress));
  const walk = mix(WALK_WORN, WALK, r2(progress));
  const lawn = mix(DEAD_LAWN, CIVIC_LAWN, r2(clamp01(progress / 0.8)));
  const roadWorn = progress < 0.4;
  const railWorn = progress < 0.25;
  const glow = `${id}-glow`;

  const items: { y: number; node: ReactNode }[] = [];
  SLOTS.forEach((slot, i) => {
    const building = HARMONY_BUILDINGS[i]!;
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
            fill="rgb(80 56 36 / 0.2)"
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
        <HarmonyPill
          key={`${building.id}-label`}
          x={slot.cx}
          y={slot.groundY + 6}
          label={`${building.shortName} · ${jobs}/8`}
          done={jobs === 8}
        />
      ),
    });
    if (jobs < 8) {
      items.push({
        y: slot.groundY + 1,
        node: (
          <g key={`${building.id}-weeds`} opacity={r2(1 - jobs / 8)}>
            <DryWeeds x={r2(slot.cx - slot.width * 0.46)} y={slot.groundY + 1} s={0.7} />
            <Tumbleweed x={r2(slot.cx + slot.width * 0.44)} y={slot.groundY + 1} s={0.44} />
          </g>
        ),
      });
    }
    if (jobs === 8 && i !== current) {
      const y = slot.groundY + 31;
      const px = slot.side < 0 ? r2(mainL(y) - 26) : r2(mainR(y) + 26);
      items.push({
        y,
        node: (
          <PeriodSedan
            key={`parked-${i}`}
            x={px}
            y={y}
            scale={0.34}
            flip={slot.side > 0}
            body={[POLICE_BLUE, "#f4f1ea", CITRUS, PALM, "#e9d8a6"][i]}
            top="#f4f1ea"
          />
        ),
      });
    }
  });

  PALM_ROWS.forEach((y, i) => {
    const far = y < 320;
    const s = r2(far ? 0.4 + (y - 200) * 0.0022 : 0.62 + (y - 320) * 0.00012);
    ([-1, 1] as const).forEach((side) => {
      const x = side < 0 ? r2(mainL(y) - 5 - s * 4) : r2(mainR(y) + 5 + s * 4);
      const wear = clamp01(wearUntil(0.55 + ((i + (side > 0 ? 1 : 0)) % 4) * 0.12));
      items.push({
        y,
        node: (
          <PalmTree
            key={`palm-${y}-${side}`}
            x={x}
            y={y}
            s={s}
            height={1.16}
            lean={r2(side * (2 + wear * (i % 3) * 3))}
            wear={wear}
            soft={far}
            flip={side > 0}
          />
        ),
      });
    });
  });

  const litLights = Math.round(progress * LIGHTS.length);
  LIGHTS.forEach(([side, y], i) => {
    const lit = i < litLights;
    const broken = !lit && LEANS[y] !== undefined && progress < 0.5;
    items.push({
      y,
      node: (
        <CivicStreetlight
          key={`light-${y}`}
          x={side < 0 ? r2(mainL(y) - 10) : r2(mainR(y) + 10)}
          y={y}
          s={0.62}
          lit={lit}
          glow={glow}
          lean={broken ? LEANS[y] : 0}
          worn={broken}
        />
      ),
    });
  });

  const depotWear = wearUntil(0.6);
  const midblock = (y: number, node: ReactNode) => items.push({ y, node });
  midblock(
    598,
    <DepotTower
      key="depot"
      x={82}
      y={598}
      s={0.86}
      wear={depotWear}
      lit={progress >= 0.6}
      glow={glow}
      tower={1}
    />,
  );
  midblock(
    RAIL_Y - 6,
    <RailroadCrossing
      key="xing-w"
      x={r2(mainL(RAIL_Y) - 9)}
      y={RAIL_Y - 6}
      s={0.6}
      worn={railWorn}
      lit={progress >= 0.6}
      glow={glow}
    />,
  );
  midblock(
    RAIL_Y + 18,
    <RailroadCrossing
      key="xing-e"
      x={r2(mainR(RAIL_Y) + 9)}
      y={RAIL_Y + 18}
      s={0.6}
      worn={railWorn}
      lit={progress >= 0.6}
      glow={glow}
    />,
  );
  midblock(
    RAIL_Y + 4,
    <Boxcar
      key="boxcar"
      x={328}
      y={RAIL_Y + 4}
      s={0.46}
      wear={wearUntil(0.75)}
      label="SOUTHERN PACIFIC"
    />,
  );

  midblock(
    224,
    <g key="north-row">
      <StuccoBungalow x={240} y={224} w={30} h={15} wear={wearUntil(0.9)} />
      <MissionShop x={360} y={232} w={40} h={24} wear={wearUntil(0.9)} label="PACKING" top="flat" />
    </g>,
  );
  midblock(
    296,
    <g key="north-east">
      <StuccoBungalow x={250} y={296} w={38} h={19} wear={wearUntil(0.85)} wall="#efd8b8" />
      <StuccoBungalow x={344} y={300} w={42} h={20} wear={wearUntil(0.85)} door={PALM_DARK} flip />
    </g>,
  );
  midblock(
    368,
    <g key="block-a-east">
      <MissionShop
        x={256}
        y={370}
        w={52}
        h={32}
        wear={wearUntil(0.7)}
        label="CAFE"
        top="tile"
        awning={PALM}
      />
      <MissionShop x={336} y={368} w={56} h={34} wear={wearUntil(0.75)} label="FEED & SEED" />
    </g>,
  );
  midblock(
    470,
    <g key="block-b-west">
      <MissionShop
        x={44}
        y={470}
        w={58}
        h={36}
        wear={wearUntil(0.65)}
        label="BANK"
        top="mission"
        wall="#f0e2c8"
      />
      <MissionShop
        x={124}
        y={468}
        w={56}
        h={32}
        wear={wearUntil(0.6)}
        label="HARDWARE"
        top="tile"
        awning={PALM}
        flip
      />
    </g>,
  );
  midblock(
    472,
    <BladeSign key="blade-hotel" x={152} y={438} text="HOTEL" dir={1} wear={wearUntil(0.6)} />,
  );
  midblock(
    594,
    <g key="block-c-east">
      <MissionShop
        x={262}
        y={594}
        w={58}
        h={36}
        wear={wearUntil(0.55)}
        label="DRUGS"
        awning={TILE_RED}
      />
      <MissionShop
        x={340}
        y={596}
        w={52}
        h={30}
        wear={wearUntil(0.65)}
        label="BARBER"
        top="tile"
        awning="#e7e0d2"
        flip
      />
    </g>,
  );
  midblock(
    690,
    <g key="block-d-east">
      <StuccoBungalow x={266} y={690} w={40} h={20} wear={wearUntil(0.75)} />
      <StuccoBungalow x={346} y={692} w={44} h={21} wear={wearUntil(0.8)} wall="#efd8b8" flip />
    </g>,
  );
  midblock(
    664,
    <g key="block-d-west">
      <StuccoBungalow x={44} y={664} w={42} h={20} wear={wearUntil(0.75)} door={TILE_RED_DARK} />
      <MissionShop
        x={124}
        y={666}
        w={50}
        h={28}
        wear={wearUntil(0.7)}
        label="DINER"
        top="flat"
        awning={POLICE_BLUE}
      />
    </g>,
  );
  midblock(
    990,
    <g key="block-e-east">
      <MissionShop
        x={258}
        y={990}
        w={60}
        h={36}
        wear={wearUntil(0.5)}
        label="THEATRE"
        top="mission"
        awning={TILE_RED}
      />
      <MissionShop
        x={340}
        y={992}
        w={54}
        h={32}
        wear={wearUntil(0.55)}
        label="5 & 10"
        top="tile"
        awning={PALM}
        flip
      />
    </g>,
  );
  midblock(
    1000,
    <BladeSign
      key="blade-rexall"
      x={mainR(960) + 18}
      y={952}
      text="SHOE"
      dir={-1}
      wear={wearUntil(0.5)}
    />,
  );
  midblock(
    1074,
    <g key="block-f-east">
      <StuccoBungalow x={262} y={1074} w={42} h={20} wear={wearUntil(0.6)} />
      <StuccoBungalow x={348} y={1078} w={46} h={22} wear={wearUntil(0.65)} wall="#efd8b8" flip />
    </g>,
  );
  midblock(
    1160,
    <HarmonyWelcomeSign key="welcome" x={300} y={1160} scale={0.46} wear={wearUntil(0.9)} />,
  );

  midblock(
    868,
    <g key="square-fountain">
      <TiledFountain x={88} y={868} s={0.72} wear={wearUntil(0.7)} />
    </g>,
  );
  midblock(836, <Flagpole key="flag" x={150} y={836} h={52} s={0.8} worn={progress < 0.5} />);
  [
    [22, 846],
    [22, 894],
    [154, 894],
  ].forEach(([x, y], i) =>
    midblock(
      y!,
      <PalmTree
        key={`square-palm-${i}`}
        x={x!}
        y={y!}
        s={0.56}
        height={1.1}
        wear={wearUntil(0.6 + i * 0.1)}
        flip={i % 2 === 1}
      />,
    ),
  );
  [
    [54, 852],
    [122, 852],
    [54, 892],
    [122, 892],
  ].forEach(([x, y], i) =>
    midblock(
      y!,
      <Oleander
        key={`square-shrub-${i}`}
        x={x!}
        y={y!}
        s={0.5}
        dry={progress < 0.45}
        bloom={progress >= 0.75}
      />,
    ),
  );

  const groveWear = wearUntil(0.7);
  midblock(
    200,
    <CitrusGrove
      key="grove-ne"
      x={262}
      y={200}
      cols={5}
      rows={2}
      dx={24}
      dy={12}
      s={0.42}
      wear={groveWear}
      soft
    />,
  );
  midblock(
    200,
    <CitrusGrove
      key="grove-nw"
      x={10}
      y={200}
      cols={3}
      rows={2}
      dx={22}
      dy={12}
      s={0.38}
      wear={groveWear}
      fruit="lemon"
      soft
    />,
  );
  midblock(
    270,
    <CitrusGrove
      key="grove-e"
      x={298}
      y={270}
      cols={4}
      rows={1}
      dx={26}
      s={0.46}
      wear={groveWear}
    />,
  );
  midblock(
    1150,
    <CitrusGrove
      key="grove-sw"
      x={14}
      y={1158}
      cols={6}
      rows={2}
      dx={26}
      dy={14}
      s={0.5}
      wear={groveWear}
    />,
  );

  if (decay > 0) {
    DRY_PATCHES.forEach(([x, y, rx], i) =>
      midblock(
        y,
        <g key={`tumble-${x}-${y}`} opacity={r2(decay)}>
          <Tumbleweed x={r2(x - rx * 0.4)} y={y} s={0.42} />
          <DryWeeds x={r2(x + rx * 0.3)} y={y + 1} s={0.6} flip={i % 2 === 0} />
        </g>,
      ),
    );
  }
  if (progress < 0.5) {
    midblock(
      1128,
      <PeriodSedan
        key="wreck"
        x={128}
        y={1128}
        scale={0.38}
        body="#9aa3a0"
        wear={r2(clamp01(1 - progress / 0.5))}
      />,
    );
  }
  if (progress >= 0.3) {
    midblock(704, <CarRear key="car-up" x={r2(MAIN_X + 8)} y={704} s={0.84} body={CITRUS} />);
    midblock(
      300,
      <CarRear key="car-up-far" x={r2(MAIN_X + 5)} y={300} s={0.56} body={HARMONY_SKY} />,
    );
    midblock(
      STREET_B[1] - 4,
      <PeriodSedan
        key="car-b"
        x={300}
        y={STREET_B[1] - 4}
        scale={0.4}
        body={TILE_RED}
        top="#f4f1ea"
        flip
      />,
    );
  }
  if (progress >= 0.6) {
    midblock(
      476,
      <CarFront key="car-down" x={r2(MAIN_X - 8)} y={476} s={0.76} body={PALM} top="#f4f1ea" />,
    );
    midblock(
      1040,
      <CarFront
        key="car-down-near"
        x={r2(MAIN_X - 9)}
        y={1040}
        s={0.94}
        body={LEMON}
        top="#f4f1ea"
      />,
    );
    midblock(
      STREET_A[1] - 3,
      <PeriodSedan
        key="car-a"
        x={84}
        y={STREET_A[1] - 3}
        scale={0.34}
        body={HARMONY_SKY}
        top="#f4f1ea"
      />,
    );
  }

  const truckSlot = SLOTS[current]!;
  const ty = truckSlot.groundY + 30;
  items.push({
    y: ty,
    node: (
      <WorkTruck
        key="truck"
        x={truckSlot.side < 0 ? r2(mainL(ty) - 28) : r2(mainR(ty) + 28)}
        y={ty}
        scale={0.56}
        flip={truckSlot.side < 0}
        marker
      />
    ),
  });
  items.sort((a, b) => a.y - b.y);

  const dashes = roadWorn ? "6 7 3 16 8 8 2 20" : "9 8";
  const crossStreet = ([y0, y1]: readonly [number, number]) => (
    <g key={`street-${y0}`}>
      <rect x="0" y={y0 - 5} width={MAP_W} height={y1 - y0 + 10} fill={walk} />
      <path
        d={`M0 ${y0 - 5}H${MAP_W}M0 ${y1 + 5}H${MAP_W}`}
        stroke={MISSION_STUCCO_SHADE}
        strokeWidth="0.8"
      />
      <rect x="0" y={y0} width={MAP_W} height={y1 - y0} fill={asphalt} />
      <path
        d={`M0 ${(y0 + y1) / 2}H${mainL(y0) - 8}M${mainR(y0) + 8} ${(y0 + y1) / 2}H${MAP_W}`}
        stroke={LANE}
        strokeWidth="1.2"
        strokeDasharray={dashes}
        opacity={roadWorn ? 0.4 : 0.9}
      />
    </g>
  );
  const crosswalks = ([y0, y1]: readonly [number, number]) => (
    <g key={`xwalk-${y0}`} opacity={roadWorn ? 0.35 : 0.9}>
      {[y0 - 5, y1 + 2].map((cy) =>
        Array.from({ length: 7 }, (_, k) => {
          const x = r2(mainL(cy) + 2 + k * ((mainHalf(cy) * 2 - 4) / 7));
          return (
            <rect
              key={`${cy}-${k}`}
              x={x}
              y={cy}
              width="2.6"
              height="3.6"
              fill="#f6efe2"
              opacity={roadWorn && k % 3 === 1 ? 0.2 : 1}
            />
          );
        }),
      )}
      {[mainL(y0) - 12, mainR(y0) + 4].map((cx) =>
        Array.from({ length: 4 }, (_, k) => (
          <rect
            key={`${cx}-${k}`}
            x={cx}
            y={r2(y0 + 2 + k * 5)}
            width="8"
            height="2.4"
            fill="#f6efe2"
          />
        )),
      )}
    </g>
  );

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label={`${HARMONY.name} town map, ${levels} of ${HARMONY_LEVELS} levels done`}
      {...svg}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(SMOG, "#7fb0d4", progress)} />
          <stop offset="0.6" stopColor={mix("#e2dcd0", HARMONY_SKY, progress)} />
          <stop offset="1" stopColor={mix("#e9e2d6", HARMONY_SKY_LIGHT, progress)} />
        </linearGradient>
        <linearGradient id={`${id}-land`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix(soilDark, CIVIC_LAWN_DARK, r2(0.2 * progress))} />
          <stop offset="0.2" stopColor={soil} />
          <stop offset="1" stopColor={mix(soil, MISSION_STUCCO, 0.25)} />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-sun`} cx="0.78" cy="0.08" r="0.9">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.55" />
          <stop offset="0.5" stopColor={CITRUS} stopOpacity="0.06" />
          <stop offset="1" stopColor={CITRUS} stopOpacity="0" />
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
            <circle cx="304" cy="60" r="15" fill="#fdeec4" />
            <circle cx="304" cy="60" r="22" fill="#fdeec4" opacity="0.35" />
            <path
              d="M26 52h40M120 40h30M210 66h34"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        )}
        <Mountains progress={progress} decay={decay} />

        {decay > 0 && (
          <g opacity={r2(decay)}>
            {DRY_PATCHES.map(([x, y, rx, ry]) => (
              <ellipse
                key={`bare-${x}-${y}`}
                cx={x}
                cy={y + 2}
                rx={rx}
                ry={ry}
                fill={soilDark}
                opacity="0.7"
              />
            ))}
          </g>
        )}
        <path
          d="M14 430c10-2 22-2 30 0M300 452c10-2 18-2 26 0M240 760c12-2 22-2 30 0M30 1000c10-2 20-2 28 0M330 1140c10-2 20-2 28 0M110 560c8-2 14-2 20 0"
          stroke={soilDark}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />

        <g>
          <rect x="6" y="840" width="160" height="58" rx="3" fill={lawn} />
          <rect
            x="6"
            y="840"
            width="160"
            height="58"
            rx="3"
            stroke={mix(DRY_DIRT_DARK, CIVIC_LAWN_DARK, r2(progress))}
            strokeWidth="1.2"
            fill="none"
          />
          <path d="M86 840V898M6 868H166" stroke={walk} strokeWidth="5" />
          <circle cx="86" cy="868" r="17" fill={walk} />
          {progress < 0.5 && (
            <path
              d="M18 848q6 2 14-1M120 884q8 3 18 0M36 890q6-3 12 1M140 848q-6 3-12 0"
              stroke={DRY_DIRT_DARK}
              strokeWidth="2"
              strokeLinecap="round"
              opacity={r2(decay)}
            />
          )}
        </g>

        {crossStreet(STREET_A)}
        {crossStreet(STREET_B)}
        <path d={mainPath(6)} fill={walk} />
        <path d={mainPath(6)} stroke={MISSION_STUCCO_SHADE} strokeWidth="0.8" fill="none" />

        {SLOTS.map((slot, i) => (
          <PullIn
            key={`pull-${i}`}
            x={
              slot.side < 0 ? r2(mainL(slot.groundY + 24) - 58) : r2(mainR(slot.groundY + 24) + 58)
            }
            y0={slot.groundY + 13}
            y1={slot.groundY + 35}
            side={slot.side}
            worn={roadWorn}
          />
        ))}

        <path d={mainPath(0)} fill={asphalt} />
        {[STREET_A, STREET_B].map(([y0, y1]) => (
          <rect
            key={`join-${y0}`}
            x={mainL(y1) - 6}
            y={y0}
            width={mainHalf(y1) * 2 + 12}
            height={y1 - y0}
            fill={asphalt}
          />
        ))}
        <path
          d={`M${MAIN_X} ${MAP_H}V${STREET_B[1] + 8}M${MAIN_X} ${STREET_B[0] - 8}V${STREET_A[1] + 8}M${MAIN_X} ${STREET_A[0] - 8}V${NEAR}`}
          stroke={LANE}
          strokeWidth="1.6"
          strokeDasharray={dashes}
          opacity={roadWorn ? 0.4 : 0.95}
        />
        <path
          d={`M${MAIN_X} ${NEAR}V${HORIZON + 4}`}
          stroke={LANE}
          strokeWidth="0.8"
          strokeDasharray="4 5"
          opacity={roadWorn ? 0.3 : 0.85}
        />
        {crosswalks(STREET_A)}
        {crosswalks(STREET_B)}

        {roadWorn && (
          <g>
            {MAIN_CRACKS.map((y, i) => {
              const x = r2(MAIN_X + (i % 2 ? 8 : -10));
              return (
                <path
                  key={`crack-${y}`}
                  d={`M${x - 6} ${y - 3}l3 3 3-1 1 4 4 1 2 3`}
                  stroke={ASPHALT_DARK}
                  strokeWidth="0.9"
                  fill="none"
                />
              );
            })}
            {MAIN_CRACKS.filter((_, i) => i % 3 === 1).map((y, i) => (
              <ellipse
                key={`hole-${y}`}
                cx={r2(MAIN_X + (i % 2 ? 9 : -6))}
                cy={y + 9}
                rx="4.4"
                ry="1.9"
                fill={ASPHALT_DARK}
              />
            ))}
            {[STREET_A, STREET_B].map(([y0, y1]) =>
              STREET_CRACKS.map((x, i) => (
                <path
                  key={`scrack-${y0}-${x}`}
                  d={`M${x} ${y0 + 2}l2 4-3 4 2 5${i % 2 ? "l4 2" : ""}`}
                  stroke={ASPHALT_DARK}
                  strokeWidth="0.8"
                  fill="none"
                  opacity={y1 > 0 ? 0.9 : 0}
                />
              )),
            )}
            {[STREET_A, STREET_B].map(([y0]) => (
              <ellipse
                key={`shole-${y0}`}
                cx={y0 > 500 ? 318 : 66}
                cy={y0 + 12}
                rx="5"
                ry="2"
                fill={ASPHALT_DARK}
                opacity="0.8"
              />
            ))}
            {[
              [MAIN_X - 18, 540],
              [MAIN_X + 14, 820],
              [MAIN_X - 20, 1084],
            ].map(([x, y]) => (
              <path
                key={`drift-${y}`}
                d={`M${x} ${y}q10 -5 20 -1q-6 5 -16 4z`}
                fill={soil}
                opacity="0.85"
              />
            ))}
            {[
              [MAIN_X - 26, 980],
              [MAIN_X + 24, 560],
              [MAIN_X - 25, 286],
              [MAIN_X + 26, 1120],
            ].map(([x, y]) => (
              <DryWeeds key={`curb-${y}`} x={x!} y={y!} s={0.5} />
            ))}
            {[
              [176, 740, 12],
              [214, 452, -20],
              [60, 920, 30],
            ].map(([x, y, rot]) => (
              <rect
                key={`paper-${y}`}
                x={x}
                y={y}
                width="5"
                height="3.4"
                fill="#efe9dc"
                stroke="#b8ae9e"
                strokeWidth="0.3"
                transform={`rotate(${rot} ${x} ${y})`}
              />
            ))}
            <Tumbleweed x={r2(MAIN_X + 4)} y={640} s={0.42} />
          </g>
        )}

        <RailTrack x1={-4} y1={RAIL_Y} x2={MAP_W + 4} y2={RAIL_Y} worn={railWorn} />
        {progress >= 0.75 && (
          <g>
            <Bunting
              x1={r2(mainL(752) - 8)}
              y1={706}
              x2={r2(mainR(752) + 8)}
              y2={706}
              sag={7}
              count={9}
              size={3.4}
              colors={HARMONY_FESTIVE}
            />
            <Bunting
              x1={r2(mainL(330) - 6)}
              y1={300}
              x2={r2(mainR(330) + 6)}
              y2={300}
              sag={5}
              count={7}
              size={2.8}
              colors={HARMONY_FESTIVE}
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
        fill={TILE_RED_DARK}
        opacity="0.92"
        fontFamily={SERIF}
      >
        HARMONY
      </text>
      <text
        x={MAP_W / 2}
        y="36"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
        fill={PALM_DARK}
        fontFamily={SANS}
      >
        CITRUS COUNTY SEAT · TOWN 6
      </text>
    </svg>
  );
}
