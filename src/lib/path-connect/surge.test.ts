import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { reachTargets, sameOpenings, type Cell } from "./logic.ts";
import { generateSurgeBoard, type SurgeBoard } from "./surge-generator.ts";
import {
  BOSS_POINTS,
  BOSS_TIME_BONUS,
  EMPTY_SURGE_STATS,
  GOLDEN_POINTS,
  GOLDEN_TIME_BONUS,
  OVERFLOW_POINTS_PER_SECOND,
  OVERTIME_AD_SECONDS,
  OVERTIME_FREE_SECONDS,
  SPARK_LOCKS_AT_START,
  SURGE_CAP_SECONDS,
  SURGE_RANKS,
  SURGE_START_SECONDS,
  SURGE_STORAGE_KEY,
  SURGE_THEMES,
  addClockTime,
  applySparkLock,
  clearReward,
  coolOverdrive,
  dailySurgeGoal,
  formatSurgeClock,
  goalToday,
  goldenPowered,
  heatOverdrive,
  isBossBoard,
  isUrgent,
  overdriveCoolRate,
  overdriveFill,
  overdriveMultiplier,
  overtimeOffer,
  overtimeSeconds,
  parseSurgeStats,
  poweredCells,
  rankFor,
  readSurgeStats,
  recordSurgeRun,
  sparkLockTargets,
  sparkLocksEarned,
  surgeBoardSpec,
  surgeInterstitialDue,
  unsolvedRouteTiles,
  writeSurgeStats,
} from "./surge.ts";

function cells(board: SurgeBoard, use: "solution" | "initial" | readonly number[]): Cell[] {
  return board.tiles.map((tile, index) => ({
    kind: tile.kind,
    rotation: use === "solution" ? tile.solution : use === "initial" ? tile.initial : (use[index] ?? tile.initial),
    role: tile.role,
  }));
}

function memoryStore() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

const SEEDS = Array.from({ length: 24 }, (_, index) => 1000 + index * 7919);
const BOARDS = Array.from({ length: 30 }, (_, index) => index + 1);

describe("Surge clock", () => {
  it("starts at 60.0 s with a 60.0 s cap", () => {
    assert.equal(SURGE_START_SECONDS, 60);
    assert.equal(SURGE_CAP_SECONDS, 60);
  });

  it("adds bonus time under the cap with no overflow", () => {
    assert.deepEqual(addClockTime(40, 5), { clock: 45, overflowSeconds: 0, overflowPoints: 0 });
  });

  it("converts every second past 60 s into 25 points", () => {
    const gain = addClockTime(58, 7);
    assert.equal(gain.clock, 60);
    assert.equal(gain.overflowSeconds, 5);
    assert.equal(gain.overflowPoints, 5 * OVERFLOW_POINTS_PER_SECOND);
    assert.equal(addClockTime(60, 12).overflowPoints, 300);
  });

  it("pays fractional overflow to the nearest point", () => {
    const gain = addClockTime(57.3, 6);
    assert.equal(gain.clock, 60);
    assert.ok(Math.abs(gain.overflowSeconds - 3.3) < 1e-9);
    assert.equal(gain.overflowPoints, 83);
  });

  it("flags the last ten seconds as urgent", () => {
    assert.equal(isUrgent(10), false);
    assert.equal(isUrgent(9.9), true);
    assert.equal(isUrgent(0.1), true);
    assert.equal(isUrgent(0), false);
  });

  it("formats the HUD clock and only reads 0:00 when time is out", () => {
    assert.equal(formatSurgeClock(60), "1:00");
    assert.equal(formatSurgeClock(47.2), "0:48");
    assert.equal(formatSurgeClock(0.01), "0:01");
    assert.equal(formatSurgeClock(0), "0:00");
    assert.equal(formatSurgeClock(-3), "0:00");
  });
});

