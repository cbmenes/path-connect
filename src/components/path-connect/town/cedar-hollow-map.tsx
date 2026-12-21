import { useId, type ComponentType, type ReactNode, type SVGProps } from "react";
import { RestoredAmbient } from "./ambient";
import {
  CEDAR,
  CEDAR_DARK,
  CEDAR_HOLLOW_BUILDINGS,
  CEDAR_HOLLOW_LEVELS,
  CEDAR_LIGHT,
  EVERGREEN,
  EVERGREEN_LIGHT,
  MILLSTONE,
  MILLSTONE_DARK,
  MILLSTONE_LIGHT,
  POND,
  POND_DARK,
  POND_LIGHT,
} from "./cedar-hollow";
import {
  CedarTree,
  CrackedPane,
  Fieldstone,
  MissingShingles,
  OakTree,
  ScrubTuft,
  WaterWheel,
} from "./cedar-hollow-kit";
import { AlsBarberShop } from "./als-barber-shop";
import { CedarHollowSchool } from "./cedar-hollow-school";
import { CornerDrugstore } from "./corner-drugstore";
import { MillbrookPostOffice } from "./millbrook-post-office";
import { StarlightDiner } from "./starlight-diner";
import { LampPost, Sedan, WorkTruck } from "./kit";
import { buildingJobs } from "./maple-falls";
import {
  BRICK,
  BRICK_DARK,
  BROWN,
  CORAL,
  CORAL_DARK,
  CREAM,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRIME,
  LAWN,
  LAWN_DARK,
  mix,
  restoring,
  SAGE,
  SAGE_DARK,
  SHADOW,
  svgId,
  useMapSvgId,
  WOOD,
  AQUA,
} from "./palette";

type BuildingArt = ComponentType<
  { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">
>;

const MAP_W = 390;
const MAP_H = 800;
const ROAD_W = 24;
const SERIF = "Fraunces, Georgia, serif";

/**
 * The switchback road: four legs climbing the hill, joined by three hairpins (left, right, left).
 * Each leg tilts up toward the hairpin it climbs into.
 */
const LEGS: { x1: number; y1: number; x2: number; y2: number }[] = [
  { x1: 70, y1: 642, x2: 400, y2: 662 },
  { x1: 70, y1: 512, x2: 320, y2: 492 },
  { x1: 70, y1: 342, x2: 320, y2: 362 },
  { x1: 70, y1: 212, x2: 400, y2: 183 },
];
const ROAD =
  "M400 662L70 642A65 65 0 0 1 70 512L320 492A65 65 0 0 0 320 362L70 342A65 65 0 0 1 70 212L400 183";

/** Centerline y of road leg `leg` (1–4) at `x`. */
function roadY(leg: number, x: number): number {
  const { x1, y1, x2, y2 } = LEGS[leg - 1]!;
  return y1 + ((x - x1) * (y2 - y1)) / (x2 - x1);
}

/** Slot `i` holds Cedar Hollow building `i`, climbing the switchbacks bottom to top. */
const SLOTS: {
  art: BuildingArt;
  leg: number;
  cx: number;
  width: number;
  truckX: number;
  truckFlip: boolean;
}[] = [
  { art: CornerDrugstore, leg: 1, cx: 240, width: 152, truckX: 348, truckFlip: true },
  { art: AlsBarberShop, leg: 2, cx: 76, width: 144, truckX: 150, truckFlip: true },
  { art: MillbrookPostOffice, leg: 2, cx: 228, width: 144, truckX: 306, truckFlip: true },
  { art: StarlightDiner, leg: 3, cx: 248, width: 160, truckX: 150, truckFlip: false },
  { art: CedarHollowSchool, leg: 4, cx: 186, width: 162, truckX: 296, truckFlip: true },
];

/** Lamp posts along the switchbacks; `up` stands on the uphill curb, `down` on the wall top. */
const LAMPS: [leg: number, x: number, edge: "up" | "down"][] = [
  [1, 384, "up"],
  [1, 300, "down"],
  [1, 160, "down"],
  [1, 120, "up"],
  [2, 278, "down"],
  [2, 180, "down"],
  [2, 152, "up"],
  [3, 308, "down"],
  [3, 186, "down"],
  [3, 120, "up"],
  [3, 84, "down"],
  [4, 98, "up"],
  [4, 250, "down"],
  [4, 340, "up"],
];

const TREES: [kind: "cedar" | "oak", x: number, y: number, scale: number][] = [
  ["cedar", 36, 606, 0.9],
  ["oak", 44, 566, 0.8],
  ["cedar", 376, 616, 0.8],
  ["oak", 300, 552, 0.7],
  ["cedar", 352, 472, 0.8],
  ["oak", 300, 420, 0.6],
  ["cedar", 30, 300, 0.9],
  ["cedar", 52, 268, 0.7],
  ["oak", 372, 330, 0.8],
  ["cedar", 160, 314, 0.6],
  ["cedar", 14, 196, 0.8],
  ["oak", 286, 150, 0.7],
  ["cedar", 380, 168, 0.7],
  ["cedar", 104, 160, 0.7],
  ["oak", 262, 724, 0.9],
  ["cedar", 248, 690, 0.7],
  ["cedar", 380, 734, 0.7],
];

/** Wooded ridge trees behind the schoolhouse, drawn hazy. */
const RIDGE_TREES: [kind: "cedar" | "oak", x: number, y: number, scale: number][] = [
  ["cedar", 18, 128, 0.7],
  ["oak", 60, 120, 0.7],
  ["cedar", 92, 118, 0.6],
  ["oak", 128, 112, 0.6],
  ["cedar", 232, 112, 0.6],
  ["oak", 258, 118, 0.6],
  ["cedar", 300, 114, 0.7],
  ["oak", 334, 120, 0.7],
  ["cedar", 372, 116, 0.7],
];

const HAZE = "#e4e6d2";
const soft = (hex: string, amount = 0.36) => mix(hex, HAZE, amount);
const r2 = (n: number) => +n.toFixed(2);
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const PLANK = "#b5a892";
const HOLE = "#5b4535";
const DRY_GRASS = "#c9b88a";
const DRY_GRASS_DARK = "#b09a6c";
const DRY_EARTH = "#c4ab83";
const ASPHALT_CRACK = "#7e735f";
const ASPHALT_PATCH = "#9d917c";
const POTHOLE = "#857965";
const ROAD_MID = "#c3b59e";
const MURK = "#7f8466";
const SCUM = "#8f9a62";
const REED = "#6f7a48";
const CATTAIL = "#6b4a2e";
const MOSS = "#7d8a5a";
const SCRUB_STROKE = "#8f7a52";

/** A mill-worker cottage: board walls, cedar-shingle gable, stone chimney. Background scenery. */
function Cottage({
  x,
  y,
  w,
  wall = CREAM,
  roof = CEDAR,
  lit,
  flip,
  wear = 0,
}: {
  x: number;
  y: number;
  w: number;
  wall?: string;
  roof?: string;
  lit: number;
  flip?: boolean;
  /** 0–1 neglect: boarded and broken windows, torn roofing, a hanging shutter, weeds. */
  wear?: number;
}) {
  const h = w * 0.46;
  const win = mix(GRIME, GLOW_SOFT, lit);
  const at = (f: number) => r2(w * f);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} opacity="0.92">
      <ellipse cx="0" cy="1" rx={w * 0.58} ry="2.6" fill={SHADOW} opacity="0.6" />
      <rect
        x={w * 0.22}
        y={-h - w * 0.36}
        width={w * 0.12}
        height={w * 0.3}
        fill={soft(MILLSTONE)}
      />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={soft(wall)} />
      <path
        d={`M${-w / 2 - 3} ${-h + 1}L${-w * 0.2} ${-h - w * 0.32}H${w * 0.2}L${w / 2 + 3} ${-h + 1}Z`}
        fill={soft(roof)}
      />
      <path
        d={`M${-w * 0.36} ${-h - w * 0.12}H${w * 0.36}M${-w * 0.28} ${-h - w * 0.22}H${w * 0.28}`}
        stroke={soft(CEDAR_DARK)}
        strokeWidth="0.8"
        opacity="0.6"
      />
      <rect x={-w * 0.36} y={-h * 0.72} width={w * 0.2} height={h * 0.36} fill={win} />
      <rect x={w * 0.14} y={-h * 0.72} width={w * 0.2} height={h * 0.36} fill={win} />
      <rect
        x={-w * 0.07}
        y={-h * 0.62}
        width={w * 0.14}
        height={h * 0.62}
        fill={soft(CEDAR_DARK)}
      />
      <rect x={-w / 2 - 1} y="-2" width={w + 2} height="2" fill={soft(MILLSTONE)} />
      {wear > 0 && (
        <g opacity={r2(wear)}>
          <MissingShingles x={at(0.04)} y={r2(-h - w * 0.22)} w={at(0.2)} h={at(0.09)} />
          <path
            d={`M${-w / 2 + 2} ${r2(-h + 2)}v${r2(h * 0.5)}M${at(0.44)} ${r2(-h + 2)}v${r2(h * 0.36)}`}
            stroke={GRAY}
            strokeWidth="1.4"
            opacity="0.3"
          />
          <CrackedPane x={at(0.14)} y={r2(-h * 0.72)} w={at(0.2)} h={r2(h * 0.36)} />
          <path
            d={`M${at(-0.39)} ${r2(-h * 0.76)}L${at(-0.13)} ${r2(-h * 0.32)}M${at(-0.13)} ${r2(-h * 0.76)}L${at(-0.39)} ${r2(-h * 0.32)}`}
            stroke={PLANK}
            strokeWidth="1.5"
          />
          <rect
            x={at(0.36)}
            y={r2(-h * 0.72)}
            width={at(0.07)}
            height={r2(h * 0.36)}
            fill={soft(CEDAR)}
            transform={`rotate(20 ${at(0.36)} ${r2(-h * 0.72)})`}
          />
          <ScrubTuft x={at(-0.42)} y={0} s={0.45} />
          <ScrubTuft x={at(0.4)} y={0} s={0.4} flip />
        </g>
      )}
    </g>
  );
}

