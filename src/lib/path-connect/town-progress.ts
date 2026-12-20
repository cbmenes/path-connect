/**
 * The Route 66 town meta-game, derived entirely from campaign progress.
 *
 * 8 towns × 5 buildings × 8 jobs = 320 levels. A level's town is `ceil(level / 40)`, its building
 * `ceil(level / 8)` and its job (the building overlay it switches on) `((level - 1) % 8) + 1`.
 * Nothing here stores progress: `path-connect-progress` stays the only record of how far the
 * player has gone. The small `path-connect-town` key keeps UI flags only, so a celebration or an
 * arrival plays once.
 */
import {
  CORNER_GROCERY_JOBS,
  HENDERSON_COTTAGE_JOBS,
  JOBS_PER_BUILDING,
  MAIN_STREET_BAKERY_JOBS,
  MILLER_HOUSE_JOBS,
  OAK_STREET_HOUSE_JOBS,
  type Trade,
  type TownJob,
} from "../../components/path-connect/town/maple-falls.ts";
import { CEDAR_HOLLOW, CEDAR_HOLLOW_BUILDINGS } from "../../components/path-connect/town/cedar-hollow.ts";
import { BLUEBIRD_LAKE, BLUEBIRD_LAKE_BUILDINGS } from "../../components/path-connect/town/bluebird-lake.ts";
import { RIVERTON, RIVERTON_BUILDINGS } from "../../components/path-connect/town/riverton.ts";
import { SAGEBRUSH_FLATS, SAGEBRUSH_FLATS_BUILDINGS } from "../../components/path-connect/town/sagebrush-flats.ts";
import { HARMONY, HARMONY_BUILDINGS } from "../../components/path-connect/town/harmony.ts";
import { STARLIGHT_BEACH, STARLIGHT_BEACH_BUILDINGS } from "../../components/path-connect/town/starlight-beach.ts";
import { PACIFIC_CITY, PACIFIC_CITY_BUILDINGS } from "../../components/path-connect/town/pacific-city.ts";
import { CREW_RANKS, type CrewRankName } from "../../components/path-connect/town/crew-ranks.ts";
import {
  ALMOST_DONE_CHEERS,
  BUILDING_CHEERS,
  CREW_NAME,
  CREW_ORDER,
  CUSTOMER_THANKS,
  FINAL_ASKS,
  FIRST_ASKS,
  FIRST_JOB_CHEERS,
  JOB_CHEERS,
  LOCKED_LINES,
  WORK_ASKS,
  buildingLead,
  fill,
  pick,
} from "./crew-lines.ts";

export type { Trade };

export const TOWN_COUNT = 8;
export const BUILDINGS_PER_TOWN = 5;
export { JOBS_PER_BUILDING };
export const LEVELS_PER_TOWN = BUILDINGS_PER_TOWN * JOBS_PER_BUILDING;
export const ROUTE_LEVELS = TOWN_COUNT * LEVELS_PER_TOWN;
export const BUILDING_COUNT = TOWN_COUNT * BUILDINGS_PER_TOWN;

export interface StoryJob {
  level: number;
  /** 1–8, the building overlay this job switches on. */
  job: number;
  trade: Trade;
  phase: TownJob["phase"];
  /** The story name shown everywhere a level is named, e.g. "Porch light". */
  name: string;
  /** 1–40 along the whole route. */
  building: number;
  town: number;
}

export interface StoryBuilding {
  /** 1–40 along the whole route. */
  number: number;
  id: string;
  name: string;
  shortName: string;
  town: number;
  /** 0–4 within its town, which is also its slot on the town map. */
  slot: number;
  firstLevel: number;
  jobs: readonly StoryJob[];
}

export interface StoryTown {
  town: number;
  id: string;
  name: string;
  region: string;
  customer: string;
  /** What the local customer says when the crew rolls in. */
  arrivalQuote: string;
  /** The rank the crew earns when this town is restored. */
  rank: CrewRankName;
  buildings: readonly StoryBuilding[];
}

interface RawBuilding {
  id: string;
  name: string;
  shortName?: string;
  firstLevel: number;
  jobs: readonly TownJob[];
}

