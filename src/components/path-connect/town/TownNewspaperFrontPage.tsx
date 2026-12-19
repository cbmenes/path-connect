import type { ReactNode, SVGProps } from "react";
import { PineTree, Sailboat, SANS, SERIF, Sparkles } from "./bluebird-lake-kit";
import { CedarTree, WaterWheel } from "./cedar-hollow-kit";
import { CitrusTree, PalmTree } from "./harmony-kit";
import { MapleTree, PicketFence, Sedan } from "./kit";
import { DecoTower } from "./pacific-city-kit";
import {
  AQUA,
  BRASS,
  BROWN,
  BROWN_SOFT,
  CORAL,
  CORAL_DARK,
  CORAL_LIGHT,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GOLD_DARK,
  LAWN,
  MAPLE,
  MAPLE_DARK,
  mix,
  NEON_PINK,
  SAGE,
  SAGE_DARK,
  SHADOW,
  useMapSvgId,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
} from "./palette";
import { Cottonwood } from "./riverton-kit";
import { Firework, RouteShield } from "./Route66RoadMap";
import { ROUTE_66_STOPS } from "./route-66";
import {
  Birds,
  FerrisWheel,
  FlatCloud,
  Mesa,
  MissionTower,
  Steamboat,
  STUCCO,
  STUCCO_DEEP,
  TILE_RED,
} from "./route-66-scenery";
import { CactusPylon, FinnedSedan, NeonStar, Saguaro } from "./sagebrush-flats-kit";

export type NewspaperTown = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface TownNewspaperFrontPageProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** The town whose restoration ceremony makes the front page, 1–8 along the route. */
  town: NewspaperTown;
  className?: string;
}

const W = 390;
const H = 520;
const L = 22;
const R = 368;
const GUTTER = 195;
const PAPER = "#f6efe2";
const INK = "#3f3a36";
const INK_SOFT = mix(INK, PAPER, 0.32);
const r2 = (n: number) => +n.toFixed(2);

/** Where each stop lies, as the paper would put it after "Next stop on the old road is …". */
const PLACE: readonly string[] = [
  "in the Midwest farm country",
  "down in the Ozark hills",
  "in Oklahoma lake country",
  "on the plains river",
  "out in the Southwest desert",
  "in Southern California",
  "on the California coast",
  "on the Pacific coast",
];

/** Rank the crew earns for finishing each town, the same ladder as `CrewRankBadge`. */
const RANK_AFTER: readonly string[] = [
  "Helper",
  "Journeyman",
  "Senior Journeyman",
  "Foreman",
  "Superintendent",
  "Chief Engineer",
  "Master",
  "Master of Route 66",
];

interface Edition {
  paper: string;
  /** Masthead without the leading "THE", one entry per line. */
  masthead: readonly string[];
  /** Masthead size, measured from the Fraunces caps so each name fits the 330 masthead width. */
  mastSize: number;
  headline: string;
  /** The headline broken into its two printed lines. */
  lines: readonly [string, string];
  customer: string;
  subhead: string;
  story: string;
  caption: string;
}