/** A small cedar outbuilding with a shed roof. */
function Shed({ x, y, w, wear = 0 }: { x: number; y: number; w: number; wear?: number }) {
  const h = w * 0.6;
  return (
    <g transform={`translate(${x} ${y})`} opacity="0.9">
      <ellipse cx="0" cy="1" rx={w * 0.56} ry="2" fill={SHADOW} opacity="0.6" />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={soft(CEDAR_LIGHT)} />
      <path
        d={Array.from(
          { length: Math.floor(w / 5) },
          (_, i) => `M${-w / 2 + 3 + i * 5} ${-h}v${h}`,
        ).join("")}
        stroke={soft(CEDAR)}
        strokeWidth="1"
      />
      <path
        d={`M${-w / 2 - 2} ${-h + 2}L${w / 2 + 2} ${-h - 4}V${-h}L${-w / 2 - 2} ${-h + 5}Z`}
        fill={soft(CEDAR_DARK)}
      />
      <rect x={-w * 0.12} y={-h * 0.7} width={w * 0.24} height={h * 0.7} fill={soft(BROWN, 0.5)} />
      {wear > 0 && (
        <g opacity={r2(wear)}>
          <rect x={r2(w * 0.24)} y={r2(-h + 2)} width="3" height={r2(h - 3)} fill={HOLE} />
          <MissingShingles x={r2(-w * 0.36)} y={r2(-h - 1)} w={r2(w * 0.3)} h={3} angle={-11} />
          <path
            d={`M${r2(-w * 0.12)} ${r2(-h * 0.7)}l-3 1v${r2(h * 0.7 - 1)}l3 0`}
            fill={soft(CEDAR_DARK)}
          />
          <ScrubTuft x={r2(-w * 0.44)} y={0} s={0.4} />
          <ScrubTuft x={r2(w * 0.42)} y={0} s={0.46} flip />
        </g>
      )}
    </g>
  );
}

/** A tucked-in Main Street false-front store along the switchbacks. */
function TuckedStore({
  x,
  y,
  w,
  sign,
  wall,
  awning,
  lit,
  wear = 0,
}: {
  x: number;
  y: number;
  w: number;
  sign: string;
  wall: string;
  awning: string;
  lit: number;
  /** 0–1 neglect: a sign hanging off one nail, a sagging awning, a boarded window, weeds. */
  wear?: number;
}) {
  const h = w * 0.9;
  const signX = r2(-w * 0.42);
  const signY = r2(-h * 0.77);
  const sag = r2(h * 0.08 + 3.4 * wear);
  return (
    <g transform={`translate(${x} ${y})`} opacity="0.92">
      <ellipse cx="0" cy="1" rx={w * 0.56} ry="2.4" fill={SHADOW} opacity="0.6" />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={soft(wall)} />
      <rect x={-w / 2 - 1.4} y={-h - 2} width={w + 2.8} height="3" fill={soft(CREAM)} />
      <g transform={wear > 0 ? `rotate(${r2(8 * wear)} ${signX} ${signY})` : undefined}>
        <rect
          x={-w * 0.42}
          y={-h * 0.86}
          width={w * 0.84}
          height={h * 0.18}
          rx="1"
          fill={soft(CEDAR_DARK)}
        />
        <text
          x="0"
          y={-h * 0.72}
          textAnchor="middle"
          fontSize={h * 0.12}
          fontWeight="800"
          fill={
            wear > 0 ? mix(soft(CREAM_LIGHT, 0.2), GRAY, r2(wear * 0.45)) : soft(CREAM_LIGHT, 0.2)
          }
          fontFamily={SERIF}
        >
          {sign}
        </text>
      </g>
      <path
        d={`M${r2(-w * 0.4)} ${r2(-h * 0.6)}h${r2(w * 0.8)}v${sag}L${r2(-w * 0.4)} ${r2(-h * 0.52)}z`}
        fill={soft(awning)}
      />
      <rect
        x={-w * 0.4}
        y={-h * 0.5}
        width={w * 0.5}
        height={h * 0.34}
        fill={mix(GRIME, GLOW_SOFT, lit)}
      />
      <rect x={w * 0.16} y={-h * 0.5} width={w * 0.22} height={h * 0.5} fill={soft(CEDAR_DARK)} />
      <rect x={-w / 2} y={-h * 0.12} width={w * 0.56} height={h * 0.12} fill={soft(CREAM_SHADE)} />
      {wear > 0 && (
        <g opacity={r2(wear)}>
          <path d={`M${r2(w * 0.34)} ${r2(-h * 0.6 + sag)}l1.6 4 1.6-3.4z`} fill={soft(awning)} />
          <path
            d={`M${r2(-w * 0.43)} ${r2(-h * 0.47)}L${r2(w * 0.13)} ${r2(-h * 0.19)}M${r2(w * 0.13)} ${r2(-h * 0.47)}L${r2(-w * 0.43)} ${r2(-h * 0.19)}`}
            stroke={PLANK}
            strokeWidth="1.8"
          />
          <path
            d={`M${-w / 2 + 3} ${r2(-h + 2)}v${r2(h * 0.4)}M${r2(w * 0.42)} ${r2(-h + 2)}v${r2(h * 0.3)}`}
            stroke={GRAY}
            strokeWidth="1.6"
            opacity="0.3"
          />
          <ScrubTuft x={r2(-w * 0.46)} y={0} s={0.5} />
          <ScrubTuft x={r2(w * 0.44)} y={0} s={0.42} flip />
        </g>
      )}
    </g>
  );
}

/**
 * The carved cedar plank welcome sign: hung on chains from a log frame, a mill-wheel crest on the
 * crossbar, and a small population plank below.
 */
