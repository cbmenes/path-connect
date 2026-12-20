/**
 * The short "how power works" lesson. Level 1 has a single light and its own house tip, so a
 * brand-new player goes straight to the board; the lesson waits for Level 2, the first board that
 * branches to two lights. It shows once, and never again after it is finished or skipped.
 */
const STORAGE_KEY = "path-connect-onboarded";

/** The first board that needs the lesson's second card: every light needs its own path. */
export const LESSON_LEVEL = 2;

type Store = Pick<Storage, "getItem" | "setItem">;

function store(): Store | null {
  return typeof localStorage === "undefined" ? null : localStorage;
}

/**
 * True when `level` is the lesson's board, reached for the first time (nothing past it opened)
 * by a player who has not seen the lesson yet.
 */
export function lessonDue(level: number, unlocked: number, storage: Store | null = store()): boolean {
  if (!storage || level !== LESSON_LEVEL || unlocked > LESSON_LEVEL) return false;
  try {
    return storage.getItem(STORAGE_KEY) === null;
  } catch {
    return false;
  }
}

export function markOnboarded(storage: Store | null = store()): void {
  try {
    storage?.setItem(STORAGE_KEY, "1");
  } catch {
    // Private browsing can refuse storage. The lesson then shows once per visit.
  }
}

/** The "Flow starts from the house" tip on level 1. It shows until the player turns a tile or leaves the level. */
const SOURCE_TIP_KEY = "path-connect-source-tip";

export function needsSourceTip(storage: Store | null = store()): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(SOURCE_TIP_KEY) === null;
  } catch {
    return false;
  }
}

export function markSourceTipSeen(storage: Store | null = store()): void {
  try {
    storage?.setItem(SOURCE_TIP_KEY, "1");
  } catch {
    // Same as the lesson: without storage the tip can come back next visit.
  }
}

/**
 * The Route 66 welcome card shows once, for a player who has not solved a level yet. The full
 * three-scene intro stays one tap away under Replay intro in Settings.
 */
export function shouldPlayIntro(unlocked: number, introSeen: boolean): boolean {
  return unlocked <= 1 && !introSeen;
}

export type LaunchScreen = "intro" | "puzzle" | "town";

/**
 * Where the app opens. A brand-new player gets the welcome card and lands on Level 1, and a player
 * who has not solved Level 1 yet goes straight back to it. Everyone else opens on their town map.
 */
export function launchScreen(unlocked: number, introSeen: boolean): LaunchScreen {
  if (shouldPlayIntro(unlocked, introSeen)) return "intro";
  return unlocked <= 1 ? "puzzle" : "town";
}
