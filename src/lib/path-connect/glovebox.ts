/**
 * The Glovebox: Route 66 keepsakes, Weekend Rally stamps, badges, and board finishes.
 * Everything is read from the other modes' saved records; this module only adds a small
 * localStorage record of what has unlocked (sticky), what the player has already looked at,
 * and which board finish is equipped.
 */

import { GOLDEN_SPARK_AT, STREAK_HINT_EVERY } from "./streak.ts";
import { RALLY_TIERS, type RallyStamp, type WeekendRally } from "./rally.ts";
import { SURGE_RANKS, rankFor, type SurgeRank } from "./surge.ts";
import { JOBS_PER_BUILDING, LEVELS_PER_TOWN, TOWN_COUNT, storyBuilding, storyTown } from "./town-progress.ts";

export const GLOVEBOX_STORAGE_KEY = "path-connect-glovebox";

// ---------------------------------------------------------------------------
// Catalog

export type FinishId = "classic" | "brass" | "blueprint" | "neon" | "midnight";

export const DEFAULT_FINISH: FinishId = "classic";

export interface BoardFinish {
  id: FinishId;
  title: string;
  blurb: string;
  unlock: string;
}

export const BOARD_FINISHES: readonly BoardFinish[] = [
  {
    id: "classic",
    title: "Classic (Default)",
    blurb: "Each Route 66 town's original board finish.",
    unlock: "Yours from day one",
  },
  {
    id: "brass",
    title: "Brass & Copper",
    blurb: "Brushed-brass bezel, slotted copper screws, and machined slate wells that glow gold when powered.",
    unlock: `Restore ${storyBuilding(1).name}`,
  },
  {
    id: "blueprint",
    title: "Architect Blueprint",
    blurb: "Cyanotype sheet with ruler ticks, registration marks, an approval stamp, and bracketed cells.",
    unlock: `Finish 1 Daily or reach Rally Tier 1 (${RALLY_TIERS[0].miles} mi)`,
  },
  {
    id: "neon",
    title: "1950s Neon",
    blurb: "Chrome-trimmed motel marquee with pink and turquoise neon tubes and dark velvet wells.",
    unlock: `Reach Hotwire in Power Surge (${rankMin("hotwire").toLocaleString("en-US")}+ pts)`,
  },
  {
    id: "midnight",
    title: "Midnight Highway",
    blurb: "Dashboard chrome, deco speed stripes, amber road dashes, and rain-slicked asphalt wells.",
    unlock: `Restore all of ${storyTown(1).name} or reach High Voltage (${rankMin("high-voltage").toLocaleString("en-US")}+ pts)`,
  },
];

export type KeepsakeKind = "matchbook" | "postcard";

export interface Keepsake {
  id: string;
  kind: KeepsakeKind;
  title: string;
  /** Small caption printed on the card, e.g. the town's region. */
  caption: string;
  unlock: string;
  /** Campaign levels solved that earn it. */
  levels: number;
  town: number;
}

function buildingKeepsake(number: number, title: string): Keepsake {
  const building = storyBuilding(number);
  const town = Math.ceil(number / 5);
  return {
    id: `keepsake:building-${number}`,
    kind: "matchbook",
    title,
    caption: `${building.name} · ${storyTown(town).name}`,
    unlock: `Restore ${building.name} in ${storyTown(town).name}`,
    levels: number * JOBS_PER_BUILDING,
    town,
  };
}

function townKeepsake(town: number): Keepsake {
  const info = storyTown(town);
  return {
    id: `keepsake:town-${town}`,
    kind: "postcard",
    title: `Greetings from ${info.name}`,
    caption: info.region,
    unlock: `Restore every building in ${info.name}`,
    levels: town * LEVELS_PER_TOWN,
    town,
  };
}

/** Ordered by when they unlock along the route. */
export const KEEPSAKES: readonly Keepsake[] = [
  buildingKeepsake(1, `${storyBuilding(1).name} Matchbook`),
  buildingKeepsake(3, `${storyBuilding(3).name} Matchbook`),
  townKeepsake(1),
  buildingKeepsake(9, `${storyBuilding(9).name} Matchbook`),
  ...Array.from({ length: TOWN_COUNT - 1 }, (_, i) => townKeepsake(i + 2)),
].sort((a, b) => a.levels - b.levels);

