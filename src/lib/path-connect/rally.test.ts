import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EMPTY_STREAK, STREAK_STORAGE_KEY, readStreak, writeStreak } from "./streak.ts";
import {
  EMPTY_RALLY,
  RALLY_CAMPAIGN_MILES,
  RALLY_DAILY_MILES,
  RALLY_GOAL_MILES,
  RALLY_STORAGE_KEY,
  RALLY_SURGE_BOARD_MILES,
  RALLY_THEMES,
  RALLY_TIERS,
  awardCampaignRally,
  awardDailyRally,
  awardSurgeBoardRally,
  grantRallyHints,
  hintBankButtonCopy,
  isRallyWeekend,
  localDateKey,
  parseRally,
  rallyCountdown,
  rallyIsActive,
  rallyPreviewFromSearch,
  rallyStripLabel,
  rallyTitle,
  readRally,
  readRallyStamps,
  settleRally,
  weekendKeyFor,
  writeRally,
  type WeekendRally,
} from "./rally.ts";

function memoryStore() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

/** Local dates: 2026-12-18 is a Friday, 2026-12-21 is a Monday. */
function at(isoLocal: string): Date {
  const [date, time] = isoLocal.split("T");
  const [year, month, day] = date!.split("-").map(Number);
  const [hour, minute, second] = (time ?? "12:00:00").split(":").map(Number);
  return new Date(year!, (month ?? 1) - 1, day ?? 1, hour ?? 0, minute ?? 0, second ?? 0);
}

const FRIDAY = at("2026-12-18T00:00:00");
const SATURDAY = at("2026-12-19T15:30:00");
const SUNDAY_END = at("2026-12-20T23:59:00");
const MONDAY = at("2026-12-21T00:00:00");
const THURSDAY = at("2026-12-17T18:00:00");
const NEXT_FRIDAY = at("2026-12-25T09:00:00");

function live(now: Date, preview = false): WeekendRally {
  return settleRally(EMPTY_RALLY, now, preview);
}

function clearCampaign(state: WeekendRally, levelId: number, now: Date, firstClear = true, preview = false) {
  return awardCampaignRally(state, { levelId, firstClear, now, preview });
}

describe("weekend road rally window", () => {
  it("is active Friday 00:00 through Sunday 23:59 local time", () => {
    assert.equal(isRallyWeekend(FRIDAY), true);
    assert.equal(isRallyWeekend(SATURDAY), true);
    assert.equal(isRallyWeekend(SUNDAY_END), true);
    assert.equal(rallyIsActive(FRIDAY), true);
    assert.equal(rallyIsActive(SUNDAY_END), true);
    assert.equal(weekendKeyFor(FRIDAY), "2026-12-18");
    assert.equal(weekendKeyFor(SATURDAY), "2026-12-18");
    assert.equal(weekendKeyFor(SUNDAY_END), "2026-12-18");
  });

  it("is inactive Monday through Thursday, with no weekend key", () => {
    assert.equal(isRallyWeekend(MONDAY), false);
    assert.equal(isRallyWeekend(THURSDAY), false);
    assert.equal(isRallyWeekend(at("2026-12-22T12:00:00")), false);
    assert.equal(isRallyWeekend(at("2026-12-23T12:00:00")), false);
    assert.equal(rallyIsActive(MONDAY), false);
    assert.equal(rallyIsActive(THURSDAY), false);
    assert.equal(weekendKeyFor(MONDAY), null);
    assert.equal(weekendKeyFor(THURSDAY), null);
  });

  it("lets ?rally=1 preview the current or upcoming weekend on any weekday", () => {
    assert.equal(rallyPreviewFromSearch("?rally=1"), true);
    assert.equal(rallyPreviewFromSearch("rally=1"), true);
    assert.equal(rallyPreviewFromSearch("?foo=1"), false);
    assert.equal(rallyPreviewFromSearch(""), false);
    assert.equal(rallyIsActive(MONDAY, true), true);
    assert.equal(rallyIsActive(THURSDAY, true), true);
    assert.equal(weekendKeyFor(MONDAY, true), "2026-12-25");
    assert.equal(weekendKeyFor(THURSDAY, true), "2026-12-18");
    assert.equal(weekendKeyFor(SATURDAY, true), "2026-12-18");
  });
});

