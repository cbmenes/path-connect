import assert from "node:assert/strict";
import test from "node:test";
import { EMPTY_UNDO, pushTurn, undoTurn } from "./undo.ts";

test("undo turns the latest tile back a quarter turn", () => {
  let stack = pushTurn(EMPTY_UNDO, 2);
  stack = pushTurn(stack, 0);
  const step = undoTurn([1, 0, 3], stack);
  assert.ok(step);
  assert.deepEqual(step.spins, [0, 0, 3]);
  assert.equal(step.index, 0);
  assert.deepEqual(step.stack, [2]);
});

test("undo walks back through every turn in order", () => {
  const spins = [0, 0, 0];
  let stack = EMPTY_UNDO;
  let state = [...spins];
  for (const index of [1, 1, 2, 0]) {
    state = state.map((spin, i) => (i === index ? spin + 1 : spin));
    stack = pushTurn(stack, index);
  }
  assert.deepEqual(state, [1, 2, 1]);
  const order: number[] = [];
  for (;;) {
    const step = undoTurn(state, stack);
    if (!step) break;
    order.push(step.index);
    state = step.spins;
    stack = step.stack;
  }
  assert.deepEqual(order, [0, 2, 1, 1]);
  assert.deepEqual(state, spins);
});

test("nothing to undo on a fresh attempt", () => {
  assert.equal(undoTurn([0, 1], EMPTY_UNDO), null);
});

test("a stale index from another board is ignored", () => {
  assert.equal(undoTurn([0, 1], [5]), null);
});

test("pushing never mutates the previous stack", () => {
  const first = pushTurn(EMPTY_UNDO, 1);
  const second = pushTurn(first, 3);
  assert.deepEqual(first, [1]);
  assert.deepEqual(second, [1, 3]);
  assert.deepEqual(EMPTY_UNDO, []);
});
