import { useId, type ComponentType, type ReactNode, type SVGProps } from "react";
import { CornerGrocery } from "./corner-grocery";
import { HendersonCottage } from "./henderson-cottage";
import { Curb, LampPost, MapleTree, Sedan, WorkTruck } from "./kit";
import { MainStreetBakery } from "./main-street-bakery";
import { RestoredAmbient } from "./ambient";
import { buildingJobs, MAPLE_FALLS_BUILDINGS, MAPLE_FALLS_LEVELS } from "./maple-falls";
import { MillerHouse } from "./miller-house";
import { OakStreetHouse } from "./oak-street-house";
import {
  BROWN,
  CORAL,
  CREAM,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GOLD_DARK,
  GRAY,
  LAWN,
  LAWN_DARK,
  MAPLE,
  MAPLE_DARK,
  PUMPKIN,
  SAGE,
  SAGE_DARK,
  SAGE_LIGHT,
  SHADOW,
  svgId,
  useMapSvgId,
  WOOD,
  WOOD_DARK,
} from "./palette";

type BuildingArt = ComponentType<
  { completedJobs: number } & Omit<SVGProps<SVGSVGElement>, "children">
>;

const MAP_W = 390;
const MAP_H = 800;
const HORIZON = 46;

/** The street runs bottom to top and narrows toward the horizon, like a board seen from above. */
const roadLeft = (y: number) => 186 - (20 * (y - HORIZON)) / (MAP_H - HORIZON);
const roadRight = (y: number) => 204 + (20 * (y - HORIZON)) / (MAP_H - HORIZON);
const walkWidth = (y: number) => 3 + (9 * (y - HORIZON)) / (MAP_H - HORIZON);
const depth = (y: number) => 0.62 + (0.38 * (y - HORIZON)) / (MAP_H - HORIZON);

const CROSS_TOP = 580;
const CROSS_BOTTOM = 602;

/** Slot `i` holds building `i`, bottom to top. */
const SLOTS: {
  art: BuildingArt;
  cx: number;
  groundY: number;
  width: number;
  side: "left" | "right";
}[] = [
  { art: HendersonCottage, cx: 84, groundY: 774, width: 164, side: "left" },
  { art: MillerHouse, cx: 302, groundY: 698, width: 160, side: "right" },
  { art: CornerGrocery, cx: 90, groundY: 562, width: 156, side: "left" },
  { art: OakStreetHouse, cx: 300, groundY: 484, width: 150, side: "right" },
  { art: MainStreetBakery, cx: 92, groundY: 398, width: 146, side: "left" },
];

const LAMPS: [side: "left" | "right", y: number][] = [
  ["right", 770],
  ["left", 712],
  ["right", 640],
  ["left", 612],
  ["right", 560],
  ["left", 470],
  ["right", 420],
  ["left", 330],
  ["right", 318],
  ["left", 214],
  ["right", 200],
];

const TREES: [side: "left" | "right", y: number, tone: "red" | "gold" | "orange"][] = [
  ["left", 744, "red"],
  ["right", 738, "gold"],
  ["left", 650, "gold"],
  ["right", 668, "red"],
  ["right", 548, "orange"],
  ["left", 520, "red"],
  ["right", 452, "gold"],
  ["left", 434, "orange"],
  ["right", 364, "red"],
  ["left", 362, "gold"],
  ["right", 262, "orange"],
  ["left", 286, "red"],
  ["right", 150, "gold"],
  ["left", 160, "red"],
  ["right", 104, "red"],
  ["left", 108, "orange"],
];

const sideX = (side: "left" | "right", y: number, out: number) =>
  side === "left"
    ? roadLeft(y) - walkWidth(y) - out * depth(y)
    : roadRight(y) + walkWidth(y) + out * depth(y);

