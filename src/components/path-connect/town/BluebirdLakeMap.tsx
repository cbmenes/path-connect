import { type ComponentType, type ReactNode, type SVGProps } from "react";
import { RestoredAmbient } from "./ambient";
import {
  BIRCH,
  BIRCH_SHADE,
  BLUEBIRD_LAKE,
  BLUEBIRD_LAKE_BUILDINGS,
  BLUEBIRD_LAKE_LEVELS,
  LAKE,
  LAKE_DARK,
  LAKE_DEEP,
  LAKE_LIGHT,
  PENNANT,
  PENNANT_DARK,
  PINE,
  PINE_DARK,
  RED_SOIL,
  SAND,
  SAND_DARK,
  SAND_LIGHT,
  SKY,
} from "./bluebird-lake";
import {
  BeachUmbrella,
  Bunting,
  DockDeck,
  FESTIVE,
  LanternString,
  NamePill,
  Piling,
  PineTree,
  PostOak,
  RedDirt,
  Reeds,
  Ripples,
  Rowboat,
  Sailboat,
  SANS,
  SERIF,
  Sparkles,
  StationWagon,
} from "./bluebird-lake-kit";
import { BluebirdLakeBandstand } from "./BluebirdLakeBandstand";
import { BluebirdLakeLibrary } from "./BluebirdLakeLibrary";
import { BluebirdLakeWelcomeSign } from "./BluebirdLakeWelcomeSign";
import { MissingShingles, ScrubTuft } from "./cedar-hollow-kit";
import { LampPost, Sedan, WorkTruck } from "./kit";
import { LakesideBoathouse } from "./LakesideBoathouse";
import { LakesideDancePavilion } from "./LakesideDancePavilion";
import { LakesideSwimmingPool } from "./LakesideSwimmingPool";
import { buildingJobs } from "./maple-falls";
import {
  CORAL,
  CORAL_DARK,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  LAWN,
  LAWN_DARK,
  mix,
  restoring,
  SHADOW,
  useMapSvgId,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
} from "./palette";
import { Boards } from "./parts";

type BuildingArt = ComponentType<
  { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">
>;
type Pt = [number, number];
type Seg = [Pt, Pt, Pt, Pt];

const MAP_W = 390;
const MAP_H = 900;
const ROAD_W = 20;

const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const HAZE = "#dfe8e6";
const soft = (hex: string, amount = 0.34) => mix(hex, HAZE, amount);

const MURK = "#7f8a78";
const MURK_DARK = "#6d7866";
const SCUM = "#8f9a62";
const DRY_GRASS = "#c9b88a";
const DRY_GRASS_DARK = "#b09a6c";
const ROAD = "#c8bba3";
const ROAD_EDGE = "#b3a48b";
const ASPHALT_CRACK = "#7e735f";
const POTHOLE = "#857965";
const HOLE = "#5b4535";
const PLANK = "#bfae92";

/** The lakeshore drive, in from the west along the beach and up the shore to the north woods. */
const DRIVE: Seg[] = [
  [
    [-10, 749],
    [86, 749],
    [166, 744],
    [192, 710],
  ],
  [
    [192, 710],
    [216, 678],
    [214, 624],
    [212, 566],
  ],
  [
    [212, 566],
    [210, 486],
    [208, 414],
    [220, 346],
  ],
  [
    [220, 346],
    [232, 280],
    [270, 220],
    [400, 186],
  ],
];

/** The shoreline crescent, lower-left to upper-right: land above and left, the lake below. */
const SHORE: Seg[] = [
  [
    [0, 786],
    [96, 786],
    [176, 772],
    [216, 730],
  ],
  [
    [216, 730],
    [248, 696],
    [252, 640],
    [250, 570],
  ],
  [
    [250, 570],
    [248, 490],
    [246, 420],
    [258, 352],
  ],
  [
    [258, 352],
    [270, 286],
    [306, 236],
    [390, 214],
  ],
];

const pathOf = (segs: Seg[]) =>
  `M${segs[0]![0].join(" ")}` +
  segs.map(([, c1, c2, p]) => `C${c1.join(" ")} ${c2.join(" ")} ${p.join(" ")}`).join("");
const DRIVE_D = pathOf(DRIVE);
const SHORE_D = pathOf(SHORE);
const LAKE_D = `${SHORE_D}L400 214L400 ${MAP_H}L0 ${MAP_H}Z`;

/** Point `t` (0–1) along segment `seg` of `segs`, pushed `offset` to the right of travel. */
function along(segs: Seg[], seg: number, t: number, offset = 0): Pt {
  const [p0, p1, p2, p3] = segs[seg]!;
  const u = 1 - t;
  const at = (i: 0 | 1) =>
    u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i];
  const d = (i: 0 | 1) =>
    3 * u * u * (p1[i] - p0[i]) + 6 * u * t * (p2[i] - p1[i]) + 3 * t * t * (p3[i] - p2[i]);
  const len = Math.hypot(d(0), d(1)) || 1;
  return [r2(at(0) - (d(1) / len) * offset), r2(at(1) + (d(0) / len) * offset)];
}

