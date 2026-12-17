import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import {
  REVIEW_PROMPT_LEVEL,
  isReviewAvailable,
  markReviewPrompted,
  readPlayDays,
  recordPlayDay,
  reviewPrompted,
  shouldAutoPromptAndroidReview,
  shouldAutoPromptReview,
  type AndroidReviewState,
} from "./review.ts";
import { interstitialAfterLevel } from "./interstitial.ts";

function useStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("rating prompt", () => {
  afterEach(() => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
  });

  it("prompts after level 15 and never before", () => {
    assert.equal(REVIEW_PROMPT_LEVEL, 15);
    assert.equal(shouldAutoPromptReview(14, true, false), false);
    assert.equal(shouldAutoPromptReview(15, true, false), true);
    assert.equal(shouldAutoPromptReview(40, true, false), true);
    assert.equal(shouldAutoPromptReview(Number.NaN, true, false), false);
  });

  it("prompts once, then stays quiet", () => {
    useStorage();
    assert.equal(reviewPrompted(), false);
    markReviewPrompted();
    assert.equal(reviewPrompted(), true);
    assert.equal(shouldAutoPromptReview(16, true), false);
  });

  it("never prompts on the web", () => {
    useStorage();
    assert.equal(isReviewAvailable(), false);
    assert.equal(shouldAutoPromptReview(20), false);
  });
});

describe("android rating prompt", () => {
  afterEach(() => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
  });

  const base: AndroidReviewState = {
    completedLevel: 9,
    completedCount: 9,
    adBreak: false,
    hintUsed: false,
    returned: true,
    prompted: false,
    android: true,
  };

  it("needs 7 levels and a return day, or 12 levels", () => {
    assert.equal(shouldAutoPromptAndroidReview(base), true);
    assert.equal(shouldAutoPromptAndroidReview({ ...base, completedCount: 6 }), false);
    assert.equal(shouldAutoPromptAndroidReview({ ...base, returned: false }), false);
    assert.equal(shouldAutoPromptAndroidReview({ ...base, completedCount: 12, returned: false }), true);
    assert.equal(shouldAutoPromptAndroidReview({ ...base, completedCount: 11, returned: false }), false);
  });

  it("skips ad breaks, hints, repeats and other platforms", () => {
    assert.equal(shouldAutoPromptAndroidReview({ ...base, adBreak: true }), false);
    assert.equal(shouldAutoPromptAndroidReview({ ...base, hintUsed: true }), false);
    assert.equal(shouldAutoPromptAndroidReview({ ...base, prompted: true }), false);
    assert.equal(shouldAutoPromptAndroidReview({ ...base, android: false }), false);
  });

  it("never lands on a level that has an interstitial", () => {
    for (let level = 7; level <= 60; level++) {
      const state = { ...base, completedLevel: level, completedCount: level, adBreak: interstitialAfterLevel(level) };
      assert.equal(shouldAutoPromptAndroidReview(state), !interstitialAfterLevel(level), "level " + level);
    }
  });

  it("the iOS rule no longer fires on Android", () => {
    assert.equal(shouldAutoPromptReview(20, true, false, true), false);
    assert.equal(shouldAutoPromptReview(20, true, false, false), true);
  });

  it("records a return on a later calendar day", () => {
    useStorage();
    assert.equal(recordPlayDay("2026-12-15", false), null);
    assert.equal(readPlayDays(), null);
    assert.deepEqual(recordPlayDay("2026-12-15", true), { first: "2026-12-15", returned: false });
    assert.deepEqual(recordPlayDay("2026-12-15", true), { first: "2026-12-15", returned: false });
    assert.deepEqual(recordPlayDay("2026-12-16", true), { first: "2026-12-15", returned: true });
    assert.deepEqual(recordPlayDay("2026-12-17", true), { first: "2026-12-15", returned: true });
    assert.deepEqual(readPlayDays(), { first: "2026-12-15", returned: true });
  });
});
