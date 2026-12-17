import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  REMINDER_DAYS,
  REMINDER_IDS,
  parseReminderPrefs,
  reminderSupported,
  reminderTimes,
  shouldOfferReminder,
} from "./daily-reminder.ts";

describe("daily reminder schedule", () => {
  it("starts today when the Daily is open and 6 PM is still ahead", () => {
    const times = reminderTimes(new Date(2026, 11, 17, 9, 30), false);
    assert.equal(times.length, REMINDER_DAYS);
    assert.deepEqual(times[0], new Date(2026, 11, 17, 18, 0));
    assert.deepEqual(times[1], new Date(2026, 11, 18, 18, 0));
  });

  it("starts tomorrow once today's Daily is finished", () => {
    const times = reminderTimes(new Date(2026, 11, 17, 9, 30), true);
    assert.deepEqual(times[0], new Date(2026, 11, 18, 18, 0));
    assert.deepEqual(times[REMINDER_DAYS - 1], new Date(2026, 11, 24, 18, 0));
  });

  it("starts tomorrow once 6 PM has passed, and rolls over month and year ends", () => {
    assert.deepEqual(reminderTimes(new Date(2026, 11, 17, 18, 0), false)[0], new Date(2026, 11, 18, 18, 0));
    assert.deepEqual(reminderTimes(new Date(2026, 11, 31, 20, 0), false)[0], new Date(2027, 0, 1, 18, 0));
  });

  it("uses one fixed id per day so a refresh replaces them", () => {
    assert.equal(new Set(REMINDER_IDS).size, REMINDER_DAYS);
  });
});

describe("daily reminder opt-in", () => {
  const fresh = { enabled: false, asked: false };

  it("offers once, after a counted finish, on a device that can schedule", () => {
    assert.equal(shouldOfferReminder({ supported: true, counted: true, prefs: fresh }), true);
    assert.equal(shouldOfferReminder({ supported: true, counted: false, prefs: fresh }), false);
    assert.equal(shouldOfferReminder({ supported: false, counted: true, prefs: fresh }), false);
    assert.equal(shouldOfferReminder({ supported: true, counted: true, prefs: { enabled: false, asked: true } }), false);
    assert.equal(shouldOfferReminder({ supported: true, counted: true, prefs: { enabled: true, asked: true } }), false);
  });

  it("reads damaged storage as off", () => {
    assert.deepEqual(parseReminderPrefs(null), fresh);
    assert.deepEqual(parseReminderPrefs("{oops"), fresh);
    assert.deepEqual(parseReminderPrefs('{"enabled":"yes","asked":1}'), fresh);
    assert.deepEqual(parseReminderPrefs('{"enabled":true,"asked":true}'), { enabled: true, asked: true });
  });

  it("is off on the web", () => {
    assert.equal(reminderSupported(), false);
  });
});