/** The hand-painted "Welcome to Maple Falls" sign: two posts, a carved board and a maple crest. */
export function MapleFallsWelcomeSign({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0.6" rx="52" ry="4.4" fill={SHADOW} />
      {[-38, 31].map((px) => (
        <g key={px}>
          <rect x={px} y="-66" width="7" height="66" rx="2" fill={WOOD} />
          <rect x={px + 4.4} y="-66" width="2.6" height="66" fill={WOOD_DARK} opacity="0.5" />
          <path d={`M${px} -66l3.5-4 3.5 4z`} fill={WOOD_DARK} />
        </g>
      ))}
      <path d="M-24 -74c4-12 44-12 48 0z" fill={WOOD} />
      <path
        d="M-22 -74.6c5-9 39-9 44 0"
        stroke={WOOD_DARK}
        strokeWidth="1.2"
        fill="none"
        opacity="0.5"
      />
      <path
        transform="translate(0 -79) scale(0.62)"
        d="M0 -10l2 4 3-1-1 5 4-2 1 3 3 0-3 4 1 2-5 0 0 4h-2v-4l-5 0 1-2-3-4 3 0 1-3 4 2-1-5 3 1z"
        fill={MAPLE}
      />
      <path d="M-52 -74h104l6 6v24l-6 6h-104l-6-6v-24z" fill={WOOD} />
      <path d="M52 -74l6 6v24l-6 6h-4l6-6v-24l-6-6z" fill={WOOD_DARK} opacity="0.45" />
      <path
        d="M-50 -73h96"
        stroke={CREAM_LIGHT}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      {[
        [-54, -56],
        [54, -56],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="2.2" fill={WOOD_DARK} />
      ))}
      <path d="M-49 -70h98l3.4 3.4v21.2L49 -42h-98l-3.4-3.4v-21.2z" fill={CREAM} />
      <path d="M-47 -68.4h60" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <text
        x="0"
        y="-60"
        textAnchor="middle"
        fontSize="7.6"
        fontStyle="italic"
        fontWeight="600"
        fill={SAGE_DARK}
        fontFamily="Fraunces, Georgia, serif"
      >
        Welcome to
      </text>
      <text
        x="0"
        y="-47.4"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill={MAPLE}
        fontFamily="Fraunces, Georgia, serif"
      >
        Maple Falls
      </text>
      <path
        transform="translate(-41 -56) scale(0.42) rotate(-16)"
        d="M0 -10l2 4 3-1-1 5 4-2 1 3 3 0-3 4 1 2-5 0 0 4h-2v-4l-5 0 1-2-3-4 3 0 1-3 4 2-1-5 3 1z"
        fill={GOLD}
      />
      <path
        transform="translate(41 -56) scale(0.42) rotate(14)"
        d="M0 -10l2 4 3-1-1 5 4-2 1 3 3 0-3 4 1 2-5 0 0 4h-2v-4l-5 0 1-2-3-4 3 0 1-3 4 2-1-5 3 1z"
        fill={PUMPKIN}
      />
      <path d="M-14 -38v5M14 -38v5" stroke={BROWN} strokeWidth="0.8" />
      <path d="M-22 -33h44l2 2v7l-2 2h-44l-2-2v-7z" fill={WOOD} />
      <text
        x="0"
        y="-25.4"
        textAnchor="middle"
        fontSize="5.4"
        fontWeight="800"
        letterSpacing="0.8"
        fill={CREAM_LIGHT}
        fontFamily="inherit"
      >
        POP. 1,204
      </text>
      {[-40, -30, 34, 44].map((fx, i) => (
        <g key={fx}>
          <path d={`M${fx - 6} 0a6 5 0 0 1 12 0z`} fill={SAGE} />
          <circle cx={fx - 2} cy="-3" r="1.8" fill={i % 2 ? MAPLE : GOLD} />
          <circle cx={fx + 2.4} cy="-3.6" r="1.8" fill={i % 2 ? GOLD : PUMPKIN} />
        </g>
      ))}
    </g>
  );
}

const SKIN = "#f2c9a6";
const SKIN_SHADE = "#e3b08c";
const SKIN_DEEP = "#c98f6c";
const HAIR = "#dcd7ce";
const HAIR_SHADE = "#bdb6aa";
const LIPSTICK = "#c25b4a";
const CAT_EYE =
  "M41.6 62.6C46 64 52 63.4 57 66c0 5-3 8-6.6 8-4 0-6.6-3.6-7.4-8zM78.4 62.6C74 64 68 63.4 63 66c0 5 3 8 6.6 8 4 0 6.6-3.6 7.4-8z";

/**
 * Mrs. Eleanor Henderson: retired schoolteacher, keeper of the town scrapbook. A late-1950s
 * silver wash-and-set, cat-eye glasses on a chain, pearls, a Peter Pan collar on a coral
 * shirtwaist dress, and a sage cardigan over her shoulders.
 */
