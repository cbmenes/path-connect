import { JOBS_PER_BUILDING, type Trade, type TownJob } from "./maple-falls.ts";

/**
 * Town 5 data: Sagebrush Flats, a desert motor-court stop on the old highway across New Mexico
 * and Arizona, and its five buildings, levels 161–200.
 */

export const DESERT_SAND = "#e2c39a";
export const DESERT_SAND_DARK = "#c9a679";
export const DESERT_SAND_LIGHT = "#efdcbc";
export const MESA = "#b5613f";
export const MESA_DARK = "#8e452c";
export const MESA_LIGHT = "#d08664";
export const DESERT_TURQUOISE = "#4fb3b0";
export const DESERT_TURQUOISE_DARK = "#33898a";
export const DESERT_TURQUOISE_LIGHT = "#9fd8d3";
export const DUSK_PINK = "#e39a82";
export const DUSK_PINK_DARK = "#c47862";
export const DUSK_PINK_LIGHT = "#f4c9b6";
export const CACTUS = "#6f8f5a";
export const CACTUS_DARK = "#557346";
export const CACTUS_LIGHT = "#98b27e";
export const SAGEBRUSH = "#a3ab8c";
export const SAGEBRUSH_DARK = "#808a6c";
export const SAGEBRUSH_LIGHT = "#c4c9ae";
export const DESERT_SKY = "#cfe1e4";
export const DUSK_SKY = "#f1c6b3";
export const FREIGHT_BRICK = "#c98f62";
export const FREIGHT_BRICK_DARK = "#a56f47";
export const FREIGHT_BRICK_LIGHT = "#e0b08a";
export const STUCCO = "#f3e6d1";
export const STUCCO_SHADE = "#e2d0b4";
export const ASPHALT = "#6f6a66";
export const ASPHALT_DARK = "#57524e";
export const CABIN_MINT = "#a9d6c2";
export const CABIN_PINK = "#f2b8b0";
export const CABIN_YELLOW = "#f3dc96";
export const CABIN_BLUE = "#a9c8e0";

export const SAGEBRUSH_FLATS = {
  id: "sagebrush-flats",
  name: "Sagebrush Flats",
  town: 5,
  region: "New Mexico & Arizona Desert",
  firstLevel: 161,
  lastLevel: 200,
  boards: { first: "7×8", last: "7×8" },
  customer: "Lulu Delgado",
  customerRole: "Runs the Starlight Motor Court office and its little café",
  rank: "Superintendent",
  newspaper: "The Sagebrush Flats Sentinel",
  arrivalQuote: "Sagebrush Flats. Travelers used to fill every cabin here.",
  headline: "Sagebrush Flats Lights Up the Desert Sky!",
  tagline:
    "A desert motor-court stop on the old highway, with cabins, a drive-in and a tall roadside sign.",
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

export const FREIGHT_HOUSE_JOBS = jobsFrom(161, [
  "Freight office lights",
  "Loading bay lights",
  "Crew washroom",
  "Freight sink",
  "Freight dock speaker",
  "Yard paging horn",
  "Freight house smoke alarm",
  "Warehouse alarm bell",
]);

export const TRAILWAYS_BUS_STATION_JOBS = jobsFrom(169, [
  "Bus station lights",
  "Dressing room lights",
  "Bus station washroom",
  "Bus-wash bay",
  "Boarding call speaker",
  "Waiting room PA",
  "Bus station smoke alarm",
  "Bus bay alarm",
]);

export const STARLIGHT_MOTOR_COURT_JOBS = jobsFrom(177, [
  "Cabin porch lights",
  "Motor court lamps",
  "Cabin showers",
  "Cabin sinks",
  "Office intercom",
  "Courtyard speaker",
  "Cabin smoke alarms",
  "Motor court alarm bell",
]);

export const STARLIGHT_DRIVE_IN_JOBS = jobsFrom(185, [
  "Drive-in lamps",
  "Concession lights",
  "Concession sink",
  "Drive-in washroom",
  "Car speakers",
  "Concession intercom",
  "Drive-in alarm",
  "Concession heat detector",
]);

export const FIRE_STATION_NO_1_JOBS = jobsFrom(193, [
  "Firehouse lights",
  "Watch room lights",
  "Firehouse showers",
  "Firehouse sink",
  "Firehouse dispatch radio",
  "Firehouse PA horn",
  "Fire station alarm bell",
  "Engine bay alarm",
]);

export const SAGEBRUSH_FLATS_BUILDINGS = [
  {
    id: "freight-house",
    name: "Freight House",
    shortName: "Freight House",
    number: 21,
    firstLevel: 161,
    jobs: FREIGHT_HOUSE_JOBS,
    finish: "FREIGHT sign lit over the loading doors",
  },
  {
    id: "trailways-bus-station",
    name: "Trailways Bus Station",
    shortName: "Bus Station",
    number: 22,
    firstLevel: 169,
    jobs: TRAILWAYS_BUS_STATION_JOBS,
    finish: "turquoise neon BUS sign, platform lights",
  },
  {
    id: "starlight-motor-court",
    name: "Starlight Motor Court",
    shortName: "Motor Court",
    number: 23,
    firstLevel: 177,
    jobs: STARLIGHT_MOTOR_COURT_JOBS,
    finish: "neon STARLIGHT MOTOR COURT sign with a vacancy arrow",
  },
  {
    id: "starlight-drive-in",
    name: "Starlight Drive-In",
    shortName: "Drive-In",
    number: 24,
    firstLevel: 185,
    jobs: STARLIGHT_DRIVE_IN_JOBS,
    finish: "drive-in marquee lit, screen glowing",
  },
  {
    id: "fire-station-no-1",
    name: "Fire Station No. 1",
    shortName: "Fire Station",
    number: 25,
    firstLevel: 193,
    jobs: FIRE_STATION_NO_1_JOBS,
    finish: "red FIRE STATION sign lit, brass bell over the bay doors",
  },
] as const;

export const SAGEBRUSH_FLATS_LEVELS = SAGEBRUSH_FLATS_BUILDINGS.length * JOBS_PER_BUILDING;

/** All forty Sagebrush Flats jobs in level order, each tagged with its building. */
export const SAGEBRUSH_FLATS_JOBS: readonly (TownJob & { buildingId: string })[] =
  SAGEBRUSH_FLATS_BUILDINGS.flatMap((building) =>
    building.jobs.map((job) => ({ ...job, buildingId: building.id })),
  );

/** Sagebrush Flats levels solved (0–40) after `completedCampaignLevels` campaign levels overall. */
export function sagebrushFlatsLevels(completedCampaignLevels: number): number {
  return Math.max(
    0,
    Math.min(SAGEBRUSH_FLATS_LEVELS, completedCampaignLevels - (SAGEBRUSH_FLATS.firstLevel - 1)),
  );
}