const EDITIONS: Record<NewspaperTown, Edition> = {
  1: {
    paper: "THE MAPLE FALLS GAZETTE",
    masthead: ["MAPLE FALLS GAZETTE"],
    mastSize: 23.4,
    headline: "Maple Falls Shines Again!",
    lines: ["Maple Falls", "Shines Again!"],
    customer: "Mrs. Eleanor Henderson",
    subhead: "LIGHTS ON ALONG MAIN STREET",
    story:
      "Every porch light on Main Street burned bright last night as the Route 66 repair crew wrapped up its fortieth and final job in town. Mrs. Eleanor Henderson cut the ribbon at the Main Street Bakery while neighbors lined the curb beneath the red maples. \u201cI haven\u2019t seen the old place glow like this in years,\u201d she said. The Henderson Cottage, the Miller House, the Corner Grocery and the Oak Street House are all back in fine working order.",
    caption: "Main Street glows again beneath the autumn maples.",
  },
  2: {
    paper: "THE CEDAR HOLLOW MILLSTONE",
    masthead: ["CEDAR HOLLOW MILLSTONE"],
    mastSize: 19.4,
    headline: "Cedar Hollow's Mill Wheel Turns Again!",
    lines: ["Cedar Hollow's Mill", "Wheel Turns Again!"],
    customer: "Walt Pruitt",
    subhead: "THE MILLPOND HUMS ONCE MORE",
    story:
      "For the first time in years the old cedar mill wheel creaked to life Saturday, sending the millpond spilling down the race. Walt Pruitt tipped his hat to the Route 66 repair crew, who wired the Corner Drugstore & Soda Fountain, plumbed Al\u2019s Barber Shop, hung fresh speakers in the Cedar Hollow School and fire bells in the Millbrook Post Office. The Starlight Diner served free pie until midnight.",
    caption: "The mill wheel turns over the millpond in the Ozark hills.",
  },
  3: {
    paper: "THE BLUEBIRD LAKE BREEZE",
    masthead: ["BLUEBIRD LAKE BREEZE"],
    mastSize: 22.4,
    headline: "Bluebird Lake Beckons Summer Crowds Again!",
    lines: ["Bluebird Lake Beckons", "Summer Crowds Again!"],
    customer: "Dotty Carmichael",
    subhead: "BOATS BACK ON THE WATER",
    story:
      "Striped sails dotted Bluebird Lake again this week as the old resort threw open its doors for the summer season. Dotty Carmichael led the first dance at the Lakeside Dance Pavilion, where the bandstand speakers rang out clear across the water. The swimming pool is filled, the library lamps are lit, and the Lakeside Boathouse is renting rowboats by the hour once again.",
    caption: "A sloop runs before the breeze off the pavilion dock.",
  },
  4: {
    paper: "THE RIVERTON RIVER NEWS",
    masthead: ["RIVERTON RIVER NEWS"],
    mastSize: 23.6,
    headline: "All Aboard! Riverton's Steamboat Whistles Again!",
    lines: ["All Aboard! Riverton's", "Steamboat Whistles Again!"],
    customer: "Captain Earl Dobbs",
    subhead: "STEAMBOAT CASTS OFF",
    story:
      "A long, proud whistle rolled down the river Sunday as Captain Earl Dobbs eased the old paddle-wheeler away from the restored Steamboat Landing. Crowds cheered from the Riverside Caf\u00e9 terrace and the Riverton Inn balconies. The depot clock keeps time again, the fish market opens at dawn, and every lamp along the wharf is burning bright.",
    caption: "The excursion steamboat pulls away from the landing.",
  },
  5: {
    paper: "THE SAGEBRUSH FLATS SENTINEL",
    masthead: ["SAGEBRUSH FLATS SENTINEL"],
    mastSize: 19.1,
    headline: "Sagebrush Flats Lights Up the Desert Sky!",
    lines: ["Sagebrush Flats Lights", "Up the Desert Sky!"],
    customer: "Lulu Delgado",
    subhead: "NEON BLAZES BY THE MESAS",
    story:
      "The great cactus sign at the Starlight Motor Court flickered, buzzed and blazed green across the desert Friday night, and motorists pulled off the road just to watch. Lulu Delgado hung out the VACANCY sign for the first time in years. The drive-in screen is lit, the Trailways buses are back on schedule and Fire Station No. 1 stands ready.",
    caption: "The cactus pylon blazes over the motor court at dusk.",
  },
  6: {
    paper: "THE HARMONY HERALD",
    masthead: ["HARMONY HERALD"],
    mastSize: 26,
    headline: "Harmony Stands Tall Under the Palms Once More!",
    lines: ["Harmony Stands Tall Under", "the Palms Once More!"],
    customer: "Mayor Harold Finch",
    subhead: "THE COUNTY SEAT STANDS PROUD",
    story:
      "Mayor Harold Finch rang the mission bell at noon to declare Harmony fully restored, and the whole county answered. KHMY Radio carried the ceremony live from the Town Hall steps beneath the freshly trimmed palms. The hospital, the police station and the County Fairgrounds are in tip-top shape, and the citrus stands are doing a brisk trade.",
    caption: "The mission tower rises over the palms and citrus groves.",
  },
  7: {
    paper: "THE STARLIGHT BEACH BOARDWALK NEWS",
    masthead: ["STARLIGHT BEACH", "BOARDWALK NEWS"],
    mastSize: 20,
    headline: "Starlight Beach Boardwalk Glows Again!",
    lines: ["Starlight Beach", "Boardwalk Glows Again!"],
    customer: "Sal Marchetti",
    subhead: "THE PIER LIGHTS UP AGAIN",
    story:
      "Ten thousand bulbs winked on along the boardwalk at sundown, and the great Ferris wheel turned over the surf for the first time since the bypass. Sal Marchetti handed out free rides and saltwater taffy. The ballroom band played until midnight, the roller rink is rolling again and the arcade rings with nickels.",
    caption: "The Ferris wheel turns over the pier at sundown.",
  },
  8: {
    paper: "THE PACIFIC CITY COURIER",
    masthead: ["PACIFIC CITY COURIER"],
    mastSize: 23.8,
    headline: "Pacific City Restored, and the Whole Route Shines!",
    lines: ["Pacific City Restored, and", "the Whole Route Shines!"],
    customer: "Vivian St. Claire",
    subhead: "THE END OF THE LINE SHINES",
    story:
      "Fireworks burst over the Pacific as Vivian St. Claire threw open the Grand Hotel ballroom for the party of the decade. The Bijou marquee blazed, the Civic Auditorium filled to the rafters and the Town Square fountain danced. From the Maple Falls farm country to the sea, all eight Route 66 towns are restored.",
    caption: "Fireworks bloom over the deco skyline and the Pacific.",
  },
};

/** Greedy word wrap to at most `first` characters on the first `indented` lines and `rest` after. */
function wrap(text: string, first: number, rest: number, indented = 3): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const max = lines.length < indented ? first : rest;
    if (line && line.length + 1 + word.length > max) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const CREW_NOTE =
  "Betty \u201cSparky\u201d Doyle, electrician; Gus \u201cWrench\u201d Malone, plumber; Wally \u201cMic\u201d Peterson, sound man; and Chief Hank Burrows, fire marshal.";

const BODY_SIZE = 6.2;
const BODY_LEAD = 8;
const COL_TOP = 359;

/**
 * The town's restoration ceremony front page, a 1956 small-town broadsheet on cream newsprint:
 * ears and a bold Fraunces masthead, the `SPECIAL EDITION · 1956` date bar, a two-line headline,
 * a warm halftone engraving of the town's signature restored scene, and a two-column story with
 * a drop cap, the crew's promotion and a Route 66 "next stop" box. The sheet is lightly aged at
 * the edges with a horizontal fold crease across the middle.
 */