export function EleanorHendersonPortrait({
  label = true,
  ...svg
}: { label?: boolean } & Omit<SVGProps<SVGSVGElement>, "children">) {
  const clip = svgId(useId());
  return (
    <svg
      viewBox={`0 0 120 ${label ? 152 : 132}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label="Mrs. Eleanor Henderson"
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
      <ellipse cx="60" cy="66" rx="50" ry="58" fill="#f3e2c2" />
      <g clipPath={`url(#${clip})`}>
        <circle cx="60" cy="60" r="38" fill="#f8ecd4" />
        <circle cx="40" cy="62" r="9" fill={HAIR_SHADE} />
        <circle cx="80" cy="62" r="9" fill={HAIR_SHADE} />
        <circle cx="42" cy="50" r="10" fill={HAIR_SHADE} />
        <circle cx="78" cy="50" r="10" fill={HAIR_SHADE} />
        <circle cx="50" cy="41" r="11" fill={HAIR_SHADE} />
        <circle cx="70" cy="41" r="11" fill={HAIR_SHADE} />
        <circle cx="60" cy="38" r="11" fill={HAIR_SHADE} />
        <path d="M18 140v-12c2-17 16-27 32-29h20c16 2 30 12 32 29v12z" fill={CORAL} />
        <path d="M16 140v-12c2-18 16-27 32-29l6 13-4 28z" fill={SAGE} />
        <path d="M104 140v-12c-2-18-16-27-32-29l-6 13 4 28z" fill={SAGE} />
        <path
          d="M104 140v-12c-2-14-10-22-20-26 8 6 12 14 12 26v12z"
          fill={SAGE_DARK}
          opacity="0.45"
        />
        <path
          d="M24 122c2-8 8-14 16-17"
          stroke={SAGE_LIGHT}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path d="M52 86h16v14c-4 4-12 4-16 0z" fill={SKIN_SHADE} />
        <path
          d="M60 102c-6-1-12 1-13 5 3 4 10 3 13-3zM60 102c6-1 12 1 13 5-3 4-10 3-13-3z"
          fill={CREAM_LIGHT}
        />
        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={i}
            cx={50 + i * 2.5}
            cy={108 + Math.sin((Math.PI * i) / 8) * 5}
            r="1.4"
            fill={CREAM_LIGHT}
          />
        ))}
        <path
          transform="translate(34 118) scale(0.44)"
          d="M0 -10l2 4 3-1-1 5 4-2 1 3 3 0-3 4 1 2-5 0 0 4h-2v-4l-5 0 1-2-3-4 3 0 1-3 4 2-1-5 3 1z"
          fill={GOLD}
        />
        <g transform="rotate(-10 86 128)">
          <rect x="70" y="114" width="32" height="34" rx="2" fill={MAPLE} />
          <rect x="70" y="114" width="4" height="34" fill={MAPLE_DARK} />
          <rect x="78" y="120" width="18" height="8" rx="1" fill={CREAM_LIGHT} />
          <path d="M81 124h12" stroke={MAPLE} strokeWidth="1" strokeLinecap="round" />
          <path
            transform="translate(87 137) scale(0.4)"
            d="M0 -10l2 4 3-1-1 5 4-2 1 3 3 0-3 4 1 2-5 0 0 4h-2v-4l-5 0 1-2-3-4 3 0 1-3 4 2-1-5 3 1z"
            fill={GOLD}
          />
        </g>
        <ellipse cx="73" cy="127" rx="5" ry="4" fill={SKIN} />
        <path
          d="M70 125.4h5M70 128h5"
          stroke={SKIN_SHADE}
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <ellipse cx="41" cy="72" rx="3.2" ry="5" fill={SKIN_SHADE} />
        <ellipse cx="79" cy="72" rx="3.2" ry="5" fill={SKIN_SHADE} />
        <ellipse cx="60" cy="70" rx="19" ry="22" fill={SKIN} />
        <path
          d="M74 56c4 6 5 14 4 20-2 8-8 14-16 16 8-5 13-12 13-21 0-6-1-11-1-15z"
          fill={SKIN_SHADE}
          opacity="0.5"
        />
        <circle cx="41" cy="78.4" r="2" fill={CREAM_LIGHT} />
        <circle cx="79" cy="78.4" r="2" fill={CREAM_LIGHT} />
        <circle cx="46" cy="50" r="8" fill={HAIR} />
        <circle cx="54" cy="45" r="8.4" fill={HAIR} />
        <circle cx="62.6" cy="44" r="8.4" fill={HAIR} />
        <circle cx="70.6" cy="47" r="8" fill={HAIR} />
        <circle cx="76.6" cy="53.4" r="6.6" fill={HAIR} />
        <circle cx="42.4" cy="58" r="5.6" fill={HAIR} />
        <path
          d="M48 44a6 6 0 0 1 6-5M58 40a6 6 0 0 1 7 1M68 43a6 6 0 0 1 5 4"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M45 64q4-3 9-1M66 63q5-2 9 1"
          stroke={GRAY}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M47.6 70q3-2.6 6 0M66.4 70q3-2.6 6 0"
          stroke={BROWN}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="46" cy="79" r="4.2" fill={CORAL} opacity="0.45" />
        <circle cx="74" cy="79" r="4.2" fill={CORAL} opacity="0.45" />
        <path
          d="M60 71q-2 6 0 8 1.6 0.6 3-0.4"
          stroke={SKIN_DEEP}
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M53 83.4q7 6.4 14 0-7 2.4-14 0z" fill={LIPSTICK} />
        <path
          d="M51.6 82.6q1 0.6 1.4 0.8M68.4 82.6q-1 0.6-1.4 0.8"
          stroke={SKIN_DEEP}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M47 58q-3 6-2.4 13"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />
        <path d={CAT_EYE} fill="white" opacity="0.18" />
        <path d={CAT_EYE} stroke={BROWN} strokeWidth="1.4" strokeLinejoin="round" fill="none" />
        <path
          d="M57 67q3-2 6 0"
          stroke={BROWN}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M41 65c-5 12-4 26 5 35M79 65c5 12 4 26-5 35"
          stroke={GOLD}
          strokeWidth="1"
          strokeDasharray="1 1.6"
          fill="none"
        />
      </g>
      {label && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={MAPLE} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={MAPLE_DARK} opacity="0.6" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="6.6"
            fontWeight="700"
            fill={CREAM_LIGHT}
            fontFamily="Fraunces, Georgia, serif"
          >
            Mrs. Eleanor Henderson
          </text>
        </g>
      )}
    </svg>
  );
}

