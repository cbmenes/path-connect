/** Town 1 data: the five Maple Falls buildings and the eight Henderson Cottage jobs. */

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

export const MAPLE_FALLS_BUILDINGS = [
  { id: "henderson-cottage", name: "Henderson Cottage", firstLevel: 1 },
  { id: "miller-house", name: "Miller House", firstLevel: 9 },
  { id: "corner-grocery", name: "Corner Grocery", firstLevel: 17 },
  { id: "oak-street-house", name: "Oak Street House", firstLevel: 25 },
  { id: "main-street-bakery", name: "Main Street Bakery", firstLevel: 33 },
] as const;

export const MAPLE_FALLS_LEVELS = MAPLE_FALLS_BUILDINGS.length * JOBS_PER_BUILDING;

export const HENDERSON_COTTAGE_JOBS: readonly TownJob[] = [
  { job: 1, level: 1, trade: "lighting", phase: "rough-in", label: "Porch light" },
  { job: 2, level: 2, trade: "lighting", phase: "finish", label: "Parlor lamps" },
  { job: 3, level: 3, trade: "plumbing", phase: "rough-in", label: "Powder room sink" },
  { job: 4, level: 4, trade: "plumbing", phase: "finish", label: "Guest bath" },
  { job: 5, level: 5, trade: "pa", phase: "rough-in", label: "Doorbell chime" },
  { job: 6, level: 6, trade: "pa", phase: "finish", label: "Kitchen radio" },
  { job: 7, level: 7, trade: "fire", phase: "rough-in", label: "Smoke alarm" },
  { job: 8, level: 8, trade: "fire", phase: "finish", label: "Porch alarm bell" },
];

/** Jobs finished on building `index` (0-based) after `completedLevels` town levels. */
export function buildingJobs(index: number, completedLevels: number): number {
  return Math.max(0, Math.min(JOBS_PER_BUILDING, completedLevels - index * JOBS_PER_BUILDING));
}