export type BadgeGroup = "surge" | "voltage";

export interface Badge {
  id: string;
  group: BadgeGroup;
  title: string;
  unlock: string;
}

export const SURGE_BADGES: readonly Badge[] = SURGE_RANKS.map((rank) => ({
  id: `badge:surge-${rank.id}`,
  group: "surge",
  title: rank.title,
  unlock: rank.min === 0 ? "Finish a Power Surge run" : `Score ${rank.min.toLocaleString("en-US")}+ in one Surge run`,
}));

export const VOLTAGE_BADGES: readonly Badge[] = [
  {
    id: "badge:voltage-5",
    group: "voltage",
    title: `${STREAK_HINT_EVERY}-Win Streak`,
    unlock: `${STREAK_HINT_EVERY} clean campaign solves in a row`,
  },
  {
    id: "badge:voltage-10",
    group: "voltage",
    title: `${GOLDEN_SPARK_AT}-Win Golden Spark`,
    unlock: `${GOLDEN_SPARK_AT} clean campaign solves in a row`,
  },
];

export const BADGES: readonly Badge[] = [...SURGE_BADGES, ...VOLTAGE_BADGES];

export const finishItemId = (id: FinishId) => `finish:${id}`;
export const stampItemId = (stamp: Pick<RallyStamp, "weekendKey">) => `stamp:${stamp.weekendKey}`;

/** Every fixed collectible. Rally stamps are open-ended and counted on top. */
export const FIXED_ITEM_IDS: readonly string[] = [
  ...KEEPSAKES.map((k) => k.id),
  ...BADGES.map((b) => b.id),
  ...BOARD_FINISHES.map((f) => finishItemId(f.id)),
];

function rankMin(id: SurgeRank["id"]): number {
  return SURGE_RANKS.find((rank) => rank.id === id)?.min ?? 0;
}

// ---------------------------------------------------------------------------
// Evaluation

/** What the other modes have saved, gathered by the game. */
export interface GloveboxSnapshot {
  /** Campaign levels solved, 0–320. */
  completed: number;
  /** Daily puzzles finished on distinct days. */
  dailyDays: number;
  surgeBest: number;
  surgeRuns: number;
  bestStreak: number;
  hintBank: number;
  rally: Pick<WeekendRally, "miles" | "claimedTiers" | "stamps">;
}

export const EMPTY_SNAPSHOT: GloveboxSnapshot = {
  completed: 0,
  dailyDays: 0,
  surgeBest: 0,
  surgeRuns: 0,
  bestStreak: 0,
  hintBank: 0,
  rally: { miles: 0, claimedTiers: [], stamps: [] },
};

export function finishEarned(id: FinishId, snap: GloveboxSnapshot): boolean {
  switch (id) {
    case "classic":
      return true;
    case "brass":
      return snap.completed >= JOBS_PER_BUILDING;
    case "blueprint":
      return (
        snap.dailyDays >= 1 ||
        snap.rally.miles >= RALLY_TIERS[0].miles ||
        snap.rally.claimedTiers.length > 0 ||
        snap.rally.stamps.length > 0
      );
    case "neon":
      return snap.surgeBest >= rankMin("hotwire");
    case "midnight":
      return snap.completed >= LEVELS_PER_TOWN || snap.surgeBest >= rankMin("high-voltage");
  }
}

function badgeEarned(badge: Badge, snap: GloveboxSnapshot): boolean {
  if (badge.id === "badge:voltage-5") return snap.bestStreak >= STREAK_HINT_EVERY;
  if (badge.id === "badge:voltage-10") return snap.bestStreak >= GOLDEN_SPARK_AT;
  const rank = SURGE_RANKS.find((item) => badge.id === `badge:surge-${item.id}`);
  if (!rank) return false;
  if (rank.min === 0) return snap.surgeRuns > 0 || snap.surgeBest > 0;
  return snap.surgeBest >= rank.min;
}

