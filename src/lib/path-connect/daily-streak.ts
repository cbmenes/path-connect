/**
 * Streak extras built on the Daily stats in daily.ts: a one-day streak freeze, the milestone
 * badges, the monthly calendar, and the Wordle-style share card. The board, the finish rules
 * and the saved `path-connect-daily-stats` record stay exactly as daily.ts defines them; the
 * freeze keeps its own small record and only bridges a missed day when the streak is counted.
 */
import {
  dailyShareText,
  shiftDate,
  streakMilestone,
  type DailyFinish,
  type DailyRun,
  type DailyStats,
} from "./daily.ts";

export interface StreakFreeze {
  /** Freezes ready to use, 0 or 1. */
  available: number;
  /** Missed days a freeze has protected, as date keys. */
  frozen: string[];
}

export const FREEZE_KEY = "path-connect-daily-freeze";
export const MAX_FREEZES = 1;
/** Every streak that lands on a multiple of this earns the freeze back. */
export const FREEZE_EARN_DAYS = 7;
/** Every player starts with one freeze in hand. */
export const FRESH_FREEZE: StreakFreeze = { available: MAX_FREEZES, frozen: [] };

/** The streak badges on the calendar. The milestone notes in daily.ts still cheer 14 and 100 too. */
export const STREAK_BADGES = [3, 7, 30] as const;

const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;

type Days = Record<string, DailyRun>;

function frozenSet(freeze: StreakFreeze): Set<string> {
  return new Set(freeze.frozen);
}

/**
 * Finished days in a row back from today, or from yesterday while today is open. A frozen day
 * keeps the run unbroken but does not add to it.
 */
export function bridgedStreak(days: Days, frozen: ReadonlySet<string>, today: string): number {
  if (!DATE_KEY.test(today)) return 0;
  let cursor = days[today] ? today : shiftDate(today, -1);
  let streak = 0;
  while (days[cursor] || frozen.has(cursor)) {
    if (days[cursor]) streak += 1;
    cursor = shiftDate(cursor, -1);
  }
  return streak;
}

export function bridgedLongest(days: Days, frozen: ReadonlySet<string>): number {
  const keys = [...new Set([...Object.keys(days), ...frozen])].filter((key) => DATE_KEY.test(key)).sort();
  let best = 0;
  let run = 0;
  let previous = "";
  for (const key of keys) {
    if (!(previous && shiftDate(previous, 1) === key)) run = 0;
    if (days[key]) run += 1;
    if (run > best) best = run;
    previous = key;
  }
  return best;
}

/**
 * Spends the freeze on yesterday when it was missed, the day before kept the streak alive, and a
 * freeze is ready. A gap of two or more days is a broken streak, and no freeze covers it.
 */
export function protectMissedDay(days: Days, freeze: StreakFreeze, today: string): StreakFreeze {
  if (freeze.available < 1 || !DATE_KEY.test(today)) return freeze;
  const frozen = frozenSet(freeze);
  const yesterday = shiftDate(today, -1);
  if (days[yesterday] || frozen.has(yesterday)) return freeze;
  const before = shiftDate(today, -2);
  if (!days[before] && !frozen.has(before)) return freeze;
  if (bridgedStreak(days, frozen, before) === 0) return freeze;
  return { available: freeze.available - 1, frozen: [...freeze.frozen, yesterday].sort() };
}

export interface SettledStreak {
  stats: DailyStats;
  freeze: StreakFreeze;
  /** The day the freeze just protected, if it was spent now. */
  protectedDay: string | null;
}

/** The stats with the streak and record counted across frozen days. */
export function settleWithFreeze(stats: DailyStats, freeze: StreakFreeze, today: string): SettledStreak {
  const next = protectMissedDay(stats.days, freeze, today);
  const protectedDay = next === freeze ? null : next.frozen.find((key) => !freeze.frozen.includes(key)) ?? null;
  const frozen = frozenSet(next);
  const streak = bridgedStreak(stats.days, frozen, today);
  const longest = Math.max(stats.longest || 0, bridgedLongest(stats.days, frozen), streak);
  const settled = stats.streak === streak && stats.longest === longest ? stats : { ...stats, streak, longest };
  return { stats: settled, freeze: next, protectedDay };
}

/** A counted finish that lands on a multiple of seven earns the freeze back. */
export function earnFreeze(freeze: StreakFreeze, streak: number, counted: boolean): { freeze: StreakFreeze; earned: boolean } {
  if (!counted || streak <= 0 || streak % FREEZE_EARN_DAYS !== 0 || freeze.available >= MAX_FREEZES) {
    return { freeze, earned: false };
  }
  return { freeze: { ...freeze, available: MAX_FREEZES }, earned: true };
}

export interface FrozenFinish {
  finish: DailyFinish;
  freeze: StreakFreeze;
  /** True when this finish earned the freeze back. */
  earnedFreeze: boolean;
}

