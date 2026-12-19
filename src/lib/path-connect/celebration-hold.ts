/**
 * Building and town celebrations hold back the interstitial break and the rating prompt. The
 * game raises the hold when a win queues a building or town moment and lowers it when the last
 * moment closes; anything queued with `whenClear` meanwhile runs then, in order.
 */
export interface CelebrationHold {
  readonly active: boolean;
  begin(): void;
  end(): void;
  /** Runs `action` now when nothing is celebrating, otherwise once the hold ends. */
  whenClear(action: () => void): void;
  /** Drops queued actions without running them, for a new board or a mode switch. */
  clear(): void;
}

export function createCelebrationHold(): CelebrationHold {
  let active = false;
  let queue: (() => void)[] = [];
  return {
    get active() {
      return active;
    },
    begin() {
      active = true;
    },
    end() {
      if (!active) return;
      active = false;
      const run = queue;
      queue = [];
      for (const action of run) action();
    },
    whenClear(action) {
      if (active) queue.push(action);
      else action();
    },
    clear() {
      queue = [];
    },
  };
}
