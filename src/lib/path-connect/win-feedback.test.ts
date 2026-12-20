import assert from "node:assert/strict";
import test from "node:test";
import { winCallout } from "./win-feedback.ts";

test("a fix at or under par is a clean fix", () => {
  assert.deepEqual(winCallout(6, 6), { tone: "clean", text: "Clean fix · 6 turns" });
  assert.deepEqual(winCallout(1, 3), { tone: "clean", text: "Clean fix · 1 turn" });
});

test("a little over par is still a solid fix", () => {
  assert.equal(winCallout(9, 6).text, "Solid fix · 9 turns");
  assert.equal(winCallout(10, 6).tone, "done");
});

test("a board without a par counts any finish as clean", () => {
  assert.equal(winCallout(12, 0).tone, "clean");
  assert.equal(winCallout(12, Number.NaN).tone, "clean");
});