/** Ids earned right now, in catalog order. Rally stamps come last, oldest first. */
export function earnedIds(snap: GloveboxSnapshot): string[] {
  const ids: string[] = [];
  for (const keepsake of KEEPSAKES) if (snap.completed >= keepsake.levels) ids.push(keepsake.id);
  for (const badge of BADGES) if (badgeEarned(badge, snap)) ids.push(badge.id);
  for (const finish of BOARD_FINISHES) if (finishEarned(finish.id, snap)) ids.push(finishItemId(finish.id));
  for (const stamp of snap.rally.stamps) ids.push(stampItemId(stamp));
  return ids;
}

// ---------------------------------------------------------------------------
// Saved record

export interface GloveboxState {
  /** Sticky: an id stays unlocked even if its source resets (a new rally weekend). */
  unlocked: string[];
  /** Ids the player has already seen in the open Glovebox. */
  seen: string[];
  finish: FinishId;
}

export const EMPTY_GLOVEBOX: GloveboxState = {
  unlocked: [finishItemId(DEFAULT_FINISH)],
  seen: [finishItemId(DEFAULT_FINISH)],
  finish: DEFAULT_FINISH,
};

const FINISH_IDS = new Set<string>(BOARD_FINISHES.map((f) => f.id));

export function isFinishId(value: unknown): value is FinishId {
  return typeof value === "string" && FINISH_IDS.has(value);
}

function uniqueIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const ids = new Set<string>();
  for (const item of value) if (typeof item === "string" && item.trim() !== "") ids.add(item);
  return [...ids];
}

function withDefault(ids: string[]): string[] {
  const id = finishItemId(DEFAULT_FINISH);
  return ids.includes(id) ? ids : [id, ...ids];
}

export function parseGlovebox(raw: string | null): GloveboxState {
  if (!raw) return EMPTY_GLOVEBOX;
  try {
    const parsed = JSON.parse(raw) as Partial<GloveboxState> | null;
    if (!parsed || typeof parsed !== "object") return EMPTY_GLOVEBOX;
    const unlocked = withDefault(uniqueIds(parsed.unlocked));
    const seen = withDefault(uniqueIds(parsed.seen));
    const finish = isFinishId(parsed.finish) && unlocked.includes(finishItemId(parsed.finish)) ? parsed.finish : DEFAULT_FINISH;
    return { unlocked, seen, finish };
  } catch {
    return EMPTY_GLOVEBOX;
  }
}

type Store = Pick<Storage, "getItem" | "setItem">;

function defaultStore(): Store | null {
  return typeof localStorage === "undefined" ? null : localStorage;
}

export function readGlovebox(storage: Store | null = defaultStore()): GloveboxState {
  if (!storage) return EMPTY_GLOVEBOX;
  try {
    return parseGlovebox(storage.getItem(GLOVEBOX_STORAGE_KEY));
  } catch {
    return EMPTY_GLOVEBOX;
  }
}