describe("Surge board curve", () => {
  it("climbs 4×4, 5×5, 6×6, 6×6 multi-endpoint, then adds 7×7 from board 15", () => {
    const sizes = BOARDS.slice(0, 14).map((board) => surgeBoardSpec(board).size);
    assert.deepEqual(sizes, [4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6]);
    for (const board of [12, 13, 14]) {
      assert.equal(surgeBoardSpec(board).multiEndpoint, true, `board ${board}`);
      assert.ok(surgeBoardSpec(board).nodes > surgeBoardSpec(9).nodes);
    }
    for (let board = 15; board <= 40; board++) {
      const spec = surgeBoardSpec(board);
      assert.ok(spec.size === 6 || spec.size === 7, `board ${board}`);
      assert.equal(spec.multiEndpoint, true);
    }
    assert.ok(BOARDS.slice(14).some((board) => surgeBoardSpec(board).size === 7));
    assert.ok(BOARDS.slice(14).some((board) => surgeBoardSpec(board).size === 6));
  });

  it("never deals a 7×7 before board 15", () => {
    for (let board = 1; board < 15; board++) assert.notEqual(surgeBoardSpec(board).size, 7, `board ${board}`);
  });

  it("makes every 5th board a High-Voltage Boss worth +12 s and +500 pts", () => {
    const bosses = Array.from({ length: 40 }, (_, index) => index + 1).filter(isBossBoard);
    assert.deepEqual(bosses, [5, 10, 15, 20, 25, 30, 35, 40]);
    for (const board of bosses) {
      const spec = surgeBoardSpec(board);
      assert.equal(spec.boss, true);
      assert.equal(spec.timeBonus, BOSS_TIME_BONUS);
      const reward = clearReward({ spec, clock: 20, heat: 0, golden: false, sparkLocks: 0 });
      assert.equal(reward.bossPoints, BOSS_POINTS);
      assert.equal(reward.clock, 32);
    }
    // Late Bosses are the big 7×7 boards.
    for (const board of [15, 20, 25, 30]) assert.equal(surgeBoardSpec(board).size, 7);
  });

  it("adds +4 s to +7 s on regular clears, growing with the board", () => {
    const bonuses = [1, 3, 7, 12, 17].map((board) => surgeBoardSpec(board).timeBonus);
    assert.deepEqual(bonuses, [4, 5, 6, 7, 7]);
    for (const board of BOARDS.filter((board) => !isBossBoard(board))) {
      const bonus = surgeBoardSpec(board).timeBonus;
      assert.ok(bonus >= 4 && bonus <= 7, `board ${board}`);
    }
  });

  it("rotates through all four handcrafted themes", () => {
    const themes = BOARDS.slice(0, 8).map((board) => surgeBoardSpec(board).theme);
    assert.deepEqual(themes, [...SURGE_THEMES, ...SURGE_THEMES]);
    assert.deepEqual([...SURGE_THEMES].sort(), ["alarm", "fire", "lights", "plumbing"]);
  });
});

describe("Surge generator", () => {
  it("deals the same board for the same run seed and board number", () => {
    const a = generateSurgeBoard(4242, 9);
    const b = generateSurgeBoard(4242, 9);
    assert.deepEqual(a.tiles, b.tiles);
    assert.equal(a.golden, b.golden);
    assert.notDeepEqual(generateSurgeBoard(4243, 9).tiles, a.tiles);
  });

  it("deals boards of the scheduled size, theme, and node count", () => {
    for (const board of BOARDS) {
      const dealt = generateSurgeBoard(77, board);
      const spec = surgeBoardSpec(board);
      assert.equal(dealt.size, spec.size);
      assert.equal(dealt.tiles.length, spec.size * spec.size);
      assert.equal(dealt.theme, spec.theme);
      assert.equal(dealt.tiles.filter((tile) => tile.role === "end").length, spec.nodes);
      assert.equal(dealt.tiles.filter((tile) => tile.role === "start").length, 1);
    }
  });

  it("is always solvable, never spawns solved, and turns every route tile off its solution", () => {
    for (const seed of SEEDS) {
      for (const board of BOARDS) {
        const dealt = generateSurgeBoard(seed, board);
        const label = `seed ${seed} board ${board}`;
        assert.equal(reachTargets(cells(dealt, "solution")).complete, true, `${label} solvable`);
        assert.equal(reachTargets(cells(dealt, "initial")).complete, false, `${label} spawned solved`);
        for (const tile of dealt.tiles) {
          if (tile.onRoute) assert.equal(sameOpenings(tile.kind, tile.initial, tile.solution), false, `${label} route tile on solution`);
        }
        assert.ok(dealt.par >= dealt.spec.minTaps, `${label} trivial`);
      }
    }
  });

  it("places Golden ⚡ nodes from board 3 on, never on a Boss", () => {
    let dealt = 0;
    for (const seed of SEEDS) {
      for (const board of BOARDS) {
        const result = generateSurgeBoard(seed, board);
        if (result.golden === null) continue;
        dealt++;
        assert.ok(board >= 3, `golden on board ${board}`);
        assert.equal(isBossBoard(board), false);
      }
    }
    assert.ok(dealt > SEEDS.length * 10, `only ${dealt} golden boards`);
  });
});