const MAPLE_FALLS_RAW: readonly RawBuilding[] = [
  { id: "henderson-cottage", name: "Henderson Cottage", firstLevel: 1, jobs: HENDERSON_COTTAGE_JOBS },
  { id: "miller-house", name: "Miller House", firstLevel: 9, jobs: MILLER_HOUSE_JOBS },
  { id: "corner-grocery", name: "Corner Grocery", firstLevel: 17, jobs: CORNER_GROCERY_JOBS },
  { id: "oak-street-house", name: "Oak Street House", firstLevel: 25, jobs: OAK_STREET_HOUSE_JOBS },
  { id: "main-street-bakery", name: "Main Street Bakery", firstLevel: 33, jobs: MAIN_STREET_BAKERY_JOBS },
];

const TOWN_SOURCES: readonly {
  id: string;
  name: string;
  region: string;
  customer: string;
  arrivalQuote: string;
  buildings: readonly RawBuilding[];
}[] = [
  {
    id: "maple-falls",
    name: "Maple Falls",
    region: "Midwest farm country",
    customer: "Mrs. Eleanor Henderson",
    arrivalQuote: "Welcome to Maple Falls, dears. The whole street's gone dark. Could you start with my porch light?",
    buildings: MAPLE_FALLS_RAW,
  },
  {
    id: CEDAR_HOLLOW.id,
    name: CEDAR_HOLLOW.name,
    region: CEDAR_HOLLOW.region,
    customer: CEDAR_HOLLOW.customer,
    arrivalQuote: "Cedar Hollow, up in the Ozark hills. The old mill town could sure use a hand.",
    buildings: CEDAR_HOLLOW_BUILDINGS,
  },
  ...[BLUEBIRD_LAKE, RIVERTON, SAGEBRUSH_FLATS, HARMONY, STARLIGHT_BEACH, PACIFIC_CITY].map((town, i) => ({
    id: town.id,
    name: town.name,
    region: town.region,
    customer: town.customer,
    arrivalQuote: town.arrivalQuote,
    buildings: [
      BLUEBIRD_LAKE_BUILDINGS,
      RIVERTON_BUILDINGS,
      SAGEBRUSH_FLATS_BUILDINGS,
      HARMONY_BUILDINGS,
      STARLIGHT_BEACH_BUILDINGS,
      PACIFIC_CITY_BUILDINGS,
    ][i]! as readonly RawBuilding[],
  })),
];

export const STORY_TOWNS: readonly StoryTown[] = TOWN_SOURCES.map((source, t) => {
  const town = t + 1;
  return {
    town,
    id: source.id,
    name: source.name,
    region: source.region,
    customer: source.customer,
    arrivalQuote: source.arrivalQuote,
    rank: CREW_RANKS[town]!,
    buildings: source.buildings.map((raw, slot) => {
      const number = t * BUILDINGS_PER_TOWN + slot + 1;
      return {
        number,
        id: raw.id,
        name: raw.name,
        shortName: raw.shortName ?? raw.name,
        town,
        slot,
        firstLevel: raw.firstLevel,
        jobs: raw.jobs.map((job) => ({
          level: job.level,
          job: job.job,
          trade: job.trade,
          phase: job.phase,
          name: job.label,
          building: number,
          town,
        })),
      };
    }),
  };
});

export const STORY_BUILDINGS: readonly StoryBuilding[] = STORY_TOWNS.flatMap((town) => town.buildings);
export const STORY_JOBS: readonly StoryJob[] = STORY_BUILDINGS.flatMap((building) => building.jobs);

const clampLevel = (level: number) => Math.max(1, Math.min(ROUTE_LEVELS, Math.floor(level) || 1));

export function townOfLevel(level: number): number {
  return Math.ceil(clampLevel(level) / LEVELS_PER_TOWN);
}

export function buildingOfLevel(level: number): number {
  return Math.ceil(clampLevel(level) / JOBS_PER_BUILDING);
}

export function jobOfLevel(level: number): number {
  return ((clampLevel(level) - 1) % JOBS_PER_BUILDING) + 1;
}

export function storyJob(level: number): StoryJob {
  return STORY_JOBS[clampLevel(level) - 1]!;
}

/** The story name of a campaign level, e.g. level 1 is "Porch light". */
export function jobName(level: number): string {
  return storyJob(level).name;
}

export function storyBuilding(number: number): StoryBuilding {
  return STORY_BUILDINGS[Math.max(1, Math.min(BUILDING_COUNT, Math.floor(number) || 1)) - 1]!;
}

export function storyTown(town: number): StoryTown {
  return STORY_TOWNS[Math.max(1, Math.min(TOWN_COUNT, Math.floor(town) || 1)) - 1]!;
}

