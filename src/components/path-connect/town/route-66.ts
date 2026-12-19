/**
 * The Route 66 road map: the eight town stops in order, from the Midwest farmland at the bottom
 * of the board to the Pacific coast at the top, and how far the crew has restored the route.
 */

export const ROUTE_66_TOWN_COUNT = 8;
export const ROUTE_66_LEVELS_PER_TOWN = 40;
export const ROUTE_66_LEVELS = ROUTE_66_TOWN_COUNT * ROUTE_66_LEVELS_PER_TOWN;
export const ROUTE_66_BUILDINGS_PER_TOWN = 5;
export const ROUTE_66_LEVELS_PER_BUILDING = ROUTE_66_LEVELS_PER_TOWN / ROUTE_66_BUILDINGS_PER_TOWN;

export type Route66Landmark =
  "maple" | "mill" | "sailboat" | "paddlewheel" | "saguaro" | "mission" | "ferris" | "deco";

export interface Route66Stop {
  /** 1–8, the order along the road. */
  town: number;
  id: string;
  name: string;
  region: string;
  landmark: Route66Landmark;
  /** The stop's marker on the old road, in the 390 × 780 board. */
  x: number;
  y: number;
  /** The side of the road its name plate hangs on. */
  side: -1 | 1;
  /** Town accent for the plate trim and the medallion. */
  accent: string;
  accentDark: string;
}

export const ROUTE_66_STOPS: readonly Route66Stop[] = [
  {
    town: 1,
    id: "maple-falls",
    name: "Maple Falls",
    region: "Midwest farm country",
    landmark: "maple",
    x: 132,
    y: 712,
    side: -1,
    accent: "#c0563b",
    accentDark: "#9e4630",
  },
  {
    town: 2,
    id: "cedar-hollow",
    name: "Cedar Hollow",
    region: "Ozark hills",
    landmark: "mill",
    x: 236,
    y: 638,
    side: 1,
    accent: "#9a5b34",
    accentDark: "#7a4426",
  },
  {
    town: 3,
    id: "bluebird-lake",
    name: "Bluebird Lake",
    region: "Oklahoma lake country",
    landmark: "sailboat",
    x: 128,
    y: 564,
    side: -1,
    accent: "#5f9cc4",
    accentDark: "#43799f",
  },
  {
    town: 4,
    id: "riverton",
    name: "Riverton",
    region: "Plains river town",
    landmark: "paddlewheel",
    x: 238,
    y: 488,
    side: 1,
    accent: "#2f4a6b",
    accentDark: "#203550",
  },
  {
    town: 5,
    id: "sagebrush-flats",
    name: "Sagebrush Flats",
    region: "Southwest desert",
    landmark: "saguaro",
    x: 130,
    y: 412,
    side: -1,
    accent: "#b5613f",
    accentDark: "#8e452c",
  },
  {
    town: 6,
    id: "harmony",
    name: "Harmony",
    region: "Southern California",
    landmark: "mission",
    x: 236,
    y: 336,
    side: 1,
    accent: "#e8923a",
    accentDark: "#c27426",
  },
  {
    town: 7,
    id: "starlight-beach",
    name: "Starlight Beach",
    region: "California coast",
    landmark: "ferris",
    x: 132,
    y: 262,
    side: -1,
    accent: "#ef8a74",
    accentDark: "#cf6a55",
  },
  {
    town: 8,
    id: "pacific-city",
    name: "Pacific City",
    region: "Pacific coast",
    landmark: "deco",
    x: 230,
    y: 196,
    side: 1,
    accent: "#2f6b65",
    accentDark: "#224f4b",
  },
];

export type Route66StopState = "locked" | "current" | "finished";

export interface Route66StopProgress {
  stop: Route66Stop;
  state: Route66StopState;
  /** Levels solved in this town, 0–40. */
  levels: number;
  /** Buildings restored in this town, 0–5. */
  buildings: number;
}

/** Clamp a campaign count to whole levels on the route, 0–320. */
export function route66Levels(completedLevels: number): number {
  if (!Number.isFinite(completedLevels)) return 0;
  return Math.max(0, Math.min(ROUTE_66_LEVELS, Math.floor(completedLevels)));
}

/** The town being worked on at `completedLevels`, or `null` once the whole route is restored. */
export function route66CurrentTown(completedLevels: number): number | null {
  const levels = route66Levels(completedLevels);
  return levels >= ROUTE_66_LEVELS ? null : Math.floor(levels / ROUTE_66_LEVELS_PER_TOWN) + 1;
}

/** Every stop's state at `completedLevels`: finished towns, the one in progress, then locked. */
export function route66Progress(completedLevels: number): Route66StopProgress[] {
  const levels = route66Levels(completedLevels);
  return ROUTE_66_STOPS.map((stop) => {
    const done = Math.max(
      0,
      Math.min(ROUTE_66_LEVELS_PER_TOWN, levels - (stop.town - 1) * ROUTE_66_LEVELS_PER_TOWN),
    );
    const state: Route66StopState =
      done >= ROUTE_66_LEVELS_PER_TOWN
        ? "finished"
        : levels >= (stop.town - 1) * ROUTE_66_LEVELS_PER_TOWN
          ? "current"
          : "locked";
    return { stop, state, levels: done, buildings: Math.floor(done / ROUTE_66_LEVELS_PER_BUILDING) };
  });
}
