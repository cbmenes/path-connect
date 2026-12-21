/**
 * Campaign win-streak ("Voltage") and the one-time Power Surge discovery flags.
 * Pure helpers plus a small localStorage record. Daily and Power Surge never
 * touch the campaign streak. Hint rewards land in `hintBank`; the game spends
 * them without changing hint.ts.
 */

export const STREAK_STORAGE_KEY = "path-connect-campaign-streak";
export const SURGE_NUDGE_STORAGE_KEY = "path-connect-surge-nudge";

/** HUD pill stays hidden until a real run of clean solves is underway. */
export const VOLTAGE_PILL_FROM = 2;
/** A free hint every this many clean campaign solves. */
export const STREAK_HINT_EVERY = 5;
/** Golden Spark Trail unlocks and stays lit while the live streak is at least this. */
export const GOLDEN_SPARK_AT = 10;
/** The Level 3 win card is the only place the Surge try-button appears. */
export const SURGE_NUDGE_LEVEL = 3;

export interface CampaignStreak {
  /** Consecutive clean first-time campaign solves. */
  current: number;
  /** Highest `current` ever reached. Kept for the Glovebox. */
  bestStreak: number;
  /** Last campaign level that counted toward the live streak. */
  lastStreakLevelId: number | null;
  /** Campaign levels that have already been finished once, so a replay cannot farm. */
  countedLevelIds: number[];
  /** Bonus free hints earned from streak milestones, spent after a board's own free hint. */
  hintBank: number;
}

export const EMPTY_STREAK: CampaignStreak = {
  current: 0,
  bestStreak: 0,
  lastStreakLevelId: null,
  countedLevelIds: [],
  hintBank: 0,
};

export interface SurgeDiscovery {
  /** Player has opened Power Surge at least once. */
  opened: boolean;
  /** Level 3 win-card try-button has been used or dismissed. */
  nudgeSeen: boolean;
}

export const EMPTY_SURGE_DISCOVERY: SurgeDiscovery = { opened: false, nudgeSeen: false };

export interface CampaignSolveInput {
  levelId: number;
  usedHint: boolean;
  /** True only on the first completion of this campaign level. */
  firstClear: boolean;
}

export interface StreakReward {
  streak: number;
  hints: number;
  goldenSpark: boolean;
}

export interface CampaignSolveResult {
  state: CampaignStreak;
  incremented: boolean;
  reward: StreakReward | null;
}

export type VoltageTier = "hidden" | "amber" | "gold" | "spark";

type Store = Pick<Storage, "getItem" | "setItem">;

function defaultStore(): Store | null {
  return typeof localStorage === "undefined" ? null : localStorage;
}

