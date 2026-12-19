import { JOBS_PER_BUILDING, type Trade, type TownJob } from "./maple-falls.ts";

/**
 * Town 8 data: Pacific City, the big 1950s Pacific coast city at the end of Route 66, with grand
 * hotels, a picture palace and a civic square by the ocean, levels 281–320, every board 7×9.
 */

export const DECO_GOLD = "#d4af5a";
export const DECO_GOLD_DARK = "#b08c3c";
export const DECO_GOLD_LIGHT = "#ecd497";
export const DEEP_TEAL = "#2f6b65";
export const DEEP_TEAL_DARK = "#224f4b";
export const DEEP_TEAL_LIGHT = "#5d978f";
export const CITY_STONE = "#cfc6b6";
export const CITY_STONE_SHADE = "#b9ae9c";
export const CITY_STONE_DEEP = "#9f9481";
export const CITY_STONE_LIGHT = "#e2dbcd";
export const MIDNIGHT = "#2b3a55";
export const MIDNIGHT_DARK = "#1e2a40";
export const MIDNIGHT_LIGHT = "#4a5b7a";
export const CITY_CREAM = "#f6efe4";
export const CITY_CREAM_SHADE = "#e9dfcd";
/** The California Pacific: a rich clear blue, lighter in the shallows, deep at the horizon. */
export const PACIFIC = "#2388d0";
export const PACIFIC_DEEP = "#1764ab";
export const PACIFIC_SHALLOW = "#4cb3e6";
export const PACIFIC_FOAM = "#e8f6fd";
export const PACIFIC_SKY = "#86c8ef";
export const PACIFIC_SKY_LIGHT = "#dff1fb";
export const MEDIAN_GREEN = "#7ea55c";
export const MEDIAN_GREEN_DARK = "#618a45";
export const MARQUEE_RED = "#c8473b";
export const MARQUEE_RED_DARK = "#a33a30";

export const PACIFIC_CITY = {
  id: "pacific-city",
  name: "Pacific City",
  town: 8,
  region: "Pacific coast, end of the route",
  firstLevel: 281,
  lastLevel: 320,
  boards: { first: "7×9", last: "7×9" },
  customer: "Vivian St. Claire",
  customerRole:
    "Manager of the Grand Hotel, elegant in pearls and gloves, who once hosted the city's grandest parties; gracious and a little theatrical",
  rank: "Master of Route 66",
  newspaper: "The Pacific City Courier",
  arrivalQuote:
    "Pacific City, the end of the line, right on the ocean. Let's bring the whole city back to life.",
  headline: "Pacific City Restored, and the Whole Route Shines!",
  tagline:
    "The big Pacific coast city at the end of the road, with grand hotels, a picture palace and a square by the ocean.",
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

export const GRAND_HOTEL_JOBS = jobsFrom(281, [
  "Hotel corridor lights",
  "Hotel staircase lights",
  "Hotel baths",
  "Linen room sink",
  "Hotel desk intercom",
  "Hotel lobby paging speaker",
  "Hotel smoke alarm",
  "Hotel alarm bell",
]);

export const BIJOU_PICTURE_PALACE_JOBS = jobsFrom(289, [
  "Marquee lights",
  "Palace lobby lights",
  "Palace washroom",
  "Lobby fountain",
  "Theater speakers",
  "Box office intercom",
  "Palace smoke alarm",
  "Palace alarm bell",
]);

export const COUNTY_MUSEUM_JOBS = jobsFrom(297, [
  "Gallery lights",
  "Exhibit hall lights",
  "Museum washroom",
  "Courtyard fountain",
  "Museum tour speakers",
  "Guide intercom",
  "Museum smoke alarm",
  "Museum alarm bell",
]);

export const CIVIC_AUDITORIUM_JOBS = jobsFrom(305, [
  "Clover room lights",
  "Meadow loft lights",
  "Auditorium washroom",
  "Backstage sink",
  "Auditorium stage microphones",
  "Auditorium speakers",
  "Auditorium smoke alarm",
  "Auditorium alarm bell",
]);

export const PACIFIC_CITY_TOWN_SQUARE_JOBS = jobsFrom(313, [
  "Orchard lights",
  "Harvest lights",
  "Square fountain",
  "Square drinking fountain",
  "Square PA horns",
  "Square bandstand speakers",
  "Square alarm box",
  "Town bell",
]);

export const PACIFIC_CITY_BUILDINGS = [
  {
    id: "grand-hotel",
    name: "Grand Hotel",
    shortName: "Grand Hotel",
    number: 36,
    firstLevel: 281,
    jobs: GRAND_HOTEL_JOBS,
    finish: "GRAND HOTEL neon sign, lit canopy",
  },
  {
    id: "bijou-picture-palace",
    name: "Bijou Picture Palace",
    shortName: "Bijou",
    number: 37,
    firstLevel: 289,
    jobs: BIJOU_PICTURE_PALACE_JOBS,
    finish: "BIJOU marquee blazing with bulbs",
  },
  {
    id: "county-museum",
    name: "County Museum",
    shortName: "Museum",
    number: 38,
    firstLevel: 297,
    jobs: COUNTY_MUSEUM_JOBS,
    finish: "MUSEUM lettering lit, columns washed in warm light",
  },
  {
    id: "civic-auditorium",
    name: "Civic Auditorium",
    shortName: "Auditorium",
    number: 39,
    firstLevel: 305,
    jobs: CIVIC_AUDITORIUM_JOBS,
    finish: "AUDITORIUM marquee lit, grand entrance glowing",
  },
  {
    id: "pacific-city-town-square",
    name: "Pacific City Town Square",
    shortName: "Town Square",
    number: 40,
    firstLevel: 313,
    jobs: PACIFIC_CITY_TOWN_SQUARE_JOBS,
    finish: "town square clock and fountain lit, bunting and flags",
  },
] as const;

export const PACIFIC_CITY_LEVELS = PACIFIC_CITY_BUILDINGS.length * JOBS_PER_BUILDING;

/** All forty Pacific City jobs in level order, each tagged with its building. */
export const PACIFIC_CITY_JOBS: readonly (TownJob & { buildingId: string })[] =
  PACIFIC_CITY_BUILDINGS.flatMap((building) =>
    building.jobs.map((job) => ({ ...job, buildingId: building.id })),
  );

/** Pacific City levels solved (0–40) after `completedCampaignLevels` campaign levels overall. */
export function pacificCityLevels(completedCampaignLevels: number): number {
  return Math.max(
    0,
    Math.min(PACIFIC_CITY_LEVELS, completedCampaignLevels - (PACIFIC_CITY.firstLevel - 1)),
  );
}

/** Board size for Pacific City level `level`: every board is 7×9. */
export function pacificCityBoard(_level: number): "7×9" {
  return "7×9";
}
