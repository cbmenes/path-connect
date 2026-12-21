/**
 * Weekend Road Rally: a Friday–Sunday cross-mode challenge stored in localStorage.
 * Campaign, Daily, and Power Surge award Rally Miles. Milestone hints land in the
 * existing campaign `hintBank`. Rally Stamps stay in `stamps` for the Glovebox.
 */

import { readStreak, writeStreak, type CampaignStreak } from "./streak.ts";

export const RALLY_STORAGE_KEY = "path-connect-weekend-rally";

export const RALLY_CAMPAIGN_MILES = 10;
export const RALLY_DAILY_MILES = 15;
export const RALLY_SURGE_BOARD_MILES = 2;
export const RALLY_GOAL_MILES = 150;

export const RALLY_THEMES = [
  "Mojave Run",
  "Neon Mile",
  "Canyon Cruise",
  "Diner Dash",
  "Bluebird Loop",
  "Starlight Drive",
  "Red Rock Sprint",
  "Sunset Strip",
] as const;

export type RallyTheme = (typeof RALLY_THEMES)[number];

export const RALLY_TIERS = [
  { id: 1, miles: 30, hints: 1, stamp: false, label: "30 mi · +1 Hint" },
  { id: 2, miles: 80, hints: 1, stamp: false, label: "80 mi · +1 Hint" },
  { id: 3, miles: 150, hints: 1, stamp: true, label: "150 mi · +1 Hint + Rally Stamp" },
] as const;

export type RallyTierId = (typeof RALLY_TIERS)[number]["id"];

export interface RallyStamp {
  weekendKey: string;
  title: string;
  earnedAt: string;
  miles: number;
}

export interface WeekendRally {
  /** Friday local date of the live weekend, or null between rallies. */
  weekendKey: string | null;
  miles: number;
  claimedTiers: RallyTierId[];
  stamps: RallyStamp[];
  lastCampaignLevelId: number | null;
  countedCampaignLevelIds: number[];
  dailyAwardedKeys: string[];
}

export const EMPTY_RALLY: WeekendRally = {
  weekendKey: null,
  miles: 0,
  claimedTiers: [],
  stamps: [],
  lastCampaignLevelId: null,
  countedCampaignLevelIds: [],
  dailyAwardedKeys: [],
};

export interface RallyAward {
  miles: number;
  source: "campaign" | "daily" | "surge";
}

export interface RallyClaim {
  tier: RallyTierId;
  miles: number;
  hints: number;
  stamp: RallyStamp | null;
  callout: string;
}

export interface RallyAwardResult {
  state: WeekendRally;
  awarded: RallyAward | null;
  claims: RallyClaim[];
  hintsGranted: number;
  stamp: RallyStamp | null;
}

type Store = Pick<Storage, "getItem" | "setItem">;

const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;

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

function uniqueDateKeys(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const keys = new Set<string>();
  for (const item of value) {
    if (typeof item === "string" && DATE_KEY.test(item)) keys.add(item);
  }
  return [...keys].sort();
}

function uniqueTiers(value: unknown): RallyTierId[] {
  if (!Array.isArray(value)) return [];
  const ids = new Set<RallyTierId>();
  for (const item of value) {
    if (item === 1 || item === 2 || item === 3) ids.add(item);
  }
  return [...ids].sort((a, b) => a - b);
}

function parseStamp(value: unknown): RallyStamp | null {
  if (!value || typeof value !== "object") return null;
  const stamp = value as Partial<RallyStamp>;
  if (typeof stamp.weekendKey !== "string" || !DATE_KEY.test(stamp.weekendKey)) return null;
  if (typeof stamp.title !== "string" || stamp.title.trim() === "") return null;
  if (typeof stamp.earnedAt !== "string" || stamp.earnedAt.trim() === "") return null;
  return {
    weekendKey: stamp.weekendKey,
    title: stamp.title,
    earnedAt: stamp.earnedAt,
    miles: count(stamp.miles),
  };
}

function uniqueStamps(value: unknown): RallyStamp[] {
  if (!Array.isArray(value)) return [];
  const byKey = new Map<string, RallyStamp>();
  for (const item of value) {
    const stamp = parseStamp(item);
    if (stamp && !byKey.has(stamp.weekendKey)) byKey.set(stamp.weekendKey, stamp);
  }
  return [...byKey.values()].sort((a, b) => a.weekendKey.localeCompare(b.weekendKey));
}

/** The player's own calendar date, matching the Daily's local midnight. */
export function localDateKey(now: Date): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function localMidnight(now: Date): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function addLocalDays(day: Date, days: number): Date {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate() + days);
}