function Church({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="1" rx="50" ry="5" fill={SHADOW} />
      <path d="M-38 0v-58l38-30 38 30v58z" fill={CREAM_LIGHT} />
      <path
        d={Array.from({ length: 7 }, (_, i) => `M-38 ${-8 - i * 7.6}h76`).join("")}
        stroke={CREAM_SHADE}
        strokeWidth="1"
      />
      <path d="M26 0v-68l12 10v58z" fill={CREAM_SHADE} opacity="0.7" />
      <path d="M-44 -54l44-36 44 36h-7l-37-30-37 30z" fill="#7d6a58" />
      {[-24, 24].map((wx) => (
        <g key={wx}>
          <path d={`M${wx - 5} -14v-24a5 5 0 0 1 10 0v24z`} fill={GLOW_SOFT} />
          <path d={`M${wx} -43v29M${wx - 5} -28h10`} stroke={CREAM_LIGHT} strokeWidth="1.2" />
        </g>
      ))}
      <path d="M-9 0v-26a9 9 0 0 1 18 0v26z" fill={MAPLE} />
      <path d="M0 -35v35" stroke={MAPLE_DARK} strokeWidth="1" />
      <path d="M-14 0h28v4h-28z" fill={CREAM_EDGE} />
      <rect x="-12" y="-124" width="24" height="44" fill={CREAM_LIGHT} />
      <rect x="6" y="-124" width="6" height="44" fill={CREAM_SHADE} opacity="0.8" />
      <circle cx="0" cy="-100" r="6" fill={CREAM_SHADE} />
      <path d="M0 -104v4l3 2" stroke={BROWN} strokeWidth="1" strokeLinecap="round" fill="none" />
      <rect x="-14" y="-128" width="28" height="5" fill={CREAM_SHADE} />
      <rect x="-10" y="-152" width="20" height="24" fill={CREAM_LIGHT} />
      <path d="M-5 -130v-12a5 5 0 0 1 10 0v12z" fill="#7d6a58" />
      <path d="M-4 -138h8M-4 -134h8" stroke={CREAM_SHADE} strokeWidth="0.8" />
      <rect x="-12" y="-155" width="24" height="4" fill={CREAM_SHADE} />
      <path d="M-11 -155L0 -218L11 -155z" fill={CREAM_LIGHT} />
      <path d="M0 -218L11 -155H4z" fill={CREAM_SHADE} />
      <circle cx="0" cy="-221" r="2.2" fill={GOLD} />
      <path d="M0 -223v-10M-3.4 -229.6h6.8" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}

function Bench({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0.6" rx="13" ry="2" fill={SHADOW} />
      <rect x="-11" y="-11" width="22" height="3" rx="1" fill={WOOD} />
      <rect x="-11" y="-6.4" width="22" height="2.6" rx="1" fill={WOOD} />
      <path d="M-9 -4v4M9 -4v4M-9 -8v2M9 -8v2" stroke={BROWN} strokeWidth="1.4" />
    </g>
  );
}

function Fields() {
  const rows = (x1: number, x2: number, y1: number, y2: number, step: number) =>
    Array.from(
      { length: Math.floor((y2 - y1) / step) },
      (_, i) => `M${x1} ${y1 + (i + 0.5) * step}H${x2}`,
    ).join("");
  return (
    <g>
      <path d="M0 54q50-18 110-4t120-6 90 2 70-8V90H0z" fill={SAGE_LIGHT} />
      <path d="M0 64q40-8 90-2t80-4V96H0z" fill={GOLD} />
      <path d={rows(0, 170, 62, 96, 4)} stroke={GOLD_DARK} strokeWidth="1.2" opacity="0.6" />
      <path d="M214 60q60-6 106-2t70-4V96H214z" fill={GOLD} />
      <path d={rows(214, 390, 60, 96, 4)} stroke={GOLD_DARK} strokeWidth="1.2" opacity="0.6" />
      <path d="M120 60q30-4 54 0v36h-54z" fill={SAGE} opacity="0.8" />
      <g transform="translate(40 66)">
        <rect x="-11" y="-10" width="22" height="12" fill={MAPLE} />
        <path d="M-13 -9l13-9 13 9z" fill={MAPLE_DARK} />
        <path d="M-4 2v-8h8v8z" fill={CREAM_LIGHT} />
        <path d="M-4 -6l8 8M4 -6l-8 8" stroke={MAPLE} strokeWidth="0.8" />
        <rect x="13" y="-20" width="7" height="22" rx="3" fill={CREAM_SHADE} />
        <path d="M13 -18a3.5 3.5 0 0 1 7 0z" fill={GRAY} />
      </g>
      <g transform="translate(344 60)">
        <rect x="-8" y="-8" width="16" height="9" fill={CREAM_LIGHT} />
        <path d="M-10 -7l10-7 10 7z" fill="#7d6a58" />
        <rect x="-2" y="-4" width="4" height="5" fill={SAGE_DARK} />
      </g>
    </g>
  );
}

export interface MapleFallsMapProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Maple Falls levels solved, 0–40; drives every building's state and the whole-town tint. */
  completedLevels: number;
}

