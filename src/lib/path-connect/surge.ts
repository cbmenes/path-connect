/**
 * Power Surge arcade rules. Everything here is pure, so the screen only wires
 * taps, the clock, and storage to it.
 *
 * - The clock starts at 60 s and never holds more than 60 s. Bonus time past the
 *   cap turns into Overflow points, 25 per second.
 * - Boards climb 4×4 → 5×5 → 6×6 → 6×6 with more nodes → 7×7 from board 15.
 *   Every 5th board is a High-Voltage Boss.
 * - Overdrive heats on every clear and cools over time; its tier is the score
 *   multiplier, 1× to 5×.
 * - Spark Lock solves and locks up to two key route tiles. A run starts with one
 *   and earns one more on every Boss clear.
 */

import { DIRS, cellMask, indexOf, rowCol, sameOpenings, type Cell, type Kind, type Role } from "./logic.ts";
import { hashString } from "./random.ts";
import type { ThemeId } from "./styles.ts";

export const SURGE_START_SECONDS = 60;
export const SURGE_CAP_SECONDS = 60;
export const OVERFLOW_POINTS_PER_SECOND = 25;
/** The last stretch of the clock, where the timer pulses and ticks. */
export const URGENT_SECONDS = 10;

export const BOSS_EVERY = 5;
export const BOSS_TIME_BONUS = 12;
export const BOSS_POINTS = 500;
export const GOLDEN_POINTS = 200;
export const GOLDEN_TIME_BONUS = 3;
/** The first board that can carry a Golden ⚡ Bonus Node. */
export const GOLDEN_FROM_BOARD = 3;

/** Themes in the order a run deals them. */
export const SURGE_THEMES: readonly ThemeId[] = ["lights", "plumbing", "fire", "alarm"];

// ---------------------------------------------------------------------------
// Clock

export interface ClockGain {
  /** Seconds on the clock after the bonus, never above the cap. */
  clock: number;
  /** Bonus seconds that did not fit under the cap. */
  overflowSeconds: number;
  /** Overflow seconds paid out as points. */
  overflowPoints: number;
}

/** Adds bonus time. Whatever would pass the 60 s cap pays 25 points a second instead. */
export function addClockTime(clock: number, bonus: number, cap = SURGE_CAP_SECONDS): ClockGain {
  const raw = Math.max(0, clock) + Math.max(0, bonus);
  // Milliseconds are the clock's real grain; rounding there keeps 3.3 s from paying as 3.2999 s.
  const overflowSeconds = Math.max(0, Math.round((raw - cap) * 1000) / 1000);
  return {
    clock: Math.min(cap, raw),
    overflowSeconds,
    overflowPoints: Math.round(overflowSeconds * OVERFLOW_POINTS_PER_SECOND),
  };
}

export function isUrgent(clock: number): boolean {
  return clock > 0 && clock < URGENT_SECONDS;
}