/** Heading in degrees of segment `seg` of `segs` at `t`, for parking cars along the curve. */
function headingAt(segs: Seg[], seg: number, t: number): number {
  const a = along(segs, seg, Math.max(0, t - 0.02));
  const b = along(segs, seg, Math.min(1, t + 0.02));
  return r2((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI);
}

/** Slot `i` holds Bluebird Lake building `i`, from the beach up to the boathouse dock. */
const SLOTS: {
  art: BuildingArt;
  cx: number;
  width: number;
  groundY: number;
  truck: [x: number, y: number, flip: boolean];
}[] = [
  { art: LakesideDancePavilion, cx: 78, width: 152, groundY: 715, truck: [168, 752, true] },
  { art: BluebirdLakeBandstand, cx: 98, width: 138, groundY: 594, truck: [182, 614, true] },
  { art: LakesideSwimmingPool, cx: 98, width: 152, groundY: 456, truck: [184, 476, true] },
  { art: BluebirdLakeLibrary, cx: 96, width: 148, groundY: 318, truck: [184, 340, true] },
  { art: LakesideBoathouse, cx: 326, width: 118, groundY: 488, truck: [184, 510, true] },
];

/** Lamp posts on the lake side of the drive as (segment, t). */
const LAMPS: [seg: number, t: number][] = [
  [0, 0.1],
  [0, 0.62],
  [1, 0.2],
  [1, 0.72],
  [2, 0.28],
  [2, 0.74],
  [3, 0.18],
  [3, 0.52],
  [3, 0.84],
];
const TILTED_LAMPS: Record<string, number> = { "1-0.72": 10, "2-0.74": -9, "3-0.52": 8 };

const TREES: [kind: "pine" | "oak", x: number, y: number, scale: number][] = [
  ["pine", 10, 640, 0.9],
  ["oak", 186, 646, 0.62],
  ["pine", 184, 560, 0.66],
  ["oak", 12, 516, 0.82],
  ["pine", 186, 418, 0.7],
  ["oak", 190, 382, 0.56],
  ["pine", 8, 380, 0.86],
  ["oak", 186, 286, 0.66],
  ["pine", 12, 262, 0.84],
  ["pine", 206, 250, 0.74],
  ["oak", 164, 228, 0.7],
  ["pine", 282, 200, 0.62],
  ["pine", 236, 196, 0.7],
];

/** The north woods behind the library, drawn hazy. */
const WOODS: [kind: "pine" | "oak", x: number, y: number, scale: number][] = [
  ["pine", 14, 112, 0.66],
  ["oak", 58, 104, 0.6],
  ["pine", 126, 100, 0.62],
  ["oak", 172, 108, 0.58],
  ["pine", 222, 96, 0.62],
  ["oak", 268, 100, 0.6],
  ["pine", 312, 94, 0.62],
  ["oak", 358, 102, 0.6],
  ["pine", 386, 108, 0.58],
  ["pine", 88, 150, 0.64],
  ["oak", 200, 148, 0.6],
  ["pine", 334, 150, 0.6],
];

const DRY_PATCHES: [x: number, y: number, rx: number, ry: number][] = [
  [40, 680, 20, 5],
  [160, 676, 14, 4],
  [30, 540, 18, 4],
  [176, 520, 12, 3.4],
  [150, 392, 14, 4],
  [40, 404, 16, 4],
  [172, 262, 12, 3.4],
  [60, 236, 18, 4],
  [300, 160, 18, 4],
  [124, 196, 14, 3.4],
];

const CRACKS: [seg: number, t: number, off: number][] = [
  [0, 0.3, -3],
  [0, 0.78, 2],
  [1, 0.4, 1],
  [2, 0.12, -2],
  [2, 0.56, 2],
  [3, 0.3, -1],
  [3, 0.7, 2],
];
const POTHOLES: [seg: number, t: number, off: number, r: number][] = [
  [0, 0.48, 1, 3],
  [1, 0.86, -2, 2.6],
  [2, 0.4, 2, 2.4],
  [3, 0.6, -1, 2.8],
];

/** Shoreline reeds that fill the murky edge before the lake is cleaned up, as (segment, t). */
const SHORE_REEDS: [seg: number, t: number, s: number][] = [
  [0, 0.16, 0.8],
  [0, 0.42, 0.7],
  [0, 0.86, 0.9],
  [1, 0.34, 0.8],
  [1, 0.8, 0.7],
  [2, 0.22, 0.9],
  [2, 0.62, 0.7],
  [3, 0.2, 0.8],
  [3, 0.64, 0.7],
];

const UMBRELLAS: [x: number, y: number, a: string, b: string, done: number][] = [
  [24, 776, PENNANT, BIRCH, 0.3],
  [118, 772, LAKE, BIRCH, 0.5],
  [158, 760, GOLD, BIRCH, 0.7],
  [234, 640, PENNANT, BIRCH, 0.85],
  [236, 404, LAKE, BIRCH, 0.95],
];

/** A soft summer cottage in the oak and pine woods: birch boards, a screen porch, a stone flue. */
function LakeCottage({
  x,
  y,
  w,
  wall = BIRCH,
  roof = PINE_DARK,
  lit,
  wear,
  flip,
}: {
  x: number;
  y: number;
  w: number;
  wall?: string;
  roof?: string;
  lit: number;
  wear: number;
  flip?: boolean;
}) {
  const s = w / 40;
  const paint = (hex: string) => soft(restoring(hex, 1 - wear));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0.6" rx="24" ry="2.6" fill={SHADOW} />
      <rect x="10" y="-40" width="5" height="14" fill={paint(RED_SOIL)} />
      <rect x="-18" y="-24" width="28" height="24" fill={paint(wall)} />
      <path
        d="M-15 -22v20M-9 -22v20M-3 -22v20M3 -22v20"
        stroke={paint(BIRCH_SHADE)}
        strokeWidth="0.8"
      />
      <path d="M-22 -22L-4 -38L14 -22Z" fill={paint(roof)} />
      <path d="M-22 -22L-4 -38L14 -22" stroke={paint(PINE)} strokeWidth="1.2" fill="none" />
      <rect x="10" y="-16" width="12" height="16" fill={paint(WOOD)} />
      <path d="M8 -18h16l-2 -3h-12z" fill={paint(roof)} />
      <rect
        x="11.4"
        y="-14"
        width="9.2"
        height="10"
        fill={soft(lit > 0 && wear < 0.5 ? GLOW_SOFT : "#8c968d")}
      />
      <path d="M16 -14v10" stroke={paint(WOOD_DARK)} strokeWidth="0.6" />
      <rect
        x="-12"
        y="-17"
        width="8"
        height="7"
        fill={soft(lit > 0 && wear < 0.5 ? GLOW : "#7d786e")}
      />
      <rect
        x="-12"
        y="-17"
        width="8"
        height="7"
        fill="none"
        stroke={paint(LAKE_DARK)}
        strokeWidth="1"
      />
      <rect x="0" y="-14" width="6" height="14" fill={paint(PENNANT)} />
      {wear > 0.3 && (
        <g opacity={r2(Math.min(1, wear * 1.4))}>
          <Boards x={-12} y={-17} w={8} h={7} />
          <path d="M11.4 -14l9.2 10M20.6 -14l-9.2 10" stroke={PLANK} strokeWidth="1.2" />
          <MissingShingles x={-14} y={-30} w={8} h={4} angle={-40} />
          <path d="M-18 -2h28" stroke={HOLE} strokeWidth="1" opacity="0.4" />
        </g>
      )}
    </g>
  );
}