export function CedarHollowWelcomeSign({
  x,
  y,
  scale = 1,
  wear = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  /** 0–1 neglect: a sun-grayed plank hanging askew and weeds at the posts instead of flowers. */
  wear?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0.6" rx="56" ry="4.6" fill={SHADOW} />
      {[-48, 48].map((px) => (
        <g key={px}>
          <rect x={px - 4.6} y="-82" width="9.2" height="82" rx="4" fill={CEDAR_DARK} />
          <path
            d={`M${px - 2} -78v74M${px + 1.6} -70v40`}
            stroke={BROWN}
            strokeWidth="0.9"
            opacity="0.5"
          />
          <path d={`M${px + 2.4} -80v78`} stroke={CEDAR} strokeWidth="1.4" opacity="0.6" />
          <Fieldstone
            x={px - 8}
            y={-7}
            w={16}
            h={7}
            course={3.5}
            stone={MILLSTONE_LIGHT}
            mortar={MILLSTONE}
            shade={MILLSTONE_DARK}
          />
        </g>
      ))}
      <rect x="-62" y="-90" width="124" height="10" rx="5" fill={CEDAR_DARK} />
      <path d="M-58 -87.4h116" stroke={CEDAR} strokeWidth="1.4" opacity="0.7" />
      <path d="M-40 -82.6h22M10 -82.6h30" stroke={BROWN} strokeWidth="0.8" opacity="0.5" />
      {[-62, 62].map((ex) => (
        <g key={ex}>
          <circle cx={ex} cy="-85" r="5" fill={CEDAR_LIGHT} />
          <circle cx={ex} cy="-85" r="3.2" fill="none" stroke={CEDAR} strokeWidth="0.7" />
          <circle cx={ex} cy="-85" r="1.4" fill="none" stroke={CEDAR} strokeWidth="0.6" />
        </g>
      ))}
      <WaterWheel x={0} y={-98} r={10} wood={CEDAR_LIGHT} woodDark={CEDAR_DARK} />
      {wear > 0 && (
        <g opacity={r2(wear)}>
          <rect x="-62" y="-90" width="124" height="10" rx="5" fill={GRAY} opacity="0.4" />
          <path d="M-48 -82v82M48 -82v82" stroke={GRAY} strokeWidth="9" opacity="0.32" />
          <path d="M-50 -60l3 8-2 6M47 -40l2 7" stroke={BROWN} strokeWidth="0.8" fill="none" />
          <circle cx="-46" cy="-30" r="2.4" fill={MOSS} opacity="0.7" />
          <circle cx="49" cy="-14" r="2" fill={MOSS} opacity="0.7" />
        </g>
      )}
      <g transform={wear > 0 ? `rotate(${r2(7 * wear)} -30 -80)` : undefined}>
        {[-30, 30].map((cx) => (
          <path
            key={cx}
            d={`M${cx} -80v4M${cx} -74v4`}
            stroke={GRAY}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
        <path d="M-46 -68h92l3 4v24l-3 4h-92l-3-4v-24z" fill={CEDAR} />
        <path d="M46 -68l3 4v24l-3 4h-3l3-4v-24l-3-4z" fill={CEDAR_DARK} opacity="0.5" />
        <path
          d="M-42 -62c20 2 50-2 84 1M-44 -44c26-2 56 2 86-1"
          stroke={CEDAR_DARK}
          strokeWidth="0.8"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M-44 -66h70"
          stroke={CEDAR_LIGHT}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.7"
        />
        <text
          x="0"
          y="-56.4"
          textAnchor="middle"
          fontSize="7.4"
          fontStyle="italic"
          fontWeight="600"
          fill={CREAM_LIGHT}
          fontFamily={SERIF}
        >
          Welcome to
        </text>
        <text
          x="0.6"
          y="-42.6"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill={CEDAR_DARK}
          opacity="0.6"
          fontFamily={SERIF}
        >
          Cedar Hollow
        </text>
        <text
          x="0"
          y="-43.4"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill={CREAM}
          fontFamily={SERIF}
        >
          Cedar Hollow
        </text>
        <path
          d={wear > 0 ? "M-20 -36v5M20 -36v3" : "M-20 -36v5M20 -36v5"}
          stroke={GRAY}
          strokeWidth="0.8"
        />
        <g transform={wear > 0 ? `rotate(${r2(16 * wear)} -20 -31)` : undefined}>
          <path d="M-34 -31h68l2 2v8l-2 2h-68l-2-2v-8z" fill={CEDAR_DARK} />
          <text
            x="0"
            y="-23.2"
            textAnchor="middle"
            fontSize="5"
            fontWeight="800"
            letterSpacing="0.7"
            fill={CREAM_LIGHT}
            fontFamily="inherit"
          >
            EST. 1887 · POP. 860
          </text>
          {wear > 0 && (
            <path d="M-34 -31h68l2 2v8l-2 2h-68l-2-2v-8z" fill={GRAY} opacity={r2(0.4 * wear)} />
          )}
        </g>
        {wear > 0 && (
          <g opacity={r2(wear)}>
            <path d="M-46 -68h92l3 4v24l-3 4h-92l-3-4v-24z" fill={GRAY} opacity="0.4" />
            <path
              d="M-40 -50c4-2 8-1 10 1l-2 4c-3-1-6-2-8-5zM-4 -54c4-1 7 1 8 3l-3 4c-3-2-5-4-5-7zM20 -48c4-2 9-1 11 2l-3 3c-3 0-6-2-8-5zM-14 -60c3-1 6 0 8 2l-4 2z"
              fill={CEDAR}
              opacity="0.75"
            />
            <path
              d="M-49 -51l10 1 6-3 9 2 8-2 12 3 10-1 9 2 8-1 12 2 14-1"
              stroke={HOLE}
              strokeWidth="1.3"
              strokeLinejoin="round"
              fill="none"
            />
            <path d="M-49 -50l10 1 6-3" stroke={CEDAR_LIGHT} strokeWidth="0.5" fill="none" />
            <path
              d="M-30 -66l4 10-3 6M22 -60l6 8M36 -48l-4 10"
              stroke={CEDAR_DARK}
              strokeWidth="0.9"
              fill="none"
            />
            <circle cx="-38" cy="-40" r="2.6" fill={MOSS} opacity="0.6" />
            <circle cx="40" cy="-62" r="1.8" fill={MOSS} opacity="0.6" />
          </g>
        )}
      </g>
      {wear > 0 && (
        <g opacity={r2(wear)}>
          {[-58, -50, -40, 38, 48, 58].map((fx, i) => (
            <ScrubTuft key={fx} x={fx} y={0} s={1 + (i % 3) * 0.2} flip={i % 2 === 1} />
          ))}
          <path
            d="M-54 0c-1-8-3-14-6-18M-50 0c0-9 1-16 3-22M-44 0c1-7 3-12 6-15M44 0c-1-9-2-15-5-20M50 0c0-8 2-14 4-19M55 0c1-6 3-10 6-12"
            stroke={SCRUB_STROKE}
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}
      {wear < 1 && (
        <g opacity={wear > 0 ? r2(1 - wear) : undefined}>
          {[-56, -42, 40, 54].map((fx, i) => (
            <g key={fx}>
              <path d={`M${fx - 6} 0a6 5 0 0 1 12 0z`} fill={SAGE} />
              <path d={`M${fx - 2} -1v-4M${fx + 2.4} -1v-5`} stroke={SAGE_DARK} strokeWidth="0.8" />
              {[
                [fx - 2, -5.6],
                [fx + 2.4, -6.6],
              ].map(([cx, cy]) => (
                <g key={cx}>
                  <circle cx={cx} cy={cy} r="2.2" fill={i % 2 ? CORAL : GOLD} />
                  <circle cx={cx} cy={cy} r="0.9" fill={BROWN} />
                </g>
              ))}
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

const SKIN = "#eebf98";
const SKIN_SHADE = "#d9a27c";
const SKIN_DEEP = "#b9805e";
const STUBBLE = "#8f857a";
const HAIR = "#cfc9c0";
const HAIR_DARK = "#8d857b";
const CAP = "#7d6f60";
const CAP_DARK = "#615446";
const CAP_LIGHT = "#a39380";
const PLAID = "#b8574a";
const PLAID_DARK = "#8e3f36";

/**
 * Walt Pruitt: retired foreman who kept the cedar mill running for thirty years. A wool flat cap,
 * bushy salt-and-pepper brows and mustache, an open-collar plaid flannel shirt under a
 * cedar-brown canvas chore coat with a corduroy collar, and a carpenter's pencil in the pocket.
 */
export function WaltPruittPortrait({
  showBanner = true,
  ...svg
}: { showBanner?: boolean } & Omit<SVGProps<SVGSVGElement>, "children">) {
  const clip = svgId(useId());
  return (
    <svg
      viewBox={`0 0 120 ${showBanner ? 152 : 132}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label="Walt Pruitt"
      {...svg}
    >
      <defs>
        <clipPath id={clip}>
          <ellipse cx="60" cy="66" rx="50" ry="58" />
        </clipPath>
      </defs>
      <ellipse cx="62" cy="69" rx="54" ry="62" fill={SHADOW} />
      <ellipse cx="60" cy="66" rx="54" ry="62" fill={WOOD} />
      <path
        d="M22 26a54 62 0 0 1 40-22"
        stroke={CREAM_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      <ellipse cx="60" cy="66" rx="50" ry="58" fill="#dfe6d6" />
      <g clipPath={`url(#${clip})`}>
        <path d="M0 78q30-14 60-6t60-4V132H0z" fill={POND_LIGHT} />
        <path d="M0 92q30-6 60-2t60 0V132H0z" fill={POND} opacity="0.7" />
        <path d="M14 84l6-20 6 20zM96 80l7-24 7 24z" fill={EVERGREEN_LIGHT} opacity="0.7" />
        <circle cx="60" cy="58" r="36" fill="#f3e7cf" />

        <path d="M14 140v-14c2-17 16-27 32-29h28c16 2 30 12 32 29v14z" fill={CEDAR} />
        <path
          d="M106 140v-14c-2-14-10-22-20-26 8 6 12 14 12 26v14z"
          fill={CEDAR_DARK}
          opacity="0.45"
        />
        <path
          d="M22 120c2-8 8-14 16-17"
          stroke={CEDAR_LIGHT}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path d="M48 98h24l-6 34h-12z" fill={PLAID} />
        <path
          d="M50 104h20M51 112h18M52 120h16M54 98v34M60 98v34M66 98v34"
          stroke={PLAID_DARK}
          strokeWidth="1.6"
          opacity="0.8"
        />
        <path
          d="M49 108h22M52 116h16M57 98v34M63 98v34"
          stroke={CREAM_LIGHT}
          strokeWidth="0.5"
          opacity="0.6"
        />
        <path d="M52 86h16v13c-4 4-12 4-16 0z" fill={SKIN_SHADE} />
        <path d="M52 96l8 10 8-10 4 3-6 9h-12l-6-9z" fill={PLAID} />
        <path d="M52 96l8 10M68 96l-8 10" stroke={PLAID_DARK} strokeWidth="1" />
        <path d="M44 98l10 6-4 28H30z" fill={CEDAR_DARK} opacity="0.35" />
        <path
          d="M38 98c4 4 9 8 14 8l-4 6c-7-1-12-5-14-10zM82 98c-4 4-9 8-14 8l4 6c7-1 12-5 14-10z"
          fill={CEDAR_DARK}
        />
        <path
          d="M40 100c4 3 8 5 11 6M80 100c-4 3-8 5-11 6"
          stroke={BROWN}
          strokeWidth="0.6"
          strokeDasharray="0.8 1"
          fill="none"
          opacity="0.6"
        />
        <rect x="74" y="114" width="14" height="10" rx="1" fill={CEDAR_DARK} opacity="0.7" />
        <path d="M74 116h14" stroke={BROWN} strokeWidth="0.6" opacity="0.5" />
        <rect
          x="80"
          y="106"
          width="2.4"
          height="11"
          rx="0.6"
          fill={GOLD}
          transform="rotate(8 81 112)"
        />
        <circle cx="38" cy="118" r="1.4" fill={BROWN} opacity="0.6" />
        <circle cx="40" cy="128" r="1.4" fill={BROWN} opacity="0.6" />

        <ellipse cx="40.6" cy="72" rx="3.6" ry="5.4" fill={SKIN_SHADE} />
        <ellipse cx="79.4" cy="72" rx="3.6" ry="5.4" fill={SKIN_SHADE} />
        <path
          d="M41 70c-1 2-1 4 0 5M79 70c1 2 1 4 0 5"
          stroke={SKIN_DEEP}
          strokeWidth="0.8"
          fill="none"
        />
        <path d="M41 66c0-14 8-22 19-22s19 8 19 22v8c0 12-8 20-19 20s-19-8-19-20z" fill={SKIN} />
        <path
          d="M74 54c4 6 5 14 4 22-2 8-8 14-16 16 8-5 13-12 13-21 0-7-1-12-1-17z"
          fill={SKIN_SHADE}
          opacity="0.5"
        />
        <path
          d="M44 78c2 9 8 15 16 15s14-6 16-15c-4 4-10 6-16 6s-12-2-16-6z"
          fill={STUBBLE}
          opacity="0.32"
        />
        <path
          d="M42 60c-1 3-1 6-1 9M78 60c1 3 1 6 1 9"
          stroke={HAIR_DARK}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M42 60c-1 3-1 6-1 9M78 60c1 3 1 6 1 9"
          stroke={HAIR}
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        <path
          d="M44.6 63.4q4.4-3.4 10-1.4"
          stroke={HAIR_DARK}
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M65.4 62q5.6-2 10 1.4"
          stroke={HAIR_DARK}
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M45.6 62.6q4-2.6 8.6-1"
          stroke={HAIR}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M66 61.6q4.6-1.6 8.6 1"
          stroke={HAIR}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M47 69q3.2-2.2 6.4 0M66.6 69q3.2-2.2 6.4 0"
          stroke={BROWN}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M45 71.4l-2.4 1.4M45.4 73.4l-2 2M75 71.4l2.4 1.4M74.6 73.4l2 2"
          stroke={SKIN_DEEP}
          strokeWidth="0.7"
          strokeLinecap="round"
        />
        <path d="M54 66q6 2 12 0" stroke={SKIN_DEEP} strokeWidth="0.6" fill="none" opacity="0.5" />
        <circle cx="47" cy="77" r="3.6" fill={CORAL} opacity="0.38" />
        <circle cx="73" cy="77" r="3.6" fill={CORAL} opacity="0.38" />
        <path
          d="M60 69q-2.4 6-0.6 8.4 2 0.8 3.6-0.4"
          stroke={SKIN_DEEP}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M50.4 82.4c3-3.2 6.4-3.6 9.6-2 3.2-1.6 6.6-1.2 9.6 2-3 1.6-6.4 1.4-9.6 0.4-3.2 1-6.6 1.2-9.6-0.4z"
          fill={HAIR_DARK}
        />
        <path
          d="M52 82c2.6-2 5-2 7.6-1M60.4 81c2.6-1 5-1 7.6 1"
          stroke={HAIR}
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M54.6 85.6q5.4 2.6 10.8 0"
          stroke={BROWN}
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M52.6 84.4q-0.8 0.8-1.2 1.6M67.4 84.4q0.8 0.8 1.2 1.6"
          stroke={SKIN_DEEP}
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        {[
          [48, 84],
          [50, 88],
          [55, 90],
          [60, 91],
          [65, 90],
          [70, 88],
          [72, 84],
          [53, 87.4],
          [67, 87.4],
          [58, 88.6],
          [62, 88.6],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.45" fill={HAIR_DARK} opacity="0.7" />
        ))}

        <path d="M38 58c0-12 10-20 23-20 12 0 22 6 23 16l-2 4H40z" fill={CAP} />
        <path d="M40 58c4-2 14-3 22-3s16 1 20 3" stroke={CAP_DARK} strokeWidth="1" fill="none" />
        <path
          d="M36 58c8-4 18-5 26-5 9 0 17 1 22 4 2 1 2 4 0 5-6-2-14-3-22-3-9 0-18 1-26 3-2-1-2-3 0-4z"
          fill={CAP_DARK}
        />
        <path
          d="M40 57.4c8-2.6 16-3.4 22-3.4"
          stroke={CAP_LIGHT}
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M46 44l3 3-3 3 3 3M54 40l3 3-3 3 3 3-3 3M62 39l3 3-3 3 3 3-3 3M70 41l3 3-3 3 3 3M77 46l3 3-3 3"
          stroke={CAP_LIGHT}
          strokeWidth="0.6"
          fill="none"
          opacity="0.6"
        />
        <circle cx="61" cy="39.6" r="1.4" fill={CAP_DARK} />
        <path
          d="M44 44c4-4 10-6 16-6"
          stroke={CAP_LIGHT}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
      </g>
      {showBanner && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={CEDAR} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={CEDAR_DARK} opacity="0.6" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fill={CREAM_LIGHT}
            fontFamily={SERIF}
          >
            Walt Pruitt
          </text>
        </g>
      )}
    </svg>
  );
}

/**
 * The stone cedar mill on the millpond: a fieldstone mill with a cedar-shake gable, the overshot
 * water wheel on its flume, and the tall brick chimney. Still and murky while the town is run
 * down; once restored the wheel turns, water spills from the flume and the pond sparkles.
 */
function CedarMill({ progress }: { progress: number }) {
  const lively = progress >= 1;
  const lit = progress >= 0.5;
  const wood = restoring(CEDAR, progress);
  const woodDark = restoring(CEDAR_DARK, progress);
  const decay = 1 - progress;
  const empty = "#4f4a43";
  return (
    <g>
      <rect x="210" y="674" width="13" height="114" fill={restoring(BRICK, progress)} />
      <path
        d={Array.from({ length: 18 }, (_, i) => `M210 ${680 + i * 6}h13`).join("")}
        stroke={restoring(BRICK_DARK, progress)}
        strokeWidth="0.8"
        opacity="0.6"
      />
      <rect
        x="208"
        y="670"
        width="17"
        height="5"
        rx="1"
        fill={restoring(BRICK_DARK, progress)}
        transform={decay > 0 ? `rotate(${r2(-8 * decay)} 225 675)` : undefined}
      />
      {decay > 0 && (
        <g opacity={r2(decay)}>
          <path d="M210 694h5v4h-5zM217 736h6v4h-6z" fill={HOLE} opacity="0.7" />
          <path d="M211 676v30M221 700v40" stroke={GRAY} strokeWidth="2" opacity="0.3" />
          <ScrubTuft x={215} y={671} s={0.46} />
        </g>
      )}
      {lively && (
        <g fill={CREAM_LIGHT} opacity="0.7">
          <circle cx="218" cy="662" r="4" />
          <circle cx="224" cy="654" r="5" />
          <circle cx="232" cy="646" r="6" opacity="0.6" />
        </g>
      )}
      <Fieldstone
        x={118}
        y={728}
        w={88}
        h={60}
        course={7}
        stone={restoring(MILLSTONE_LIGHT, progress)}
        mortar={restoring(MILLSTONE, progress)}
        shade={restoring(MILLSTONE_DARK, progress)}
      />
      <path d="M118 730L162 698L206 730Z" fill={restoring(CEDAR_LIGHT, progress)} />
      <path
        d={Array.from({ length: 10 }, (_, i) => {
          const x = 126 + i * 8;
          const top = 730 - 32 * (1 - Math.abs(x - 162) / 44);
          return `M${x} ${top.toFixed(1)}V730`;
        }).join("")}
        stroke={wood}
        strokeWidth="1"
      />
      <path
        d="M112 734L162 694L212 734"
        stroke={woodDark}
        strokeWidth="7"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="155" y="706" width="14" height="16" fill={lit ? GLOW_SOFT : empty} />
      <path d="M162 706v16" stroke={woodDark} strokeWidth="1.2" />
      <path d="M160 701h18" stroke={woodDark} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M176 701v8" stroke={GRAY} strokeWidth="0.6" />
      <rect x="126" y="732" width="72" height="8" rx="1" fill={woodDark} />
      <text
        x="162"
        y="738.4"
        textAnchor="middle"
        fontSize="4.8"
        fontWeight="800"
        letterSpacing="0.4"
        fill={lit ? CREAM_LIGHT : "#cfc8bb"}
        fontFamily={SERIF}
      >
        CEDAR HOLLOW MILL
      </text>
      {[132, 182].map((wx) => (
        <g key={wx}>
          <rect x={wx - 1.6} y="746" width="15.2" height="17.6" rx="1" fill={CREAM_SHADE} />
          <rect x={wx} y="748" width="12" height="14" fill={lit ? GLOW_SOFT : empty} />
          {lit && <rect x={wx} y="756" width="12" height="6" fill={GLOW_DEEP} opacity="0.35" />}
          <path d={`M${wx + 6} 748v14M${wx} 755h12`} stroke={CREAM_SHADE} strokeWidth="1.2" />
          {!lit && (
            <path
              d={`M${wx + 2} 749l3 5-2 3 4 4M${wx + 9} 749l-2 4 3 2`}
              stroke="white"
              strokeWidth="0.5"
              fill="none"
              opacity="0.5"
            />
          )}
        </g>
      ))}
      {!lit && (
        <path
          d="M157 708l4 6-2 3 3 4M166 708l-2 5"
          stroke="white"
          strokeWidth="0.5"
          fill="none"
          opacity="0.5"
        />
      )}
      <path d="M152 788v-20a10 10 0 0 1 20 0v20z" fill={woodDark} />
      <path d="M162 760v28" stroke={BROWN} strokeWidth="0.8" opacity="0.5" />
      <g>
        <circle cx="196" cy="779" r="9.6" fill={restoring(MILLSTONE, progress)} />
        <circle
          cx="196"
          cy="779"
          r="8"
          fill="none"
          stroke={restoring(MILLSTONE_DARK, progress)}
          strokeWidth="0.8"
        />
        <path
          d="M190 774l12 10M196 770v18M188 779h16"
          stroke={restoring(MILLSTONE_DARK, progress)}
          strokeWidth="0.7"
        />
        <circle cx="196" cy="779" r="2" fill={BROWN} opacity="0.6" />
      </g>
      {decay > 0 && (
        <g opacity={r2(decay)}>
          <path
            d="M124 740v22M146 742v14M180 742v26M202 738v30"
            stroke={MOSS}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M120 788c2-8 8-12 14-10 4-6 12-6 16 0v10zM172 788c2-6 8-8 12-4 4-4 10-2 12 4zM118 770c4-2 6 2 6 6l-6 2z"
            fill={MOSS}
            opacity="0.75"
          />
          <path
            d="M134 724c4-4 10-4 12 0zM172 716c3-4 9-4 11 1zM154 708c2-3 6-3 8 0zM190 728c2-3 6-3 8 1z"
            fill={MOSS}
            opacity="0.85"
          />
          <MissingShingles x={176} y={718} w={12} h={5} angle={36} />
          <ScrubTuft x={124} y={788} s={0.6} />
          <ScrubTuft x={202} y={788} s={0.55} flip />
        </g>
      )}
      {lit && (
        <g>
          <path d="M176 788c0-5 1-8 4-8s4 3 4 8z" fill={CREAM_SHADE} />
          <path d="M183 788c0-4 1-7 3.4-7s3.4 3 3.4 7z" fill={CREAM} />
        </g>
      )}

      <path d="M0 724H100v6H0z" fill={wood} />
      <path d="M0 730H100" stroke={woodDark} strokeWidth="1.4" />
      <path d="M14 730v44M50 730v40M86 730v28" stroke={woodDark} strokeWidth="2" />
      <path d="M14 744l36 0M50 744l36 0" stroke={woodDark} strokeWidth="1" opacity="0.7" />
      {lively && <path d="M2 726H98" stroke={AQUA} strokeWidth="2.4" strokeLinecap="round" />}
      <WaterWheel
        x={104}
        y={762}
        r={26}
        turning={lively}
        broken={progress < 0.5}
        wood={wood}
        woodDark={woodDark}
      />
      {decay > 0 && (
        <g opacity={r2(decay)}>
          <path
            d="M96 740a26 26 0 0 1 22 4M80 770a26 26 0 0 0 8 14"
            stroke={MOSS}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
          <path d="M78 792L132 766" stroke={CEDAR_DARK} strokeWidth="3.6" strokeLinecap="round" />
          <path
            d="M120 772l6-8M96 784l-2-8M108 778l8 2"
            stroke={CEDAR_DARK}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path d="M92 792c4-5 12-6 18-2 4-3 10-2 12 2z" fill={BROWN} opacity="0.7" />
          <path d="M34 726H66" stroke={HOLE} strokeWidth="1.4" opacity="0.6" />
        </g>
      )}
      {lively && (
        <g stroke={AQUA} strokeLinecap="round" fill="none">
          <path d="M100 728c4 2 6 6 6 10" strokeWidth="2.4" />
          <path d="M96 730c3 4 2 8 4 12" strokeWidth="1.2" opacity="0.8" />
          <path d="M80 788c4-4 8-4 12 0M118 790c4-3 8-3 10 0" strokeWidth="1.2" />
        </g>
      )}
    </g>
  );
}

function Cattails({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M-4 0c-2-8-5-14-9-18 3 5 5 11 6 18zM5 0c2-9 5-15 9-19-2 6-4 12-5 19zM0 0c0-8 1-15 3-20-1 7-1 14-1 20z"
        fill={REED}
      />
      <path
        d="M-2 0c0-8-1-16-2-22M2 0c1-8 2-16 4-24M6 0c1-6 3-12 6-16"
        stroke={REED}
        strokeWidth="0.8"
        fill="none"
      />
      <rect x="-5.2" y="-26" width="2.4" height="6" rx="1.2" fill={CATTAIL} />
      <rect x="4.6" y="-28.4" width="2.4" height="6" rx="1.2" fill={CATTAIL} />
      <rect x="10.4" y="-19" width="2.2" height="5" rx="1.1" fill={CATTAIL} />
    </g>
  );
}

function Millpond({ progress }: { progress: number }) {
  const decay = 1 - progress;
  const water = decay > 0 ? mix(restoring(POND, progress), MURK, r2(decay * 0.55)) : POND;
  return (
    <g>
      <path
        d="M0 708C46 700 104 716 130 748C144 766 136 800 136 800H0Z"
        fill={restoring(LAWN_DARK, progress)}
      />
      <path d="M0 714C42 708 98 722 122 750C134 766 128 800 128 800H0Z" fill={water} />
      <path
        d="M0 730C36 726 84 738 104 760"
        stroke={restoring(POND_LIGHT, progress)}
        strokeWidth="2"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M10 764c14-2 28-2 40 2M20 784c12-2 24-2 34 1"
        stroke={restoring(POND_DARK, progress)}
        strokeWidth="1.4"
        fill="none"
        opacity="0.5"
      />
      {[
        [24, 752],
        [44, 774],
        [14, 790],
      ].map(([cx, cy]) => (
        <g key={cx}>
          <ellipse cx={cx} cy={cy} rx="5" ry="2" fill={restoring(SAGE, progress)} />
          <path d={`M${cx} ${cy}l4-1`} stroke={water} strokeWidth="1" />
          {progress >= 1 && <circle cx={cx - 1.6} cy={cy - 1} r="1.2" fill={CORAL} />}
        </g>
      ))}
      <path
        d="M120 742l-2-12M124 746l1-14M128 750l3-10"
        stroke={restoring(SAGE_DARK, progress)}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {decay > 0 && (
        <g opacity={r2(decay)}>
          <path
            d="M6 734c8-4 20-3 26 1-6 4-20 4-26-1zM48 744c10-3 22-1 26 3-8 3-20 2-26-3zM16 776c8-3 18-2 22 2-6 3-16 3-22-2zM60 786c6-2 14-1 18 2-6 2-14 2-18-2z"
            fill={SCUM}
            opacity="0.75"
          />
          <path
            d="M30 762l24 6M44 764l-4 4M40 790l8-6"
            stroke={HOLE}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <Cattails x={8} y={724} s={0.9} />
          <Cattails x={48} y={720} s={0.8} />
          <Cattails x={86} y={732} s={0.85} />
          <Cattails x={114} y={752} s={1} />
          <Cattails x={4} y={798} s={0.9} />
          <Cattails x={34} y={800} s={0.75} />
        </g>
      )}
      <g opacity={progress.toFixed(3)} fill="white">
        {[
          [30, 740],
          [62, 758],
          [36, 770],
          [80, 778],
          [12, 744],
          [58, 792],
        ].map(([cx, cy]) => (
          <path
            key={`${cx}-${cy}`}
            d={`M${cx} ${cy - 2.4}l0.8 1.6 1.6 0.8-1.6 0.8-0.8 1.6-0.8-1.6-1.6-0.8 1.6-0.8z`}
          />
        ))}
      </g>
    </g>
  );
}

function Ridges({ id }: { id: string }) {
  return (
    <g>
      <rect width={MAP_W} height="150" fill={`url(#${id}-sky)`} />
      <path d="M0 64Q60 38 130 54T260 46T390 56V150H0Z" fill={mix(POND_LIGHT, HAZE, 0.4)} />
      <path d="M0 86Q70 62 150 80T300 72T390 84V160H0Z" fill={mix(EVERGREEN_LIGHT, HAZE, 0.45)} />
      <path
        d={Array.from({ length: 14 }, (_, i) => {
          const x = 8 + i * 28;
          const y = 86 - Math.round(Math.sin(i * 0.9) * 6);
          return `M${x} ${y}l4-12 4 12z`;
        }).join("")}
        fill={mix(EVERGREEN, HAZE, 0.5)}
      />
      <path d="M0 112Q90 96 190 108T390 104V800H0Z" fill={`url(#${id}-hill)`} />
    </g>
  );
}

function Lane({ d }: { d: string }) {
  return (
    <g>
      <path
        d={d}
        stroke={mix("#c9b48e", HAZE, 0.2)}
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path d={d} stroke="#dccba8" strokeWidth="6" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** The switchback road with its fieldstone retaining walls stepping down the hill. */
function Switchbacks({ id, decay }: { id: string; decay: number }) {
  return (
    <g>
      {decay > 0 && (
        <path
          d={ROAD}
          stroke={DRY_EARTH}
          strokeWidth={ROAD_W + 16}
          strokeDasharray="46 14 30 22"
          strokeLinejoin="round"
          fill="none"
          opacity={r2(decay * 0.9)}
        />
      )}
      <g transform="translate(0 13)">
        <path
          d={ROAD}
          stroke={MILLSTONE_DARK}
          strokeWidth={ROAD_W + 4}
          strokeLinejoin="round"
          fill="none"
        />
      </g>
      <g transform="translate(0 11)">
        <path
          d={ROAD}
          stroke={MILLSTONE_LIGHT}
          strokeWidth={ROAD_W + 2}
          strokeLinejoin="round"
          fill="none"
        />
      </g>
      <g transform="translate(0 18)">
        <path
          d={ROAD}
          stroke={MILLSTONE}
          strokeWidth="5"
          strokeDasharray="1.1 7.4"
          strokeLinejoin="round"
          fill="none"
        />
        <path d={ROAD} stroke={MILLSTONE} strokeWidth="0.9" strokeLinejoin="round" fill="none" />
      </g>
      <g transform="translate(0 21.6)">
        <path
          d={ROAD}
          stroke={MILLSTONE}
          strokeWidth="4.6"
          strokeDasharray="1.1 6.2"
          strokeDashoffset="3"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
      <path
        d={ROAD}
        stroke={CREAM_SHADE}
        strokeWidth={ROAD_W + 5}
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={ROAD}
        stroke={`url(#${id}-road)`}
        strokeWidth={ROAD_W}
        strokeLinejoin="round"
        fill="none"
      />
      {decay > 0 && <RoadWear decay={decay} />}
      <path
        d={ROAD}
        stroke={CREAM_LIGHT}
        strokeWidth="1.6"
        strokeDasharray="6 12"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={r2(0.9 * (1 - decay * 0.45))}
      />
      {decay > 0 && (
        <path
          d={ROAD}
          stroke={ROAD_MID}
          strokeWidth="2.6"
          strokeDasharray="0 40 22 50 12 70"
          strokeLinejoin="round"
          fill="none"
          opacity={r2(decay)}
        />
      )}
    </g>
  );
}

const legAngle = (leg: number) => {
  const { x1, y1, x2, y2 } = LEGS[leg - 1]!;
  return r2((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);
};

const CRACKS: [leg: number, x: number, dy: number][] = [
  [1, 330, 4],
  [1, 196, -3],
  [1, 92, 5],
  [2, 108, -4],
  [2, 250, 3],
  [3, 140, 5],
  [3, 262, -4],
  [4, 160, 4],
  [4, 318, -3],
];
const POTHOLES: [leg: number, x: number, dy: number, r: number][] = [
  [1, 272, 5, 4.4],
  [1, 140, 3, 3.2],
  [2, 196, 5, 3.8],
  [3, 214, 4, 4.2],
  [4, 228, 5, 3.6],
];
const TAR_PATCHES: [leg: number, x: number, dy: number, w: number][] = [
  [1, 176, -2, 14],
  [3, 96, 3, 12],
  [4, 268, 2, 16],
  [2, 268, -3, 11],
];

/** Cracked, potholed and tar-patched asphalt on the neglected switchbacks. */
function RoadWear({ decay }: { decay: number }) {
  return (
    <g opacity={r2(decay)}>
      {TAR_PATCHES.map(([leg, x, dy, w]) => {
        const y = r2(roadY(leg, x) + dy);
        return (
          <rect
            key={`tar-${leg}-${x}`}
            x={x - w / 2}
            y={y - 3.4}
            width={w}
            height="6.8"
            rx="1"
            fill={ASPHALT_PATCH}
            opacity="0.75"
            transform={`rotate(${legAngle(leg)} ${x} ${y})`}
          />
        );
      })}
      {POTHOLES.map(([leg, x, dy, r]) => {
        const y = r2(roadY(leg, x) + dy);
        return (
          <g key={`hole-${leg}-${x}`}>
            <ellipse cx={x} cy={y} rx={r + 1} ry={r * 0.5 + 0.8} fill={ASPHALT_PATCH} />
            <ellipse cx={x} cy={y + 0.3} rx={r} ry={r * 0.5} fill={POTHOLE} />
            <path
              d={`M${x - r} ${y}q${r} ${r2(r * 0.6)} ${r * 2} 0`}
              stroke={ASPHALT_CRACK}
              strokeWidth="0.6"
              fill="none"
            />
          </g>
        );
      })}
      <path
        d={CRACKS.map(([leg, x, dy]) => {
          const y = r2(roadY(leg, x) + dy);
          return `M${x} ${y}l3-1.4 2.4 1.6 3.6-1.2 2 1.4 3-0.6M${x + 5.4} ${r2(y + 0.2)}l1 2.6-1.4 1.6M${x + 9} ${r2(y - 1)}l1.4-2.4`;
        }).join("")}
        stroke={ASPHALT_CRACK}
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

/** Wooden guardrail posts along a wall top; neglected, some lean and one is gone. */
const GUARDRAILS: { leg: number; from: number; to: number; lean: number[]; missing: number[] }[] = [
  { leg: 1, from: 240, to: 292, lean: [2], missing: [4] },
  { leg: 2, from: 96, to: 168, lean: [5], missing: [] },
  { leg: 3, from: 200, to: 296, lean: [3, 8], missing: [6] },
  { leg: 4, from: 130, to: 238, lean: [1], missing: [9] },
];

function Guardrail({
  leg,
  from,
  to,
  lean,
  missing,
  progress,
}: (typeof GUARDRAILS)[number] & { progress: number }) {
  const decay = 1 - progress;
  const post = restoring(CEDAR_DARK, progress);
  const rail = restoring(CEDAR_LIGHT, progress);
  const xs: number[] = [];
  for (let x = from; x <= to; x += 9) xs.push(x);
  const yAt = (x: number) => r2(roadY(leg, x) + ROAD_W / 2 + 1.6);
  const rails = (lift: number) =>
    xs
      .slice(1)
      .map((x, i) => {
        const a = xs[i]!;
        const sag = missing.includes(i) || missing.includes(i + 1) ? r2(3.2 * decay) : 0;
        const mid = r2((yAt(a) + yAt(x)) / 2 - lift + sag);
        return `M${a} ${yAt(a) - lift}Q${(a + x) / 2} ${mid} ${x} ${yAt(x) - lift}`;
      })
      .join("");
  return (
    <g>
      <path d={rails(5.2)} stroke={rail} strokeWidth="1.4" fill="none" />
      <path d={rails(2.6)} stroke={rail} strokeWidth="1.1" fill="none" opacity="0.85" />
      {xs.map((x, i) => {
        const y = yAt(x);
        const gone = missing.includes(i);
        const tilt = lean.includes(i) ? r2((i % 2 ? 18 : -16) * decay) : 0;
        if (gone && decay >= 1) return null;
        return (
          <rect
            key={x}
            x={x - 0.9}
            y={y - 6.6}
            width="1.8"
            height="6.6"
            rx="0.4"
            fill={post}
            opacity={gone ? r2(1 - decay) : undefined}
            transform={tilt ? `rotate(${tilt} ${x} ${y})` : undefined}
          />
        );
      })}
    </g>
  );
}

const DRY_PATCHES: [x: number, y: number, rx: number, ry: number][] = [
  [300, 700, 30, 8],
  [252, 758, 22, 6],
  [366, 770, 18, 5],
  [60, 588, 14, 6],
  [318, 600, 24, 6],
  [378, 528, 12, 5],
  [360, 410, 22, 6],
  [326, 470, 14, 4],
  [150, 482, 10, 4],
  [40, 326, 20, 6],
  [120, 262, 26, 7],
  [384, 300, 10, 5],
  [300, 150, 18, 5],
  [20, 170, 14, 4],
];

/** Sunburnt tan and brown dry-grass patches across the neglected hillside. */
function DryHillside({ decay }: { decay: number }) {
  return (
    <g opacity={r2(decay)}>
      {DRY_PATCHES.map(([x, y, rx, ry], i) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={DRY_GRASS} opacity="0.8" />
          <ellipse
            cx={r2(x + rx * (i % 2 ? 0.3 : -0.3))}
            cy={r2(y + ry * 0.2)}
            rx={r2(rx * 0.55)}
            ry={r2(ry * 0.6)}
            fill={DRY_GRASS_DARK}
            opacity="0.7"
          />
          <path
            d={`M${r2(x - rx * 0.6)} ${y}l1-3M${r2(x - rx * 0.2)} ${r2(y + ry * 0.4)}l-1-3M${r2(x + rx * 0.3)} ${r2(y - ry * 0.2)}l1.2-3M${r2(x + rx * 0.7)} ${r2(y + ry * 0.3)}l-0.8-2.6`}
            stroke={SCRUB_STROKE}
            strokeWidth="0.7"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

/** Weed tufts along the uphill curb (`up`) or at the foot of the retaining wall (`foot`). */
const SHOULDER_SCRUB: [leg: number, x: number, edge: "up" | "foot", s: number][] = [
  [1, 370, "up", 0.6],
  [1, 96, "up", 0.55],
  [1, 150, "foot", 0.6],
  [1, 252, "foot", 0.7],
  [1, 330, "foot", 0.55],
  [2, 120, "foot", 0.6],
  [2, 214, "foot", 0.65],
  [2, 312, "up", 0.6],
  [3, 120, "foot", 0.6],
  [3, 250, "foot", 0.7],
  [3, 284, "foot", 0.5],
  [4, 140, "foot", 0.6],
  [4, 212, "foot", 0.55],
  [4, 300, "foot", 0.65],
  [4, 282, "up", 0.5],
];

const TILTED_LAMPS: Record<string, number> = { "2-180": 9, "4-250": -8 };

export interface CedarHollowMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Cedar Hollow levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 2, Cedar Hollow, as a 1950s illustrated board of an Ozark mill town: a road that climbs the
 * hill in three switchbacks on fieldstone retaining walls, side lanes up to the mill-worker
 * cottages, the stone cedar mill on its millpond at the foot of the hill, and the five buildings
 * in campaign order up to the schoolhouse. The crew's truck parks at the building being worked
 * on. Sized for a 390 px portrait phone.
 */
export function CedarHollowMap({ completedLevels, ...svg }: CedarHollowMapProps) {
  const levels = Math.max(0, Math.min(CEDAR_HOLLOW_LEVELS, Math.floor(completedLevels)));
  const id = useMapSvgId("cedar-hollow", levels);
  const progress = levels / CEDAR_HOLLOW_LEVELS;
  const current = Math.min(SLOTS.length - 1, Math.floor(levels / 8));
  const lampY = (leg: number, x: number, edge: "up" | "down") =>
    roadY(leg, x) + (edge === "up" ? -ROAD_W / 2 - 1 : ROAD_W / 2 + 2);
  const lampOrder = [...LAMPS].sort((a, b) => lampY(b[0], b[1], b[2]) - lampY(a[0], a[1], a[2]));
  const litLamps = Math.round(progress * LAMPS.length);
  const windowLit = Math.min(1, progress * 1.4);
  const decay = 1 - progress;
  /** Neglect that is fully cleaned up once the town reaches `done` (0–1) of its progress. */
  const wearUntil = (done: number) => r2(clamp01(1 - progress / done));

  const items: { y: number; node: ReactNode }[] = [];

  SLOTS.forEach((slot, i) => {
    const building = CEDAR_HOLLOW_BUILDINGS[i]!;
    const groundY = Math.round(roadY(slot.leg, slot.cx) - ROAD_W / 2 - 2);
    const h = slot.width * 0.875;
    const top = groundY - h * 0.9;
    const Art = slot.art;
    const jobs = buildingJobs(i, levels);
    const label = `${building.shortName} · ${jobs}/8`;
    const labelW = label.length * 3.9 + 18;
    items.push({
      y: groundY,
      node: (
        <g key={building.id} data-building={building.id} data-jobs={jobs}>
          <ellipse
            cx={slot.cx}
            cy={groundY - 2}
            rx={slot.width * 0.47}
            ry="6"
            fill="rgb(60 38 24 / 0.26)"
          />
          <Art
            completedJobs={jobs}
            x={slot.cx - slot.width / 2}
            y={top}
            width={slot.width}
            height={h}
          />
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
      y: MAP_H,
      node: (
        <g key={`${building.id}-label`}>
          <rect
            x={slot.cx - labelW / 2}
            y={groundY + 6}
            width={labelW}
            height="12"
            rx="6"
            fill={jobs === 8 ? CEDAR : CREAM_LIGHT}
            stroke={jobs === 8 ? CEDAR_DARK : CREAM_SHADE}
            strokeWidth="0.8"
            opacity="0.96"
          />
          <text
            x={slot.cx}
            y={groundY + 14.6}
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fill={jobs === 8 ? CREAM_LIGHT : BROWN}
            fontFamily="inherit"
          >
            {label}
          </text>
        </g>
      ),
    });
    if (jobs < 8) {
      const weeds = r2(1 - jobs / 8);
      items.push({
        y: groundY + 1,
        node: (
          <g key={`${building.id}-weeds`} opacity={weeds}>
            <ScrubTuft x={r2(slot.cx - slot.width * 0.47)} y={groundY + 1} s={0.62} />
            <ScrubTuft x={r2(slot.cx + slot.width * 0.46)} y={groundY + 1} s={0.56} flip />
          </g>
        ),
      });
    }
  });

  LAMPS.forEach(([leg, x, edge]) => {
    const y = lampY(leg, x, edge);
    const lit = lampOrder.findIndex((l) => l[0] === leg && l[1] === x) < litLamps;
    const tilt = lit ? 0 : (TILTED_LAMPS[`${leg}-${x}`] ?? 0);
    items.push({
      y,
      node: tilt ? (
        <g key={`lamp-${leg}-${x}`} transform={`rotate(${tilt} ${x} ${r2(y)})`}>
          <LampPost x={x} y={y} lit={false} scale={0.7} />
          <g transform={`translate(${x} ${r2(y)}) scale(0.7)`}>
            <path d="M-5 -43c0-6 2-10 5-12.4 3 2.4 5 6.4 5 12.4z" fill={HOLE} opacity="0.75" />
            <path d="M-2 -52l2 4-1 3" stroke="white" strokeWidth="0.8" fill="none" opacity="0.6" />
          </g>
        </g>
      ) : (
        <LampPost key={`lamp-${leg}-${x}`} x={x} y={y} lit={lit} scale={0.7} />
      ),
    });
  });

  TREES.forEach(([kind, x, y, scale], i) => {
    const node =
      kind === "cedar" ? (
        <CedarTree
          key={`tree-${x}-${y}`}
          x={x}
          y={y}
          scale={scale}
          dusty={r2(wearUntil(0.6 + (i % 3) * 0.2) * (i % 3 === 0 ? 1 : 0.6))}
        />
      ) : (
        <OakTree
          key={`tree-${x}-${y}`}
          x={x}
          y={y}
          scale={scale}
          wither={wearUntil(0.5 + (i % 4) * 0.15)}
        />
      );
    items.push({ y, node });
  });

  if (decay > 0) {
    SHOULDER_SCRUB.forEach(([leg, x, edge, s], i) => {
      const y = r2(roadY(leg, x) + (edge === "up" ? -ROAD_W / 2 - 1 : ROAD_W / 2 + 15));
      items.push({
        y,
        node: (
          <g key={`scrub-${leg}-${x}`} opacity={r2(decay)}>
            <ScrubTuft x={x} y={y} s={s} flip={i % 2 === 1} />
          </g>
        ),
      });
    });
    DRY_PATCHES.slice(0, 10).forEach(([x, y, rx], i) => {
      items.push({
        y,
        node: (
          <g key={`brush-${x}-${y}`} opacity={r2(decay)}>
            <ScrubTuft x={r2(x - rx * 0.4)} y={y} s={0.5} />
            <ScrubTuft x={r2(x + rx * 0.3)} y={y + 1} s={0.42} flip={i % 2 === 0} />
          </g>
        ),
      });
    });
  }

  GUARDRAILS.forEach((rail) => {
    items.push({
      y: roadY(rail.leg, rail.from) + ROAD_W / 2 + 1.6,
      node: <Guardrail key={`rail-${rail.leg}`} {...rail} progress={progress} />,
    });
  });

  const background: [y: number, node: ReactNode][] = [
    [628, <Cottage key="c1" x={108} y={628} w={46} lit={windowLit} wear={wearUntil(0.35)} />],
    [
      600,
      <Cottage
        key="c2"
        x={140}
        y={600}
        w={36}
        wall={CREAM_SHADE}
        lit={windowLit}
        flip
        wear={wearUntil(0.55)}
      />,
    ],
    [574, <Shed key="s1" x={112} y={574} w={24} wear={wearUntil(0.45)} />],
    [
      562,
      <Cottage
        key="c3"
        x={350}
        y={562}
        w={42}
        wall={POND_LIGHT}
        lit={windowLit}
        wear={wearUntil(0.5)}
      />,
    ],
    [452, <Shed key="s2" x={344} y={452} w={26} wear={wearUntil(0.65)} />],
    [
      330,
      <TuckedStore
        key="t1"
        x={100}
        y={330}
        w={42}
        sign="FEED & SEED"
        wall={CEDAR_LIGHT}
        awning={SAGE}
        lit={windowLit}
        wear={wearUntil(0.6)}
      />,
    ],
    [
      333,
      <TuckedStore
        key="t2"
        x={144}
        y={333}
        w={38}
        sign="HARDWARE"
        wall={CREAM}
        awning={CORAL}
        lit={windowLit}
        wear={wearUntil(0.8)}
      />,
    ],
    [262, <Cottage key="c4" x={350} y={262} w={40} lit={windowLit} flip wear={wearUntil(0.7)} />],
    [
      196,
      <Cottage
        key="c5"
        x={60}
        y={196}
        w={48}
        wall={CREAM_SHADE}
        lit={windowLit}
        wear={wearUntil(0.85)}
      />,
    ],
    [174, <Cottage key="c6" x={326} y={174} w={42} lit={windowLit} flip wear={wearUntil(0.9)} />],
    [
      142,
      <Cottage
        key="c7"
        x={40}
        y={142}
        w={30}
        wall={POND_LIGHT}
        lit={windowLit}
        wear={wearUntil(0.95)}
      />,
    ],
    [128, <Cottage key="c8" x={352} y={128} w={30} lit={windowLit} wear={wearUntil(1)} />],
  ];
  background.forEach(([y, node]) => items.push({ y, node }));

  RIDGE_TREES.forEach(([kind, x, y, scale], i) => {
    const node =
      kind === "cedar" ? (
        <CedarTree key={`ridge-${x}`} x={x} y={y} scale={scale} soft dusty={r2(decay * 0.7)} />
      ) : (
        <OakTree
          key={`ridge-${x}`}
          x={x}
          y={y}
          scale={scale}
          soft
          wither={wearUntil(0.6 + (i % 3) * 0.2)}
        />
      );
    items.push({ y, node });
  });

  items.push({ y: 788, node: <CedarMill key="mill" progress={progress} /> });
  items.push({
    y: 796,
    node: (
      <CedarHollowWelcomeSign key="welcome" x={330} y={796} scale={0.66} wear={wearUntil(0.9)} />
    ),
  });
  items.push({
    y: roadY(1, 120) + 7,
    node: (
      <Sedan
        key="sedan-1"
        x={120}
        y={roadY(1, 120) + 7}
        scale={0.66}
        flip
        body={CORAL}
        bodyDark={CORAL_DARK}
      />
    ),
  });
  items.push({
    y: roadY(4, 372) + 7,
    node: <Sedan key="sedan-2" x={372} y={roadY(4, 372) + 7} scale={0.6} />,
  });

  const slot = SLOTS[current]!;
  const truckY = roadY(slot.leg, slot.truckX) + 7;
  items.push({
    y: truckY,
    node: (
      <WorkTruck key="truck" x={slot.truckX} y={truckY} scale={0.72} flip={slot.truckFlip} marker />
    ),
  });

  items.sort((a, b) => a.y - b.y);

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label={`Cedar Hollow town map, ${levels} of ${CEDAR_HOLLOW_LEVELS} levels done`}
      {...svg}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#dfe9e4" />
          <stop offset="1" stopColor="#f6ead2" />
        </linearGradient>
        <linearGradient id={`${id}-hill`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={mix("#cbc49b", "#c4d0a2", progress)} />
          <stop offset="0.5" stopColor={mix("#c0b98c", LAWN, progress)} />
          <stop offset="1" stopColor={mix("#b8ac80", "#adbf90", progress)} />
        </linearGradient>
        <linearGradient id={`${id}-road`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#bfb19a" />
          <stop offset="1" stopColor="#c8bba3" />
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
            <feFuncB type="linear" slope={(0.95 + 0.01 * progress).toFixed(3)} />
          </feComponentTransfer>
        </filter>
      </defs>

      <g filter={`url(#${id}-tint)`}>
        <Ridges id={id} />
        <path d="M0 300q40-20 60 10t-20 60H0z" fill={LAWN_DARK} opacity="0.35" />
        <path d="M390 420q-30 20-40 50t40 40z" fill={LAWN_DARK} opacity="0.35" />
        <path d="M0 520q30 10 30 50t-30 60z" fill={LAWN_DARK} opacity="0.3" />
        {decay > 0 && <DryHillside decay={decay} />}
        <Millpond progress={progress} />

        <Lane d="M168 650C160 630 150 612 140 602" />
        <Lane d="M300 496C316 480 334 462 344 454" />
        <Lane d="M112 208C96 186 70 160 46 146" />
        <Lane d="M334 188C342 168 348 146 352 132" />
        <Switchbacks id={id} decay={decay} />
        <Lane d="M228 664C224 700 196 740 168 786" />
        <path
          d="M222 668l-6 4M206 712l-6 4M188 744l-6 4"
          stroke={MILLSTONE}
          strokeWidth="1"
          opacity="0.6"
        />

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
        fill={BROWN}
        opacity="0.85"
        fontFamily={SERIF}
      >
        CEDAR HOLLOW
      </text>
      <text
        x={MAP_W / 2}
        y="34"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
        fill={CEDAR}
        fontFamily="inherit"
      >
        OZARK HILLS · TOWN 2
      </text>
    </svg>
  );
}