/** "0:48" for the HUD. Rounds up, so the clock reads 0:00 only when time is really out. */
export function formatSurgeClock(seconds: number): string {
  const safe = Math.max(0, Math.ceil(seconds - 1e-9));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

// ---------------------------------------------------------------------------
// Board curve

export type SurgeTier = 1 | 2 | 3 | 4 | 5;

export interface SurgeBoardSpec {
  board: number;
  size: 4 | 5 | 6 | 7;
  nodes: number;
  /** Cells each new branch walks, inclusive. */
  reach: readonly [number, number];
  tier: SurgeTier;
  boss: boolean;
  /** More nodes than the plain board of the same size. */
  multiEndpoint: boolean;
  /** This board deals a Golden ⚡ Bonus Node when there is room for one. */
  golden: boolean;
  theme: ThemeId;
  /** Seconds a clear adds, before any golden bonus. */
  timeBonus: number;
  /** Points a clear pays before the Overdrive multiplier. */
  basePoints: number;
  /** Fewest taps the dealt board may need, so no board is a one-tap freebie. */
  minTaps: number;
}

const TIER_TIME: Record<SurgeTier, number> = { 1: 4, 2: 5, 3: 6, 4: 7, 5: 7 };
const TIER_POINTS: Record<SurgeTier, number> = { 1: 100, 2: 150, 3: 200, 4: 250, 5: 300 };

export function isBossBoard(board: number): boolean {
  return Number.isInteger(board) && board > 0 && board % BOSS_EVERY === 0;
}

/**
 * The shape of board `board` (1-based).
 * - 1–2: 4×4. 3–6: 5×5. 7–11: 6×6. 12–14: 6×6 multi-endpoint.
 * - 15+: 7×7 on odd boards and every Boss, 6×6 multi-endpoint on the rest.
 * A Boss keeps its band's size and adds one node.
 */
export function surgeBoardSpec(board: number): SurgeBoardSpec {
  const n = Math.max(1, Math.floor(board));
  const boss = isBossBoard(n);
  let size: SurgeBoardSpec["size"];
  let tier: SurgeTier;
  let nodes: number;
  let reach: readonly [number, number];
  let multiEndpoint = false;
  if (n <= 2) {
    size = 4;
    tier = 1;
    nodes = 2;
    reach = [2, 3];
  } else if (n <= 6) {
    size = 5;
    tier = 2;
    nodes = n <= 4 ? 2 : 3;
    reach = [2, 4];
  } else if (n <= 11) {
    size = 6;
    tier = 3;
    nodes = n <= 8 ? 3 : 4;
    reach = [3, 4];
  } else if (n <= 14 || (!boss && n % 2 === 0)) {
    size = 6;
    tier = 4;
    nodes = 5;
    reach = [2, 4];
    multiEndpoint = true;
  } else {
    size = 7;
    tier = 5;
    nodes = n >= 25 ? 6 : 5;
    reach = [3, 5];
    multiEndpoint = true;
  }
  if (boss) nodes += 1;
  return {
    board: n,
    size,
    nodes,
    reach,
    tier,
    boss,
    multiEndpoint,
    golden: !boss && n >= GOLDEN_FROM_BOARD && n % 3 !== 1,
    theme: SURGE_THEMES[(n - 1) % SURGE_THEMES.length]!,
    timeBonus: boss ? BOSS_TIME_BONUS : TIER_TIME[tier],
    basePoints: TIER_POINTS[tier],
    minTaps: size === 4 ? 4 : size === 5 ? 6 : 8,
  };
}

// ---------------------------------------------------------------------------
// Overdrive

export const OVERDRIVE_MAX = 5;
/** Heat a clear adds. One clear steps one tier; a Boss adds a little more. */
export const OVERDRIVE_HEAT_PER_CLEAR = 1;
export const OVERDRIVE_HEAT_PER_BOSS = 1.5;
/**
 * After a clear, heat sits this far into the new tier. Landing on the integer
 * floor would drop the multiplier on the next cooling frame.
 */
export const OVERDRIVE_CLEAR_HEADROOM = 0.55;
export const OVERDRIVE_BOSS_HEADROOM = 0.85;

/** Heat runs 0–5. Each whole unit is one tier above 1×, capped at 5×. */
export function overdriveMultiplier(heat: number): SurgeTier {
  return Math.min(OVERDRIVE_MAX, 1 + Math.floor(Math.max(0, heat))) as SurgeTier;
}

/** How far the bar sits into the current tier, 0–1. Full at 5×. */
export function overdriveFill(heat: number): number {
  if (heat >= OVERDRIVE_MAX - 1) return Math.min(1, (heat - (OVERDRIVE_MAX - 1)) / 1);
  return Math.max(0, heat - Math.floor(heat));
}

/** Heat lost per second. Hotter tiers cool faster, but a brisk clear still holds the new tier. */
export function overdriveCoolRate(heat: number): number {
  return 0.055 + 0.015 * Math.floor(Math.max(0, heat));
}

export function coolOverdrive(heat: number, seconds: number): number {
  if (heat <= 0 || seconds <= 0) return Math.max(0, heat);
  return Math.max(0, heat - overdriveCoolRate(heat) * seconds);
}

export function heatOverdrive(heat: number, boss: boolean): number {
  const current = Math.max(0, heat);
  const gained = current + (boss ? OVERDRIVE_HEAT_PER_BOSS : OVERDRIVE_HEAT_PER_CLEAR);
  const landed = Math.floor(current) + 1 + (boss ? OVERDRIVE_BOSS_HEADROOM : OVERDRIVE_CLEAR_HEADROOM);
  return Math.min(OVERDRIVE_MAX, Math.max(gained, landed));
}

// ---------------------------------------------------------------------------
// Clearing a board

export interface ClearReward {
  multiplier: SurgeTier;
  /** Base points times the multiplier. */
  boardPoints: number;
  bossPoints: number;
  goldenPoints: number;
  overflowPoints: number;
  /** Every point this clear pays. */
  points: number;
  /** Bonus seconds offered, before the cap. */
  timeBonus: number;
  overflowSeconds: number;
  clock: number;
  heat: number;
  sparkLocks: number;
}

/** What clearing `spec` pays, given the clock and heat at the moment of the clear. */
export function clearReward(input: {
  spec: SurgeBoardSpec;
  clock: number;
  heat: number;
  golden: boolean;
  sparkLocks: number;
}): ClearReward {
  const multiplier = overdriveMultiplier(input.heat);
  const boardPoints = input.spec.basePoints * multiplier;
  const bossPoints = input.spec.boss ? BOSS_POINTS : 0;
  const goldenPoints = input.golden ? GOLDEN_POINTS : 0;
  const timeBonus = input.spec.timeBonus + (input.golden ? GOLDEN_TIME_BONUS : 0);
  const gain = addClockTime(input.clock, timeBonus);
  return {
    multiplier,
    boardPoints,
    bossPoints,
    goldenPoints,
    overflowPoints: gain.overflowPoints,
    points: boardPoints + bossPoints + goldenPoints + gain.overflowPoints,
    timeBonus,
    overflowSeconds: gain.overflowSeconds,
    clock: gain.clock,
    heat: heatOverdrive(input.heat, input.spec.boss),
    sparkLocks: input.sparkLocks + sparkLocksEarned(input.spec.board),
  };
}

// ---------------------------------------------------------------------------
// Spark Lock

export const SPARK_LOCKS_AT_START = 1;
export const SPARK_LOCK_TILES = 2;

/** A Boss clear (every 5th board) earns one Spark Lock. */
export function sparkLocksEarned(clearedBoard: number): number {
  return isBossBoard(clearedBoard) ? 1 : 0;
}

export interface LockableTile {
  kind: Kind;
  solution: number;
  initial: number;
  role: Role;
  onRoute: boolean;
  fixed: boolean;
}

/** Route tiles that can still turn and are not at their solved facing, in solution order. */
export function unsolvedRouteTiles(
  board: { tiles: readonly LockableTile[]; solutionPath: readonly number[] },
  spins: readonly number[],
  locked: ReadonlySet<number>,
): number[] {
  const order = [...board.solutionPath, ...board.tiles.map((_, index) => index)];
  const seen = new Set<number>();
  const out: number[] = [];
  for (const index of order) {
    if (seen.has(index)) continue;
    seen.add(index);
    const tile = board.tiles[index];
    if (!tile || !tile.onRoute || tile.fixed || locked.has(index)) continue;
    if (sameOpenings(tile.kind, spins[index] ?? tile.initial, tile.solution)) continue;
    out.push(index);
  }
  return out;
}

/**
 * The tiles a Spark Lock solves: the two unsolved route tiles nearest the source
 * along the solved route, or whatever is left when fewer remain.
 */
export function sparkLockTargets(
  board: { tiles: readonly LockableTile[]; solutionPath: readonly number[] },
  spins: readonly number[],
  locked: ReadonlySet<number>,
  count = SPARK_LOCK_TILES,
): number[] {
  return unsolvedRouteTiles(board, spins, locked).slice(0, count);
}

/** Quarter-turns forward until a tile shows its solved openings. */
export function turnsToSolved(kind: Kind, spin: number, solution: number): number {
  for (let turns = 0; turns < 4; turns++) {
    if (sameOpenings(kind, spin + turns, solution)) return turns;
  }
  return 0;
}

export interface SparkLockResult {
  spins: number[];
  locked: Set<number>;
  /** The tiles this Spark Lock solved, for the highlight. */
  sparked: number[];
}

/** Turns each target forward to its solved openings and locks it. Returns null when nothing is left to lock. */
export function applySparkLock(
  board: { tiles: readonly LockableTile[]; solutionPath: readonly number[] },
  spins: readonly number[],
  locked: ReadonlySet<number>,
  count = SPARK_LOCK_TILES,
): SparkLockResult | null {
  const targets = sparkLockTargets(board, spins, locked, count);
  if (targets.length === 0) return null;
  const next = [...spins];
  for (const index of targets) {
    const tile = board.tiles[index]!;
    const spin = next[index] ?? tile.initial;
    next[index] = spin + turnsToSolved(tile.kind, spin, tile.solution);
  }
  return { spins: next, locked: new Set([...locked, ...targets]), sparked: targets };
}

// ---------------------------------------------------------------------------
// Live power and the Golden ⚡ Bonus Node

/** Every cell the source can currently power, the source included. */
export function poweredCells(cells: readonly Cell[], cols: number): Set<number> {
  const rows = cells.length / cols;
  const start = cells.findIndex((cell) => cell.role === "start");
  const seen = new Set<number>();
  if (start < 0) return seen;
  seen.add(start);
  const queue = [start];
  while (queue.length > 0) {
    const current = queue.shift()!;
    const { row, col } = rowCol(current, cols);
    const mask = cellMask(cells[current]!);
    for (const dir of DIRS) {
      if ((mask & dir.bit) === 0) continue;
      const nr = row + dir.dr;
      const nc = col + dir.dc;
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
      const next = indexOf(nr, nc, cols);
      if (seen.has(next)) continue;
      if ((cellMask(cells[next]!) & dir.opposite) === 0) continue;
      seen.add(next);
      queue.push(next);
    }
  }
  return seen;
}

/** True when live power runs through the Golden ⚡ tile. */
export function goldenPowered(cells: readonly Cell[], cols: number, golden: number | null): boolean {
  return golden !== null && poweredCells(cells, cols).has(golden);
}

// ---------------------------------------------------------------------------
// Ranks

export interface SurgeRank {
  id: "spark" | "lineman" | "hotwire" | "high-voltage" | "legend";
  title: string;
  /** Lowest score that earns this rank. */
  min: number;
}

export const SURGE_RANKS: readonly SurgeRank[] = [
  { id: "spark", title: "Spark", min: 0 },
  { id: "lineman", title: "Lineman", min: 1200 },
  { id: "hotwire", title: "Hotwire", min: 2800 },
  { id: "high-voltage", title: "High Voltage", min: 5500 },
  { id: "legend", title: "Route 66 Legend", min: 10000 },
];

export function rankFor(score: number): SurgeRank {
  let rank = SURGE_RANKS[0]!;
  for (const item of SURGE_RANKS) if (score >= item.min) rank = item;
  return rank;
}

export function nextRank(score: number): SurgeRank | null {
  return SURGE_RANKS.find((item) => item.min > score) ?? null;
}

// ---------------------------------------------------------------------------
// Daily Surge Goal

export type SurgeGoalKind = "boards" | "score" | "overdrive" | "golden";

export interface SurgeGoal {
  kind: SurgeGoalKind;
  target: number;
  label: string;
}

const GOALS: readonly SurgeGoal[] = [
  { kind: "boards", target: 6, label: "Clear 6 boards in one run" },
  { kind: "score", target: 1500, label: "Reach 1,500 pts in one run" },
  { kind: "overdrive", target: 4, label: "Hit ×4 Overdrive" },
  { kind: "boards", target: 8, label: "Clear 8 boards in one run" },
  { kind: "golden", target: 2, label: "Power 2 Golden ⚡ nodes in one run" },
  { kind: "score", target: 3000, label: "Reach 3,000 pts in one run" },
  { kind: "boards", target: 10, label: "Clear 10 boards in one run" },
];

/** The goal for a local date key. Same date, same goal. */
export function dailySurgeGoal(dateKey: string): SurgeGoal {
  return GOALS[hashString(`surge:${dateKey}`) % GOALS.length]!;
}

export interface SurgeRunSummary {
  score: number;
  boards: number;
  bestOverdrive: number;
  golden: number;
}

export function goalProgress(goal: SurgeGoal, run: SurgeRunSummary): number {
  switch (goal.kind) {
    case "boards":
      return run.boards;
    case "score":
      return run.score;
    case "overdrive":
      return run.bestOverdrive;
    case "golden":
      return run.golden;
  }
}

// ---------------------------------------------------------------------------
// Stats

export interface SurgeStats {
  bestScore: number;
  bestBoards: number;
  totalRuns: number;
  /** Finished runs since the last Surge interstitial. */
  runsSinceBreak: number;
  /** Today's goal progress: the best single-run value on `date`. */
  goal: { date: string; best: number; done: boolean };
}

export const EMPTY_SURGE_STATS: SurgeStats = {
  bestScore: 0,
  bestBoards: 0,
  totalRuns: 0,
  runsSinceBreak: 0,
  goal: { date: "", best: 0, done: false },
};

export const SURGE_STORAGE_KEY = "path-connect-surge-stats";

/** Today's goal progress. A new date starts fresh at 0. */
export function goalToday(stats: SurgeStats, dateKey: string): { goal: SurgeGoal; best: number; done: boolean } {
  const goal = dailySurgeGoal(dateKey);
  if (stats.goal.date !== dateKey) return { goal, best: 0, done: false };
  return { goal, best: stats.goal.best, done: stats.goal.done };
}

export interface SurgeRunRecord {
  stats: SurgeStats;
  newBestScore: boolean;
  newBestBoards: boolean;
  goal: SurgeGoal;
  goalValue: number;
  goalDone: boolean;
  /** The goal was finished by this run. */
  goalJustDone: boolean;
  rank: SurgeRank;
}

export function recordSurgeRun(stats: SurgeStats, run: SurgeRunSummary, dateKey: string): SurgeRunRecord {
  const today = goalToday(stats, dateKey);
  const value = goalProgress(today.goal, run);
  const best = Math.max(today.best, value);
  const done = today.done || best >= today.goal.target;
  const next: SurgeStats = {
    bestScore: Math.max(stats.bestScore, run.score),
    bestBoards: Math.max(stats.bestBoards, run.boards),
    totalRuns: stats.totalRuns + 1,
    runsSinceBreak: stats.runsSinceBreak + 1,
    goal: { date: dateKey, best, done },
  };
  return {
    stats: next,
    newBestScore: run.score > stats.bestScore,
    newBestBoards: run.boards > stats.bestBoards,
    goal: today.goal,
    goalValue: value,
    goalDone: done,
    goalJustDone: done && !today.done,
    rank: rankFor(run.score),
  };
}

function count(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

export function parseSurgeStats(raw: string | null): SurgeStats {
  if (!raw) return EMPTY_SURGE_STATS;
  try {
    const parsed = JSON.parse(raw) as Partial<SurgeStats>;
    const goal = parsed.goal;
    return {
      bestScore: count(parsed.bestScore),
      bestBoards: count(parsed.bestBoards),
      totalRuns: count(parsed.totalRuns),
      runsSinceBreak: count(parsed.runsSinceBreak),
      goal: {
        date: typeof goal?.date === "string" ? goal.date : "",
        best: count(goal?.best),
        done: goal?.done === true,
      },
    };
  } catch {
    return EMPTY_SURGE_STATS;
  }
}

type KeyValueStore = Pick<Storage, "getItem" | "setItem">;

function defaultStore(): KeyValueStore | null {
  return typeof localStorage === "undefined" ? null : localStorage;
}

export function readSurgeStats(store: KeyValueStore | null = defaultStore()): SurgeStats {
  if (!store) return EMPTY_SURGE_STATS;
  try {
    return parseSurgeStats(store.getItem(SURGE_STORAGE_KEY));
  } catch {
    return EMPTY_SURGE_STATS;
  }
}

export function writeSurgeStats(stats: SurgeStats, store: KeyValueStore | null = defaultStore()): void {
  if (!store) return;
  try {
    store.setItem(SURGE_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Storage can be full or blocked. The run still shows its result.
  }
}

// ---------------------------------------------------------------------------
// Overtime and ad breaks

export const OVERTIME_MIN_BOARDS = 2;
export const OVERTIME_AD_SECONDS = 20;
export const OVERTIME_FREE_SECONDS = 15;

export type OvertimeOffer = "free" | "ad" | "none";

/**
 * At 0:00, a run that cleared at least two boards gets one Overtime. Remove Ads
 * buyers get +15 s free; everyone else can watch a rewarded ad for +20 s.
 */
export function overtimeOffer(input: { boardsCleared: number; overtimeUsed: boolean; adsRemoved: boolean }): OvertimeOffer {
  if (input.overtimeUsed || input.boardsCleared < OVERTIME_MIN_BOARDS) return "none";
  return input.adsRemoved ? "free" : "ad";
}

export function overtimeSeconds(offer: OvertimeOffer): number {
  return offer === "free" ? OVERTIME_FREE_SECONDS : offer === "ad" ? OVERTIME_AD_SECONDS : 0;
}

/** Finished runs between Surge breaks. A break never comes sooner than every 2nd run. */
export const SURGE_BREAK_EVERY = 2;
/** A new player's first runs never break. */
export const SURGE_FIRST_BREAK_RUN = 3;

/**
 * Whether Play Again shows an interstitial. Never for Remove Ads buyers, never
 * after a run where the player watched a rewarded Overtime ad, never in a
 * player's first two runs, and then at most every 2nd finished run.
 */
export function surgeInterstitialDue(input: {
  totalRuns: number;
  runsSinceBreak: number;
  watchedRewarded: boolean;
  adsRemoved: boolean;
}): boolean {
  if (input.adsRemoved || input.watchedRewarded) return false;
  if (input.totalRuns < SURGE_FIRST_BREAK_RUN) return false;
  return input.runsSinceBreak >= SURGE_BREAK_EVERY;
}