/** The plank ramp stepping down from the left end of Dotty's deck onto the beach sand. */
function BeachRamp({ worn }: { worn: boolean }) {
  const top = worn ? PLANK : WOOD_LIGHT;
  const line = worn ? "#9a8a72" : WOOD;
  const planks = Array.from({ length: 5 }, (_, i) => {
    const u = (i + 0.5) / 5;
    return [r2(196.4 - 15 * u), r2(748 + 1.6 * u)] as const;
  });
  return (
    <g>
      <ellipse cx="182.2" cy="751.6" rx="5.4" ry="1.2" fill={SHADOW} />
      <path d="M196.4 750.2L181.4 751.4V751.8L196.4 753.4Z" fill={worn ? "#8d7c66" : WOOD_DARK} />
      <path d="M196.4 748L181.4 749.6V751.4L196.4 750.2Z" fill={top} />
      {planks.map(([x, y], i) =>
        worn && i === 2 ? (
          <path
            key={x}
            d={`M${r2(x - 1.4)} ${r2(y + 0.3)}l2.8 -0.6v2.4l-2.8 0.6z`}
            fill={HOLE}
            opacity="0.55"
          />
        ) : (
          <path
            key={x}
            d={`M${x} ${r2(y + 0.1)}v2`}
            stroke={line}
            strokeWidth="0.5"
            transform={worn && i === 4 ? `rotate(14 ${x} ${r2(y + 1.3)})` : undefined}
          />
        ),
      )}
      <path d="M196.4 748L181.4 749.6" stroke={line} strokeWidth="0.5" />
    </g>
  );
}