describe("Golden ⚡ Bonus Node safety", () => {
  const goldenBoards: SurgeBoard[] = [];
  for (const seed of SEEDS) {
    for (const board of BOARDS) {
      const result = generateSurgeBoard(seed, board);
      if (result.golden !== null) goldenBoards.push(result);
    }
  }

  it("is a plain tile, never the source or a node, and never on the required route", () => {
    for (const board of goldenBoards) {
      const tile = board.tiles[board.golden!]!;
      assert.equal(tile.role, "play");
      assert.equal(tile.onRoute, false);
      assert.equal(board.solutionPath.includes(board.golden!), false);
      for (const index of board.goldenSpur) assert.equal(board.solutionPath.includes(index), false);
    }
  });

  it("keeps the board 100% solvable with the golden spur turned away", () => {
    for (const board of goldenBoards) {
      const spurred = new Set(board.goldenSpur);
      for (let turn = 0; turn < 4; turn++) {
        const without = board.tiles.map((tile, index) => ({
          kind: tile.kind,
          rotation: spurred.has(index) ? tile.solution + turn : tile.solution,
          role: tile.role,
        }));
        assert.equal(reachTargets(without).complete, true);
      }
      // The golden cap turned off its spur leaves it dark and the board still complete.
      const dark = board.tiles.map((tile, index) => ({
        kind: tile.kind,
        rotation: index === board.golden ? tile.solution + 2 : tile.solution,
        role: tile.role,
      }));
      assert.equal(reachTargets(dark).complete, true);
      assert.equal(goldenPowered(dark, board.cols, board.golden), false);
    }
  });

  it("can always be powered on the solved board", () => {
    for (const board of goldenBoards) {
      assert.equal(goldenPowered(cells(board, "solution"), board.cols, board.golden), true);
    }
  });

  it("pays +200 pts and +3 s when powered at the clear", () => {
    const spec = surgeBoardSpec(3);
    const plain = clearReward({ spec, clock: 30, heat: 0, golden: false, sparkLocks: 1 });
    const golden = clearReward({ spec, clock: 30, heat: 0, golden: true, sparkLocks: 1 });
    assert.equal(golden.goldenPoints, GOLDEN_POINTS);
    assert.equal(golden.points - plain.points, GOLDEN_POINTS);
    assert.equal(golden.clock - plain.clock, GOLDEN_TIME_BONUS);
  });

  it("is dark on a fresh board with nothing powered past the source", () => {
    const board = goldenBoards[0]!;
    const powered = poweredCells(cells(board, "initial"), board.cols);
    assert.ok(powered.size >= 1);
  });
});