/** Friday 00:00 through Sunday 23:59 in the player's local time. */
export function isRallyWeekend(now: Date): boolean {
  const day = now.getDay();
  return day === 5 || day === 6 || day === 0;
}

export function rallyPreviewFromSearch(search: string): boolean {
  const query = search.startsWith("?") ? search.slice(1) : search;
  return new URLSearchParams(query).get("rally") === "1";
}

export function rallyIsActive(now: Date, preview = false): boolean {
  return preview || isRallyWeekend(now);
}

/**
 * Friday of the live weekend. On a weekday preview, this is the upcoming Friday
 * so QA can open the current or next rally on any day.
 */
export function weekendFriday(now: Date, preview = false): Date | null {
  const today = localMidnight(now);
  const day = today.getDay();
  if (day === 5) return today;
  if (day === 6) return addLocalDays(today, -1);
  if (day === 0) return addLocalDays(today, -2);
  if (!preview) return null;
  return addLocalDays(today, (5 - day + 7) % 7);
}

export function weekendKeyFor(now: Date, preview = false): string | null {
  const friday = weekendFriday(now, preview);
  return friday ? localDateKey(friday) : null;
}

function weekIndex(weekendKey: string): number {
  const [year, month, day] = weekendKey.split("-").map(Number);
  const utc = Date.UTC(year!, (month ?? 1) - 1, day ?? 1);
  return Math.floor(utc / 86_400_000 / 7);
}

/** Deterministic Route 66 rally name for a weekend key. */
export function rallyTitle(weekendKey: string): RallyTheme {
  if (!DATE_KEY.test(weekendKey)) return RALLY_THEMES[0];
  const index = ((weekIndex(weekendKey) % RALLY_THEMES.length) + RALLY_THEMES.length) % RALLY_THEMES.length;
  return RALLY_THEMES[index]!;
}

/** Sunday 23:59:59.999 local time of the weekend that starts on `weekendKey`. */
export function rallyEndsAt(weekendKey: string): Date | null {
  if (!DATE_KEY.test(weekendKey)) return null;
  const [year, month, day] = weekendKey.split("-").map(Number);
  return new Date(year!, (month ?? 1) - 1, (day ?? 1) + 2, 23, 59, 59, 999);
}

export function rallyCountdown(now: Date, weekendKey: string): { endsLabel: string; leftLabel: string; msLeft: number } {
  const ends = rallyEndsAt(weekendKey);
  const endsLabel = "Ends Sun 11:59 PM";
  if (!ends) return { endsLabel, leftLabel: "", msLeft: 0 };
  const msLeft = Math.max(0, ends.getTime() - now.getTime());
  const hours = Math.floor(msLeft / 3_600_000);
  const minutes = Math.floor((msLeft % 3_600_000) / 60_000);
  const leftLabel = hours >= 1 ? `${hours}h left` : `${Math.max(1, minutes)}m left`;
  if (msLeft <= 0) return { endsLabel, leftLabel: "Ended", msLeft: 0 };
  return { endsLabel, leftLabel, msLeft };
}

export function rallyStripLabel(state: WeekendRally, title: string): string {
  if (state.miles >= RALLY_GOAL_MILES) return `Rally Complete ✓`;
  return `${title} · ${state.miles}/${RALLY_GOAL_MILES} mi`;
}

export function rallyHowMilesWork(): string {
  return "Campaign +10 mi · Daily +15 mi · Surge +2 mi/board";
}

export function rallyTierCallout(claim: RallyClaim): string {
  if (claim.stamp) return `Rally Tier ${claim.tier} (${claim.miles} mi) · +1 Free Hint + Rally Stamp!`;
  return `Rally Tier ${claim.tier} (${claim.miles} mi) · +1 Free Hint!`;
}

function emptyWeekend(weekendKey: string | null, stamps: RallyStamp[]): WeekendRally {
  return {
    weekendKey,
    miles: 0,
    claimedTiers: [],
    stamps,
    lastCampaignLevelId: null,
    countedCampaignLevelIds: [],
    dailyAwardedKeys: [],
  };
}

/**
 * Aligns saved progress with the live weekend. A new weekend, or Monday after a
 * rally, clears miles and claimed tiers. Earned stamps stay.
 */
export function settleRally(state: WeekendRally, now: Date, preview = false): WeekendRally {
  const stamps = uniqueStamps(state.stamps);
  if (!rallyIsActive(now, preview)) {
    if (
      state.weekendKey === null &&
      state.miles === 0 &&
      state.claimedTiers.length === 0 &&
      state.lastCampaignLevelId === null &&
      state.countedCampaignLevelIds.length === 0 &&
      state.dailyAwardedKeys.length === 0 &&
      stamps === state.stamps
    ) {
      return state.stamps === stamps ? state : { ...state, stamps };
    }
    return emptyWeekend(null, stamps);
  }
  const key = weekendKeyFor(now, preview);
  if (!key) return emptyWeekend(null, stamps);
  if (state.weekendKey === key) {
    return stamps === state.stamps ? state : { ...state, stamps };
  }
  return emptyWeekend(key, stamps);
}

