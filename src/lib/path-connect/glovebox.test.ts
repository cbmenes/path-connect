import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BADGES,
  BOARD_FINISHES,
  DEFAULT_FINISH,
  DEMO_STAMPS,
  EMPTY_GLOVEBOX,
  EMPTY_SNAPSHOT,
  FIXED_ITEM_IDS,
  GLOVEBOX_STORAGE_KEY,
  KEEPSAKES,
  demoGlovebox,
  earnedIds,
  equipFinish,
  finishEarned,
  finishItemId,
  gloveboxDemoFromSearch,
  gloveboxSummary,
  hasUnread,
  markAllSeen,
  parseGlovebox,
  readGlovebox,
  settleGlovebox,
  stampItemId,
  unlockToast,
  unreadIds,
  writeGlovebox,
  type GloveboxSnapshot,
} from "./glovebox.ts";

function memoryStore() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

const snap = (over: Partial<GloveboxSnapshot> = {}): GloveboxSnapshot => ({ ...EMPTY_SNAPSHOT, ...over });
const stamp = { weekendKey: "2026-12-18", title: "Mojave Run", earnedAt: "2026-12-20T18:00:00.000Z", miles: 150 };

describe("catalog", () => {
  it("has five board finishes with Classic (Default) first", () => {
    assert.deepEqual(
      BOARD_FINISHES.map((f) => f.id),
      ["classic", "brass", "blueprint", "neon", "midnight"],
    );
    assert.equal(DEFAULT_FINISH, "classic");
    assert.equal(BOARD_FINISHES[0]!.title, "Classic (Default)");
    assert.match(BOARD_FINISHES[0]!.blurb, /original board finish/);
  });

  it("orders keepsakes by unlock and opens the first one at Building 1 (8 levels)", () => {
    assert.equal(KEEPSAKES[0]!.levels, 8);
    assert.equal(KEEPSAKES[0]!.title, "Henderson Cottage Matchbook");
    for (let i = 1; i < KEEPSAKES.length; i++) assert.ok(KEEPSAKES[i]!.levels > KEEPSAKES[i - 1]!.levels);
    assert.equal(KEEPSAKES.at(-1)!.levels, 320);
    assert.equal(KEEPSAKES.filter((k) => k.kind === "postcard").length, 8);
  });

  it("has every Surge rank and both Voltage badges", () => {
    assert.deepEqual(
      BADGES.map((b) => b.title),
      ["Spark", "Lineman", "Hotwire", "High Voltage", "Route 66 Legend", "5-Win Streak", "10-Win Golden Spark"],
    );
  });

  it("keeps every fixed id unique", () => {
    assert.equal(new Set(FIXED_ITEM_IDS).size, FIXED_ITEM_IDS.length);
  });
});

describe("finishEarned", () => {
  it("always owns Classic (Default)", () => {
    assert.equal(finishEarned("classic", EMPTY_SNAPSHOT), true);
  });

  it("opens Brass & Copper once Building 1 is restored", () => {
    assert.equal(finishEarned("brass", snap({ completed: 7 })), false);
    assert.equal(finishEarned("brass", snap({ completed: 8 })), true);
  });

  it("opens Architect Blueprint from one Daily or Rally Tier 1", () => {
    assert.equal(finishEarned("blueprint", EMPTY_SNAPSHOT), false);
    assert.equal(finishEarned("blueprint", snap({ dailyDays: 1 })), true);
    assert.equal(finishEarned("blueprint", snap({ rally: { miles: 29, claimedTiers: [], stamps: [] } })), false);
    assert.equal(finishEarned("blueprint", snap({ rally: { miles: 30, claimedTiers: [], stamps: [] } })), true);
    assert.equal(finishEarned("blueprint", snap({ rally: { miles: 0, claimedTiers: [1], stamps: [] } })), true);
    assert.equal(finishEarned("blueprint", snap({ rally: { miles: 0, claimedTiers: [], stamps: [stamp] } })), true);
  });

  it("opens 1950s Neon at Hotwire (2,800)", () => {
    assert.equal(finishEarned("neon", snap({ surgeBest: 2799 })), false);
    assert.equal(finishEarned("neon", snap({ surgeBest: 2800 })), true);
  });

  it("opens Midnight Highway from all of Town 1 or High Voltage (5,500)", () => {
    assert.equal(finishEarned("midnight", snap({ completed: 39, surgeBest: 5499 })), false);
    assert.equal(finishEarned("midnight", snap({ completed: 40 })), true);
    assert.equal(finishEarned("midnight", snap({ surgeBest: 5500 })), true);
  });
});