export function writeGlovebox(state: GloveboxState, storage: Store | null = defaultStore()): void {
  try {
    storage?.setItem(GLOVEBOX_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The Glovebox then lasts for this visit only.
  }
}

export interface GloveboxSettle {
  state: GloveboxState;
  /** Ids that unlocked in this settle, in catalog order. */
  newly: string[];
}

/** Adds anything newly earned. Earlier unlocks are never taken away. */
export function settleGlovebox(state: GloveboxState, snap: GloveboxSnapshot): GloveboxSettle {
  const have = new Set(state.unlocked);
  const newly = earnedIds(snap).filter((id) => !have.has(id));
  if (newly.length === 0) return { state, newly };
  return { state: { ...state, unlocked: [...state.unlocked, ...newly] }, newly };
}

export function unreadIds(state: GloveboxState): string[] {
  const seen = new Set(state.seen);
  return state.unlocked.filter((id) => !seen.has(id));
}

export function hasUnread(state: GloveboxState): boolean {
  return unreadIds(state).length > 0;
}

/** Opening the Glovebox clears the dot. */
export function markAllSeen(state: GloveboxState): GloveboxState {
  if (!hasUnread(state)) return state;
  return { ...state, seen: [...state.unlocked] };
}

export function finishUnlocked(state: GloveboxState, id: FinishId): boolean {
  return state.unlocked.includes(finishItemId(id));
}

/** Equips a finish the player owns. A locked one leaves the state unchanged. */
export function equipFinish(state: GloveboxState, id: FinishId): GloveboxState {
  if (state.finish === id || !finishUnlocked(state, id)) return state;
  return { ...state, finish: id };
}

// ---------------------------------------------------------------------------
// Unlock toast

export interface UnlockToast {
  kind: "finish" | "keepsake";
  id: string;
  title: string;
  detail: string;
  action: string;
  /** Set for a finish, so the toast can equip it in one tap. */
  finish: FinishId | null;
  /** A keepsake that unlocked alongside the finish. */
  also: string | null;
}

/** A new board finish wins over a keepsake. Stamps and badges only light the dot. */
export function unlockToast(newly: readonly string[]): UnlockToast | null {
  const finish = BOARD_FINISHES.find((f) => f.id !== DEFAULT_FINISH && newly.includes(finishItemId(f.id)));
  const keepsake = KEEPSAKES.find((k) => newly.includes(k.id));
  if (finish) {
    return {
      kind: "finish",
      id: finishItemId(finish.id),
      title: "New Board Finish Unlocked",
      detail: finish.title,
      action: "Equip Now",
      finish: finish.id,
      also: keepsake ? `+ ${keepsake.title} in your Glovebox` : null,
    };
  }
  if (keepsake) {
    return {
      kind: "keepsake",
      id: keepsake.id,
      title: "New Keepsake in your Glovebox!",
      detail: keepsake.title,
      action: "Open Glovebox",
      finish: null,
      also: null,
    };
  }
  return null;
}

// ---------------------------------------------------------------------------
// Summary strip

export interface GloveboxSummary {
  hintBank: number;
  bestStreak: number;
  surgeBest: number;
  surgeRank: SurgeRank | null;
  unlocked: number;
  total: number;
}

export function gloveboxSummary(state: GloveboxState, snap: GloveboxSnapshot): GloveboxSummary {
  const have = new Set(state.unlocked);
  const fixed = FIXED_ITEM_IDS.filter((id) => have.has(id)).length;
  const stamps = state.unlocked.filter((id) => id.startsWith("stamp:")).length;
  return {
    hintBank: snap.hintBank,
    bestStreak: snap.bestStreak,
    surgeBest: snap.surgeBest,
    surgeRank: snap.surgeRuns > 0 || snap.surgeBest > 0 ? rankFor(snap.surgeBest) : null,
    unlocked: fixed + stamps,
    total: FIXED_ITEM_IDS.length + stamps,
  };
}

// ---------------------------------------------------------------------------
// QA preview: `?glovebox=demo` shows everything unlocked without saving.

export function gloveboxDemoFromSearch(search: string): boolean {
  const query = search.startsWith("?") ? search.slice(1) : search;
  return new URLSearchParams(query).get("glovebox") === "demo";
}

export const DEMO_STAMPS: readonly RallyStamp[] = [
  { weekendKey: "2026-11-27", title: "Mojave Run", earnedAt: "2026-11-29T19:20:00.000Z", miles: 150 },
  { weekendKey: "2026-12-11", title: "Neon Mile", earnedAt: "2026-12-13T21:05:00.000Z", miles: 165 },
];

/** Real progress plus every fixed item and two sample stamps. The equipped finish stays the player's. */
export function demoGlovebox(state: GloveboxState, stamps: readonly RallyStamp[]): {
  state: GloveboxState;
  stamps: RallyStamp[];
} {
  const allStamps = stamps.length > 0 ? [...stamps] : [...DEMO_STAMPS];
  const unlocked = [...new Set([...state.unlocked, ...FIXED_ITEM_IDS, ...allStamps.map(stampItemId)])];
  return { state: { ...state, unlocked }, stamps: allStamps };
}

/** "Nov 29, 2026" in the player's local time, or the weekend's Friday when the timestamp is bad. */
export function stampDateLabel(stamp: RallyStamp): string {
  const at = new Date(stamp.earnedAt);
  const date = Number.isNaN(at.getTime()) ? new Date(`${stamp.weekendKey}T12:00:00`) : at;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