function withCountedLevel(state: WeekendRally, levelId: number): number[] {
  if (state.countedCampaignLevelIds.includes(levelId)) return state.countedCampaignLevelIds;
  return [...state.countedCampaignLevelIds, levelId].sort((a, b) => a - b);
}

function claimReachedTiers(state: WeekendRally, now: Date): { state: WeekendRally; claims: RallyClaim[] } {
  const claims: RallyClaim[] = [];
  let next = state;
  for (const tier of RALLY_TIERS) {
    if (next.miles < tier.miles || next.claimedTiers.includes(tier.id)) continue;
    let stamp: RallyStamp | null = null;
    if (tier.stamp && next.weekendKey) {
      const already = next.stamps.find((item) => item.weekendKey === next.weekendKey);
      stamp =
        already ??
        ({
          weekendKey: next.weekendKey,
          title: rallyTitle(next.weekendKey),
          earnedAt: now.toISOString(),
          miles: next.miles,
        } satisfies RallyStamp);
      if (!already) next = { ...next, stamps: uniqueStamps([...next.stamps, stamp]) };
    }
    const claim: RallyClaim = {
      tier: tier.id,
      miles: tier.miles,
      hints: tier.hints,
      stamp,
      callout: "",
    };
    claim.callout = rallyTierCallout(claim);
    claims.push(claim);
    next = { ...next, claimedTiers: uniqueTiers([...next.claimedTiers, tier.id]) };
  }
  return { state: next, claims };
}

function applyMiles(
  state: WeekendRally,
  miles: number,
  source: RallyAward["source"],
  now: Date,
  preview: boolean,
): RallyAwardResult {
  const settled = settleRally(state, now, preview);
  if (!rallyIsActive(now, preview) || miles <= 0) {
    return { state: settled, awarded: null, claims: [], hintsGranted: 0, stamp: null };
  }
  const withMiles = { ...settled, miles: settled.miles + miles };
  const claimed = claimReachedTiers(withMiles, now);
  const hintsGranted = claimed.claims.reduce((sum, claim) => sum + claim.hints, 0);
  const stamp = claimed.claims.find((claim) => claim.stamp)?.stamp ?? null;
  return {
    state: claimed.state,
    awarded: { miles, source },
    claims: claimed.claims,
    hintsGranted,
    stamp,
  };
}

export interface CampaignRallyInput {
  levelId: number;
  /** True only on the first completion of this campaign level. */
  firstClear: boolean;
  now: Date;
  preview?: boolean;
}

/**
 * Campaign clear: +10 mi on a first-time / normal clear. Replays and a
 * back-to-back repeat of the same level never award, so miles cannot be farmed.
 */
export function awardCampaignRally(state: WeekendRally, input: CampaignRallyInput): RallyAwardResult {
  const preview = input.preview === true;
  const settled = settleRally(state, input.now, preview);
  const levelId = levelIdOf(input.levelId);
  if (!rallyIsActive(input.now, preview) || levelId === null) {
    return { state: settled, awarded: null, claims: [], hintsGranted: 0, stamp: null };
  }
  const farmed =
    !input.firstClear || settled.lastCampaignLevelId === levelId || settled.countedCampaignLevelIds.includes(levelId);
  if (farmed) return { state: settled, awarded: null, claims: [], hintsGranted: 0, stamp: null };
  const marked: WeekendRally = {
    ...settled,
    lastCampaignLevelId: levelId,
    countedCampaignLevelIds: withCountedLevel(settled, levelId),
  };
  return applyMiles(marked, RALLY_CAMPAIGN_MILES, "campaign", input.now, preview);
}

export interface DailyRallyInput {
  dateKey: string;
  /** True only on the day's first finish, the one Daily already counts. */
  counted: boolean;
  now: Date;
  preview?: boolean;
}

