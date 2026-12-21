import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EMPTY_STREAK,
  EMPTY_SURGE_DISCOVERY,
  GOLDEN_SPARK_AT,
  STREAK_STORAGE_KEY,
  SURGE_NUDGE_STORAGE_KEY,
  goldenSparkActive,
  markSurgeNudgeSeen,
  markSurgeOpened,
  milestoneReward,
  parseStreak,
  parseSurgeDiscovery,
  readStreak,
  readSurgeDiscovery,
  recordCampaignSolve,
  resetStreakOnHint,
  settleSurgeDiscovery,
  spendHintBank,
  streakWinCallout,
  surgeDotVisible,
  surgeWinNudgeVisible,
  voltagePillLabel,
  voltageTier,
  writeStreak,
  writeSurgeDiscovery,
  type CampaignStreak,
} from "./streak.ts";

function memoryStore() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

function cleanSolve(state: CampaignStreak, levelId: number, firstClear = true) {
  return recordCampaignSolve(state, { levelId, usedHint: false, firstClear });
}

function climb(levels: readonly number[]): CampaignStreak {
  let state = EMPTY_STREAK;
  for (const levelId of levels) state = cleanSolve(state, levelId).state;
  return state;
}

describe("campaign voltage streak", () => {
  it("starts empty and hides the HUD pill until two clean solves", () => {
    assert.deepEqual(EMPTY_STREAK, {
      current: 0,
      bestStreak: 0,
      lastStreakLevelId: null,
      countedLevelIds: [],
      hintBank: 0,
    });
    assert.equal(voltageTier(0), "hidden");
    assert.equal(voltageTier(1), "hidden");
    assert.equal(voltageTier(2), "amber");
    assert.equal(voltageTier(5), "gold");
    assert.equal(voltageTier(10), "spark");
    assert.match(voltagePillLabel(4), /Clean solves in a row · \+1 Free Hint every 5/);
  });

  it("increments on consecutive clean first-time campaign solves", () => {
    const one = cleanSolve(EMPTY_STREAK, 1);
    assert.equal(one.incremented, true);
    assert.equal(one.state.current, 1);
    assert.equal(one.state.bestStreak, 1);
    assert.equal(one.state.lastStreakLevelId, 1);
    assert.deepEqual(one.state.countedLevelIds, [1]);
    assert.equal(one.reward, null);

    const two = cleanSolve(one.state, 2);
    assert.equal(two.state.current, 2);
    assert.equal(two.state.bestStreak, 2);
    const three = cleanSolve(two.state, 3);
    assert.equal(three.state.current, 3);
  });

  it("resets the live streak when a campaign hint is used, and keeps the best", () => {
    const four = climb([1, 2, 3, 4]);
    assert.equal(four.current, 4);
    const reset = resetStreakOnHint(four);
    assert.equal(reset.current, 0);
    assert.equal(reset.bestStreak, 4);
    assert.equal(reset.hintBank, 0);
    assert.equal(resetStreakOnHint(reset), reset);

    const hintedFinish = recordCampaignSolve(four, { levelId: 5, usedHint: true, firstClear: true });
    assert.equal(hintedFinish.incremented, false);
    assert.equal(hintedFinish.state.current, 0);
    assert.equal(hintedFinish.state.bestStreak, 4);
    assert.deepEqual(hintedFinish.state.countedLevelIds, [1, 2, 3, 4, 5]);
    assert.equal(hintedFinish.reward, null);
  });

  it("does not farm streak or hints by replaying a finished level or repeating it back-to-back", () => {
    const five = climb([1, 2, 3, 4, 5]);
    assert.equal(five.current, 5);
    assert.equal(five.hintBank, 1);

    const replay = cleanSolve(five, 5, false);
    assert.equal(replay.incremented, false);
    assert.equal(replay.state.current, 5);
    assert.equal(replay.state.hintBank, 1);
    assert.equal(replay.reward, null);

    const sameLevelAgain = recordCampaignSolve(five, { levelId: 5, usedHint: false, firstClear: true });
    assert.equal(sameLevelAgain.incremented, false);
    assert.equal(sameLevelAgain.state, five);

    const earlierReplay = cleanSolve(five, 2, false);
    assert.equal(earlierReplay.state.current, 5);
    assert.equal(earlierReplay.state.hintBank, 1);
  });

  it("awards +1 free hint at 5, 10 and 15, and unlocks Golden Spark at 10", () => {
    assert.equal(milestoneReward(4), null);
    assert.deepEqual(milestoneReward(5), { streak: 5, hints: 1, goldenSpark: false });
    assert.deepEqual(milestoneReward(10), { streak: 10, hints: 1, goldenSpark: true });
    assert.deepEqual(milestoneReward(15), { streak: 15, hints: 1, goldenSpark: false });
    assert.equal(milestoneReward(11), null);

    let state = EMPTY_STREAK;
    const rewards: number[] = [];
    for (let levelId = 1; levelId <= 15; levelId++) {
      const result = cleanSolve(state, levelId);
      state = result.state;
      if (result.reward) rewards.push(result.reward.streak);
      if (levelId === 5) {
        assert.equal(result.reward?.hints, 1);
        assert.equal(result.reward?.goldenSpark, false);
        assert.equal(state.hintBank, 1);
        assert.equal(goldenSparkActive(state), false);
        assert.equal(streakWinCallout(result.reward!), "⚡ 5-Win Voltage Streak · +1 Free Hint!");
      }
      if (levelId === 9) assert.equal(goldenSparkActive(state), false);
      if (levelId === 10) {
        assert.equal(result.reward?.goldenSpark, true);
        assert.equal(state.hintBank, 2);
        assert.equal(goldenSparkActive(state), true);
        assert.equal(state.current, GOLDEN_SPARK_AT);
        assert.match(streakWinCallout(result.reward!), /Golden Spark Trail/);
      }
      if (levelId === 15) {
        assert.equal(result.reward?.hints, 1);
        assert.equal(state.hintBank, 3);
        assert.equal(goldenSparkActive(state), true);
      }
    }
    assert.deepEqual(rewards, [5, 10, 15]);
    assert.equal(state.bestStreak, 15);
  });

  it("keeps Golden Spark lit only while the live streak stays at 10 or more", () => {
    const ten = climb([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    assert.equal(goldenSparkActive(ten), true);
    const broken = resetStreakOnHint(ten);
    assert.equal(broken.current, 0);
    assert.equal(broken.bestStreak, 10);
    assert.equal(goldenSparkActive(broken), false);
    const rebuilt = cleanSolve(broken, 11).state;
    assert.equal(rebuilt.current, 1);
    assert.equal(goldenSparkActive(rebuilt), false);
  });

  it("spends a banked hint without touching the streak counters", () => {
    const five = climb([1, 2, 3, 4, 5]);
    const spent = spendHintBank(five);
    assert.equal(spent.hintBank, 0);
    assert.equal(spent.current, 5);
    assert.equal(spendHintBank(spent), spent);
  });

  it("persists to localStorage and reads it back", () => {
    const store = memoryStore();
    const ten = climb([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    writeStreak(ten, store);
    assert.ok(store.data.has(STREAK_STORAGE_KEY));
    assert.deepEqual(readStreak(store), ten);
  });

  it("survives missing or corrupt storage", () => {
    assert.deepEqual(parseStreak(null), EMPTY_STREAK);
    assert.deepEqual(parseStreak("{not json"), EMPTY_STREAK);
    assert.equal(parseStreak(JSON.stringify({ current: -4, hintBank: "x" })).current, 0);
    assert.deepEqual(parseStreak(JSON.stringify({ current: 3, countedLevelIds: [2, 2, "x", 1] })).countedLevelIds, [
      1, 2,
    ]);
    assert.equal(parseStreak(JSON.stringify({ current: 7 })).bestStreak, 7);
    assert.deepEqual(readStreak(null), EMPTY_STREAK);
    const broken = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    assert.deepEqual(readStreak(broken), EMPTY_STREAK);
    assert.doesNotThrow(() => writeStreak(EMPTY_STREAK, broken));
  });
});

describe("Power Surge discovery nudge", () => {
  it("shows the amber dot until Surge is opened, and auto-clears after a finished run", () => {
    assert.equal(surgeDotVisible(EMPTY_SURGE_DISCOVERY, 0), true);
    assert.equal(surgeDotVisible(markSurgeOpened(EMPTY_SURGE_DISCOVERY), 0), false);
    assert.equal(surgeDotVisible(EMPTY_SURGE_DISCOVERY, 1), false);
    assert.deepEqual(settleSurgeDiscovery(EMPTY_SURGE_DISCOVERY, 2), { opened: true, nudgeSeen: true });
    assert.deepEqual(settleSurgeDiscovery(EMPTY_SURGE_DISCOVERY, 0), EMPTY_SURGE_DISCOVERY);
  });

  it("offers the Level 3 win-card button only before Surge is opened or the nudge is seen", () => {
    assert.equal(
      surgeWinNudgeVisible({ levelId: 3, discovery: EMPTY_SURGE_DISCOVERY, totalRuns: 0 }),
      true,
    );
    assert.equal(
      surgeWinNudgeVisible({ levelId: 2, discovery: EMPTY_SURGE_DISCOVERY, totalRuns: 0 }),
      false,
    );
    assert.equal(
      surgeWinNudgeVisible({ levelId: 4, discovery: EMPTY_SURGE_DISCOVERY, totalRuns: 0 }),
      false,
    );
    assert.equal(
      surgeWinNudgeVisible({
        levelId: 3,
        discovery: markSurgeNudgeSeen(EMPTY_SURGE_DISCOVERY),
        totalRuns: 0,
      }),
      false,
    );
    assert.equal(
      surgeWinNudgeVisible({
        levelId: 3,
        discovery: markSurgeOpened(EMPTY_SURGE_DISCOVERY),
        totalRuns: 0,
      }),
      false,
    );
    assert.equal(surgeWinNudgeVisible({ levelId: 3, discovery: EMPTY_SURGE_DISCOVERY, totalRuns: 1 }), false);
  });

  it("marks the win-card nudge seen without opening Surge, so the amber dot can stay", () => {
    const dismissed = markSurgeNudgeSeen(EMPTY_SURGE_DISCOVERY);
    assert.deepEqual(dismissed, { opened: false, nudgeSeen: true });
    assert.equal(surgeDotVisible(dismissed, 0), true);
    assert.equal(surgeWinNudgeVisible({ levelId: 3, discovery: dismissed, totalRuns: 0 }), false);
    assert.equal(markSurgeNudgeSeen(dismissed), dismissed);
  });

  it("persists discovery flags and survives corrupt storage", () => {
    const store = memoryStore();
    const opened = markSurgeOpened(EMPTY_SURGE_DISCOVERY);
    writeSurgeDiscovery(opened, store);
    assert.ok(store.data.has(SURGE_NUDGE_STORAGE_KEY));
    assert.deepEqual(readSurgeDiscovery(store), opened);
    assert.deepEqual(parseSurgeDiscovery(null), EMPTY_SURGE_DISCOVERY);
    assert.deepEqual(parseSurgeDiscovery("{nope"), EMPTY_SURGE_DISCOVERY);
    assert.deepEqual(parseSurgeDiscovery(JSON.stringify({ opened: "yes" })), EMPTY_SURGE_DISCOVERY);
    assert.deepEqual(readSurgeDiscovery(null), EMPTY_SURGE_DISCOVERY);
    const broken = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    assert.deepEqual(readSurgeDiscovery(broken), EMPTY_SURGE_DISCOVERY);
    assert.doesNotThrow(() => writeSurgeDiscovery(EMPTY_SURGE_DISCOVERY, broken));
  });
});