describe("earnedIds", () => {
  it("starts with only Classic (Default)", () => {
    assert.deepEqual(earnedIds(EMPTY_SNAPSHOT), [finishItemId("classic")]);
  });

  it("lights the first keepsake and Brass & Copper together at 8 levels", () => {
    const ids = earnedIds(snap({ completed: 8 }));
    assert.ok(ids.includes("keepsake:building-1"));
    assert.ok(ids.includes(finishItemId("brass")));
    assert.ok(!ids.includes("keepsake:building-3"));
  });

  it("gives Spark for a finished Surge run and Lineman at 1,200", () => {
    assert.ok(earnedIds(snap({ surgeRuns: 1 })).includes("badge:surge-spark"));
    assert.ok(!earnedIds(snap({ surgeRuns: 1, surgeBest: 1199 })).includes("badge:surge-lineman"));
    assert.ok(earnedIds(snap({ surgeRuns: 1, surgeBest: 1200 })).includes("badge:surge-lineman"));
  });

  it("gives Voltage badges from the best streak", () => {
    assert.ok(!earnedIds(snap({ bestStreak: 4 })).includes("badge:voltage-5"));
    const ten = earnedIds(snap({ bestStreak: 10 }));
    assert.ok(ten.includes("badge:voltage-5") && ten.includes("badge:voltage-10"));
  });

  it("adds each Rally stamp", () => {
    assert.ok(earnedIds(snap({ rally: { miles: 0, claimedTiers: [], stamps: [stamp] } })).includes("stamp:2026-12-18"));
  });
});

describe("settleGlovebox and the unread dot", () => {
  it("reports only new unlocks and keeps old ones when a source resets", () => {
    const first = settleGlovebox(EMPTY_GLOVEBOX, snap({ rally: { miles: 30, claimedTiers: [1], stamps: [] } }));
    assert.deepEqual(first.newly, [finishItemId("blueprint")]);
    const monday = settleGlovebox(first.state, EMPTY_SNAPSHOT);
    assert.deepEqual(monday.newly, []);
    assert.equal(monday.state, first.state);
    assert.ok(monday.state.unlocked.includes(finishItemId("blueprint")));
  });

  it("lights the dot for unseen unlocks and clears it on open", () => {
    assert.equal(hasUnread(EMPTY_GLOVEBOX), false);
    const { state } = settleGlovebox(EMPTY_GLOVEBOX, snap({ completed: 8 }));
    assert.deepEqual(unreadIds(state), ["keepsake:building-1", finishItemId("brass")]);
    const seen = markAllSeen(state);
    assert.equal(hasUnread(seen), false);
    assert.equal(markAllSeen(seen), seen);
  });
});

describe("equipFinish", () => {
  it("equips owned finishes only", () => {
    assert.equal(equipFinish(EMPTY_GLOVEBOX, "neon"), EMPTY_GLOVEBOX);
    const { state } = settleGlovebox(EMPTY_GLOVEBOX, snap({ surgeBest: 3000 }));
    assert.equal(equipFinish(state, "neon").finish, "neon");
    assert.equal(equipFinish(state, "classic"), state);
  });
});

describe("unlockToast", () => {
  it("prefers a new board finish over a keepsake", () => {
    const toast = unlockToast(["keepsake:building-1", finishItemId("brass")]);
    assert.equal(toast?.kind, "finish");
    assert.equal(toast?.title, "New Board Finish Unlocked");
    assert.equal(toast?.action, "Equip Now");
    assert.equal(toast?.finish, "brass");
    assert.equal(toast?.also, "+ Henderson Cottage Matchbook in your Glovebox");
    assert.equal(unlockToast([finishItemId("neon")])?.also, null);
  });

  it("announces a keepsake on its own", () => {
    const toast = unlockToast(["keepsake:town-1"]);
    assert.equal(toast?.kind, "keepsake");
    assert.equal(toast?.title, "New Keepsake in your Glovebox!");
    assert.equal(toast?.detail, "Greetings from Maple Falls");
  });

  it("stays quiet for badges, stamps, and the default finish", () => {
    assert.equal(unlockToast(["badge:surge-spark", "stamp:2026-12-18", finishItemId("classic")]), null);
    assert.equal(unlockToast([]), null);
  });
});

