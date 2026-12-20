import assert from "node:assert/strict";
import test from "node:test";
import {
  LESSON_LEVEL,
  launchScreen,
  lessonDue,
  markOnboarded,
  markSourceTipSeen,
  needsSourceTip,
  shouldPlayIntro,
} from "./onboarding.ts";

function memory(seed: Record<string, string> = {}) {
  const data = new Map(Object.entries(seed));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

test("a brand-new player meets the lesson on Level 1", () => {
  assert.equal(LESSON_LEVEL, 1);
  assert.equal(lessonDue(1, 1, memory()), true);
});

test("the lesson is not held back for Level 2", () => {
  const progress = memory({ "path-connect-progress": '{"level":2,"unlocked":2}' });
  assert.equal(lessonDue(2, 2, progress), false);
  assert.equal(lessonDue(2, 2, memory()), false);
});

test("the lesson shows only once", () => {
  const storage = memory();
  assert.equal(lessonDue(1, 1, storage), true);
  markOnboarded(storage);
  assert.equal(lessonDue(1, 1, storage), false);
  assert.equal(lessonDue(2, 2, storage), false);
});

test("players further along are not interrupted on a Level 1 replay", () => {
  assert.equal(lessonDue(1, 2, memory()), false);
  assert.equal(lessonDue(1, 120, memory()), false);
  assert.equal(lessonDue(5, 5, memory()), false);
});

test("no storage means no lesson", () => {
  assert.equal(lessonDue(1, 1, null), false);
});

test("storage that throws is treated as no lesson", () => {
  const broken = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
  };
  assert.equal(lessonDue(1, 1, broken), false);
  assert.doesNotThrow(() => markOnboarded(broken));
  assert.equal(needsSourceTip(broken), false);
  assert.doesNotThrow(() => markSourceTipSeen(broken));
});

test("the house tip shows once, separately from the lesson", () => {
  const storage = memory();
  markOnboarded(storage);
  assert.equal(needsSourceTip(storage), true);
  markSourceTipSeen(storage);
  assert.equal(needsSourceTip(storage), false);
  assert.equal(needsSourceTip(null), false);
});

test("a brand-new player gets the Route 66 welcome card, then Level 1", () => {
  assert.equal(shouldPlayIntro(1, false), true);
  assert.equal(launchScreen(1, false), "intro");
  assert.equal(launchScreen(1, true), "puzzle");
});

test("players with solved levels open on their town map without the intro", () => {
  assert.equal(shouldPlayIntro(2, false), false);
  assert.equal(launchScreen(2, false), "town");
  assert.equal(launchScreen(200, true), "town");
});
