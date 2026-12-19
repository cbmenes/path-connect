import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BUILDING_COUNT,
  EMPTY_TOWN_FLAGS,
  ROUTE_LEVELS,
  STORY_BUILDINGS,
  STORY_JOBS,
  STORY_TOWNS,
  TOWN_FLAGS_KEY,
  buildingJobsDone,
  buildingOfLevel,
  buildingState,
  celebrationPlan,
  completedLevels,
  currentTown,
  focusBuilding,
  holdsBreaks,
  jobName,
  jobOfLevel,
  jobState,
  loadTownFlags,
  markIntroSeen,
  nextJobLevel,
  parseTownFlags,
  seedTownFlags,
  storyJob,
  townLevelsDone,
  townOfLevel,
  townState,
  workOrder,
  type TownFlags,
} from "./town-progress.ts";

function memory(seed: Record<string, string> = {}) {
  const data = new Map(Object.entries(seed));
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("route structure", () => {
  it("has 8 towns, 40 buildings and 320 story jobs in level order", () => {
    assert.equal(STORY_TOWNS.length, 8);
    assert.equal(STORY_BUILDINGS.length, BUILDING_COUNT);
    assert.equal(STORY_JOBS.length, ROUTE_LEVELS);
    STORY_JOBS.forEach((job, i) => assert.equal(job.level, i + 1));
    STORY_BUILDINGS.forEach((b, i) => {
      assert.equal(b.number, i + 1);
      assert.equal(b.firstLevel, i * 8 + 1);
      assert.equal(b.jobs.length, 8);
    });
    assert.ok(STORY_JOBS.every((job) => job.name.length > 0));
  });

  it("maps levels to towns, buildings and overlays", () => {
    assert.deepEqual([townOfLevel(1), buildingOfLevel(1), jobOfLevel(1)], [1, 1, 1]);
    assert.deepEqual([townOfLevel(8), buildingOfLevel(8), jobOfLevel(8)], [1, 1, 8]);
    assert.deepEqual([townOfLevel(9), buildingOfLevel(9), jobOfLevel(9)], [1, 2, 1]);
    assert.deepEqual([townOfLevel(40), buildingOfLevel(40), jobOfLevel(40)], [1, 5, 8]);
    assert.deepEqual([townOfLevel(41), buildingOfLevel(41), jobOfLevel(41)], [2, 6, 1]);
    assert.deepEqual([townOfLevel(320), buildingOfLevel(320), jobOfLevel(320)], [8, 40, 8]);
  });

  it("names levels with the story jobs", () => {
    assert.equal(jobName(1), "Porch light");
    assert.equal(storyJob(1).trade, "lighting");
    assert.equal(STORY_BUILDINGS[0]!.name, "Henderson Cottage");
    assert.equal(jobName(281), "Hotel corridor lights");
    assert.equal(jobName(320), "Town bell");
    assert.equal(STORY_TOWNS[7]!.rank, "Master of Route 66");
    assert.equal(STORY_TOWNS[0]!.rank, "Helper");
  });
});

describe("progress derivation", () => {
  it("derives completed levels from the furthest level opened", () => {
    assert.equal(completedLevels(1), 0);
    assert.equal(completedLevels(2), 1);
    assert.equal(completedLevels(320), 319);
    assert.equal(completedLevels(320, true), 320);
    assert.equal(completedLevels(12, true), 11);
    assert.equal(completedLevels(Number.NaN), 0);
  });

  it("fills buildings and towns from completed levels", () => {
    assert.equal(buildingJobsDone(1, 0), 0);
    assert.equal(buildingJobsDone(1, 5), 5);
    assert.equal(buildingJobsDone(1, 30), 8);
    assert.equal(buildingJobsDone(2, 7), 0);
    assert.equal(buildingJobsDone(2, 10), 2);
    assert.equal(townLevelsDone(1, 39), 39);
    assert.equal(townLevelsDone(2, 39), 0);
    assert.equal(townLevelsDone(2, 47), 7);
  });

  it("names the state of towns, buildings and jobs", () => {
    assert.equal(townState(1, 0), "current");
    assert.equal(townState(2, 0), "locked");
    assert.equal(townState(1, 40), "finished");
    assert.equal(townState(2, 40), "current");
    assert.equal(currentTown(0), 1);
    assert.equal(currentTown(39), 1);
    assert.equal(currentTown(40), 2);
    assert.equal(currentTown(320), 8);
    assert.equal(buildingState(1, 7), "active");
    assert.equal(buildingState(1, 8), "done");
    assert.equal(buildingState(2, 8), "active");
    assert.equal(buildingState(3, 8), "locked");
    assert.equal(jobState(3, 2), "active");
    assert.equal(jobState(2, 2), "done");
    assert.equal(jobState(4, 2), "locked");
    assert.equal(nextJobLevel(0), 1);
    assert.equal(nextJobLevel(319), 320);
    assert.equal(nextJobLevel(320), null);
    assert.equal(focusBuilding(1, 12).number, 2);
    assert.equal(focusBuilding(1, 40).number, 5);
    assert.equal(focusBuilding(3, 0).number, 11);
  });

  it("gives the crew a work order per trade", () => {
    const cottage = STORY_BUILDINGS[0]!;
    assert.equal(workOrder(cottage, 0).speaker, "Betty");
    assert.match(workOrder(cottage, 0).line, /Porch light/);
    assert.equal(workOrder(cottage, 2).speaker, "Gus");
    assert.equal(workOrder(cottage, 4).speaker, "Wally");
    assert.equal(workOrder(cottage, 6).speaker, "Hank");
    assert.match(workOrder(STORY_BUILDINGS[1]!, 0).line, /Henderson Cottage/);
  });
});

describe("town flags", () => {
  it("starts a brand-new player with nothing seen and saves it", () => {
    const storage = memory();
    assert.deepEqual(loadTownFlags(1, storage), EMPTY_TOWN_FLAGS);
    assert.ok(storage.data.has(TOWN_FLAGS_KEY));
  });

  it("never replays old celebrations for an existing player", () => {
    const storage = memory();
    const flags = loadTownFlags(90, storage);
    assert.equal(flags.introSeen, true);
    assert.deepEqual(flags.arrivalsSeen, [1, 2, 3]);
    assert.deepEqual(flags.buildingCelebrationsSeen, Array.from({ length: 11 }, (_, i) => i + 1));
    assert.deepEqual(flags.townCeremoniesSeen, [1, 2]);
    assert.equal(flags.routeCompleteSeen, false);
    assert.deepEqual(parseTownFlags(storage.data.get(TOWN_FLAGS_KEY)!), flags);
    assert.deepEqual(seedTownFlags(2).buildingCelebrationsSeen, []);
  });

  it("keeps saved flags and only stores UI flags", () => {
    const saved: TownFlags = { ...EMPTY_TOWN_FLAGS, introSeen: true, arrivalsSeen: [1] };
    const storage = memory({ [TOWN_FLAGS_KEY]: JSON.stringify(saved) });
    assert.deepEqual(loadTownFlags(200, storage), saved);
    assert.deepEqual(Object.keys(saved).sort(), [
      "arrivalsSeen",
      "buildingCelebrationsSeen",
      "introSeen",
      "routeCompleteSeen",
      "townCeremoniesSeen",
    ]);
  });

  it("drops damaged entries", () => {
    assert.equal(parseTownFlags("not json"), null);
    assert.equal(parseTownFlags(null), null);
    assert.deepEqual(parseTownFlags('{"arrivalsSeen":[3,3,"x",99,1],"introSeen":"yes"}'), {
      ...EMPTY_TOWN_FLAGS,
      arrivalsSeen: [1, 3],
    });
  });

  it("marks the intro and Maple Falls arrival together", () => {
    assert.deepEqual(markIntroSeen(EMPTY_TOWN_FLAGS), { ...EMPTY_TOWN_FLAGS, introSeen: true, arrivalsSeen: [1] });
  });
});

describe("celebration plan", () => {
  const fresh = markIntroSeen(EMPTY_TOWN_FLAGS);

  it("pops one job on a first solve inside a building", () => {
    const plan = celebrationPlan(1, 1, fresh);
    assert.equal(plan.replay, false);
    assert.deepEqual(plan.moments, [{ kind: "job", level: 1 }]);
    assert.equal(holdsBreaks(plan), false);
  });

  it("celebrates every eighth level once", () => {
    const plan = celebrationPlan(8, 8, fresh);
    assert.deepEqual(plan.moments, [{ kind: "building", building: 1, level: 8, firstTime: true }]);
    assert.deepEqual(plan.flags.buildingCelebrationsSeen, [1]);
    assert.equal(holdsBreaks(plan), true);
    assert.equal(celebrationPlan(8, 8, plan.flags).moments[0]!.kind, "building");
    assert.equal((celebrationPlan(8, 8, plan.flags).moments[0] as { firstTime: boolean }).firstTime, false);
  });

  it("runs the town ceremony, the road and the next arrival on every fortieth level", () => {
    const plan = celebrationPlan(40, 40, fresh);
    assert.deepEqual(
      plan.moments.map((m) => m.kind),
      ["building", "ceremony", "road", "arrival"],
    );
    assert.deepEqual(plan.moments[3], { kind: "arrival", town: 2, firstTime: true });
    assert.deepEqual(plan.flags.townCeremoniesSeen, [1]);
    assert.deepEqual(plan.flags.arrivalsSeen, [1, 2]);
  });

  it("ends the route with the finale on level 320", () => {
    const plan = celebrationPlan(320, 320, fresh);
    assert.deepEqual(
      plan.moments.map((m) => m.kind),
      ["building", "ceremony", "finale"],
    );
    assert.equal(plan.flags.routeCompleteSeen, true);
    assert.equal(completedLevels(320, plan.flags.routeCompleteSeen), 320);
    assert.equal(celebrationPlan(320, 320, plan.flags).replay, true);
  });

  it("plays nothing on a replay", () => {
    const plan = celebrationPlan(8, 30, fresh);
    assert.equal(plan.replay, true);
    assert.deepEqual(plan.moments, []);
    assert.equal(plan.flags, fresh);
    assert.equal(celebrationPlan(40, 41, fresh).replay, true);
  });
});
