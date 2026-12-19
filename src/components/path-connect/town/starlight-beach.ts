import { JOBS_PER_BUILDING, type Trade, type TownJob } from "./maple-falls.ts";

/**
 * Town 7 data: Starlight Beach, a 1950s California seaside boardwalk town with a ballroom, a
 * roller rink, a penny arcade and the pier rides, levels 241–280, every board 7×9.
 */

export const SEA = "#3fa7a3";
export const SEA_DARK = "#2c8380";
export const SEA_DEEP = "#22686b";
export const SEA_LIGHT = "#8fd3cc";
export const SEA_FOAM = "#e4f5f1";
/** Open Pacific water, bluer than the turquoise `SEA` paint, and the overcast slate it fades to. */
export const OCEAN = "#2fa9d6";
export const OCEAN_DEEP = "#2283b8";
export const OCEAN_SHALLOW = "#86d7e3";
export const OVERCAST_SEA = "#7f9aa8";
export const OVERCAST_SEA_DARK = "#62808f";
export const OVERCAST_SEA_SHALLOW = "#a3b6bb";
export const BEACH_CORAL = "#ef8a74";
export const BEACH_CORAL_DARK = "#cf6a55";
export const BEACH_CORAL_LIGHT = "#f7b8a8";
export const BEACH_SAND = "#f1dcb4";
export const BEACH_SAND_DARK = "#dcc191";
export const BEACH_SAND_LIGHT = "#f8ebd2";
export const BOARDWALK = "#b98a5e";
export const BOARDWALK_DARK = "#94683f";
export const BOARDWALK_LIGHT = "#d4ab80";
export const SUNSET = "#f0a04b";
export const SUNSET_DARK = "#d0812e";
export const SUNSET_LIGHT = "#f8c98c";
export const COAST_SKY = "#9fd2de";
export const COAST_SKY_LIGHT = "#e2f2f0";
export const SEASIDE_STUCCO = "#f8efe0";
export const SEASIDE_STUCCO_SHADE = "#e9dcc6";
export const SEASIDE_STUCCO_DEEP = "#d2c0a2";
export const DUNE_GRASS = "#8fa56a";
export const DUNE_GRASS_DARK = "#6f8650";
export const BLUFF = "#b9a07e";
export const BLUFF_DARK = "#97805f";

export const STARLIGHT_BEACH = {
  id: "starlight-beach",
  name: "Starlight Beach",
  town: 7,
  region: "California coast",
  firstLevel: 241,
  lastLevel: 280,
  boards: { first: "7×9", last: "7×9" },
  customer: "Sal Marchetti",
  customerRole:
    "Runs the boardwalk arcade and knows every game on the pier; wears a straw boater and a striped vest, always grinning",
  rank: "Master",
  newspaper: "The Starlight Beach Boardwalk News",
  arrivalQuote: "Starlight Beach, the boardwalk town. Biggest boards yet, and the biggest lights.",
  headline: "Starlight Beach Boardwalk Glows Again!",
  tagline:
    "A California seaside boardwalk town with a ballroom, a roller rink, a penny arcade and the pier rides.",
} as const;

const TRADE_ORDER: readonly [Trade, TownJob["phase"]][] = [
  ["lighting", "rough-in"],
  ["lighting", "finish"],
  ["plumbing", "rough-in"],
  ["plumbing", "finish"],
  ["pa", "rough-in"],
  ["pa", "finish"],
  ["fire", "rough-in"],
  ["fire", "finish"],
];

function jobsFrom(firstLevel: number, labels: readonly string[]): readonly TownJob[] {
  return TRADE_ORDER.map(([trade, phase], i) => ({
    job: i + 1,
    level: firstLevel + i,
    trade,
    phase,
    label: labels[i]!,
  }));
}

export const STARLIGHT_BEACH_BALLROOM_JOBS = jobsFrom(241, [
  "Ballroom lights",
  "Lobby lights",
  "Ballroom washroom",
  "Powder room taps",
  "Stage microphones",
  "Ballroom speakers",
  "Ballroom smoke alarm",
  "Ballroom alarm bell",
]);