export function TownNewspaperFrontPage({ town, className, ...svg }: TownNewspaperFrontPageProps) {
  const n = (Math.max(1, Math.min(8, Math.round(town))) || 1) as NewspaperTown;
  const ed = EDITIONS[n];
  const stop = ROUTE_66_STOPS[n - 1]!;
  const next = ROUTE_66_STOPS[n] ?? null;
  const id = useMapSvgId("newspaper", n);
  const ids = {
    aged: `${id}-aged`,
    crease: `${id}-crease`,
    halftone: `${id}-halftone`,
    engraving: `${id}-engraving`,
    plate: `${id}-plate`,
    sky: `${id}-sky`,
    glow: `${id}-glow`,
    neon: `${id}-neon`,
    burst: `${id}-burst`,
  };

  const story = wrap(ed.story.slice(1), 37, 45);
  const closing = wrap(
    `${stop.name} invites every traveler to come and see for themselves. Take the old road, not the new highway, and stop in for supper.`,
    42,
    45,
    1,
  );
  const promo = next
    ? `The Route 66 repair crew leaves ${stop.name} with a new rank: ${RANK_AFTER[n - 1]}. Next stop on the old road is ${next.name}, ${PLACE[n]}.`
    : "The Route 66 repair crew earns the highest rank of all: Master of Route 66. All eight towns along the old road shine again, from the farm country to the sea.";
  const promoLines = wrap(promo, 45, 45);
  const crewTop = COL_TOP + 12 + promoLines.length * BODY_LEAD + 6;
  const crewLines = wrap(CREW_NOTE, 45, 45);
  const two = ed.masthead.length > 1;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${ed.paper}, special edition 1956: ${ed.headline}`}
      textRendering="geometricPrecision"
      className={className}
      {...svg}
    >
      <defs>
        <radialGradient id={ids.aged} cx="0.5" cy="0.46" r="0.74">
          <stop offset="0.55" stopColor="#c9a46a" stopOpacity="0" />
          <stop offset="1" stopColor="#c9a46a" stopOpacity="0.26" />
        </radialGradient>
        <linearGradient id={ids.crease} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={BROWN} stopOpacity="0" />
          <stop offset="0.46" stopColor={BROWN} stopOpacity="0.1" />
          <stop offset="0.5" stopColor="white" stopOpacity="0.32" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <pattern
          id={ids.halftone}
          width="2.4"
          height="2.4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <circle cx="1.2" cy="1.2" r="0.52" fill={INK} />
        </pattern>
        <filter id={ids.engraving} x="0" y="0" width="100%" height="100%">
          <feColorMatrix
            type="matrix"
            values="0.613 0.389 0.096 0 0  0.182 0.786 0.087 0 0  0.15 0.294 0.522 0 0  0 0 0 1 0"
          />
        </filter>
        <clipPath id={ids.plate}>
          <rect x="0" y="0" width={R - L} height="138" />
        </clipPath>
        <linearGradient id={ids.sky} x1="0" x2="0" y1="0" y2="1">
          {SKIES[n].map((c, i, all) => (
            <stop key={i} offset={i / (all.length - 1)} stopColor={c} />
          ))}
        </linearGradient>
        <radialGradient id={ids.glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <filter id={ids.neon} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <radialGradient id={ids.burst}>
          <stop offset="0" stopColor={GLOW_SOFT} stopOpacity="0.7" />
          <stop offset="1" stopColor={GLOW_SOFT} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* The sheet. */}
      <rect x="7" y="8" width={W - 10} height={H - 10} rx="2" fill={BROWN} opacity="0.16" />
      <rect x="4" y="4" width={W - 8} height={H - 8} rx="2" fill={PAPER} />
      <rect x="4" y="4" width={W - 8} height={H - 8} rx="2" fill={`url(#${ids.aged})`} />
      <rect
        x="4.5"
        y="4.5"
        width={W - 9}
        height={H - 9}
        rx="2"
        fill="none"
        stroke={CREAM_EDGE}
        strokeWidth="1"
      />
      {(
        [
          [40, 470, 7],
          [352, 60, 5],
          [330, 488, 4],
          [18, 140, 4],
        ] as const
      ).map(([cx, cy, r]) => (
        <circle key={`${cx}`} cx={cx} cy={cy} r={r} fill="#c9a46a" opacity="0.1" />
      ))}

      {/* Ears. */}
      <g fontFamily={SANS} fontWeight="800" fontSize="5.4" letterSpacing="0.8" fill={INK_SOFT}>
        <text x={L} y="22">{`VOL. 66 \u00b7 NO. ${n}`}</text>
        <text x={W / 2} y="22" textAnchor="middle">
          ALL THE NEWS ALONG OLD ROUTE 66
        </text>
        <text x={R} y="22" textAnchor="end">
          FIVE CENTS
        </text>
      </g>
      <path d={`M${L} 28H${R}`} stroke={INK} strokeWidth="1.3" />
      <path d={`M${L} 30.4H${R}`} stroke={INK} strokeWidth="0.45" />

      {/* Masthead. */}
      <g fill={INK} fontFamily={SERIF} fontWeight="800" textAnchor="middle">
        <path
          d={`M${W / 2 - 54} ${two ? 41 : 44}H${W / 2 - 16}M${W / 2 + 16} ${two ? 41 : 44}H${W / 2 + 54}`}
          stroke={INK}
          strokeWidth="0.6"
        />
        <text x={W / 2 + 1.2} y={two ? 43.4 : 46.4} fontSize="7" letterSpacing="2.4">
          THE
        </text>
        {ed.masthead.map((name, i) => (
          <text
            key={name}
            x={r2(W / 2 + ed.mastSize * 0.05)}
            y={two ? 66 + i * 21 : 79}
            fontSize={ed.mastSize}
            letterSpacing={r2(ed.mastSize * 0.1)}
          >
            {name}
          </text>
        ))}
      </g>

      {/* Edition and date bar. */}
      <path d={`M${L} 94H${R}`} stroke={INK} strokeWidth="0.45" />
      <path d={`M${L} 96.4H${R}`} stroke={INK} strokeWidth="1.3" />
      <g fontFamily={SANS} fontWeight="800" fontSize="5.4" letterSpacing="0.8" fill={INK_SOFT}>
        <text x={L} y="105.6">
          {stop.region.toUpperCase()}
        </text>
        <text x={R} y="105.6" textAnchor="end">
          {`TOWN ${n} OF 8`}
        </text>
      </g>
      <text
        x={W / 2 + 0.7}
        y="106"
        textAnchor="middle"
        fontFamily={SERIF}
        fontWeight="800"
        fontSize="7.6"
        letterSpacing="1.4"
        fill={MAPLE_DARK}
      >
        SPECIAL EDITION · 1956
      </text>
      <path d={`M${L} 110.4H${R}`} stroke={INK} strokeWidth="1.3" />
      <path d={`M${L} 112.8H${R}`} stroke={INK} strokeWidth="0.45" />

      {/* Headline and deck. */}
      <g fill={INK} fontFamily={SERIF} fontWeight="800" fontSize="26" textAnchor="middle">
        <text x={W / 2} y="138">
          {ed.lines[0]}
        </text>
        <text x={W / 2} y="165">
          {ed.lines[1]}
        </text>
      </g>
      <text
        x={W / 2}
        y="179"
        textAnchor="middle"
        fontFamily={SANS}
        fontWeight="800"
        fontSize="5.6"
        letterSpacing="0.9"
        fill={INK_SOFT}
      >
        {`ALL 40 JOBS DONE \u00b7 ${ed.customer.toUpperCase()} THANKS THE ROUTE 66 CREW`}
      </text>

      {/* The engraving plate. */}
      <g transform={`translate(${L} 188)`}>
        <g clipPath={`url(#${ids.plate})`}>
          <g filter={`url(#${ids.engraving})`}>
            <rect width={R - L} height="138" fill={`url(#${ids.sky})`} />
            <Scene town={n} ids={ids} />
          </g>
          <rect
            width={R - L}
            height="138"
            fill={`url(#${ids.halftone})`}
            opacity="0.14"
            style={{ mixBlendMode: "multiply" }}
          />
          <rect width={R - L} height="138" fill="#e8c890" opacity="0.1" style={{ mixBlendMode: "multiply" }} />
        </g>
        <rect width={R - L} height="138" fill="none" stroke={INK} strokeWidth="1.2" />
        <rect
          x="2.4"
          y="2.4"
          width={R - L - 4.8}
          height="133.2"
          fill="none"
          stroke={PAPER}
          strokeWidth="0.6"
          opacity="0.8"
        />
      </g>
      <text x={L} y="335.4" fontFamily={SANS} fontWeight="800" fontSize="5.4" letterSpacing="0.6" fill={INK}>
        ABOVE
      </text>
      <text x={L + 22} y="335.4" fontFamily={SERIF} fontWeight="500" fontSize="6" fill={INK_SOFT}>
        {`${ed.caption} \u2014 Staff photograph.`}
      </text>
      <path d={`M${L} 341H${R}`} stroke={INK} strokeWidth="0.45" />

      {/* Column one: the story, with a drop cap. */}
      <text x={L} y={COL_TOP} fontFamily={SERIF} fontWeight="800" fontSize="8" letterSpacing="0.4" fill={INK}>
        {ed.subhead}
      </text>
      <path d={`M${L} ${COL_TOP + 3.4}h40`} stroke={MAPLE_DARK} strokeWidth="0.8" />
      <text
        x={L - 0.8}
        y={COL_TOP + 12 + 2 * BODY_LEAD}
        fontFamily={SERIF}
        fontWeight="800"
        fontSize="29"
        fill={MAPLE_DARK}
      >
        {ed.story[0]}
      </text>
      <g fontFamily={SERIF} fontWeight="500" fontSize={BODY_SIZE} fill={INK}>
        {story.map((lineText, i) => (
          <text key={i} x={i < 3 ? L + 21 : L} y={COL_TOP + 12 + i * BODY_LEAD}>
            {lineText}
          </text>
        ))}
        {closing.map((lineText, i) => (
          <text
            key={`c${i}`}
            x={i ? L : L + 6}
            y={COL_TOP + 12 + (story.length + i) * BODY_LEAD + 3}
          >
            {lineText}
          </text>
        ))}
      </g>

      <path d={`M${GUTTER} 349V${H - 14}`} stroke={INK} strokeWidth="0.45" />

      {/* Column two: the promotion and the next-stop box. */}
      <text
        x={GUTTER + 5}
        y={COL_TOP}
        fontFamily={SERIF}
        fontWeight="800"
        fontSize="8"
        letterSpacing="0.4"
        fill={INK}
      >
        {n === 8 ? "CREW REACHES THE TOP" : "CREW PROMOTED"}
      </text>
      <path d={`M${GUTTER + 5} ${COL_TOP + 3.4}h40`} stroke={MAPLE_DARK} strokeWidth="0.8" />
      <g fontFamily={SERIF} fontWeight="500" fontSize={BODY_SIZE} fill={INK}>
        {promoLines.map((lineText, i) => (
          <text key={i} x={GUTTER + 5} y={COL_TOP + 12 + i * BODY_LEAD}>
            {lineText}
          </text>
        ))}
      </g>
      <text
        x={GUTTER + 5}
        y={crewTop + 8}
        fontFamily={SERIF}
        fontWeight="800"
        fontSize="8"
        letterSpacing="0.4"
        fill={INK}
      >
        MEET THE CREW
      </text>
      <path d={`M${GUTTER + 5} ${crewTop + 11.4}h40`} stroke={MAPLE_DARK} strokeWidth="0.8" />
      <g fontFamily={SERIF} fontWeight="500" fontSize={BODY_SIZE} fill={INK}>
        {crewLines.map((lineText, i) => (
          <text key={i} x={GUTTER + 5} y={crewTop + 20 + i * BODY_LEAD}>
            {lineText}
          </text>
        ))}
      </g>
      <NextStopBox
        x={GUTTER + 5}
        y={H - 14 - 46}
        w={R - GUTTER - 5}
        h={46}
        next={next ? { name: next.name, town: next.town } : null}
      />

      {/* The fold crease, drawn over everything. */}
      <rect x="4" y="256" width={W - 8} height="10" fill={`url(#${ids.crease})`} />
    </svg>
  );
}