/** Dotty's boat rental and snack shack on stilts at the water's edge. */
function SnackShack({ x, y, wear }: { x: number; y: number; wear: number }) {
  const paint = (hex: string) => restoring(hex, 1 - wear);
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-20, -6, 8, 20].map((px, i) => (
        <Piling
          key={px}
          x={px}
          y={6}
          h={10}
          lean={wear > 0.5 && i === 2 ? 8 : 0}
          worn={wear > 0.5}
        />
      ))}
      <rect x="-26" y="-4" width="52" height="5" fill={wear > 0.5 ? PLANK : WOOD_LIGHT} />
      <rect x="-22" y="-32" width="44" height="28" fill={paint(BIRCH)} />
      <path
        d="M-18 -30v24M-12 -30v24M12 -30v24M18 -30v24"
        stroke={paint(BIRCH_SHADE)}
        strokeWidth="0.8"
      />
      <rect x="-14" y="-26" width="28" height="12" fill={wear > 0.5 ? "#7d786e" : "#f3dfd2"} />
      <rect x="-15" y="-14" width="30" height="2.6" fill={paint(WOOD)} />
      <path d="M-26 -32L0 -46L26 -32Z" fill={paint(PINE_DARK)} />
      <rect x="-20" y="-41.6" width="40" height="8" rx="1" fill={paint(LAKE_DARK)} />
      <text
        x="0"
        y="-35.8"
        textAnchor="middle"
        fontSize="4.6"
        fontWeight="800"
        letterSpacing="0.3"
        fill={wear > 0.5 ? GRAY_LIGHT : CREAM_LIGHT}
        opacity={wear > 0.5 ? 0.6 : 1}
        fontFamily={SANS}
      >
        DOTTY’S BOATS
      </text>
      {wear > 0.5 ? (
        <g>
          <Boards x={-14} y={-26} w={28} h={12} />
          <path d="M-22 -32h12v6h-12z" fill={HOLE} opacity="0.5" />
          <path d="M14 -40l6 6" stroke={GRAY} strokeWidth="0.8" />
        </g>
      ) : (
        <g>
          <path d="M-16 -26l3 -4h26l3 4z" fill={PENNANT} />
          {[-12, -4, 4, 12].map((sx) => (
            <path key={sx} d={`M${sx - 2} -30l2 4h-4z`} fill={BIRCH} />
          ))}
          {[-9, -3, 3, 9].map((cx, i) => (
            <rect
              key={cx}
              x={cx - 1.6}
              y="-22"
              width="3.2"
              height="5"
              rx="0.6"
              fill={[PENNANT, GOLD, LAKE, PENNANT][i]}
            />
          ))}
          <circle cx="20" cy="-20" r="3.4" fill="none" stroke={PENNANT} strokeWidth="1.8" />
          <circle
            cx="20"
            cy="-20"
            r="3.4"
            fill="none"
            stroke={BIRCH}
            strokeWidth="1.8"
            strokeDasharray="2.7 2.7"
          />
        </g>
      )}
    </g>
  );
}

/** The wooden diving platform anchored off the beach: a float, a ladder and a two-step tower. */
function DivingPlatform({ x, y, wear }: { x: number; y: number; wear: number }) {
  const worn = wear > 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r2(9 * wear)})`}>
      <ellipse cx="0" cy="6" rx="30" ry="4" fill={LAKE_DEEP} opacity="0.35" />
      {[-18, 0, 18].map((bx) => (
        <rect
          key={bx}
          x={bx - 7}
          y="2"
          width="14"
          height="5"
          rx="2.4"
          fill={worn ? "#8d8579" : CREAM_SHADE}
        />
      ))}
      <DockDeck
        x={-26}
        y={-6}
        w={52}
        depth={7}
        plank={4.4}
        worn={worn}
        broken={worn ? [3, 4, 9] : []}
      />
      <path d="M-20 -6v-22M-12 -6v-22" stroke={worn ? GRAY : BIRCH} strokeWidth="1.6" />
      <path d="M-20 -12h8M-20 -18h8M-20 -24h8" stroke={worn ? GRAY : BIRCH} strokeWidth="1" />
      <path d="M10 -6v-22M20 -6v-22" stroke={worn ? "#8d7c66" : WOOD_DARK} strokeWidth="2" />
      <rect x="8" y="-30" width="14" height="3" fill={worn ? PLANK : WOOD} />
      {worn ? (
        <path d="M22 -29l10 3-1 2-9-2z" fill={PLANK} transform="rotate(24 22 -29)" />
      ) : (
        <rect x="22" y="-30" width="20" height="2.4" rx="1" fill={BIRCH} />
      )}
      {!worn && <PennantFlagSmall x={10} y={-38} />}
      <path d="M10 -30v-8" stroke={worn ? GRAY : WOOD_DARK} strokeWidth="1" />
    </g>
  );
}

function PennantFlagSmall({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y}l10 2.6-10 2.6z`} fill={PENNANT} />;
}