describe("weekend road rally names and stamps", () => {
  it("rotates vintage Route 66 rally names deterministically from the weekend key", () => {
    const first = rallyTitle("2026-12-18");
    assert.equal(rallyTitle("2026-12-18"), first);
    assert.ok((RALLY_THEMES as readonly string[]).includes(first));
    const names = new Set<string>();
    let friday = "2026-12-18";
    for (let i = 0; i < RALLY_THEMES.length; i++) {
      names.add(rallyTitle(friday));
      const [year, month, day] = friday.split("-").map(Number);
      friday = localDateKey(new Date(year!, (month ?? 1) - 1, (day ?? 1) + 7));
    }
    assert.equal(names.size, RALLY_THEMES.length);
    assert.notEqual(rallyTitle("2026-12-18"), rallyTitle("2026-12-25"));
  });

  it("keeps earned stamps after a weekend ends and after the next rally starts", () => {
    let state = live(FRIDAY);
    for (let levelId = 1; levelId <= 15; levelId++) {
      state = clearCampaign(state, levelId, FRIDAY).state;
    }
    assert.equal(state.miles, 150);
    assert.equal(state.stamps.length, 1);
    assert.equal(state.stamps[0]?.weekendKey, "2026-12-18");
    assert.equal(state.stamps[0]?.title, rallyTitle("2026-12-18"));
    assert.equal(state.stamps[0]?.miles, 150);

    const monday = settleRally(state, MONDAY);
    assert.equal(monday.weekendKey, null);
    assert.equal(monday.miles, 0);
    assert.deepEqual(monday.claimedTiers, []);
    assert.equal(monday.stamps.length, 1);
    assert.equal(monday.stamps[0]?.title, rallyTitle("2026-12-18"));

    const next = settleRally(monday, NEXT_FRIDAY);
    assert.equal(next.weekendKey, "2026-12-25");
    assert.equal(next.miles, 0);
    assert.equal(next.stamps.length, 1);
    assert.equal(rallyTitle(next.weekendKey!), rallyTitle("2026-12-25"));
  });
});

describe("weekend road rally miles", () => {
  it("awards Campaign +10, Daily +15 once, and Surge +2 per board", () => {
    assert.equal(RALLY_CAMPAIGN_MILES, 10);
    assert.equal(RALLY_DAILY_MILES, 15);
    assert.equal(RALLY_SURGE_BOARD_MILES, 2);

    let state = live(SATURDAY);
    const campaign = clearCampaign(state, 4, SATURDAY);
    assert.equal(campaign.awarded?.miles, 10);
    assert.equal(campaign.state.miles, 10);

    const daily = awardDailyRally(campaign.state, { dateKey: "2026-12-19", counted: true, now: SATURDAY });
    assert.equal(daily.awarded?.miles, 15);
    assert.equal(daily.state.miles, 25);

    const replayDaily = awardDailyRally(daily.state, { dateKey: "2026-12-19", counted: false, now: SATURDAY });
    assert.equal(replayDaily.awarded, null);
    assert.equal(replayDaily.state.miles, 25);

    const againDaily = awardDailyRally(daily.state, { dateKey: "2026-12-19", counted: true, now: SATURDAY });
    assert.equal(againDaily.awarded, null);
    assert.equal(againDaily.state.miles, 25);

    const surge = awardSurgeBoardRally(daily.state, { now: SATURDAY });
    assert.equal(surge.awarded?.miles, 2);
    const surgeTwo = awardSurgeBoardRally(surge.state, { now: SATURDAY });
    assert.equal(surgeTwo.state.miles, 29);
  });

  it("does not farm campaign miles by replaying or repeating the same level back-to-back", () => {
    let state = live(FRIDAY);
    state = clearCampaign(state, 1, FRIDAY).state;
    assert.equal(state.miles, 10);

    const replay = clearCampaign(state, 1, FRIDAY, false);
    assert.equal(replay.awarded, null);
    assert.equal(replay.state.miles, 10);

    const sameAgain = clearCampaign(state, 1, FRIDAY, true);
    assert.equal(sameAgain.awarded, null);
    assert.equal(sameAgain.state.miles, 10);

    const next = clearCampaign(state, 2, FRIDAY);
    assert.equal(next.state.miles, 20);
  });

  it("awards nothing on Monday through Thursday unless preview is on", () => {
    const idle = settleRally(EMPTY_RALLY, MONDAY);
    const campaign = clearCampaign(idle, 1, MONDAY);
    assert.equal(campaign.awarded, null);
    assert.equal(campaign.state.miles, 0);

    const preview = live(MONDAY, true);
    assert.equal(preview.weekendKey, "2026-12-25");
    const awarded = clearCampaign(preview, 1, MONDAY, true, true);
    assert.equal(awarded.state.miles, 10);
  });
});