/** Daily clear: +15 mi once per local day. Practice replays stay quiet. */
export function awardDailyRally(state: WeekendRally, input: DailyRallyInput): RallyAwardResult {
  const preview = input.preview === true;
  const settled = settleRally(state, input.now, preview);
  if (!rallyIsActive(input.now, preview) || !input.counted || !DATE_KEY.test(input.dateKey)) {
    return { state: settled, awarded: null, claims: [], hintsGranted: 0, stamp: null };
  }
  if (settled.dailyAwardedKeys.includes(input.dateKey)) {
    return { state: settled, awarded: null, claims: [], hintsGranted: 0, stamp: null };
  }
  const marked = { ...settled, dailyAwardedKeys: uniqueDateKeys([...settled.dailyAwardedKeys, input.dateKey]) };
  return applyMiles(marked, RALLY_DAILY_MILES, "daily", input.now, preview);
}

export interface SurgeRallyInput {
  now: Date;
  preview?: boolean;
}

/** Power Surge: +2 mi each time a board is cleared. */
export function awardSurgeBoardRally(state: WeekendRally, input: SurgeRallyInput): RallyAwardResult {
  const preview = input.preview === true;
  return applyMiles(state, RALLY_SURGE_BOARD_MILES, "surge", input.now, preview);
}

/** Adds rally hint rewards into the existing campaign hint bank. */
export function grantRallyHints(hints: number, storage: Store | null = defaultStore()): CampaignStreak {
  const streak = readStreak(storage);
  if (hints <= 0) return streak;
  const next = { ...streak, hintBank: streak.hintBank + hints };
  writeStreak(next, storage);
  return next;
}

export function parseRally(raw: string | null): WeekendRally {
  if (!raw) return EMPTY_RALLY;
  try {
    const parsed = JSON.parse(raw) as Partial<WeekendRally> | null;
    if (!parsed || typeof parsed !== "object") return EMPTY_RALLY;
    const weekendKey = typeof parsed.weekendKey === "string" && DATE_KEY.test(parsed.weekendKey) ? parsed.weekendKey : null;
    return {
      weekendKey,
      miles: count(parsed.miles),
      claimedTiers: uniqueTiers(parsed.claimedTiers),
      stamps: uniqueStamps(parsed.stamps),
      lastCampaignLevelId: levelIdOf(parsed.lastCampaignLevelId),
      countedCampaignLevelIds: uniqueLevelIds(parsed.countedCampaignLevelIds),
      dailyAwardedKeys: uniqueDateKeys(parsed.dailyAwardedKeys),
    };
  } catch {
    return EMPTY_RALLY;
  }
}

export function readRally(storage: Store | null = defaultStore()): WeekendRally {
  if (!storage) return EMPTY_RALLY;
  try {
    return parseRally(storage.getItem(RALLY_STORAGE_KEY));
  } catch {
    return EMPTY_RALLY;
  }
}

export function writeRally(state: WeekendRally, storage: Store | null = defaultStore()): void {
  try {
    storage?.setItem(RALLY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The rally then lasts for this visit only.
  }
}

export function readRallyStamps(storage: Store | null = defaultStore()): RallyStamp[] {
  return readRally(storage).stamps;
}

/** Hint-button copy: always show the banked count, and say which hint is next. */
export function hintBankButtonCopy(input: {
  hintBank: number;
  boardFreeLeft: boolean;
  nextUsesBank: boolean;
  offer: "free" | "ad" | "none";
}): { visible: string; aria: string; bankCount: number | null; showFree: boolean } {
  const bankCount = input.hintBank > 0 ? input.hintBank : null;
  const showFree = input.boardFreeLeft && input.offer === "free" && !input.nextUsesBank;
  if (input.nextUsesBank && bankCount !== null) {
    return {
      visible: `Hint · ${bankCount}`,
      aria: `Hint, ${bankCount} banked free ${bankCount === 1 ? "hint" : "hints"}. Next hint uses a banked hint.`,
      bankCount,
      showFree: false,
    };
  }
  if (bankCount !== null && showFree) {
    return {
      visible: `Hint · ${bankCount}`,
      aria: `Hint, one free on this board. ${bankCount} banked free ${bankCount === 1 ? "hint" : "hints"} after that.`,
      bankCount,
      showFree: true,
    };
  }
  if (bankCount !== null) {
    return {
      visible: `Hint · ${bankCount}`,
      aria:
        input.offer === "ad"
          ? `Hint, watch an ad for one more. ${bankCount} banked free ${bankCount === 1 ? "hint" : "hints"} saved.`
          : `Hint, ${bankCount} banked free ${bankCount === 1 ? "hint" : "hints"}.`,
      bankCount,
      showFree: false,
    };
  }
  if (input.offer === "free") return { visible: "Hint", aria: "Hint, one free", bankCount: null, showFree: true };
  if (input.offer === "ad") return { visible: "Hint", aria: "Hint, watch an ad for one more", bankCount: null, showFree: false };
  return { visible: "Hint", aria: "Hint, none left", bankCount: null, showFree: false };
}