/**
 * Levels solved, 0–320, from the saved campaign progress. `unlocked` is the furthest level opened,
 * so everything before it is solved. Beating the final level cannot open a 321st, so the finale's
 * own flag is what records that level 320 is solved too.
 */
export function completedLevels(unlocked: number, routeComplete = false): number {
  const opened = Number.isFinite(unlocked) ? Math.floor(unlocked) : 1;
  const done = Math.min(ROUTE_LEVELS, Math.max(0, opened - 1));
  return routeComplete && opened >= ROUTE_LEVELS ? ROUTE_LEVELS : done;
}

/** Jobs finished on building `number` (1–40), 0–8: the overlay state its art shows. */
export function buildingJobsDone(number: number, completed: number): number {
  return Math.max(0, Math.min(JOBS_PER_BUILDING, completed - (number - 1) * JOBS_PER_BUILDING));
}

/** Levels solved inside `town`, 0–40: what that town's map takes as `completedLevels`. */
export function townLevelsDone(town: number, completed: number): number {
  return Math.max(0, Math.min(LEVELS_PER_TOWN, completed - (town - 1) * LEVELS_PER_TOWN));
}

export type TownState = "locked" | "current" | "finished";

export function townState(town: number, completed: number): TownState {
  if (townLevelsDone(town, completed) >= LEVELS_PER_TOWN) return "finished";
  return completed >= (town - 1) * LEVELS_PER_TOWN ? "current" : "locked";
}

/** The town being worked on, or Pacific City once the whole route is restored. */
export function currentTown(completed: number): number {
  return Math.min(TOWN_COUNT, Math.floor(Math.max(0, completed) / LEVELS_PER_TOWN) + 1);
}

/** The next unsolved level, or `null` once all 320 are done. */
export function nextJobLevel(completed: number): number | null {
  return completed >= ROUTE_LEVELS ? null : Math.max(0, completed) + 1;
}

export type BuildingState = "locked" | "active" | "done";

export function buildingState(number: number, completed: number): BuildingState {
  if (buildingJobsDone(number, completed) >= JOBS_PER_BUILDING) return "done";
  return completed >= (number - 1) * JOBS_PER_BUILDING ? "active" : "locked";
}

export type JobState = "locked" | "active" | "done";

export function jobState(level: number, completed: number): JobState {
  if (level <= completed) return "done";
  return level === completed + 1 ? "active" : "locked";
}

/** The building the crew works on in `town`: the active one, the last one once the town is done, else the first. */
export function focusBuilding(town: number, completed: number): StoryBuilding {
  const buildings = storyTown(town).buildings;
  const active = buildings.find((b) => buildingState(b.number, completed) === "active");
  if (active) return active;
  return townState(town, completed) === "finished" ? buildings[buildings.length - 1]! : buildings[0]!;
}

/* ------------------------------------------------------------------------------------------ *
 * UI flags: `path-connect-town`
 * ------------------------------------------------------------------------------------------ */

export const TOWN_FLAGS_KEY = "path-connect-town";

export interface TownFlags {
  introSeen: boolean;
  /** Towns (1–8) whose arrival moment has played. */
  arrivalsSeen: number[];
  /** Buildings (1–40) whose restored celebration has played. */
  buildingCelebrationsSeen: number[];
  /** Towns (1–8) whose ceremony has played. */
  townCeremoniesSeen: number[];
  routeCompleteSeen: boolean;
}

export const EMPTY_TOWN_FLAGS: TownFlags = {
  introSeen: false,
  arrivalsSeen: [],
  buildingCelebrationsSeen: [],
  townCeremoniesSeen: [],
  routeCompleteSeen: false,
};

type Store = Pick<Storage, "getItem" | "setItem">;

function store(): Store | null {
  return typeof localStorage === "undefined" ? null : localStorage;
}

function numbers(value: unknown, max: number): number[] {
  if (!Array.isArray(value)) return [];
  const kept = value.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= max);
  return [...new Set(kept)].sort((a, b) => a - b);
}

export function parseTownFlags(raw: string | null): TownFlags | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<Record<keyof TownFlags, unknown>> | null;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      introSeen: parsed.introSeen === true,
      arrivalsSeen: numbers(parsed.arrivalsSeen, TOWN_COUNT),
      buildingCelebrationsSeen: numbers(parsed.buildingCelebrationsSeen, BUILDING_COUNT),
      townCeremoniesSeen: numbers(parsed.townCeremoniesSeen, TOWN_COUNT),
      routeCompleteSeen: parsed.routeCompleteSeen === true,
    };
  } catch {
    return null;
  }
}