describe("weekend road rally milestones", () => {
  it("auto-awards 30 / 80 / 150 once per weekend, granting hints and a stamp at 150", () => {
    const store = memoryStore();
    writeStreak(EMPTY_STREAK, store);

    let state = live(FRIDAY);
    const grants: number[] = [];
    for (let levelId = 1; levelId <= 15; levelId++) {
      const result = clearCampaign(state, levelId, FRIDAY);
      state = result.state;
      if (result.hintsGranted) {
        grants.push(result.hintsGranted);
        grantRallyHints(result.hintsGranted, store);
      }
      if (state.miles === 30) {
        assert.deepEqual(result.claims.map((claim) => claim.tier), [1]);
        assert.equal(result.hintsGranted, 1);
        assert.equal(result.stamp, null);
        assert.match(result.claims[0]!.callout, /Rally Tier 1 \(30 mi\) · \+1 Free Hint!/);
        assert.equal(readStreak(store).hintBank, 1);
      }
      if (state.miles === 80) {
        assert.deepEqual(result.claims.map((claim) => claim.tier), [2]);
        assert.equal(readStreak(store).hintBank, 2);
      }
      if (state.miles === 150) {
        assert.deepEqual(result.claims.map((claim) => claim.tier), [3]);
        assert.equal(result.hintsGranted, 1);
        assert.equal(result.stamp?.weekendKey, "2026-12-18");
        assert.equal(result.stamp?.title, rallyTitle("2026-12-18"));
        assert.match(result.claims[0]!.callout, /Rally Stamp/);
        assert.equal(readStreak(store).hintBank, 3);
      }
    }
    assert.deepEqual(grants, [1, 1, 1]);
    assert.deepEqual(state.claimedTiers, [1, 2, 3]);
    assert.equal(state.stamps.length, 1);

    const extra = awardSurgeBoardRally(state, { now: FRIDAY });
    assert.equal(extra.claims.length, 0);
    assert.equal(extra.hintsGranted, 0);
    assert.equal(extra.state.stamps.length, 1);
    grantRallyHints(extra.hintsGranted, store);
    assert.equal(readStreak(store).hintBank, 3);
  });

  it("can claim every crossed tier from one Daily award when miles jump the line", () => {
    let state = live(FRIDAY);
    state = { ...state, miles: 20 };
    const daily = awardDailyRally(state, { dateKey: "2026-12-18", counted: true, now: FRIDAY });
    assert.equal(daily.state.miles, 35);
    assert.deepEqual(daily.claims.map((claim) => claim.tier), [1]);
    assert.equal(daily.hintsGranted, 1);
  });
});