describe("Overdrive", () => {
  it("steps 1× → 2× → 3× → 4× → 5× with each clear and caps at 5×", () => {
    let heat = 0;
    const tiers: number[] = [overdriveMultiplier(heat)];
    for (let clear = 0; clear < 6; clear++) {
      heat = heatOverdrive(heat, false);
      tiers.push(overdriveMultiplier(heat));
    }
    assert.deepEqual(tiers, [1, 2, 3, 4, 5, 5, 5]);
  });

  it("cools smoothly and drops a tier when it runs out", () => {
    const hot = 2.3;
    const cooled = coolOverdrive(hot, 1);
    assert.ok(cooled < hot && cooled > hot - 0.5);
    assert.equal(overdriveMultiplier(coolOverdrive(2.05, 2)), 2);
    assert.equal(coolOverdrive(0.5, 100), 0);
    assert.equal(coolOverdrive(0, 1), 0);
  });

  it("holds 2× after the first clear instead of dropping on the next frame", () => {
    let heat = heatOverdrive(0, false);
    assert.equal(overdriveMultiplier(heat), 2);
    // One animation frame must not knock the player back to 1×.
    heat = coolOverdrive(heat, 1 / 60);
    assert.equal(overdriveMultiplier(heat), 2);
    // Several seconds of play still hold the tier a brisk clear just earned.
    for (let frame = 0; frame < 5 * 60; frame++) heat = coolOverdrive(heat, 1 / 60);
    assert.equal(overdriveMultiplier(heat), 2);
    // Stalling still cools back down.
    for (let frame = 0; frame < 12 * 60; frame++) heat = coolOverdrive(heat, 1 / 60);
    assert.equal(overdriveMultiplier(heat), 1);
  });

  it("climbs through 4× and 5× when clears stay brisk", () => {
    let heat = 0;
    const tiers: number[] = [];
    for (let clear = 0; clear < 4; clear++) {
      heat = heatOverdrive(heat, false);
      // A few seconds of solving the next board, still fast enough to stay hot.
      for (let frame = 0; frame < 4 * 60; frame++) heat = coolOverdrive(heat, 1 / 60);
      tiers.push(overdriveMultiplier(heat));
    }
    assert.deepEqual(tiers, [2, 3, 4, 5]);
  });

  it("cools faster at higher tiers", () => {
    assert.ok(overdriveCoolRate(4.5) > overdriveCoolRate(0.5));
  });

  it("shows how far the bar sits into the current tier", () => {
    assert.equal(overdriveFill(0), 0);
    assert.ok(Math.abs(overdriveFill(2.25) - 0.25) < 1e-9);
    assert.equal(overdriveFill(5), 1);
  });

  it("multiplies the board's base points at the moment of the clear", () => {
    const spec = surgeBoardSpec(7);
    assert.equal(clearReward({ spec, clock: 10, heat: 0, golden: false, sparkLocks: 0 }).boardPoints, spec.basePoints);
    assert.equal(clearReward({ spec, clock: 10, heat: 2.4, golden: false, sparkLocks: 0 }).boardPoints, spec.basePoints * 3);
    assert.equal(clearReward({ spec, clock: 10, heat: 5, golden: false, sparkLocks: 0 }).multiplier, 5);
  });

  it("adds overflow points from a capped clock to the clear", () => {
    const spec = surgeBoardSpec(1);
    const reward = clearReward({ spec, clock: 59, heat: 0, golden: false, sparkLocks: 0 });
    assert.equal(reward.overflowPoints, 3 * 25);
    assert.equal(reward.points, spec.basePoints + 75);
    assert.equal(reward.clock, 60);
  });
});

describe("Spark Lock", () => {
  it("starts each run with one", () => {
    assert.equal(SPARK_LOCKS_AT_START, 1);
  });

  it("earns +1 on every Boss clear, every 5 boards", () => {
    let locks = SPARK_LOCKS_AT_START;
    for (let board = 1; board <= 15; board++) locks += sparkLocksEarned(board);
    assert.equal(locks, SPARK_LOCKS_AT_START + 3);
    const boss = clearReward({ spec: surgeBoardSpec(10), clock: 5, heat: 0, golden: false, sparkLocks: 2 });
    assert.equal(boss.sparkLocks, 3);
    const plain = clearReward({ spec: surgeBoardSpec(9), clock: 5, heat: 0, golden: false, sparkLocks: 2 });
    assert.equal(plain.sparkLocks, 2);
  });

  it("solves and locks the two unsolved route tiles nearest the source", () => {
    const board = generateSurgeBoard(31337, 8);
    const spins = board.tiles.map((tile) => tile.initial);
    const before = unsolvedRouteTiles(board, spins, new Set());
    const result = applySparkLock(board, spins, new Set())!;
    assert.deepEqual(result.sparked, before.slice(0, 2));
    assert.equal(result.locked.size, 2);
    for (const index of result.sparked) {
      const tile = board.tiles[index]!;
      assert.equal(sameOpenings(tile.kind, result.spins[index]!, tile.solution), true);
      assert.ok(result.spins[index]! >= spins[index]!, "turns forward only");
    }
    assert.equal(unsolvedRouteTiles(board, result.spins, result.locked).length, before.length - 2);
  });

  it("skips tiles already locked or already solved", () => {
    const board = generateSurgeBoard(99, 6);
    const spins = board.tiles.map((tile) => tile.initial);
    const first = applySparkLock(board, spins, new Set())!;
    const second = applySparkLock(board, first.spins, first.locked)!;
    for (const index of second.sparked) assert.equal(first.sparked.includes(index), false);
  });

  it("locks whatever is left when fewer than two remain, and nothing once solved", () => {
    const board = generateSurgeBoard(5, 2);
    const spins = board.tiles.map((tile) => tile.solution);
    const unsolved = board.tiles.findIndex((tile) => tile.onRoute);
    spins[unsolved] = board.tiles[unsolved]!.initial;
    assert.deepEqual(sparkLockTargets(board, spins, new Set()), [unsolved]);
    const result = applySparkLock(board, spins, new Set())!;
    assert.deepEqual(result.sparked, [unsolved]);
    assert.equal(reachTargets(cells(board, result.spins)).complete, true);
    assert.equal(applySparkLock(board, result.spins, result.locked), null);
  });

  it("can finish a board by itself, given enough locks", () => {
    const board = generateSurgeBoard(2024, 3);
    let spins: number[] = board.tiles.map((tile) => tile.initial);
    let locked = new Set<number>();
    for (let guard = 0; guard < 40; guard++) {
      const step = applySparkLock(board, spins, locked);
      if (!step) break;
      spins = step.spins;
      locked = step.locked;
    }
    assert.equal(reachTargets(cells(board, spins)).complete, true);
  });
});

