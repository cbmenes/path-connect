/** Town 1 data: the five Maple Falls buildings and their forty jobs, levels 1–40. */

export type Trade = "lighting" | "plumbing" | "pa" | "fire";

export interface TownJob {
  /** Overlay number, 1–8; the matching `<g id="overlay-N">` in the building art. */
  job: number;
  /** Campaign level that completes the job. */
  level: number;
  trade: Trade;
  phase: "rough-in" | "finish";
  label: string;
}

export const JOBS_PER_BUILDING = 8;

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

/** Every building runs the same trade order; only the job labels and levels differ. */
function jobsFrom(firstLevel: number, labels: readonly string[]): readonly TownJob[] {
  return TRADE_ORDER.map(([trade, phase], i) => ({
    job: i + 1,
    level: firstLevel + i,
    trade,
    phase,
    label: labels[i]!,
  }));
}

export const HENDERSON_COTTAGE_JOBS = jobsFrom(1, [
  "Porch light",
  "Parlor lamps",
  "Powder room sink",
  "Guest bath",
  "Doorbell chime",
  "Kitchen radio",
  "Smoke alarm",
  "Porch alarm bell",
]);

export const MILLER_HOUSE_JOBS = jobsFrom(9, [
  "Guest house lights",
  "Garden shed light",
  "Kitchen sink",
  "Hall bath",
  "House intercom",
  "Stair hall speaker",
  "Upstairs smoke detector",
  "Kitchen heat detector",
]);

export const CORNER_GROCERY_JOBS = jobsFrom(17, [
  "Attic stockroom lights",
  "Basement lights",
  "Produce misters",
  "Back-room sink",
  "Loading dock speaker",
  "Stockroom intercom",
  "Grocery smoke alarm",
  "Checkout alarm bell",
]);

export const OAK_STREET_HOUSE_JOBS = jobsFrom(25, [
  "Sunroom lights",
  "Garage lights",
  "Butler's pantry sink",
  "Mudroom sink",
  "Upstairs speaker",
  "Study intercom",
  "Upstairs smoke alarm",
  "Garage alarm bell",
]);

export const MAIN_STREET_BAKERY_JOBS = jobsFrom(33, [
  "Back porch lights",
  "Workshop lights",
  "Upstairs bath",
  "Breakfast kitchen sink",
  "Shop intercom",
  "Delivery door speaker",
  "Bakery smoke alarm",
  "Oven heat detector",
]);

export const MAPLE_FALLS_BUILDINGS = [
  {
    id: "henderson-cottage",
    name: "Henderson Cottage",
    firstLevel: 1,
    jobs: HENDERSON_COTTAGE_JOBS,
  },
  { id: "miller-house", name: "Miller House", firstLevel: 9, jobs: MILLER_HOUSE_JOBS },
  { id: "corner-grocery", name: "Corner Grocery", firstLevel: 17, jobs: CORNER_GROCERY_JOBS },
  {
    id: "oak-street-house",
    name: "Oak Street House",
    firstLevel: 25,
    jobs: OAK_STREET_HOUSE_JOBS,
  },
  {
    id: "main-street-bakery",
    name: "Main Street Bakery",
    firstLevel: 33,
    jobs: MAIN_STREET_BAKERY_JOBS,
  },
] as const;

export const MAPLE_FALLS_LEVELS = MAPLE_FALLS_BUILDINGS.length * JOBS_PER_BUILDING;

/** All forty Maple Falls jobs in level order, each tagged with its building. */
export const MAPLE_FALLS_JOBS: readonly (TownJob & { buildingId: string })[] =
  MAPLE_FALLS_BUILDINGS.flatMap((building) =>
    building.jobs.map((job) => ({ ...job, buildingId: building.id })),
  );

/** Jobs finished on building `index` (0-based) after `completedLevels` town levels. */
export function buildingJobs(index: number, completedLevels: number): number {
  return Math.max(0, Math.min(JOBS_PER_BUILDING, completedLevels - index * JOBS_PER_BUILDING));
}