export function readTownFlags(storage: Store | null = store()): TownFlags | null {
  if (!storage) return null;
  try {
    return parseTownFlags(storage.getItem(TOWN_FLAGS_KEY));
  } catch {
    return null;
  }
}

export function writeTownFlags(flags: TownFlags, storage: Store | null = store()): void {
  try {
    storage?.setItem(TOWN_FLAGS_KEY, JSON.stringify(flags));
  } catch {
    // Private browsing can refuse storage. Celebrations then may play again next visit.
  }
}

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

/**
 * Flags for a player who already had progress before the towns existed: the intro, every
 * building and town they already finished, and the arrival of every town up to their current
 * one count as seen, so nothing old replays.
 */
export function seedTownFlags(unlocked: number): TownFlags {
  const completed = completedLevels(unlocked);
  return {
    introSeen: true,
    arrivalsSeen: range(1, currentTown(completed)),
    buildingCelebrationsSeen: range(1, Math.floor(completed / JOBS_PER_BUILDING)),
    townCeremoniesSeen: range(1, Math.floor(completed / LEVELS_PER_TOWN)),
    routeCompleteSeen: false,
  };
}

/** The saved flags, or the right starting flags for this player, written back on first launch. */
export function loadTownFlags(unlocked: number, storage: Store | null = store()): TownFlags {
  const saved = readTownFlags(storage);
  if (saved) return saved;
  const fresh = unlocked > 1 ? seedTownFlags(unlocked) : EMPTY_TOWN_FLAGS;
  writeTownFlags(fresh, storage);
  return fresh;
}

const withNumber = (list: readonly number[], n: number) => (list.includes(n) ? [...list] : [...list, n].sort((a, b) => a - b));

export function markArrivalSeen(flags: TownFlags, town: number): TownFlags {
  return { ...flags, arrivalsSeen: withNumber(flags.arrivalsSeen, town) };
}

export function markIntroSeen(flags: TownFlags): TownFlags {
  return { ...flags, introSeen: true, arrivalsSeen: withNumber(flags.arrivalsSeen, 1) };
}

/* ------------------------------------------------------------------------------------------ *
 * What plays after a win
 * ------------------------------------------------------------------------------------------ */

export type TownMoment =
  | { kind: "job"; level: number }
  | { kind: "building"; building: number; level: number; firstTime: boolean }
  | { kind: "ceremony"; town: number; firstTime: boolean }
  | { kind: "road"; fromTown: number; toTown: number }
  | { kind: "arrival"; town: number; firstTime: boolean }
  | { kind: "finale"; firstTime: boolean };

export interface CelebrationPlan {
  /** True when the level was already solved: the building shows as it stands, nothing replays. */
  replay: boolean;
  moments: TownMoment[];
  /** The flags with every moment in this plan marked seen. */
  flags: TownFlags;
}

/** True for the building and town moments that ads and the rating prompt wait behind. */
export function holdsBreaks(plan: CelebrationPlan): boolean {
  return plan.moments.some((m) => m.kind !== "job");
}

/**
 * What plays after level `level` is solved. Only the first solve of the frontier level moves the
 * story on; any other win is a replay and plays nothing. `previousUnlocked` is the furthest level
 * opened before this win.
 */
export function celebrationPlan(level: number, previousUnlocked: number, flags: TownFlags): CelebrationPlan {
  const first = level === previousUnlocked && !(level >= ROUTE_LEVELS && flags.routeCompleteSeen);
  if (!first) return { replay: true, moments: [], flags };

  const moments: TownMoment[] = [];
  let next = flags;
  if (level % JOBS_PER_BUILDING !== 0) {
    moments.push({ kind: "job", level });
    return { replay: false, moments, flags: next };
  }

  const building = buildingOfLevel(level);
  moments.push({ kind: "building", building, level, firstTime: !flags.buildingCelebrationsSeen.includes(building) });
  next = { ...next, buildingCelebrationsSeen: withNumber(next.buildingCelebrationsSeen, building) };

  if (level % LEVELS_PER_TOWN === 0) {
    const town = townOfLevel(level);
    moments.push({ kind: "ceremony", town, firstTime: !flags.townCeremoniesSeen.includes(town) });
    next = { ...next, townCeremoniesSeen: withNumber(next.townCeremoniesSeen, town) };
    if (town < TOWN_COUNT) {
      moments.push({ kind: "road", fromTown: town, toTown: town + 1 });
      moments.push({ kind: "arrival", town: town + 1, firstTime: !flags.arrivalsSeen.includes(town + 1) });
      next = markArrivalSeen(next, town + 1);
    } else {
      moments.push({ kind: "finale", firstTime: !flags.routeCompleteSeen });
      next = { ...next, routeCompleteSeen: true };
    }
  }
  return { replay: false, moments, flags: next };
}