/** The far shore's low pine treeline across the top of the lake country, hazy with distance. */
function Ridge({ id }: { id: string }) {
  const far = Array.from({ length: 27 }, (_, i) => {
    const x = i * 15 + (i % 2) * 4;
    const h = 12 + ((i * 7) % 5) * 2;
    return `M${x - 6} 92L${x} ${92 - h}L${x + 6} 92Z`;
  }).join("");
  const near = Array.from({ length: 22 }, (_, i) => {
    const x = 8 + i * 18 + (i % 3) * 3;
    const h = 16 + ((i * 5) % 4) * 3;
    return `M${x - 7} 104L${x} ${104 - h}L${x + 7} 104Z`;
  }).join("");
  return (
    <g>
      <rect width={MAP_W} height="96" fill={`url(#${id}-sky)`} />
      <path d={far} fill={soft(PINE, 0.62)} />
      <path d="M0 88h390v10H0z" fill={soft(PINE, 0.62)} />
      <path d={near} fill={soft(PINE_DARK, 0.5)} />
      <path d="M0 100h390v12H0z" fill={soft(PINE_DARK, 0.5)} />
    </g>
  );
}

export interface BluebirdLakeMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Bluebird Lake levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 3, Bluebird Lake, as a 1950s illustrated board of an Oklahoma lakeside resort: a shoreline
 * crescent from the lower left to the upper right with the lake filling the right side and the
 * bottom, the lakeshore drive curving along the water, a village green with its bandstand, a
 * boardwalk spur out to the boathouse dock, Dotty's boat rental on the beach, the diving platform
 * and a striped sailboat on the water, and summer cottages in the oak and pine woods. The crew's
 * truck parks at the building being worked on. Sized for a 390 px portrait phone.
 */
