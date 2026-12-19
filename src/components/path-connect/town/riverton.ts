import { JOBS_PER_BUILDING, type Trade, type TownJob } from "./maple-falls.ts";
import { mix, weathered } from "./palette.ts";

/**
 * Town 4 data: Riverton, a plains river port on a wide prairie river in western Oklahoma and the
 * Texas Panhandle, and its five buildings, levels 121–160.
 */

export const RIVER = "#6f7f6a";
export const RIVER_DARK = "#56664f";
export const RIVER_DEEP = "#46543f";
export const RIVER_LIGHT = "#9aa78f";
export const BRICK_RED = "#a8503f";
export const BRICK_RED_DARK = "#86392c";
export const BRICK_RED_LIGHT = "#c77a63";
export const ROPE = "#c9a46f";
export const ROPE_DARK = "#a3804c";
export const ROPE_LIGHT = "#e2c597";
export const STEAMBOAT = "#fbf6ee";
export const STEAMBOAT_SHADE = "#e7dfd1";
export const NAVY = "#2f4a6b";
export const NAVY_DARK = "#203550";
export const NAVY_LIGHT = "#5d7a9c";
export const PLAINS_SKY = "#cfdde3";
export const PRAIRIE = "#b6b47a";
export const PRAIRIE_DARK = "#979a5f";
export const PRAIRIE_LIGHT = "#d3cc95";
export const COTTONWOOD = "#7f9a58";
export const COTTONWOOD_DARK = "#617c45";
export const COTTONWOOD_LIGHT = "#a9bf7c";
export const SANDBAR = "#e2cfa4";
export const COBBLE = "#b9ab95";
export const COBBLE_DARK = "#978871";

export const RIVERTON = {
  id: "riverton",
  name: "Riverton",
  town: 4,
  region: "Western Oklahoma & Texas Panhandle Plains",
  firstLevel: 121,
  lastLevel: 160,
  /** Puzzle boards grow from 7×7 to 7×8 across the town. */
  boards: { first: "7×7", last: "7×8" },
  customer: "Captain Earl Dobbs",
  customerRole: "Skippers the paddle-wheel excursion boat tied up at the landing",
  rank: "Foreman",
  newspaper: "The Riverton River News",
  arrivalQuote: "Riverton, the river port. The steamboat hasn't whistled here in years.",
  headline: "All Aboard! Riverton's Steamboat Whistles Again!",
  tagline:
    "A plains river port of brick warehouses, wooden wharves, a paddle-wheel excursion landing and a brick depot.",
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

export const RIVERSIDE_CAFE_JOBS = jobsFrom(121, [
  "Café lamps",
  "Café hallway lights",
  "Café kitchen sink",
  "Café washroom",
  "Café radio speakers",
  "Terrace speaker",
  "Café smoke alarm",
  "Café kitchen heat detector",
]);

export const RIVERTON_STEAMBOAT_LANDING_JOBS = jobsFrom(129, [
  "Steamboat landing lights",
  "Landing office lamps",
  "Landing washroom",
  "Boat-wash tap",
  "Landing master's radio",
  "Steamboat landing paging horn",
  "Landing alarm bell",
  "Fuel dock alarm",
]);

export const RIVERTON_FISH_MARKET_JOBS = jobsFrom(137, [
  "Market lights",
  "Sun porch lights",
  "Fish-cleaning sink",
  "Market washroom",
  "Market speaker",
  "Market counter intercom",
  "Market smoke alarm",
  "Cold room alarm",
]);

export const RIVERTON_INN_JOBS = jobsFrom(145, [
  "Inn lobby lights",
  "Porch lamps",
  "Linen closet sink",
  "Guest room bath",
  "Inn front desk intercom",
  "Lobby paging speaker",
  "Inn smoke alarm",
  "Inn alarm bell",
]);

export const RIVERTON_DEPOT_JOBS = jobsFrom(153, [
  "Waiting room lights",
  "Platform lights",
  "Depot washroom",
  "Water fountain",
  "Platform PA horn",
  "Ticket window intercom",
  "Depot smoke alarm",
  "Platform alarm bell",
]);

export const RIVERTON_BUILDINGS = [
  {
    id: "riverside-cafe",
    name: "Riverside Café",
    shortName: "Café",
    number: 16,
    firstLevel: 121,
    jobs: RIVERSIDE_CAFE_JOBS,
    finish: "neon CAFÉ sign, striped umbrella tables lit",
  },
  {
    id: "riverton-steamboat-landing",
    name: "Riverton Steamboat Landing",
    shortName: "Landing",
    number: 17,
    firstLevel: 129,
    jobs: RIVERTON_STEAMBOAT_LANDING_JOBS,
    finish: "paddle-wheeler at the landing strung with lights, landing sign lit",
  },
  {
    id: "riverton-fish-market",
    name: "Riverton Fish Market",
    shortName: "Fish Market",
    number: 18,
    firstLevel: 137,
    jobs: RIVERTON_FISH_MARKET_JOBS,
    finish: "neon FISH sign, striped awning, ice-counter glow",
  },
  {
    id: "riverton-inn",
    name: "Riverton Inn",
    shortName: "Inn",
    number: 19,
    firstLevel: 145,
    jobs: RIVERTON_INN_JOBS,
    finish: "neon RIVERTON INN sign with a vacancy arrow, porch lights",
  },
  {
    id: "riverton-depot",
    name: "Riverton Depot",
    shortName: "Depot",
    number: 20,
    firstLevel: 153,
    jobs: RIVERTON_DEPOT_JOBS,
    finish: "UNION DEPOT sign lit, platform lamps, clock glowing",
  },
] as const;

export const RIVERTON_LEVELS = RIVERTON_BUILDINGS.length * JOBS_PER_BUILDING;

/** All forty Riverton jobs in level order, each tagged with its building. */
export const RIVERTON_JOBS: readonly (TownJob & { buildingId: string })[] =
  RIVERTON_BUILDINGS.flatMap((building) =>
    building.jobs.map((job) => ({ ...job, buildingId: building.id })),
  );

/** Riverton levels solved (0–40) after `completedCampaignLevels` campaign levels overall. */
export function rivertonLevels(completedCampaignLevels: number): number {
  return Math.max(
    0,
    Math.min(RIVERTON_LEVELS, completedCampaignLevels - (RIVERTON.firstLevel - 1)),
  );
}

/** `hex` pulled toward its weathered gray by `wear` (0 fresh, 1 fully run-down). */
export const aged = (hex: string, wear: number) =>
  wear > 0 ? mix(hex, weathered(hex, 0.8), Math.max(0, Math.min(1, wear))) : hex;
