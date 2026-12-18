import { JOBS_PER_BUILDING, type Trade, type TownJob } from "./maple-falls";

/** Town 2 data: Cedar Hollow, an Ozark mill town, and its five buildings, levels 41–80. */

export const CEDAR = "#9a5b34";
export const CEDAR_DARK = "#7a4426";
export const CEDAR_LIGHT = "#c58457";
export const MILLSTONE = "#8d8a82";
export const MILLSTONE_DARK = "#716e67";
export const MILLSTONE_LIGHT = "#b5b1a7";
export const POND = "#6f9a96";
export const POND_DARK = "#557d7a";
export const POND_LIGHT = "#a9c9c3";
export const EVERGREEN = "#4f6f55";
export const EVERGREEN_DARK = "#3e5a45";
export const EVERGREEN_LIGHT = "#7d9a78";
export const TURQUOISE = "#3cc4bc";
export const TURQUOISE_DEEP = "#1f9c95";
export const TURQUOISE_SOFT = "#c8f4ef";

export const CEDAR_HOLLOW = {
  id: "cedar-hollow",
  name: "Cedar Hollow",
  town: 2,
  region: "Ozark Hills, Missouri",
  firstLevel: 41,
  lastLevel: 80,
  customer: "Walt Pruitt",
  tagline: "An Ozark hill mill town built around the old cedar mill and its millpond.",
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

export const CORNER_DRUGSTORE_JOBS = jobsFrom(41, [
  "Loft lights",
  "Cellar lights",
  "Soda fountain sink",
  "Drugstore washroom",
  "Counter intercom",
  "Prescription-window speaker",
  "Drugstore smoke alarm",
  "Stockroom alarm bell",
]);

export const ALS_BARBER_SHOP_JOBS = jobsFrom(49, [
  "Barber chair lights",
  "Barber pole lamp",
  "Shampoo basin",
  "Back-room sink",
  "Shop radio",
  "Waiting bench speaker",
  "Barber shop smoke alarm",
  "Back door alarm bell",
]);

export const MILLBROOK_POST_OFFICE_JOBS = jobsFrom(57, [
  "Lobby lights",
  "Brass door lamps",
  "Sorting room sink",
  "Postmaster's washroom",
  "Counter intercom",
  "Loading dock speaker",
  "Mail room smoke alarm",
  "Lobby alarm bell",
]);

export const STARLIGHT_DINER_JOBS = jobsFrom(65, [
  "Booth lights",
  "Rooftop sign lights",
  "Kitchen sink",
  "Dish station",
  "Order window intercom",
  "Jukebox speaker",
  "Kitchen heat detector",
  "Diner alarm bell",
]);

export const CEDAR_HOLLOW_SCHOOL_JOBS = jobsFrom(73, [
  "Classroom lights",
  "Cupola light",
  "Drinking fountain",
  "Cloakroom washroom",
  "Classroom intercom",
  "Schoolyard bell speaker",
  "Hallway smoke alarm",
  "Fire drill bell",
]);

export const CEDAR_HOLLOW_BUILDINGS = [
  {
    id: "corner-drugstore",
    name: "Corner Drugstore & Soda Fountain",
    shortName: "Corner Drugstore",
    firstLevel: 41,
    jobs: CORNER_DRUGSTORE_JOBS,
  },
  {
    id: "als-barber-shop",
    name: "Al's Barber Shop",
    shortName: "Al's Barber Shop",
    firstLevel: 49,
    jobs: ALS_BARBER_SHOP_JOBS,
  },
  {
    id: "millbrook-post-office",
    name: "Millbrook Post Office",
    shortName: "Post Office",
    firstLevel: 57,
    jobs: MILLBROOK_POST_OFFICE_JOBS,
  },
  {
    id: "starlight-diner",
    name: "Starlight Diner",
    shortName: "Starlight Diner",
    firstLevel: 65,
    jobs: STARLIGHT_DINER_JOBS,
  },
  {
    id: "cedar-hollow-school",
    name: "Cedar Hollow School",
    shortName: "Cedar Hollow School",
    firstLevel: 73,
    jobs: CEDAR_HOLLOW_SCHOOL_JOBS,
  },
] as const;

export const CEDAR_HOLLOW_LEVELS = CEDAR_HOLLOW_BUILDINGS.length * JOBS_PER_BUILDING;

/** All forty Cedar Hollow jobs in level order, each tagged with its building. */
export const CEDAR_HOLLOW_JOBS: readonly (TownJob & { buildingId: string })[] =
  CEDAR_HOLLOW_BUILDINGS.flatMap((building) =>
    building.jobs.map((job) => ({ ...job, buildingId: building.id })),
  );

/** Cedar Hollow levels solved (0–40) after `completedCampaignLevels` campaign levels overall. */
export function cedarHollowLevels(completedCampaignLevels: number): number {
  return Math.max(
    0,
    Math.min(CEDAR_HOLLOW_LEVELS, completedCampaignLevels - (CEDAR_HOLLOW.firstLevel - 1)),
  );
}