function NextStopBox({
  x,
  y,
  w,
  h,
  next,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  next: { name: string; town: number } | null;
}) {
  const cy = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth="1" />
      <rect
        x={x + 2.2}
        y={y + 2.2}
        width={w - 4.4}
        height={h - 4.4}
        fill={mix(PAPER, GOLD, 0.12)}
        stroke={INK}
        strokeWidth="0.4"
      />
      <RouteShield x={x + 23} y={cy - 2.6} s={1.08} lit />
      <g fontFamily={SANS} fontWeight="800" fill={INK_SOFT} letterSpacing="1">
        <text x={x + 44} y={cy - 9} fontSize="5.4">
          {next ? "NEXT STOP ON THE ROAD" : "THE WHOLE ROUTE"}
        </text>
        <text x={x + 44} y={cy + 13} fontSize="5.2">
          {next ? `TOWN ${next.town} OF 8` : "ALL 8 TOWNS RESTORED"}
        </text>
      </g>
      <text x={x + 44} y={cy + 4.6} fontFamily={SERIF} fontWeight="800" fontSize="12" fill={INK}>
        {next ? next.name : "Shines Again!"}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * The eight engravings, each in the plate's own 346 × 138 coordinates.
 * ------------------------------------------------------------------------------------------ */

const PW = R - L;

type PlateIds = { glow: string; neon: string; burst: string };

const SKIES: Record<NewspaperTown, readonly string[]> = {
  1: ["#cfe0e0", "#f3e3c4", "#fbe8c4"],
  2: ["#c9dcd8", "#eae4cb", "#f4e7c8"],
  3: ["#a9cfe3", "#d9e9ea", "#f6ecd2"],
  4: ["#bcd4dc", "#ecdfc3", "#f8dfb0"],
  5: ["#5d5a86", "#c97a8a", "#f2b880"],
  6: ["#9fd0e6", "#dceaea", "#f8e6c4"],
  7: ["#f3a585", "#f8c88a", "#ffe6ae"],
  8: ["#1f2c4a", "#344a6e", "#5e6e8a"],
};

function Scene({ town, ids }: { town: NewspaperTown; ids: PlateIds }): ReactNode {
  switch (town) {
    case 1:
      return <MapleStreet />;
    case 2:
      return <CedarMill />;
    case 3:
      return <BluebirdSail />;
    case 4:
      return <RivertonLanding />;
    case 5:
      return <SagebrushNeon ids={ids} />;
    case 6:
      return <HarmonyPalms />;
    case 7:
      return <StarlightPier />;
    case 8:
      return <PacificFireworks ids={ids} />;
  }
}

/** A simple cast-iron lamp with a lit globe and a soft pool of light, no defs of its own. */
function StreetLamp({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-34" r="10" fill={GLOW} opacity="0.28" />
      <rect x="-1.2" y="-30" width="2.4" height="30" fill="#4f6450" />
      <path d="M-3.4 0h6.8l-1.2-4h-4.4z" fill="#4f6450" />
      <path d="M-3.6 -30c0-4 1.6-7 3.6-8.6 2 1.6 3.6 4.6 3.6 8.6z" fill={GLOW_SOFT} />
      <path d="M-4.4 -38.4h8.8l-4.4-3.4z" fill="#4f6450" />
    </g>
  );
}

function Bunting({ x1, x2, y, sag, colors }: { x1: number; x2: number; y: number; sag: number; colors: readonly string[] }) {
  const count = Math.round((x2 - x1) / 12);
  return (
    <g>
      <path d={`M${x1} ${y}Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} stroke={BROWN_SOFT} strokeWidth="0.6" fill="none" />
      {Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count;
        const px = x1 + (x2 - x1) * t;
        const py = y + sag * 4 * t * (1 - t);
        return (
          <path
            key={i}
            d={`M${r2(px - 3.4)} ${r2(py)}h6.8l-3.4 6z`}
            fill={colors[i % colors.length]}
          />
        );
      })}
    </g>
  );
}

function House({
  x,
  y,
  w,
  h,
  wall,
  roof,
  trim = CREAM_LIGHT,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  wall: string;
  roof: string;
  trim?: string;
}) {
  const winW = w * 0.2;
  return (
    <g>
      <ellipse cx={x + w / 2} cy={y} rx={w * 0.6} ry="2.6" fill={SHADOW} />
      <rect x={x} y={y - h} width={w} height={h} fill={wall} />
      <path d={`M${x - 4} ${y - h}L${x + w / 2} ${y - h - h * 0.62}L${x + w + 4} ${y - h}z`} fill={roof} />
      <path d={`M${x - 4} ${y - h}H${x + w + 4}`} stroke={trim} strokeWidth="1.2" />
      <rect x={r2(x + w * 0.14)} y={r2(y - h * 0.72)} width={r2(winW)} height={r2(h * 0.34)} fill={GLOW_SOFT} stroke={trim} strokeWidth="1" />
      <rect x={r2(x + w * 0.66)} y={r2(y - h * 0.72)} width={r2(winW)} height={r2(h * 0.34)} fill={GLOW_SOFT} stroke={trim} strokeWidth="1" />
      <rect x={r2(x + w * 0.42)} y={r2(y - h * 0.5)} width={r2(w * 0.16)} height={r2(h * 0.5)} fill={mix(roof, BROWN, 0.3)} />
      <rect x={r2(x + w * 0.04)} y={r2(y - h * 0.2)} width={r2(w * 0.92)} height="2" fill={trim} opacity="0.8" />
    </g>
  );
}

function MapleStreet() {
  return (
    <g>
      <FlatCloud x={18} y={30} w={70} fill={CREAM_LIGHT} shade={CREAM_SHADE} />
      <FlatCloud x={240} y={22} w={56} fill={CREAM_LIGHT} shade={CREAM_SHADE} />
      <rect x="0" y="96" width={PW} height="42" fill={LAWN} />
      <House x={16} y={104} w={56} h={34} wall="#e9d9bd" roof={MAPLE_DARK} />
      <House x={136} y={102} w={50} h={30} wall="#cfe0d4" roof={SAGE_DARK} />
      <g>
        <ellipse cx="264" cy="104" rx="40" ry="3" fill={SHADOW} />
        <rect x="226" y="64" width="76" height="40" fill="#e7c9a7" />
        <rect x="222" y="60" width="84" height="6" fill={MAPLE} />
        <path d="M226 74h76" stroke={CREAM_LIGHT} strokeWidth="0.8" />
        <path
          d={Array.from({ length: 8 }, (_, i) => `M${226 + i * 9.5} 70h9.5l-4.75 6z`).join("")}
          fill={CORAL}
        />
        <rect x="232" y="80" width="26" height="18" fill={GLOW_SOFT} stroke={CREAM_LIGHT} strokeWidth="1.4" />
        <rect x="270" y="78" width="14" height="26" fill={MAPLE_DARK} />
        <rect x="288" y="80" width="10" height="14" fill={GLOW_SOFT} stroke={CREAM_LIGHT} strokeWidth="1" />
        <text x="264" y="65.2" textAnchor="middle" fontSize="4.6" fontWeight="800" letterSpacing="0.8" fill={CREAM_LIGHT} fontFamily={SANS}>
          BAKERY
        </text>
      </g>
      <PicketFence x={8} y={110} length={78} height={9} />
      <PicketFence x={128} y={110} length={66} height={9} />
      <rect x="0" y="112" width={PW} height="4" fill={CREAM_SHADE} />
      <rect x="0" y="116" width={PW} height="22" fill="#8a8178" />
      <path d="M0 127h346" stroke={CREAM_LIGHT} strokeWidth="1" strokeDasharray="8 7" />
      <MapleTree x={100} y={112} scale={1.15} />
      <MapleTree x={208} y={110} scale={0.95} tone="gold" />
      <MapleTree x={324} y={112} scale={1.1} tone="orange" />
      <StreetLamp x={88} y={115} s={0.9} />
      <StreetLamp x={312} y={115} s={0.9} />
      <Sedan x={160} y={134} scale={0.82} body={CORAL} bodyDark={CORAL_DARK} />
      <Bunting x1={8} x2={338} y={14} sag={8} colors={[MAPLE, CREAM_LIGHT, GOLD, SAGE]} />
    </g>
  );
}

function CedarMill() {
  return (
    <g>
      <path d="M0 64Q50 30 110 52Q170 22 236 48Q290 30 346 50V138H0Z" fill={mix("#7d9a78", CREAM_LIGHT, 0.35)} />
      <path d="M0 80Q60 58 130 74Q200 56 270 74Q310 62 346 70V138H0Z" fill={mix("#4f6f55", CREAM_LIGHT, 0.25)} />
      {[16, 40, 66, 252, 280, 306, 332].map((x, i) => (
        <CedarTree key={x} x={x} y={88 + (i % 2) * 6} scale={0.62 + (i % 3) * 0.08} />
      ))}
      <rect x="0" y="108" width={PW} height="30" fill="#6f9fa2" />
      <path d="M0 110q30-3 60 0t60 0 60 0 60 0 60 0 60 0" stroke="#a8d0d0" strokeWidth="1.2" fill="none" />
      <path d="M40 120q8-2 16 0M100 128q8-2 16 0M240 124q8-2 16 0M296 118q8-2 16 0" stroke="#cfe4e2" strokeWidth="0.9" fill="none" />
      {/* The mill house, flume and wheel. */}
      <g>
        <ellipse cx="200" cy="108" rx="58" ry="3" fill={SHADOW} />
        <rect x="160" y="54" width="84" height="54" fill={MAPLE} />
        <path d="M154 56l48-26 48 26z" fill="#7a4426" />
        <path d="M154 56h96" stroke={CREAM_LIGHT} strokeWidth="1.4" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={170 + i * 24} y="66" width="12" height="14" fill={GLOW_SOFT} stroke={CREAM_LIGHT} strokeWidth="1.2" />
        ))}
        <rect x="216" y="86" width="16" height="22" fill="#7a4426" />
        <rect x="194" y="40" width="14" height="8" fill={CREAM_LIGHT} />
        <text x="201" y="46.2" textAnchor="middle" fontSize="4.4" fontWeight="800" fill={MAPLE_DARK} fontFamily={SANS}>
          MILL
        </text>
        <path d="M60 64h96v6H60z" fill="#9a5b34" />
        <path d="M60 70h96" stroke="#7a4426" strokeWidth="1" />
        {[70, 100, 130].map((x) => (
          <rect key={x} x={x} y="70" width="3" height="38" fill="#7a4426" />
        ))}
        <path d="M136 70q2 18 0 38" stroke="#a8d0d0" strokeWidth="5" fill="none" opacity="0.9" />
        <WaterWheel x={136} y={86} r={24} />
      </g>
      <Ducks />
    </g>
  );
}

/** A pair of ducks on the millpond. */
function Ducks() {
  return (
    <g fill={CREAM_LIGHT}>
      <path d="M262 122c0-3 3-5 7-5 2 0 3-2 5-2s2 2 1 3l3 1-3 1c0 3-4 5-9 5-3 0-4-1-4-3z" />
      <path d="M290 128c0-2.4 2.4-4 5.6-4 1.6 0 2.4-1.6 4-1.6s1.6 1.6 0.8 2.4l2.4 0.8-2.4 0.8c0 2.4-3.2 4-7.2 4-2.4 0-3.2-0.8-3.2-2.4z" />
    </g>
  );
}

function BluebirdSail() {
  return (
    <g>
      <circle cx="270" cy="34" r="14" fill={GLOW_SOFT} />
      <FlatCloud x={30} y={34} w={80} fill={CREAM_LIGHT} shade={CREAM_SHADE} />
      <path d="M0 70Q60 56 120 66Q190 52 250 64Q300 56 346 62V80H0Z" fill={mix("#4f6f55", CREAM_LIGHT, 0.2)} />
      {[14, 36, 60, 84, 108, 240, 266, 292, 320].map((x, i) => (
        <PineTree key={x} x={x} y={78} scale={0.42 + (i % 3) * 0.06} />
      ))}
      <rect x="0" y="78" width={PW} height="60" fill="#5f9cc4" />
      <rect x="0" y="78" width={PW} height="12" fill="#7fb1d1" />
      <path
        d="M20 96q8-2 16 0M70 108q8-2 16 0M190 100q8-2 16 0M220 120q8-2 16 0M300 104q8-2 16 0M40 126q8-2 16 0"
        stroke="#cfe4ee"
        strokeWidth="1"
        fill="none"
      />
      <Sparkles
        points={[
          [262, 92, 0.9],
          [284, 100, 0.7],
          [246, 104, 0.6],
        ]}
      />
      {/* The dance pavilion on its dock. */}
      <g>
        <rect x="228" y="86" width="118" height="5" fill={WOOD} />
        {[232, 252, 272, 292, 312, 332].map((x) => (
          <rect key={x} x={x} y="91" width="2.4" height="10" fill={WOOD_DARK} />
        ))}
        <rect x="262" y="60" width="66" height="26" fill={CREAM_LIGHT} />
        <path d="M256 60l39-16 39 16z" fill="#2f4a6b" />
        <path d="M256 60h78" stroke={GOLD} strokeWidth="1.2" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${268 + i * 15} 86v-12a5 5 0 0 1 10 0v12z`} fill={GLOW_SOFT} />
        ))}
        <path d="M262 62q16 6 33 0t33 0" stroke={BROWN_SOFT} strokeWidth="0.5" fill="none" />
        {[268, 278, 288, 302, 312, 322].map((x) => (
          <circle key={x} cx={x} cy={x < 295 ? 64 : 64} r="1.2" fill={x % 4 ? CORAL : GOLD} />
        ))}
      </g>
      <Sailboat x={120} y={118} s={1.25} />
      <Sailboat x={40} y={98} s={0.6} a="#2f4a6b" />
      <Birds x={170} y={28} s={1} />
    </g>
  );
}