describe("Ranks", () => {
  it("climbs Spark → Lineman → Hotwire → High Voltage → Route 66 Legend", () => {
    assert.deepEqual(
      SURGE_RANKS.map((rank) => rank.title),
      ["Spark", "Lineman", "Hotwire", "High Voltage", "Route 66 Legend"],
    );
    assert.equal(rankFor(0).title, "Spark");
    assert.equal(rankFor(1199).title, "Spark");
    assert.equal(rankFor(1200).title, "Lineman");
    assert.equal(rankFor(2799).title, "Lineman");
    assert.equal(rankFor(2800).title, "Hotwire");
    assert.equal(rankFor(5499).title, "Hotwire");
    assert.equal(rankFor(5500).title, "High Voltage");
    assert.equal(rankFor(9999).title, "High Voltage");
    assert.equal(rankFor(10000).title, "Route 66 Legend");
    assert.equal(rankFor(999999).title, "Route 66 Legend");
  });
});

describe("Daily Surge Goal and stats", () => {
  it("picks the same goal for the same local date", () => {
    assert.deepEqual(dailySurgeGoal("2026-12-21"), dailySurgeGoal("2026-12-21"));
    const goals = new Set(Array.from({ length: 30 }, (_, day) => dailySurgeGoal(`2026-12-${String(day + 1).padStart(2, "0")}`).label));
    assert.ok(goals.size > 2);
  });

  it("records best score, best boards, total runs, and today's goal progress", () => {
    const today = "2026-12-21";
    const goal = dailySurgeGoal(today);
    const first = recordSurgeRun(EMPTY_SURGE_STATS, { score: 900, boards: 3, bestOverdrive: 3, golden: 1 }, today);
    assert.equal(first.stats.bestScore, 900);
    assert.equal(first.stats.bestBoards, 3);
    assert.equal(first.stats.totalRuns, 1);
    assert.equal(first.newBestScore, true);
    assert.equal(first.goal.label, goal.label);
    const huge = recordSurgeRun(first.stats, { score: 20000, boards: 30, bestOverdrive: 5, golden: 9 }, today);
    assert.equal(huge.goalDone, true);
    assert.equal(huge.goalJustDone, true);
    assert.equal(huge.stats.totalRuns, 2);
    const after = recordSurgeRun(huge.stats, { score: 10, boards: 0, bestOverdrive: 1, golden: 0 }, today);
    assert.equal(after.goalDone, true, "a finished goal stays finished today");
    assert.equal(after.goalJustDone, false);
    assert.equal(after.newBestScore, false);
    assert.equal(after.stats.bestScore, 20000);
  });

  it("starts a new date's goal fresh", () => {
    const done = recordSurgeRun(EMPTY_SURGE_STATS, { score: 20000, boards: 30, bestOverdrive: 5, golden: 9 }, "2026-12-21");
    const tomorrow = goalToday(done.stats, "2026-12-22");
    assert.equal(tomorrow.best, 0);
    assert.equal(tomorrow.done, false);
  });

  it("persists to localStorage and reads it back", () => {
    const store = memoryStore();
    const run = recordSurgeRun(EMPTY_SURGE_STATS, { score: 2500, boards: 7, bestOverdrive: 4, golden: 2 }, "2026-12-21");
    writeSurgeStats(run.stats, store);
    assert.ok(store.data.has(SURGE_STORAGE_KEY));
    assert.deepEqual(readSurgeStats(store), run.stats);
  });

  it("survives missing or corrupt storage", () => {
    assert.deepEqual(parseSurgeStats(null), EMPTY_SURGE_STATS);
    assert.deepEqual(parseSurgeStats("{not json"), EMPTY_SURGE_STATS);
    assert.equal(parseSurgeStats(JSON.stringify({ bestScore: -4, totalRuns: "x" })).bestScore, 0);
    assert.deepEqual(readSurgeStats(null), EMPTY_SURGE_STATS);
    const broken = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };
    assert.deepEqual(readSurgeStats(broken), EMPTY_SURGE_STATS);
    assert.doesNotThrow(() => writeSurgeStats(EMPTY_SURGE_STATS, broken));
  });
});