export const ROLLER_RINK_JOBS = jobsFrom(249, [
  "Rink lights",
  "Skate room lights",
  "Rink washroom",
  "Snack bar sink",
  "Rink announcer mic",
  "Rink speakers",
  "Rink smoke alarm",
  "Rink alarm bell",
]);

export const STARLIGHT_BEACH_ARCADE_JOBS = jobsFrom(257, [
  "Arcade lights",
  "Arcade walk lights",
  "Arcade washroom",
  "Arcade snack stand sink",
  "Arcade PA horn",
  "Arcade speakers",
  "Arcade alarm",
  "Arcade alarm bell",
]);

export const FERRIS_WHEEL_CAROUSEL_JOBS = jobsFrom(265, [
  "Cedar post lights",
  "Birch walk lights",
  "Ride washroom",
  "Water stand tap",
  "Carousel music speakers",
  "Ride announcer mic",
  "Ride alarm",
  "Carousel alarm bell",
]);

export const BOARDWALK_GRANDSTAND_JOBS = jobsFrom(273, [
  "Cedar loft lights",
  "Birch room lights",
  "Grandstand washroom",
  "Grandstand taps",
  "Grandstand PA horn",
  "Grandstand announcer mic",
  "Grandstand alarm",
  "Grandstand alarm bell",
]);

export const STARLIGHT_BEACH_BUILDINGS = [
  {
    id: "starlight-beach-ballroom",
    name: "Starlight Beach Ballroom",
    shortName: "Ballroom",
    number: 31,
    firstLevel: 241,
    jobs: STARLIGHT_BEACH_BALLROOM_JOBS,
    finish: "BALLROOM neon sign, marquee bulbs",
  },
  {
    id: "roller-rink",
    name: "Roller Rink",
    shortName: "Roller Rink",
    number: 32,
    firstLevel: 249,
    jobs: ROLLER_RINK_JOBS,
    finish: "ROLLER RINK neon sign with a skate outline",
  },
  {
    id: "starlight-beach-arcade",
    name: "Starlight Beach Arcade",
    shortName: "Arcade",
    number: 33,
    firstLevel: 257,
    jobs: STARLIGHT_BEACH_ARCADE_JOBS,
    finish: "arcade bulbs and neon game-booth signs along the boardwalk",
  },
  {
    id: "ferris-wheel-carousel",
    name: "Ferris Wheel & Carousel",
    shortName: "Pier Rides",
    number: 34,
    firstLevel: 265,
    jobs: FERRIS_WHEEL_CAROUSEL_JOBS,
    finish: "Ferris wheel bulbs all lit, carousel lights spinning",
  },
  {
    id: "boardwalk-grandstand",
    name: "Boardwalk Grandstand",
    shortName: "Grandstand",
    number: 35,
    firstLevel: 273,
    jobs: BOARDWALK_GRANDSTAND_JOBS,
    finish: "GRANDSTAND sign lit, pennants flying",
  },
] as const;

export const STARLIGHT_BEACH_LEVELS = STARLIGHT_BEACH_BUILDINGS.length * JOBS_PER_BUILDING;

/** All forty Starlight Beach jobs in level order, each tagged with its building. */
export const STARLIGHT_BEACH_JOBS: readonly (TownJob & { buildingId: string })[] =
  STARLIGHT_BEACH_BUILDINGS.flatMap((building) =>
    building.jobs.map((job) => ({ ...job, buildingId: building.id })),
  );

/** Starlight Beach levels solved (0–40) after `completedCampaignLevels` campaign levels overall. */
export function starlightBeachLevels(completedCampaignLevels: number): number {
  return Math.max(
    0,
    Math.min(STARLIGHT_BEACH_LEVELS, completedCampaignLevels - (STARLIGHT_BEACH.firstLevel - 1)),
  );
}

/** Board size for Starlight Beach level `level`: every board is 7×9. */
export function starlightBeachBoard(_level: number): "7×9" {
  return "7×9";
}
