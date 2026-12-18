import { JOBS_PER_BUILDING, type Trade, type TownJob } from "./maple-falls";

/** Town 3 data: Bluebird Lake, an Oklahoma lake-country resort, and its five buildings, 81–120. */

export const LAKE = "#5f9cc4";
export const LAKE_DARK = "#43799f";
export const LAKE_DEEP = "#355f80";
export const LAKE_LIGHT = "#9cc6e0";
export const SKY = "#bcd9ea";
export const BIRCH = "#fbf6ee";
export const BIRCH_SHADE = "#e9e1d3";
export const PINE = "#5f8a5a";
export const PINE_DARK = "#476d45";
export const PINE_LIGHT = "#8fb383";
export const PENNANT = "#d0574a";
export const PENNANT_DARK = "#a8413a";
export const PENNANT_LIGHT = "#ec9a8c";
export const RED_SOIL = "#b5583a";
export const RED_SOIL_DARK = "#8f4129";
export const RED_SOIL_LIGHT = "#d48a66";
export const SAND = "#ecd9b0";
export const SAND_DARK = "#d4bb8a";
export const SAND_LIGHT = "#f6ead0";

export const BLUEBIRD_LAKE = {
  id: "bluebird-lake",
  name: "Bluebird Lake",
  town: 3,
  region: "Oklahoma Lake Country",
  firstLevel: 81,
  lastLevel: 120,
  customer: "Dotty Carmichael",
  customerRole: "Runs the boat rental and snack shack down by the docks",
  rank: "Senior Journeyman",
  arrivalQuote: "Bluebird Lake! Used to be packed every summer. Let's get the boats back out.",
  headline: "Bluebird Lake Beckons Summer Crowds Again!",
  tagline: "An Oklahoma lakeside resort of summer cottages, a dance pavilion and boat docks.",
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

export const LAKESIDE_DANCE_PAVILION_JOBS = jobsFrom(81, [
  "East bleacher lights",
  "Foyer lights",
  "Locker room showers",
  "Team washroom",
  "Gym PA horn",
  "Announcer's booth mic",
  "Gym smoke alarm",
  "Locker hall alarm bell",
]);

export const BLUEBIRD_LAKE_BANDSTAND_JOBS = jobsFrom(89, [
  "Bandstand footlights",
  "Lamppost globe",
  "Drinking fountain",
  "Comfort station sink",
  "Band shell speaker",
  "Bandleader's mic",
  "Comfort station smoke alarm",
  "Green alarm bell",
]);

export const LAKESIDE_SWIMMING_POOL_JOBS = jobsFrom(97, [
  "Bathhouse lights",
  "Pool deck lamps",
  "Shower stalls",
  "Bathhouse washroom",
  "Lifeguard PA horn",
  "Snack bar intercom",
  "Bathhouse smoke alarm",
  "Pool deck alarm bell",
]);

export const BLUEBIRD_LAKE_LIBRARY_JOBS = jobsFrom(105, [
  "Reading room lights",
  "Porch lamps",
  "Staff washroom sink",
  "Basement washroom",
  "Front desk intercom",
  "Story hour speaker",
  "Stacks smoke alarm",
  "Lobby alarm bell",
]);

export const LAKESIDE_BOATHOUSE_JOBS = jobsFrom(113, [
  "Boat bay lights",
  "Dock lanterns",
  "Bait sink",
  "Boat wash spigot",
  "Dockmaster's intercom",
  "Dock PA horn",
  "Boathouse smoke alarm",
  "Dock alarm bell",
]);

export const BLUEBIRD_LAKE_BUILDINGS = [
  {
    id: "lakeside-dance-pavilion",
    name: "Lakeside Dance Pavilion",
    shortName: "Dance Pavilion",
    firstLevel: 81,
    jobs: LAKESIDE_DANCE_PAVILION_JOBS,
  },
  {
    id: "bluebird-lake-bandstand",
    name: "Bluebird Lake Bandstand",
    shortName: "Bandstand",
    firstLevel: 89,
    jobs: BLUEBIRD_LAKE_BANDSTAND_JOBS,
  },
  {
    id: "lakeside-swimming-pool",
    name: "Lakeside Swimming Pool",
    shortName: "Swimming Pool",
    firstLevel: 97,
    jobs: LAKESIDE_SWIMMING_POOL_JOBS,
  },
  {
    id: "bluebird-lake-library",
    name: "Bluebird Lake Library",
    shortName: "Library",
    firstLevel: 105,
    jobs: BLUEBIRD_LAKE_LIBRARY_JOBS,
  },
  {
    id: "lakeside-boathouse",
    name: "Lakeside Boathouse",
    shortName: "Boathouse",
    firstLevel: 113,
    jobs: LAKESIDE_BOATHOUSE_JOBS,
  },
] as const;

export const BLUEBIRD_LAKE_LEVELS = BLUEBIRD_LAKE_BUILDINGS.length * JOBS_PER_BUILDING;

/** All forty Bluebird Lake jobs in level order, each tagged with its building. */
export const BLUEBIRD_LAKE_JOBS: readonly (TownJob & { buildingId: string })[] =
  BLUEBIRD_LAKE_BUILDINGS.flatMap((building) =>
    building.jobs.map((job) => ({ ...job, buildingId: building.id })),
  );

/** Bluebird Lake levels solved (0–40) after `completedCampaignLevels` campaign levels overall. */
export function bluebirdLakeLevels(completedCampaignLevels: number): number {
  return Math.max(
    0,
    Math.min(BLUEBIRD_LAKE_LEVELS, completedCampaignLevels - (BLUEBIRD_LAKE.firstLevel - 1)),
  );
}