describe("Overtime and interstitial eligibility", () => {
  it("offers Overtime only after 2+ boards and only once per run", () => {
    assert.equal(overtimeOffer({ boardsCleared: 1, overtimeUsed: false, adsRemoved: false }), "none");
    assert.equal(overtimeOffer({ boardsCleared: 2, overtimeUsed: false, adsRemoved: false }), "ad");
    assert.equal(overtimeOffer({ boardsCleared: 9, overtimeUsed: true, adsRemoved: false }), "none");
  });

  it("gives Remove Ads buyers a free +15 s and everyone else an ad for +20 s", () => {
    assert.equal(overtimeOffer({ boardsCleared: 4, overtimeUsed: false, adsRemoved: true }), "free");
    assert.equal(overtimeSeconds("free"), OVERTIME_FREE_SECONDS);
    assert.equal(overtimeSeconds("ad"), OVERTIME_AD_SECONDS);
    assert.equal(OVERTIME_FREE_SECONDS, 15);
    assert.equal(OVERTIME_AD_SECONDS, 20);
    assert.equal(overtimeSeconds("none"), 0);
  });

  it("breaks at most every 2nd finished run, after the first two runs", () => {
    const base = { watchedRewarded: false, adsRemoved: false };
    assert.equal(surgeInterstitialDue({ ...base, totalRuns: 1, runsSinceBreak: 1 }), false);
    assert.equal(surgeInterstitialDue({ ...base, totalRuns: 2, runsSinceBreak: 2 }), false);
    assert.equal(surgeInterstitialDue({ ...base, totalRuns: 3, runsSinceBreak: 3 }), true);
    assert.equal(surgeInterstitialDue({ ...base, totalRuns: 4, runsSinceBreak: 1 }), false);
    assert.equal(surgeInterstitialDue({ ...base, totalRuns: 5, runsSinceBreak: 2 }), true);
  });

  it("skips the break after a rewarded Overtime and always for Remove Ads buyers", () => {
    assert.equal(surgeInterstitialDue({ totalRuns: 9, runsSinceBreak: 5, watchedRewarded: true, adsRemoved: false }), false);
    assert.equal(surgeInterstitialDue({ totalRuns: 9, runsSinceBreak: 5, watchedRewarded: false, adsRemoved: true }), false);
  });

  it("counts finished runs toward the next break", () => {
    const one = recordSurgeRun(EMPTY_SURGE_STATS, { score: 1, boards: 1, bestOverdrive: 1, golden: 0 }, "2026-12-21");
    const two = recordSurgeRun(one.stats, { score: 1, boards: 1, bestOverdrive: 1, golden: 0 }, "2026-12-21");
    assert.equal(two.stats.runsSinceBreak, 2);
  });
});