export function BluebirdLakeMap({ completedLevels, ...svg }: BluebirdLakeMapProps) {
  const levels = Math.max(0, Math.min(BLUEBIRD_LAKE_LEVELS, Math.floor(completedLevels)));
  const id = useMapSvgId("bluebird-lake", levels);
  const progress = levels / BLUEBIRD_LAKE_LEVELS;
  const current = Math.min(SLOTS.length - 1, Math.floor(levels / 8));
  const decay = 1 - progress;
  const windowLit = Math.min(1, progress * 1.4);
  /** Neglect that is fully cleaned up once the town reaches `done` (0–1) of its progress. */
  const wearUntil = (done: number) => r2(clamp01(1 - progress / done));
  const lake = mix(MURK, LAKE, r2(Math.pow(progress, 0.8)));
  const lakeDeep = mix(MURK_DARK, LAKE_DARK, r2(progress));
  const grass = mix(DRY_GRASS, LAWN, r2(progress));
  const grassDark = mix(DRY_GRASS_DARK, LAWN_DARK, r2(progress));
  const sand = mix("#d8c7a2", SAND, r2(progress));

  const items: { y: number; node: ReactNode }[] = [];

  SLOTS.forEach((slot, i) => {
    const building = BLUEBIRD_LAKE_BUILDINGS[i]!;
    const h = slot.width * 0.875;
    const top = slot.groundY - h * 0.9;
    const Art = slot.art;
    const jobs = buildingJobs(i, levels);
    const onWater = slot.art === LakesideBoathouse;
    const waterline = r2(top + (226 / 280) * h);
    items.push({
      y: slot.groundY,
      node: (
        <g key={building.id} data-building={building.id} data-jobs={jobs}>
          {!onWater && (
            <ellipse
              cx={slot.cx}
              cy={slot.groundY - 2}
              rx={slot.width * 0.47}
              ry="6"
              fill="rgb(60 38 24 / 0.26)"
            />
          )}
          {onWater && (
            <clipPath id={`${id}-dock`}>
              <rect
                x={slot.cx - slot.width / 2}
                y={top}
                width={slot.width}
                height={r2(waterline - top)}
              />
            </clipPath>
          )}
          <g clipPath={onWater ? `url(#${id}-dock)` : undefined}>
            <Art
              completedJobs={jobs}
              x={slot.cx - slot.width / 2}
              y={top}
              width={slot.width}
              height={h}
            />
          </g>
          <RestoredAmbient
            buildingId={building.id}
            jobs={jobs}
            cx={slot.cx}
            top={top}
            width={slot.width}
            height={h}
          />
          {onWater &&
            [0.08, 0.19, 0.3, 0.41, 0.52, 0.63, 0.74, 0.85, 0.94].map((f) => (
              <Piling
                key={f}
                x={r2(slot.cx - slot.width / 2 + f * slot.width)}
                y={r2(waterline + 5)}
                h={6}
                worn={jobs < 3}
                lean={jobs < 3 && f === 0.41 ? 10 : 0}
              />
            ))}
        </g>
      ),
    });
    items.push({
      y: MAP_H,
      node: (
        <NamePill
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
            <ScrubTuft x={r2(slot.cx - slot.width * 0.47)} y={slot.groundY + 1} s={0.62} />
            <ScrubTuft x={r2(slot.cx + slot.width * 0.46)} y={slot.groundY + 1} s={0.56} flip />
          </g>
        ),
      });
    }
  });

  const litLamps = Math.round(progress * LAMPS.length);
  LAMPS.forEach(([seg, t], i) => {
    const [x, y] = along(DRIVE, seg, t, ROAD_W / 2 + 4);
    const lit = i < litLamps;
    const tilt = lit ? 0 : (TILTED_LAMPS[`${seg}-${t}`] ?? 0);
    items.push({
      y,
      node: (
        <g key={`lamp-${seg}-${t}`} transform={tilt ? `rotate(${tilt} ${x} ${y})` : undefined}>
          <LampPost x={x} y={y} lit={lit} scale={0.58} />
        </g>
      ),
    });
  });

  TREES.forEach(([kind, x, y, scale], i) => {
    const wither = wearUntil(0.5 + (i % 4) * 0.15);
    const node =
      kind === "pine" ? (
        <PineTree key={`tree-${x}-${y}`} x={x} y={y} scale={scale} wither={wither} />
      ) : (
        <PostOak key={`tree-${x}-${y}`} x={x} y={y} scale={scale} wither={wither} />
      );
    items.push({ y, node });
  });
  WOODS.forEach(([kind, x, y, scale], i) => {
    const wither = r2(wearUntil(0.6 + (i % 3) * 0.2) * 0.8);
    const node =
      kind === "pine" ? (
        <PineTree key={`woods-${x}-${y}`} x={x} y={y} scale={scale} soft wither={wither} />
      ) : (
        <PostOak key={`woods-${x}-${y}`} x={x} y={y} scale={scale} soft wither={wither} />
      );
    items.push({ y, node });
  });

  const cottages: [x: number, y: number, w: number, wall: string, done: number, flip?: boolean][] =
    [
      [40, 196, 38, BIRCH, 0.4],
      [138, 178, 34, LAKE_LIGHT, 0.6, true],
      [262, 158, 36, BIRCH, 0.75],
      [300, 128, 34, CREAM_SHADE, 0.9, true],
      [30, 150, 34, LAKE_LIGHT, 0.85],
      [196, 120, 28, LAKE_LIGHT, 0.95],
      [92, 128, 28, CREAM_SHADE, 1, true],
    ];
  cottages.forEach(([x, y, w, wall, done, flip]) => {
    items.push({
      y,
      node: (
        <LakeCottage
          key={`cottage-${x}`}
          x={x}
          y={y}
          w={w}
          wall={wall}
          lit={windowLit}
          wear={wearUntil(done)}
          flip={flip}
        />
      ),
    });
  });

  if (decay > 0) {
    DRY_PATCHES.forEach(([x, y, rx], i) => {
      items.push({
        y,
        node: (
          <g key={`scrub-${x}-${y}`} opacity={r2(decay)}>
            <ScrubTuft x={r2(x - rx * 0.4)} y={y} s={0.5} />
            <ScrubTuft x={r2(x + rx * 0.3)} y={y + 1} s={0.42} flip={i % 2 === 0} />
          </g>
        ),
      });
    });
  }

  UMBRELLAS.forEach(([x, y, a, b, done]) => {
    const furled = progress < done;
    items.push({
      y,
      node: (
        <BeachUmbrella
          key={`umbrella-${x}`}
          x={x}
          y={y}
          s={0.42}
          a={a}
          b={b}
          furled={furled}
          tilt={furled ? 12 : 0}
        />
      ),
    });
  });

  const shackWear = wearUntil(0.8);
  items.push({ y: 752, node: <SnackShack key="shack" x={222} y={752} wear={shackWear} /> });

  const welcomeWear = wearUntil(0.9);
  items.push({
    y: 174,
    node: <BluebirdLakeWelcomeSign key="welcome" x={346} y={174} scale={0.5} wear={welcomeWear} />,
  });

  const [wagonX, wagonY] = along(DRIVE, 3, 0.34, 3);
  items.push({
    y: wagonY,
    node: (
      <g key="wagon" transform={`rotate(${headingAt(DRIVE, 3, 0.34)} ${wagonX} ${wagonY})`}>
        <StationWagon x={wagonX} y={wagonY} scale={0.58} />
      </g>
    ),
  });
  const [sedanX, sedanY] = along(DRIVE, 3, 0.7, 3);
  items.push({
    y: sedanY,
    node: (
      <g key="sedan" transform={`rotate(${headingAt(DRIVE, 3, 0.7)} ${sedanX} ${sedanY})`}>
        <Sedan x={sedanX} y={sedanY} scale={0.54} body={CORAL} bodyDark={CORAL_DARK} />
      </g>
    ),
  });

  const [tx, ty, tflip] = SLOTS[current]!.truck;
  items.push({
    y: ty,
    node: <WorkTruck key="truck" x={tx} y={ty} scale={0.66} flip={tflip} marker />,
  });

  items.sort((a, b) => a.y - b.y);

  const dockWorn = progress < 0.5;
  const spurWorn = progress < 0.9;
  const lanternsLit = progress >= 0.6;
  const rowboatsOut = progress >= 0.45;

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label={`${BLUEBIRD_LAKE.name} town map, ${levels} of ${BLUEBIRD_LAKE_LEVELS} levels done`}
      {...svg}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix("#d8dcd6", SKY, progress)} />
          <stop offset="1" stopColor={mix("#ece4d2", "#eef3ea", progress)} />
        </linearGradient>
        <linearGradient id={`${id}-land`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={grassDark} />
          <stop offset="0.4" stopColor={grass} />
          <stop offset="1" stopColor={grass} />
        </linearGradient>
        <linearGradient id={`${id}-lake`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={lake} />
          <stop offset="1" stopColor={lakeDeep} />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.82" cy="0.04" r="0.9">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.8" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.12" />
          <stop offset="1" stopColor={GLOW_DEEP} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-tint`} x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="saturate" values={(0.72 + 0.28 * progress).toFixed(3)} />
          <feComponentTransfer>
            <feFuncR type="linear" slope={(0.93 + 0.09 * progress).toFixed(3)} />
            <feFuncG type="linear" slope={(0.93 + 0.06 * progress).toFixed(3)} />
            <feFuncB type="linear" slope={(0.95 + 0.03 * progress).toFixed(3)} />
          </feComponentTransfer>
        </filter>
      </defs>

      <g filter={`url(#${id}-tint)`}>
        <rect width={MAP_W} height={MAP_H} fill={`url(#${id}-land)`} />
        <Ridge id={id} />

        {decay > 0 && (
          <g opacity={r2(decay)}>
            {DRY_PATCHES.map(([x, y, rx, ry]) => (
              <RedDirt key={`dirt-${x}-${y}`} x={x} y={y + 2} rx={rx} ry={ry} />
            ))}
            <RedDirt x={130} y={640} rx={30} ry={6} />
            <RedDirt x={60} y={470} rx={24} ry={5} />
            <RedDirt x={120} y={268} rx={26} ry={5} />
          </g>
        )}

        <ellipse cx="98" cy="584" rx="96" ry="26" fill={mix(DRY_GRASS_DARK, "#a9c08a", progress)} />
        <ellipse
          cx="98"
          cy="584"
          rx="96"
          ry="26"
          fill="none"
          stroke={mix(GRAY, BIRCH, progress)}
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.7"
        />
        <path
          d="M4 584h188M98 560v50"
          stroke={mix("#cdbfa6", CREAM_SHADE, progress)}
          strokeWidth="4"
          opacity="0.7"
        />

        <path d={SHORE_D} stroke={sand} strokeWidth="44" fill="none" strokeLinecap="round" />
        <path
          d={SHORE_D}
          stroke={mix("#cdbb94", SAND_LIGHT, progress)}
          strokeWidth="20"
          fill="none"
          opacity="0.6"
        />
        <path d={LAKE_D} fill={`url(#${id}-lake)`} />
        <path
          d={SHORE_D}
          stroke={mix(MURK_DARK, LAKE_LIGHT, progress)}
          strokeWidth="3"
          fill="none"
          opacity="0.7"
        />
        <path
          d={SHORE_D}
          stroke={SAND_DARK}
          strokeWidth="1"
          fill="none"
          opacity="0.5"
          transform="translate(-3 -3)"
        />

        {decay > 0 && (
          <g opacity={r2(decay)}>
            <path
              d="M226 712c10-4 22-3 26 2-8 4-18 4-26-2zM262 520c10-3 18-2 22 2-6 3-16 3-22-2zM60 800c14-4 30-3 36 2-10 4-26 4-36-2zM300 266c8-3 16-2 20 2-6 2-14 2-20-2z"
              fill={SCUM}
              opacity="0.8"
            />
            {SHORE_REEDS.map(([seg, t, s], i) => {
              const [x, y] = along(SHORE, seg, t, 3);
              return <Reeds key={`reeds-${seg}-${t}`} x={x} y={y} s={s} flip={i % 2 === 1} />;
            })}
          </g>
        )}
        {progress > 0 && (
          <g opacity={r2(progress)}>
            <Ripples
              lines={[
                [40, 826, 22],
                [150, 812, 18],
                [212, 862, 24],
                [300, 790, 18],
                [300, 640, 20],
                [330, 560, 16],
                [312, 420, 18],
                [344, 300, 16],
                [70, 880, 20],
              ]}
            />
            <Sparkles
              points={[
                [96, 836, 1],
                [260, 830, 1.1],
                [350, 700, 0.9],
                [300, 380, 0.8],
                [180, 880, 1],
              ]}
            />
          </g>
        )}

        <path
          d={DRIVE_D}
          stroke={ROAD_EDGE}
          strokeWidth={ROAD_W + 3}
          fill="none"
          strokeLinecap="round"
        />
        <path d={DRIVE_D} stroke={ROAD} strokeWidth={ROAD_W} fill="none" strokeLinecap="round" />
        <path
          d={DRIVE_D}
          stroke={mix(GRAY_LIGHT, CREAM_LIGHT, progress)}
          strokeWidth="1"
          strokeDasharray="6 6"
          fill="none"
          opacity={r2(0.3 + 0.5 * progress)}
        />
        {decay > 0 && (
          <g opacity={r2(decay)}>
            {CRACKS.map(([seg, t, off]) => {
              const [x, y] = along(DRIVE, seg, t, off);
              return (
                <path
                  key={`crack-${seg}-${t}`}
                  d={`M${x - 5} ${y - 2}l3 2 2-1 3 3 3-1`}
                  stroke={ASPHALT_CRACK}
                  strokeWidth="0.8"
                  fill="none"
                />
              );
            })}
            {POTHOLES.map(([seg, t, off, r]) => {
              const [x, y] = along(DRIVE, seg, t, off);
              return (
                <ellipse
                  key={`hole-${seg}-${t}`}
                  cx={x}
                  cy={y}
                  rx={r}
                  ry={r * 0.55}
                  fill={POTHOLE}
                />
              );
            })}
          </g>
        )}

        <g>
          {[218, 232, 246].map((px, i) => (
            <Piling
              key={`spur-${px}`}
              x={px + 10}
              y={486}
              h={8}
              lean={spurWorn && i === 1 ? -12 : 0}
              worn={spurWorn}
            />
          ))}
          <DockDeck
            x={220}
            y={470}
            w={52}
            depth={6}
            worn={spurWorn}
            broken={spurWorn ? [5, 6] : []}
          />
          {[222, 270].map((px, i) => (
            <path
              key={`rail-${px}`}
              d={spurWorn && i === 1 ? `M${px} 470l4 -10` : `M${px} 470v-10`}
              stroke={spurWorn ? GRAY : BIRCH}
              strokeWidth="1.2"
            />
          ))}
          <path
            d={spurWorn ? "M222 460l20 3" : "M222 460h48"}
            stroke={spurWorn ? GRAY : BIRCH}
            strokeWidth="1"
          />
        </g>

        <BeachRamp worn={dockWorn} />
        {[260, 280, 300, 320, 336].map((px, i) => (
          <Piling
            key={`dock-${px}`}
            x={px}
            y={762}
            h={10}
            lean={dockWorn && i % 2 ? (i === 1 ? 10 : -10) : 0}
            worn={dockWorn}
          />
        ))}
        <DockDeck
          x={246}
          y={744}
          w={94}
          depth={6}
          worn={dockWorn}
          broken={dockWorn ? [8, 9, 15] : []}
        />
        <DockDeck x={326} y={750} w={14} depth={22} worn={dockWorn} />
        <LanternString
          x1={250}
          y1={736}
          x2={338}
          y2={736}
          sag={4}
          count={6}
          lit={lanternsLit}
          glow={GLOW}
          torn={dockWorn ? 2 : 0}
        />
        <path d="M250 736v8M338 736v14" stroke={dockWorn ? GRAY : WOOD_DARK} strokeWidth="1.4" />

        {rowboatsOut ? (
          <g>
            <Rowboat x={286} y={772} s={0.8} color={PENNANT} />
            <Rowboat x={318} y={792} s={0.8} flip />
            <Rowboat x={362} y={772} s={0.72} color={LAKE_DARK} />
          </g>
        ) : (
          <g>
            <Rowboat x={112} y={786} s={0.75} beached />
            <path d="M290 772c6 2 14 2 20 0" stroke={MURK_DARK} strokeWidth="2" opacity="0.7" />
            <path d="M296 768l10 -6" stroke="#8d7c66" strokeWidth="1.6" />
          </g>
        )}

        <DivingPlatform x={128} y={846} wear={wearUntil(0.7)} />
        <Sailboat x={316} y={858} s={1.05} worn={wearUntil(1)} />
        <Sailboat x={352} y={632} s={0.6} worn={wearUntil(0.55)} a={LAKE_DARK} b={BIRCH} flip />

        {progress >= 0.75 && (
          <Bunting x1={4} y1={598} x2={192} y2={598} sag={8} count={18} size={4} colors={FESTIVE} />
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
        fill={LAKE_DARK}
        opacity="0.9"
        fontFamily={SERIF}
      >
        BLUEBIRD LAKE
      </text>
      <text
        x={MAP_W / 2}
        y="34"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
        fill={PENNANT_DARK}
        fontFamily={SANS}
      >
        OKLAHOMA LAKE COUNTRY · TOWN 3
      </text>
    </svg>
  );
}