/** Re-counts a finish from recordFinish across frozen days, and earns the freeze back on a 7-day run. */
export function finishWithFreeze(finish: DailyFinish, freeze: StreakFreeze, key: string): FrozenFinish {
  const settled = settleWithFreeze(finish.stats, freeze, key);
  const { freeze: next, earned } = earnFreeze(settled.freeze, settled.stats.streak, finish.counted);
  return {
    finish: {
      ...finish,
      stats: settled.stats,
      streak: settled.stats.streak,
      longest: settled.stats.longest,
      milestone: finish.counted ? streakMilestone(settled.stats.streak) : null,
    },
    freeze: next,
    earnedFreeze: earned,
  };
}

export interface StreakBadge {
  days: number;
  earned: boolean;
}

export function streakBadges(longest: number): StreakBadge[] {
  return STREAK_BADGES.map((days) => ({ days, earned: longest >= days }));
}

/** The next badge to chase from the current streak, or null once every badge is behind it. */
export function nextBadge(streak: number): number | null {
  return STREAK_BADGES.find((days) => days > streak) ?? null;
}

/* ------------------------------------------------------------------------------------------ *
 * The monthly calendar
 * ------------------------------------------------------------------------------------------ */

export type CalendarMark = "done" | "frozen" | "missed" | "today" | "future";

export interface CalendarDay {
  key: string;
  day: number;
  mark: CalendarMark;
}

export interface CalendarMonth {
  /** Such as "December 2026". */
  label: string;
  /** Empty cells before the 1st, with weeks starting on Sunday. */
  leading: number;
  days: CalendarDay[];
  /** Finished Dailies this month. */
  done: number;
}

export function calendarMonth(days: Days, freeze: StreakFreeze, today: string): CalendarMonth {
  const [year, month] = today.split("-").map(Number) as [number, number];
  const first = new Date(Date.UTC(year, month - 1, 1));
  const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const frozen = frozenSet(freeze);
  const list: CalendarDay[] = [];
  let done = 0;
  for (let day = 1; day <= length; day++) {
    const key = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    let mark: CalendarMark;
    if (days[key]) mark = "done";
    else if (frozen.has(key)) mark = "frozen";
    else if (key === today) mark = "today";
    else if (key > today) mark = "future";
    else mark = "missed";
    if (mark === "done") done += 1;
    list.push({ key, day, mark });
  }
  return {
    label: new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(first),
    leading: first.getUTCDay(),
    days: list,
    done,
  };
}

/* ------------------------------------------------------------------------------------------ *
 * The share card
 * ------------------------------------------------------------------------------------------ */

/** The last seven days ending today: 🟩 finished, 🧊 frozen, ⬜ missed. */
export function weekRow(days: Days, freeze: StreakFreeze, today: string): string {
  const frozen = frozenSet(freeze);
  return Array.from({ length: 7 }, (_, i) => {
    const key = shiftDate(today, i - 6);
    return days[key] ? "🟩" : frozen.has(key) ? "🧊" : "⬜";
  }).join("");
}

/** The Daily share text from daily.ts with this week's row under it. */
export function dailyShareCard(input: {
  date: string;
  seconds: number;
  turns: number;
  streak: number;
  week: string;
}): string {
  return `${dailyShareText(input)}\n${input.week}`;
}

/* ------------------------------------------------------------------------------------------ *
 * Storage
 * ------------------------------------------------------------------------------------------ */

type Store = Pick<Storage, "getItem" | "setItem">;

function store(): Store | null {
  return typeof localStorage === "undefined" ? null : localStorage;
}

export function parseFreeze(raw: string | null): StreakFreeze {
  if (!raw) return FRESH_FREEZE;
  try {
    const parsed = JSON.parse(raw) as Partial<StreakFreeze> | null;
    if (!parsed || typeof parsed !== "object") return FRESH_FREEZE;
    const available = Number(parsed.available);
    const frozen = Array.isArray(parsed.frozen)
      ? [...new Set(parsed.frozen.filter((key): key is string => typeof key === "string" && DATE_KEY.test(key)))].sort()
      : [];
    return {
      available: Number.isFinite(available) ? Math.max(0, Math.min(MAX_FREEZES, Math.floor(available))) : MAX_FREEZES,
      frozen,
    };
  } catch {
    return FRESH_FREEZE;
  }
}

export function readFreeze(storage: Store | null = store()): StreakFreeze {
  if (!storage) return FRESH_FREEZE;
  try {
    return parseFreeze(storage.getItem(FREEZE_KEY));
  } catch {
    return FRESH_FREEZE;
  }
}

export function writeFreeze(freeze: StreakFreeze, storage: Store | null = store()): void {
  try {
    storage?.setItem(FREEZE_KEY, JSON.stringify(freeze));
  } catch {
    // Storage can be full or blocked. The freeze then lasts for this visit only.
  }
}