describe("weekend road rally storage and copy", () => {
  it("persists stamps for the Glovebox and survives corrupt storage", () => {
    const store = memoryStore();
    let state = live(FRIDAY);
    for (let levelId = 1; levelId <= 15; levelId++) state = clearCampaign(state, levelId, FRIDAY).state;
    writeRally(state, store);
    assert.ok(store.data.has(RALLY_STORAGE_KEY));
    assert.deepEqual(readRally(store), state);
    assert.deepEqual(readRallyStamps(store), state.stamps);
    assert.ok(store.data.has(RALLY_STORAGE_KEY));

    assert.deepEqual(parseRally(null), EMPTY_RALLY);
    assert.deepEqual(parseRally("{nope"), EMPTY_RALLY);
    assert.equal(parseRally(JSON.stringify({ miles: -4 })).miles, 0);
    assert.deepEqual(parseRally(JSON.stringify({ claimedTiers: [3, 1, 1, 9] })).claimedTiers, [1, 3]);
    assert.deepEqual(readRally(null), EMPTY_RALLY);
    const broken = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    assert.deepEqual(readRally(broken), EMPTY_RALLY);
    assert.doesNotThrow(() => writeRally(EMPTY_RALLY, broken));
  });

  it("resets miles on Monday while keeping stamps, and writes hint rewards into hintBank", () => {
    const rallyStore = memoryStore();
    const streakStore = memoryStore();
    writeStreak({ ...EMPTY_STREAK, hintBank: 2 }, streakStore);

    let state = live(SUNDAY_END);
    for (let levelId = 1; levelId <= 3; levelId++) {
      const result = clearCampaign(state, levelId, SUNDAY_END);
      state = result.state;
      grantRallyHints(result.hintsGranted, streakStore);
    }
    assert.equal(state.miles, 30);
    assert.equal(readStreak(streakStore).hintBank, 3);
    state = {
      ...state,
      miles: 150,
      claimedTiers: [1, 2, 3],
      stamps: [
        { weekendKey: "2026-12-18", title: rallyTitle("2026-12-18"), earnedAt: SUNDAY_END.toISOString(), miles: 150 },
      ],
    };
    writeRally(state, rallyStore);

    const monday = settleRally(readRally(rallyStore), MONDAY);
    writeRally(monday, rallyStore);
    assert.equal(monday.miles, 0);
    assert.equal(monday.stamps.length, 1);
    assert.equal(readRallyStamps(rallyStore)[0]?.weekendKey, "2026-12-18");
    assert.equal(readStreak(streakStore).hintBank, 3);
    assert.ok(streakStore.data.has(STREAK_STORAGE_KEY));
  });

  it("labels the strip, countdown, and hint-bank button", () => {
    const title = rallyTitle("2026-12-18");
    assert.equal(rallyStripLabel({ ...EMPTY_RALLY, miles: 30 }, title), `${title} · 30/150 mi`);
    assert.equal(rallyStripLabel({ ...EMPTY_RALLY, miles: RALLY_GOAL_MILES }, title), "Rally Complete ✓");
    const countdown = rallyCountdown(SATURDAY, "2026-12-18");
    assert.equal(countdown.endsLabel, "Ends Sun 11:59 PM");
    assert.match(countdown.leftLabel, /h left|m left/);
    assert.ok(countdown.msLeft > 0);

    const bankedNext = hintBankButtonCopy({ hintBank: 3, boardFreeLeft: false, nextUsesBank: true, offer: "free" });
    assert.equal(bankedNext.visible, "Hint · 3");
    assert.match(bankedNext.aria, /banked/);
    const boardFree = hintBankButtonCopy({ hintBank: 3, boardFreeLeft: true, nextUsesBank: false, offer: "free" });
    assert.equal(boardFree.showFree, true);
    assert.equal(boardFree.bankCount, 3);
    assert.match(boardFree.aria, /one free on this board/);
    assert.equal(RALLY_TIERS[2]?.label, "150 mi · +1 Hint + Rally Stamp");
  });
});