function RivertonLanding() {
  return (
    <g>
      <FlatCloud x={240} y={30} w={84} fill={CREAM_LIGHT} shade={CREAM_SHADE} />
      <path d="M0 74Q90 66 180 72T346 70V96H0Z" fill={mix("#d3cc95", CREAM_LIGHT, 0.2)} />
      <Cottonwood x={22} y={80} scale={0.7} />
      <Cottonwood x={300} y={82} scale={0.64} flip />
      <g>
        <ellipse cx="66" cy="82" rx="28" ry="2.6" fill={SHADOW} />
        <rect x="40" y="54" width="20" height="28" fill={CREAM_SHADE} />
        <rect x="40" y="54" width="7" height="28" fill={CREAM_LIGHT} />
        <path d="M38 54h24l-4-6h-16z" fill="#9a9488" />
        <rect x="60" y="66" width="34" height="16" fill="#c4473a" />
        <path d="M58 66h38l-3-5h-32z" fill="#94683f" />
      </g>
      <rect x="0" y="86" width={PW} height="52" fill={mix("#6f7f6a", "#5f9cc4", 0.55)} />
      <path d="M0 88q40-3 80 0t80 0 80 0 80 0 80 0" stroke="#bcd4dc" strokeWidth="1.2" fill="none" />
      <path d="M20 112q8-2 16 0M60 128q8-2 16 0M280 118q8-2 16 0M310 130q8-2 16 0" stroke="#cfe0e6" strokeWidth="1" fill="none" />
      {/* The landing wharf with bunting. */}
      <g>
        <rect x="250" y="84" width="96" height="6" fill={WOOD_LIGHT} />
        {[254, 270, 286, 302, 318, 334].map((x) => (
          <rect key={x} x={x} y="90" width="2.6" height="14" fill={WOOD_DARK} />
        ))}
        <StreetLamp x={262} y={84} s={0.8} />
        <StreetLamp x={334} y={84} s={0.8} />
      </g>
      <Steamboat x={164} y={116} s={1.18} lit />
      <Bunting x1={262} x2={334} y={54} sag={4} colors={[MAPLE, CREAM_LIGHT, "#2f4a6b"]} />
    </g>
  );
}

