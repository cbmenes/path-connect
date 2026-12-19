import { JOBS_PER_BUILDING, type Trade, type TownJob } from "./maple-falls.ts";

/**
 * Town 6 data: Harmony, a Southern California desert-edge county seat among palm trees and
 * citrus groves, with a mission-style depot tower by the tracks, and its five civic buildings,
 * levels 201–240.
 */

export const CITRUS = "#e8923a";
export const CITRUS_DARK = "#c27426";
export const CITRUS_LIGHT = "#f4b874";
export const LEMON = "#f2d35a";
export const LEMON_DARK = "#d2b13c";
export const PALM = "#5f8a5a";
export const PALM_DARK = "#476e45";
export const PALM_LIGHT = "#8db383";
export const PALM_TRUNK = "#a5835e";
export const PALM_TRUNK_DARK = "#86664a";
export const MISSION_STUCCO = "#f3e6cf";
export const MISSION_STUCCO_SHADE = "#e1cfb1";
export const MISSION_STUCCO_DEEP = "#c9b18c";
export const TILE_RED = "#b5563a";
export const TILE_RED_DARK = "#8f402a";
export const TILE_RED_LIGHT = "#d27b5c";
export const HARMONY_SKY = "#8fb8d6";
export const HARMONY_SKY_LIGHT = "#cfe2ee";
export const FOOTHILL_TAN = "#c9a67c";
export const FOOTHILL_TAN_DARK = "#a8845c";
export const FOOTHILL_TAN_LIGHT = "#e2c7a2";
export const GROVE_SOIL = "#c7a57e";
export const GROVE_SOIL_DARK = "#a8875f";
export const CIVIC_LAWN = "#9ab878";
export const CIVIC_LAWN_DARK = "#7c9c5e";
export const POLICE_BLUE = "#2f5f9e";
export const POLICE_BLUE_DARK = "#1f4274";
export const POLICE_BLUE_LIGHT = "#7fb0ec";

export const HARMONY = {
  id: "harmony",
  name: "Harmony",
  town: 6,
  region: "Southern California desert and citrus country",
  firstLevel: 201,
  lastLevel: 240,
  boards: { first: "7×8", last: "7×9" },
  customer: "Mayor Harold Finch",
  customerRole:
    "Harmony's mayor, in a three-piece suit and bow tie, who gives every visitor a big handshake",
  rank: "Chief Engineer",
  newspaper: "The Harmony Herald",
  arrivalQuote: "Harmony, the county seat. Even the palms along Main Street look droopy.",
  headline: "Harmony Stands Tall Under the Palms Once More!",
  tagline:
    "A desert-edge county seat among palm trees and citrus groves, with a mission-style depot tower by the tracks.",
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

export const HARMONY_POLICE_STATION_JOBS = jobsFrom(201, [
  "Police station lights",
  "Police hallway lights",
  "Police station washroom",
  "Holding-room sink",
  "Police dispatch radio",
  "Station intercom",
  "Police station smoke alarm",
  "Station alarm bell",
]);

export const HARMONY_HOSPITAL_JOBS = jobsFrom(209, [
  "Lantern room lights",
  "Ward lights",
  "Ward sinks",
  "Nurses' station sink",
  "Ward call intercom",
  "Hospital PA",
  "Hospital smoke alarm",
  "Hospital alarm bell",
]);

export const KHMY_RADIO_STATION_JOBS = jobsFrom(217, [
  "Studio lights",
  "Darkroom lights",
  "Studio washroom",
  "Staff sink",
  "Studio microphones",
  "On-air speakers",
  "Radio station smoke alarm",
  "Transmitter room alarm",
]);

export const HARMONY_TOWN_HALL_JOBS = jobsFrom(225, [
  "Print room lights",
  "Council room lights",
  "Town hall washroom",
  "Custodian's sink",
  "Council chamber speakers",
  "Town hall PA",
  "Town hall smoke alarm",
  "Town hall alarm bell",
]);

export const COUNTY_FAIRGROUNDS_JOBS = jobsFrom(233, [
  "Fair gate lights",
  "Ticket booth lights",
  "Fairground washroom",
  "Fairground taps",
  "Gate PA horn",
  "Ticket booth intercom",
  "Fairgrounds alarm",
  "Gate alarm bell",
]);

export const HARMONY_BUILDINGS = [
  {
    id: "harmony-police-station",
    name: "Harmony Police Station",
    shortName: "Police",
    number: 26,
    firstLevel: 201,
    jobs: HARMONY_POLICE_STATION_JOBS,
    finish: "blue POLICE lamp glowing by the door",
  },
  {
    id: "harmony-hospital",
    name: "Harmony Hospital",
    shortName: "Hospital",
    number: 27,
    firstLevel: 209,
    jobs: HARMONY_HOSPITAL_JOBS,
    finish: "red cross lit over the entrance, warm ward windows",
  },
  {
    id: "khmy-radio-station",
    name: "KHMY Radio Station",
    shortName: "KHMY Radio",
    number: 28,
    firstLevel: 217,
    jobs: KHMY_RADIO_STATION_JOBS,
    finish: "KHMY neon sign and rooftop antenna light glowing",
  },
  {
    id: "harmony-town-hall",
    name: "Harmony Town Hall",
    shortName: "Town Hall",
    number: 29,
    firstLevel: 225,
    jobs: HARMONY_TOWN_HALL_JOBS,
    finish: "clock tower lit, TOWN HALL lettering glowing, bunting",
  },
  {
    id: "county-fairgrounds",
    name: "County Fairgrounds",
    shortName: "Fairgrounds",
    number: 30,
    firstLevel: 233,
    jobs: COUNTY_FAIRGROUNDS_JOBS,
    finish: "FAIR neon arch lit over the gate",
  },
] as const;

export const HARMONY_LEVELS = HARMONY_BUILDINGS.length * JOBS_PER_BUILDING;

/** All forty Harmony jobs in level order, each tagged with its building. */
export const HARMONY_JOBS: readonly (TownJob & { buildingId: string })[] =
  HARMONY_BUILDINGS.flatMap((building) =>
    building.jobs.map((job) => ({ ...job, buildingId: building.id })),
  );

/** Harmony levels solved (0–40) after `completedCampaignLevels` campaign levels overall. */
export function harmonyLevels(completedCampaignLevels: number): number {
  return Math.max(0, Math.min(HARMONY_LEVELS, completedCampaignLevels - (HARMONY.firstLevel - 1)));
}

/** Board size for Harmony level `level`: 7×8 through level 236, 7×9 from level 237 on. */
export function harmonyBoard(level: number): "7×8" | "7×9" {
  return level >= 237 ? "7×9" : "7×8";
}