describe("storage", () => {
  it("round-trips and drops junk", () => {
    const store = memoryStore();
    assert.deepEqual(readGlovebox(store), EMPTY_GLOVEBOX);
    const { state } = settleGlovebox(EMPTY_GLOVEBOX, snap({ completed: 8 }));
    const equipped = equipFinish(state, "brass");
    writeGlovebox(equipped, store);
    assert.ok(store.data.has(GLOVEBOX_STORAGE_KEY));
    assert.deepEqual(readGlovebox(store), equipped);
    assert.deepEqual(parseGlovebox("{bad"), EMPTY_GLOVEBOX);
    assert.deepEqual(parseGlovebox("null"), EMPTY_GLOVEBOX);
  });

  it("falls back to Classic (Default) when the saved finish is locked or unknown", () => {
    assert.equal(parseGlovebox(JSON.stringify({ unlocked: [], seen: [], finish: "neon" })).finish, "classic");
    assert.equal(parseGlovebox(JSON.stringify({ unlocked: ["finish:neon"], finish: "chrome" })).finish, "classic");
    assert.equal(parseGlovebox(JSON.stringify({ unlocked: ["finish:neon"], finish: "neon" })).finish, "neon");
  });

  it("survives a store that throws", () => {
    const broken = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    assert.deepEqual(readGlovebox(broken), EMPTY_GLOVEBOX);
    assert.doesNotThrow(() => writeGlovebox(EMPTY_GLOVEBOX, broken));
  });
});

describe("summary", () => {
  it("counts fixed items plus earned stamps", () => {
    const s = snap({ completed: 8, hintBank: 2, bestStreak: 6, surgeBest: 1300, surgeRuns: 2, rally: { miles: 0, claimedTiers: [], stamps: [stamp] } });
    const { state } = settleGlovebox(EMPTY_GLOVEBOX, s);
    const summary = gloveboxSummary(state, s);
    assert.equal(summary.hintBank, 2);
    assert.equal(summary.bestStreak, 6);
    assert.equal(summary.surgeRank?.title, "Lineman");
    assert.equal(summary.total, FIXED_ITEM_IDS.length + 1);
    // Classic, Brass, Blueprint (stamp), first keepsake, Spark, Lineman, 5-Win, plus the stamp.
    assert.equal(summary.unlocked, 8);
  });

  it("has no Surge rank before a run", () => {
    assert.equal(gloveboxSummary(EMPTY_GLOVEBOX, EMPTY_SNAPSHOT).surgeRank, null);
  });
});

describe("demo preview", () => {
  it("reads ?glovebox=demo only", () => {
    assert.equal(gloveboxDemoFromSearch("?glovebox=demo"), true);
    assert.equal(gloveboxDemoFromSearch("glovebox=demo&x=1"), true);
    assert.equal(gloveboxDemoFromSearch("?glovebox=1"), false);
    assert.equal(gloveboxDemoFromSearch(""), false);
  });

  it("unlocks everything in memory and leaves the saved record alone", () => {
    const saved = EMPTY_GLOVEBOX;
    const demo = demoGlovebox(saved, []);
    assert.equal(demo.stamps.length, DEMO_STAMPS.length);
    for (const id of FIXED_ITEM_IDS) assert.ok(demo.state.unlocked.includes(id));
    assert.ok(demo.state.unlocked.includes(stampItemId(DEMO_STAMPS[0]!)));
    assert.deepEqual(saved, EMPTY_GLOVEBOX);
    assert.equal(demo.state.finish, "classic");
  });

  it("keeps real stamps when the player has some", () => {
    assert.deepEqual(demoGlovebox(EMPTY_GLOVEBOX, [stamp]).stamps, [stamp]);
  });
});
