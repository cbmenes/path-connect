import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { REVIEW_PROMPT_LEVEL, isReviewAvailable, markReviewPrompted, reviewPrompted, shouldAutoPromptReview } from "./review.ts";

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