/**
 * Town 1, Maple Falls, as a 1950s illustrated board: one tree-lined street from the welcome sign
 * up to the church green, the five buildings in campaign order, and the crew's truck parked at
 * the building being worked on. Sized for a 390 px portrait phone.
 */
export function MapleFallsMap({ completedLevels, ...svg }: MapleFallsMapProps) {
  const levels = Math.max(0, Math.min(MAPLE_FALLS_LEVELS, Math.floor(completedLevels)));
  const id = useMapSvgId("maple-falls", levels);
  const progress = levels / MAPLE_FALLS_LEVELS;
  const current = Math.min(SLOTS.length - 1, Math.floor(levels / 8));
  const litLamps = Math.round(progress * LAMPS.length);
  const lampOrder = [...LAMPS].sort((a, b) => b[1] - a[1]);

  const items: { y: number; node: ReactNode }[] = [];

  SLOTS.forEach((slot, i) => {
    const h = slot.width * 0.875;
    const top = slot.groundY - h * 0.9;
    const Art = slot.art;
    const building = MAPLE_FALLS_BUILDINGS[i]!;
    const jobs = buildingJobs(i, levels);
    const labelW = building.name.length * 4.3 + 34;
    items.push({
      y: slot.groundY,
      node: (
        <g key={building.id} data-building={building.id} data-jobs={jobs}>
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
          <rect
            x={slot.cx - labelW / 2}
            y={slot.groundY + 9}
            width={labelW}
            height="13"
            rx="6.5"
            fill={jobs === 8 ? MAPLE : CREAM_LIGHT}
            opacity="0.95"
          />
          <text
            x={slot.cx}
            y={slot.groundY + 18.4}
            textAnchor="middle"
            fontSize="7.6"
            fontWeight="700"
            fill={jobs === 8 ? CREAM_LIGHT : BROWN}
            fontFamily="inherit"
          >
            {building.name} · {jobs}/8
          </text>
        </g>
      ),
    });
  });

  LAMPS.forEach(([side, y]) => {
    const lit = lampOrder.findIndex((lamp) => lamp[1] === y && lamp[0] === side) < litLamps;
    items.push({
      y,
      node: (
        <LampPost
          key={`lamp-${side}-${y}`}
          x={sideX(side, y, -walkWidth(y) / 2 / depth(y))}
          y={y}
          lit={lit}
          scale={depth(y) * 0.9}
        />
      ),
    });
  });

  TREES.forEach(([side, y, tone]) => {
    items.push({
      y,
      node: (
        <MapleTree
          key={`tree-${side}-${y}`}
          x={sideX(side, y, 10)}
          y={y}
          scale={depth(y) * 0.95}
          tone={tone}
          fallen={progress > 0.5}
        />
      ),
    });
  });

  items.push({
    y: 262,
    node: (
      <g key="green-maple">
        <MapleTree x={84} y={262} scale={3} tone="red" fallen />
        <Bench x={128} y={268} />
      </g>
    ),
  });
  items.push({ y: 292, node: <Church key="church" x={296} y={292} /> });
  items.push({
    y: 797,
    node: <MapleFallsWelcomeSign key="welcome" x={306} y={797} scale={0.84} />,
  });
  items.push({
    y: CROSS_BOTTOM - 3,
    node: <Sedan key="sedan" x={330} y={CROSS_BOTTOM - 3} scale={0.82} flip />,
  });

  const slot = SLOTS[current]!;
  items.push({
    y: slot.groundY + 2,
    node: (
      <WorkTruck
        key="truck"
        x={195}
        y={slot.groundY - 6}
        scale={depth(slot.groundY) * 0.86}
        flip={slot.side === "left"}
        marker
      />
    ),
  });

  items.sort((a, b) => a.y - b.y);

  const walk = (side: "left" | "right") => {
    const inner = side === "left" ? roadLeft : roadRight;
    const sign = side === "left" ? -1 : 1;
    return `M${inner(HORIZON)} ${HORIZON}L${inner(HORIZON) + sign * walkWidth(HORIZON)} ${HORIZON}L${inner(MAP_H) + sign * walkWidth(MAP_H)} ${MAP_H}L${inner(MAP_H)} ${MAP_H}Z`;
  };

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      textRendering="geometricPrecision"
      aria-label={`Maple Falls town map, ${levels} of ${MAPLE_FALLS_LEVELS} levels done`}
      {...svg}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e3ebe2" />
          <stop offset="1" stopColor="#f7ebd2" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.82" cy="0.04" r="0.9">
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.8" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.12" />
          <stop offset="1" stopColor={GLOW_DEEP} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-tint`} x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="saturate" values={(0.5 + 0.5 * progress).toFixed(3)} />
          <feComponentTransfer>
            <feFuncR type="linear" slope={(0.93 + 0.09 * progress).toFixed(3)} />
            <feFuncG type="linear" slope={(0.93 + 0.06 * progress).toFixed(3)} />
            <feFuncB type="linear" slope={(0.95 + 0.01 * progress).toFixed(3)} />
          </feComponentTransfer>
        </filter>
      </defs>

      <g filter={`url(#${id}-tint)`}>
        <rect width={MAP_W} height={MAP_H} fill={LAWN} />
        <rect width={MAP_W} height="70" fill={`url(#${id}-sky)`} />
        <Fields />
        <path d="M0 96q90-6 180 0t210 0V110H0z" fill={LAWN_DARK} opacity="0.5" />
        <ellipse cx="96" cy="250" rx="94" ry="52" fill="#c9d6a8" />
        <ellipse cx="296" cy="282" rx="80" ry="30" fill="#c9d6a8" />
        <path
          d="M120 262q30 6 54 2"
          stroke={CREAM}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M228 288q-12 6-12 6"
          stroke={CREAM}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M232 762q60-12 158-8V800H226z" fill={GOLD} opacity="0.9" />
        <path
          d={Array.from({ length: 9 }, (_, i) => `M${234 + i * 2} ${764 + i * 4.4}H390`).join("")}
          stroke={GOLD_DARK}
          strokeWidth="1.2"
          opacity="0.6"
        />

        <path d={walk("left")} fill={CREAM_SHADE} />
        <path d={walk("right")} fill={CREAM_SHADE} />
        <rect
          x="0"
          y={CROSS_TOP - 7}
          width={MAP_W}
          height={CROSS_BOTTOM - CROSS_TOP + 14}
          fill={CREAM_SHADE}
        />
        <path
          d={`M${roadLeft(HORIZON)} ${HORIZON}H${roadRight(HORIZON)}L${roadRight(MAP_H)} ${MAP_H}H${roadLeft(MAP_H)}Z`}
          fill="#c2b49c"
        />
        <rect x="0" y={CROSS_TOP} width={MAP_W} height={CROSS_BOTTOM - CROSS_TOP} fill="#c2b49c" />
        <path
          d={Array.from({ length: 40 }, (_, i) => {
            const y = HORIZON + 6 + i * 19;
            return y > CROSS_TOP - 8 && y < CROSS_BOTTOM + 4 ? "" : `M195 ${y}v${6 * depth(y)}`;
          }).join("")}
          stroke={CREAM_LIGHT}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d={Array.from({ length: 13 }, (_, i) => {
            const x = 8 + i * 31;
            return x > 150 && x < 240 ? "" : `M${x} ${(CROSS_TOP + CROSS_BOTTOM) / 2}h12`;
          }).join("")}
          stroke={CREAM_LIGHT}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <Curb
          x1={roadLeft(HORIZON)}
          y1={HORIZON}
          x2={roadLeft(CROSS_TOP)}
          y2={CROSS_TOP - 1}
          width={1.6}
        />
        <Curb
          x1={roadLeft(CROSS_BOTTOM)}
          y1={CROSS_BOTTOM + 1}
          x2={roadLeft(MAP_H)}
          y2={MAP_H}
          width={3}
        />
        <Curb
          x1={roadRight(HORIZON)}
          y1={HORIZON}
          x2={roadRight(CROSS_TOP)}
          y2={CROSS_TOP - 1}
          width={1.6}
        />
        <Curb
          x1={roadRight(CROSS_BOTTOM)}
          y1={CROSS_BOTTOM + 1}
          x2={roadRight(MAP_H)}
          y2={MAP_H}
          width={3}
        />
        <Curb
          x1={0}
          y1={CROSS_TOP - 1}
          x2={roadLeft(CROSS_TOP) - 1}
          y2={CROSS_TOP - 1}
          width={2.4}
        />
        <Curb
          x1={roadRight(CROSS_TOP) + 1}
          y1={CROSS_TOP - 1}
          x2={MAP_W}
          y2={CROSS_TOP - 1}
          width={2.4}
        />
        <Curb
          x1={0}
          y1={CROSS_BOTTOM + 1}
          x2={roadLeft(CROSS_BOTTOM) - 1}
          y2={CROSS_BOTTOM + 1}
          width={2.6}
        />
        <Curb
          x1={roadRight(CROSS_BOTTOM) + 1}
          y1={CROSS_BOTTOM + 1}
          x2={MAP_W}
          y2={CROSS_BOTTOM + 1}
          width={2.6}
        />

        {items.map((item) => item.node)}

        <rect width={MAP_W} height={MAP_H} fill={`url(#${id}-sun)`} opacity={progress} />
      </g>
      <rect
        width={MAP_W}
        height={MAP_H}
        fill={GRAY}
        opacity={((1 - progress) * 0.14).toFixed(3)}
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
        fontFamily="Fraunces, Georgia, serif"
      >
        MAPLE FALLS
      </text>
      <text
        x={MAP_W / 2}
        y="34"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.6"
        fill={CORAL}
        fontFamily="inherit"
      >
        ROUTE 66 · TOWN 1
      </text>
    </svg>
  );
}