function SagebrushNeon({ ids }: { ids: PlateIds }) {
  return (
    <g>
      {[
        [30, 18],
        [80, 10],
        [140, 22],
        [300, 14],
        [322, 34],
        [190, 8],
      ].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r="0.9" fill={GLOW_SOFT} />
      ))}
      <Mesa x={-10} y={96} w={110} h={40} fill="#a1594a" light="#c47a62" dark="#7a3f33" />
      <Mesa x={250} y={96} w={106} h={32} fill="#9a5848" light="#bf7862" dark="#743c30" />
      <path d="M0 94H346V138H0Z" fill={mix("#e2c39a", "#c97a8a", 0.25)} />
      <path d="M0 100q80-4 170 0t176 0" stroke={mix("#e2c39a", CREAM_LIGHT, 0.4)} strokeWidth="1" fill="none" />
      {/* Motor court cabins. */}
      {[150, 180, 210].map((x) => (
        <g key={x}>
          <ellipse cx={x + 11} cy="110" rx="15" ry="2" fill={SHADOW} />
          <rect x={x} y="94" width="22" height="16" fill={STUCCO} />
          <path d={`M${x - 2} 94l13-7 13 7z`} fill={TILE_RED} />
          <rect x={x + 3} y="99" width="7" height="6" fill={GLOW_SOFT} />
          <rect x={x + 13} y="100" width="6" height="10" fill="#3a8f8a" />
        </g>
      ))}
      <CactusPylon x={100} y={121} s={0.7} dir={1} lit neon={ids.neon} glow={ids.glow} />
      <NeonStar x={280} y={30} r={9} lit neon={ids.neon} tube={NEON_PINK} core="#ffe3dc" />
      <NeonStar x={306} y={50} r={6} lit neon={ids.neon} />
      <path d="M0 122H346V136H0Z" fill="#8a8178" />
      <path d="M0 129h346" stroke={GOLD} strokeWidth="0.9" strokeDasharray="7 6" />
      <FinnedSedan x={204} y={134} scale={0.72} />
      <circle cx="226" cy="124" r="6" fill={GLOW} opacity="0.35" />
      <Saguaro x={268} y={122} s={0.9} />
      <Saguaro x={322} y={120} s={0.7} arms="left" />
      <Saguaro x={30} y={122} s={0.62} arms="right" />
    </g>
  );
}

