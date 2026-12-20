import assert from "node:assert/strict";
import test from "node:test";
import { EMPTY_STATS, recordFinish, type DailyRun, type DailyStats } from "./daily.ts";
import {
  FRESH_FREEZE,
  bridgedLongest,
  bridgedStreak,
  calendarMonth,
  dailyShareCard,
  earnFreeze,
  finishWithFreeze,
  nextBadge,
  parseFreeze,
  protectMissedDay,
  readFreeze,
  settleWithFreeze,
  streakBadges,
  weekRow,
  writeFreeze,
} from "./daily-streak.ts";

const run: DailyRun = { seconds: 60, turns: 12 };
const days = (...keys: string[]) => Object.fromEntries(keys.map((key) => [key, run]));
const stats = (...keys: string[]): DailyStats => ({ ...EMPTY_STATS, days: days(...keys) });

test("every player starts with one streak freeze", () => {
  assert.deepEqual(FRESH_FREEZE, { available: 1, frozen: [] });
  assert.deepEqual(parseFreeze(null), FRESH_FREEZE);
  assert.deepEqual(parseFreeze("not json"), FRESH_FREEZE);
});

test("a missed yesterday is protected once and the streak carries on", () => {
  const before = stats("2026-12-15", "2026-12-16", "2026-12-17");
  const settled = settleWithFreeze(before, FRESH_FREEZE, "2026-12-19");
  assert.equal(settled.protectedDay, "2026-12-18");
  assert.deepEqual(settled.freeze, { available: 0, frozen: ["2026-12-18"] });
  assert.equal(settled.stats.streak, 3);
  const finished = { ...before.days, "2026-12-19": run };
  assert.equal(bridgedStreak(finished, new Set(settled.freeze.frozen), "2026-12-19"), 4);
});

test("without a freeze a missed day breaks the streak", () => {
  const settled = settleWithFreeze(stats("2026-12-16", "2026-12-17"), { available: 0, frozen: [] }, "2026-12-19");
  assert.equal(settled.protectedDay, null);
  assert.equal(settled.stats.streak, 0);
  assert.equal(settled.stats.longest, 2);
});

test("a freeze never covers two missed days", () => {
  const freeze = protectMissedDay(days("2026-12-16"), FRESH_FREEZE, "2026-12-19");
  assert.equal(freeze, FRESH_FREEZE);
});

test("nothing is spent with no streak to protect or with yesterday finished", () => {
  assert.equal(protectMissedDay({}, FRESH_FREEZE, "2026-12-19"), FRESH_FREEZE);
  assert.equal(protectMissedDay(days("2026-12-18"), FRESH_FREEZE, "2026-12-19"), FRESH_FREEZE);
});

test("settling twice on the same day spends the freeze only once", () => {
  const first = settleWithFreeze(stats("2026-12-17"), FRESH_FREEZE, "2026-12-19");
  const second = settleWithFreeze(first.stats, first.freeze, "2026-12-19");
  assert.equal(second.protectedDay, null);
  assert.deepEqual(second.freeze, first.freeze);
});

test("frozen days bridge the record without counting toward it", () => {
  const frozen = new Set(["2026-12-03"]);
  assert.equal(bridgedLongest(days("2026-12-01", "2026-12-02", "2026-12-04"), frozen), 3);
  assert.equal(bridgedLongest(days("2026-12-01", "2026-12-02", "2026-12-04"), new Set()), 2);
});

test("a 7-day streak earns the freeze back", () => {
  assert.deepEqual(earnFreeze({ available: 0, frozen: ["2026-12-01"] }, 7, true), {
    freeze: { available: 1, frozen: ["2026-12-01"] },
    earned: true,
  });
  assert.equal(earnFreeze({ available: 0, frozen: [] }, 14, true).earned, true);
  assert.equal(earnFreeze({ available: 0, frozen: [] }, 6, true).earned, false);
  assert.equal(earnFreeze({ available: 0, frozen: [] }, 7, false).earned, false);
  assert.equal(earnFreeze(FRESH_FREEZE, 7, true).earned, false);
});

test("a finish after a frozen day counts across it and keeps the milestone", () => {
  const saved = stats("2026-12-15", "2026-12-16");
  const finish = recordFinish(saved, "2026-12-18", run);
  assert.equal(finish.streak, 1);
  const counted = finishWithFreeze(finish, FRESH_FREEZE, "2026-12-18");
  assert.equal(counted.finish.streak, 3);
  assert.equal(counted.finish.milestone, 3);
  assert.deepEqual(counted.freeze.frozen, ["2026-12-17"]);
});

test("the seventh day in a row earns a spent freeze back", () => {
  const keys = ["2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15"];
  const finish = recordFinish(stats(...keys), "2026-12-16", run);
  const counted = finishWithFreeze(finish, { available: 0, frozen: [] }, "2026-12-16");
  assert.equal(counted.finish.streak, 7);
  assert.equal(counted.earnedFreeze, true);
  assert.equal(counted.freeze.available, 1);
});

test("a replay is never a milestone", () => {
  const saved = stats("2026-12-16", "2026-12-17", "2026-12-18");
  const replay = finishWithFreeze(recordFinish(saved, "2026-12-18", run), FRESH_FREEZE, "2026-12-18");
  assert.equal(replay.finish.counted, false);
  assert.equal(replay.finish.milestone, null);
});

test("3, 7 and 30-day badges follow the longest streak", () => {
  assert.deepEqual(streakBadges(7), [
    { days: 3, earned: true },
    { days: 7, earned: true },
    { days: 30, earned: false },
  ]);
  assert.equal(nextBadge(0), 3);
  assert.equal(nextBadge(3), 7);
  assert.equal(nextBadge(30), null);
});

test("the calendar lays out the current month with every finished and frozen day", () => {
  const month = calendarMonth(days("2026-12-01", "2026-12-02", "2026-11-30"), { available: 0, frozen: ["2026-12-03"] }, "2026-12-05");
  assert.equal(month.label, "December 2026");
  assert.equal(month.leading, 2);
  assert.equal(month.days.length, 31);
  assert.equal(month.done, 2);
  assert.deepEqual(
    month.days.slice(0, 6).map((d) => d.mark),
    ["done", "done", "frozen", "missed", "today", "future"],
  );
});

test("February in a leap year has 29 days", () => {
  assert.equal(calendarMonth({}, FRESH_FREEZE, "2028-02-10").days.length, 29);
});

test("the share card adds this week's row under the Daily result", () => {
  const week = weekRow(days("2026-12-13", "2026-12-14", "2026-12-16", "2026-12-19"), { available: 0, frozen: ["2026-12-15"] }, "2026-12-19");
  assert.equal(week, "🟩🟩🧊🟩⬜⬜🟩");
  assert.equal(
    dailyShareCard({ date: "December 19", seconds: 83, turns: 14, streak: 5, week }),
    "Path Connect Daily · December 19\nSolved in 1:23 with 14 turns\n🔥 5-day streak\n🟩🟩🧊🟩⬜⬜🟩",
  );
});

test("the freeze is saved and read back, and bad values are clamped", () => {
  const data = new Map<string, string>();
  const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
  writeFreeze({ available: 0, frozen: ["2026-12-03"] }, storage);
  assert.deepEqual(readFreeze(storage), { available: 0, frozen: ["2026-12-03"] });
  assert.deepEqual(parseFreeze('{"available":9,"frozen":["bad","2026-12-01","2026-12-01"]}'), {
    available: 1,
    frozen: ["2026-12-01"],
  });
});