function count(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

function levelIdOf(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 1 ? Math.floor(value) : null;
}

function uniqueLevelIds(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const ids = new Set<number>();
  for (const item of value) {
    const id = levelIdOf(item);
    if (id !== null) ids.add(id);
  }
  return [...ids].sort((a, b) => a - b);
}

function withCounted(state: CampaignStreak, levelId: number): number[] {
  if (state.countedLevelIds.includes(levelId)) return state.countedLevelIds;
  return [...state.countedLevelIds, levelId].sort((a, b) => a - b);
}

/** Reward for landing on 5, 10, 15, … clean solves. Golden Spark unlocks at 10. */
export function milestoneReward(streak: number): StreakReward | null {
  if (streak < STREAK_HINT_EVERY || streak % STREAK_HINT_EVERY !== 0) return null;
  return { streak, hints: 1, goldenSpark: streak === GOLDEN_SPARK_AT };
}

export function goldenSparkActive(state: CampaignStreak): boolean {
  return state.current >= GOLDEN_SPARK_AT;
}

export function voltageTier(current: number): VoltageTier {
  if (current < VOLTAGE_PILL_FROM) return "hidden";
  if (current < STREAK_HINT_EVERY) return "amber";
  if (current < GOLDEN_SPARK_AT) return "gold";
  return "spark";
}

export function voltagePillLabel(current: number): string {
  return `Clean solves in a row · +1 Free Hint every ${STREAK_HINT_EVERY}. Voltage ${current}`;
}

export function streakWinCallout(reward: StreakReward): string {
  if (reward.goldenSpark) {
    return `⚡ ${reward.streak}-Win Voltage Streak · +1 Free Hint · Golden Spark Trail!`;
  }
  return `⚡ ${reward.streak}-Win Voltage Streak · +1 Free Hint!`;
}

/** A campaign hint wipes the live streak. Best streak and the hint bank stay. */
export function resetStreakOnHint(state: CampaignStreak): CampaignStreak {
  if (state.current === 0) return state;
  return { ...state, current: 0 };
}

export function spendHintBank(state: CampaignStreak): CampaignStreak {
  if (state.hintBank <= 0) return state;
  return { ...state, hintBank: state.hintBank - 1 };
}

/**
 * Records a campaign finish. Daily and Surge never call this.
 * A hint resets the live streak. A replay or a back-to-back repeat of the same
 * level never increments, so hints cannot be farmed.
 */
export function recordCampaignSolve(state: CampaignStreak, input: CampaignSolveInput): CampaignSolveResult {
  const levelId = levelIdOf(input.levelId);
  if (levelId === null) return { state, incremented: false, reward: null };

  if (input.usedHint) {
    const counted = input.firstClear ? withCounted(state, levelId) : state.countedLevelIds;
    return {
      state: { ...resetStreakOnHint(state), countedLevelIds: counted },
      incremented: false,
      reward: null,
    };
  }

  const farmed =
    !input.firstClear || state.lastStreakLevelId === levelId || state.countedLevelIds.includes(levelId);
  if (farmed) return { state, incremented: false, reward: null };

  const current = state.current + 1;
  const next: CampaignStreak = {
    ...state,
    current,
    bestStreak: Math.max(state.bestStreak, current),
    lastStreakLevelId: levelId,
    countedLevelIds: withCounted(state, levelId),
  };
  const reward = milestoneReward(current);
  if (!reward) return { state: next, incremented: true, reward: null };
  return {
    state: { ...next, hintBank: next.hintBank + reward.hints },
    incremented: true,
    reward,
  };
}

export function parseStreak(raw: string | null): CampaignStreak {
  if (!raw) return EMPTY_STREAK;
  try {
    const parsed = JSON.parse(raw) as Partial<CampaignStreak> | null;
    if (!parsed || typeof parsed !== "object") return EMPTY_STREAK;
    const current = count(parsed.current);
    const bestStreak = Math.max(count(parsed.bestStreak), current);
    return {
      current,
      bestStreak,
      lastStreakLevelId: levelIdOf(parsed.lastStreakLevelId),
      countedLevelIds: uniqueLevelIds(parsed.countedLevelIds),
      hintBank: count(parsed.hintBank),
    };
  } catch {
    return EMPTY_STREAK;
  }
}

export function readStreak(storage: Store | null = defaultStore()): CampaignStreak {
  if (!storage) return EMPTY_STREAK;
  try {
    return parseStreak(storage.getItem(STREAK_STORAGE_KEY));
  } catch {
    return EMPTY_STREAK;
  }
}

export function writeStreak(state: CampaignStreak, storage: Store | null = defaultStore()): void {
  try {
    storage?.setItem(STREAK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The streak then lasts for this visit only.
  }
}

export function parseSurgeDiscovery(raw: string | null): SurgeDiscovery {
  if (!raw) return EMPTY_SURGE_DISCOVERY;
  try {
    const parsed = JSON.parse(raw) as Partial<SurgeDiscovery> | null;
    if (!parsed || typeof parsed !== "object") return EMPTY_SURGE_DISCOVERY;
    return { opened: parsed.opened === true, nudgeSeen: parsed.nudgeSeen === true };
  } catch {
    return EMPTY_SURGE_DISCOVERY;
  }
}

export function readSurgeDiscovery(storage: Store | null = defaultStore()): SurgeDiscovery {
  if (!storage) return EMPTY_SURGE_DISCOVERY;
  try {
    return parseSurgeDiscovery(storage.getItem(SURGE_NUDGE_STORAGE_KEY));
  } catch {
    return EMPTY_SURGE_DISCOVERY;
  }
}

export function writeSurgeDiscovery(state: SurgeDiscovery, storage: Store | null = defaultStore()): void {
  try {
    storage?.setItem(SURGE_NUDGE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The flags then last for this visit only.
  }
}

/** A finished Surge run counts as having opened the mode, even if the flag was never written. */
export function settleSurgeDiscovery(discovery: SurgeDiscovery, totalRuns: number): SurgeDiscovery {
  if (totalRuns > 0 && !discovery.opened) return { opened: true, nudgeSeen: true };
  return discovery;
}

export function surgeDotVisible(discovery: SurgeDiscovery, totalRuns: number): boolean {
  return !settleSurgeDiscovery(discovery, totalRuns).opened;
}

export function surgeWinNudgeVisible(input: {
  levelId: number;
  discovery: SurgeDiscovery;
  totalRuns: number;
}): boolean {
  const settled = settleSurgeDiscovery(input.discovery, input.totalRuns);
  return input.levelId === SURGE_NUDGE_LEVEL && !settled.opened && !settled.nudgeSeen;
}

export function markSurgeOpened(discovery: SurgeDiscovery): SurgeDiscovery {
  if (discovery.opened && discovery.nudgeSeen) return discovery;
  return { opened: true, nudgeSeen: true };
}

export function markSurgeNudgeSeen(discovery: SurgeDiscovery): SurgeDiscovery {
  if (discovery.nudgeSeen) return discovery;
  return { ...discovery, nudgeSeen: true };
}