function HarmonyPalms() {
  return (
    <g>
      <path d="M0 74L60 46 110 64 170 38 236 62 290 44 346 60V90H0Z" fill={mix("#b7a6c4", CREAM_LIGHT, 0.4)} />
      <rect x="0" y="86" width={PW} height="52" fill={mix("#e2c7a2", CREAM_LIGHT, 0.3)} />
      {(
        [
          [16, 110, "orange"],
          [44, 112, "lemon"],
          [72, 110, "orange"],
          [28, 126, "lemon"],
          [58, 128, "orange"],
        ] as const
      ).map(([x, y, fruit]) => (
        <CitrusTree key={`${x}-${y}`} x={x} y={y} s={0.7} fruit={fruit} />
      ))}
      <g>
        <ellipse cx="200" cy="112" rx="56" ry="3" fill={SHADOW} />
        <rect x="190" y="80" width="70" height="32" fill={STUCCO} stroke={STUCCO_DEEP} strokeWidth="0.6" />
        <path d="M186 80h78l-5-6h-68z" fill={TILE_RED} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${200 + i * 20} 112v-16a5 5 0 0 1 10 0v16z`} fill={i === 1 ? "#5a3a2a" : GLOW_SOFT} />
        ))}
      </g>
      <MissionTower x={164} y={114} s={1.4} />
      <PalmTree x={120} y={118} s={0.95} height={1.05} lean={4} />
      <PalmTree x={290} y={120} s={1} height={1.1} lean={-4} flip />
      <PalmTree x={326} y={122} s={0.85} height={1} lean={3} />
      <path d="M0 128H346V138H0Z" fill="#8a8178" />
      <Sedan x={244} y={136} scale={0.6} body={AQUA} bodyDark="#5f8f89" />
      <FlatCloud x={240} y={24} w={60} fill={CREAM_LIGHT} shade={CREAM_SHADE} />
    </g>
  );
}

function StarlightPier() {
  return (
    <g>
      <circle cx="80" cy="74" r="20" fill="#ffe7a0" />
      <rect x="0" y="74" width={PW} height="64" fill="#2388d0" />
      <rect x="0" y="74" width={PW} height="10" fill="#1764ab" />
      <path d="M58 82h44M66 88h28M72 94h16" stroke={GLOW_SOFT} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M10 106q8-2 16 0M120 112q8-2 16 0M30 126q8-2 16 0M300 128q8-2 16 0" stroke="#e8f6fd" strokeWidth="1" fill="none" />
      <path d="M0 132q90-8 180-2t166-4V138H0Z" fill="#f1dcb4" />
      {/* The pier. */}
      <g>
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={140 + i * 12} y="112" width="2.4" height="20" fill={WOOD_DARK} />
        ))}
        <rect x="136" y="106" width="210" height="6" fill={WOOD} />
        <path d="M136 106h210" stroke={WOOD_LIGHT} strokeWidth="1" />
        <rect x="150" y="90" width="30" height="16" fill={CREAM_LIGHT} />
        <path d="M146 90h38l-4-6h-30z" fill={CORAL} />
        <rect x="156" y="94" width="18" height="6" fill={GLOW_SOFT} />
        <rect x="300" y="88" width="36" height="18" fill={CREAM_LIGHT} />
        <path d="M296 88h44l-4-7h-36z" fill="#2f6b65" />
        {[304, 314, 324].map((x) => (
          <rect key={x} x={x} y="93" width="6" height="8" fill={GLOW_SOFT} />
        ))}
      </g>
      <FerrisWheel x={240} y={56} r={40} lit />
      <path d="M136 92q24 8 48 0M296 84q20 6 40 0" stroke={BROWN_SOFT} strokeWidth="0.5" fill="none" />
      {[144, 152, 160, 168, 176].map((x) => (
        <circle key={x} cx={x} cy={x === 160 ? 96 : 94.6} r="1.1" fill={GLOW_SOFT} />
      ))}
      <Birds x={60} y={30} s={1.1} />
      <Birds x={110} y={44} s={0.7} />
      <FlatCloud x={8} y={46} w={66} fill="#fdd9b9" shade="#f4bd9a" />
    </g>
  );
}

function PacificFireworks({ ids }: { ids: PlateIds }) {
  const towers: [number, number, number, "step" | "spire" | "fin"][] = [
    [30, 26, 50, "step"],
    [62, 22, 80, "spire"],
    [92, 30, 62, "fin"],
    [128, 26, 96, "spire"],
    [160, 28, 70, "step"],
    [194, 22, 54, "fin"],
    [224, 30, 84, "spire"],
    [258, 26, 60, "step"],
    [290, 22, 44, "fin"],
    [318, 26, 66, "step"],
  ];
  return (
    <g>
      <Firework x={90} y={34} r={24} color={GLOW_DEEP} accent={CORAL_LIGHT} glow={ids.burst} />
      <Firework x={196} y={24} r={18} color={NEON_PINK} accent={GLOW_SOFT} glow={ids.burst} />
      <Firework x={282} y={40} r={22} color={AQUA} accent={GOLD} glow={ids.burst} />
      <Firework x={34} y={58} r={12} color={GOLD} accent={CORAL_LIGHT} glow={ids.burst} />
      {towers.map(([x, w, h, crown], i) => (
        <DecoTower
          key={x}
          x={x}
          y={114}
          w={w}
          h={h}
          wall={i % 2 ? "#e2dbcd" : "#cfc6b6"}
          spandrel="#2f6b65"
          crown={crown}
          lit={0.85}
        />
      ))}
      <rect x="0" y="114" width={PW} height="24" fill="#1764ab" />
      <path d="M0 114h346" stroke={GOLD_DARK} strokeWidth="1" />
      {[60, 128, 224, 318].map((x) => (
        <path key={x} d={`M${x - 8} 120h16M${x - 5} 125h10M${x - 3} 130h6`} stroke={GLOW_DEEP} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      ))}
      <path d="M90 118h10M196 122h8M282 118h10" stroke={CORAL_LIGHT} strokeWidth="1" opacity="0.6" />
      <Sparkles
        points={[
          [150, 16, 0.8],
          [240, 60, 0.7],
          [330, 14, 0.8],
          [12, 26, 0.6],
        ]}
      />
      <g fill={BRASS} opacity="0.9">
        <rect x="0" y="110" width={PW} height="4" />
      </g>
    </g>
  );
}