/* ------------------------------------------------------------------------------------------ *
 * Crew lines
 * ------------------------------------------------------------------------------------------ */

export interface CrewLine {
  trade: Trade;
  speaker: string;
  line: string;
}

export type WorkOrder = CrewLine;

const tradeSeq: number[] = (() => {
  const seen: Record<string, number> = {};
  return STORY_JOBS.map((job) => {
    const n = seen[job.trade] ?? 0;
    seen[job.trade] = n + 1;
    return n;
  });
})();

/** How many earlier jobs on the route share this job's trade: each crew member's own line count. */
const sameTradeBefore = (level: number) => tradeSeq[clampLevel(level) - 1]!;

const TRADE_SALT: Record<Trade, number> = { lighting: 3, plumbing: 11, pa: 5, fire: 7 };

/** The cheer after job `level` is solved, from the crew member who did it. */
export function jobCheer(level: number): CrewLine {
  const job = storyJob(level);
  const building = storyBuilding(job.building);
  const values = { job: job.name, building: building.shortName, town: storyTown(job.town).name };
  const seq = building.number - 1;
  let line: string;
  if (job.job === 1) line = pick(FIRST_JOB_CHEERS, seq);
  else if (job.job === JOBS_PER_BUILDING - 1 && job.trade === "fire") line = pick([...ALMOST_DONE_CHEERS, ...JOB_CHEERS.fire], seq);
  else line = pick(JOB_CHEERS[job.trade], sameTradeBefore(level), TRADE_SALT[job.trade]);
  return { trade: job.trade, speaker: CREW_NAME[job.trade], line: fill(line, values) };
}

/** The cheer when building `number` is restored. The lead rotates through the crew. */
export function buildingCheer(number: number): CrewLine {
  const building = storyBuilding(number);
  const trade = buildingLead(building.number);
  const line = pick(BUILDING_CHEERS[trade], Math.floor((building.number - 1) / CREW_ORDER.length));
  return { trade, speaker: CREW_NAME[trade], line: fill(line, { building: building.shortName }) };
}

/** What the town's customer says at the town ceremony. */
export function customerThanks(town: number, variant = 0): string {
  const lines = CUSTOMER_THANKS[storyTown(town).town - 1]!;
  return pick(lines, variant);
}

/**
 * What the crew says when a locked town on the road map is tapped. The town right after the one
 * being worked names it; a town further down the road points at the next stop first.
 */
export function lockedTownLine(town: number, completed: number): CrewLine {
  const target = storyTown(town);
  const working = storyTown(currentTown(completed));
  const trade = buildingLead(focusBuilding(working.town, completed).number);
  const next = storyTown(working.town + 1);
  const line =
    target.town <= next.town
      ? `Restore ${working.name} to unlock ${target.name}!`
      : `${target.name} is further down the road. Restore ${working.name} to unlock ${next.name} first!`;
  return { trade, speaker: CREW_NAME[trade], line };
}

/** The crew member's speech bubble on a building card. */
export function workOrder(building: StoryBuilding, completed: number): WorkOrder {
  const state = buildingState(building.number, completed);
  if (state === "locked") {
    const before = storyBuilding(building.number - 1);
    const trade = buildingLead(building.number);
    return { trade, speaker: CREW_NAME[trade], line: fill(pick(LOCKED_LINES[trade], building.number), { prev: before.shortName }) };
  }
  if (state === "done") return buildingCheer(building.number);
  const job = building.jobs.find((j) => jobState(j.level, completed) === "active")!;
  const values = { job: job.name, building: building.shortName };
  const pool = job.job === 1 ? FIRST_ASKS : job.job === JOBS_PER_BUILDING ? FINAL_ASKS : WORK_ASKS[job.trade];
  const seq = job.job === 1 || job.job === JOBS_PER_BUILDING ? building.number - 1 : job.level;
  return { trade: job.trade, speaker: CREW_NAME[job.trade], line: fill(pick(pool, seq, TRADE_SALT[job.trade]), values) };
}
