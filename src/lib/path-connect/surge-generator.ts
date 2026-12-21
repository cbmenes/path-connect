/**
 * Power Surge boards. A seeded wiring tree, built the same way as the campaign
 * boards but small and fast, so a run can deal one every few seconds.
 *
 * Every route starts at the source and ends at a node. The source and the nodes
 * have one opening; the route pipes in between have two or three. Fillers never
 * open toward the route, so the solved board reaches every node and nothing else.
 * Every route tile spawns turned off its solved facing.
 *
 * An optional Golden ⚡ Bonus Node is a short spur that leaves the tree at a pipe
 * and ends in a cap. It is a plain tile, not a node: the board is complete without
 * it, and powering it only pays a bonus.
 */

import {
  DIRS,
  N,
  E,
  S,
  W,
  baseMask,
  reachTargets,
  rotateMask,
  sameOpenings,
  type Cell,
  type Kind,
  type Role,
} from "./logic.ts";
import type { Level, TileModel } from "./levels.ts";
import { mulberry32 } from "./random.ts";
import { surgeBoardSpec, type SurgeBoardSpec } from "./surge.ts";

export interface SurgeBoard extends Level {
  spec: SurgeBoardSpec;
  /** Cell index of the Golden ⚡ Bonus Node, or null on a board without one. */
  golden: number | null;
  /** Cells of the golden spur, from the branch point's neighbor out to the golden cap. */
  goldenSpur: number[];
}

type Coord = readonly [number, number];

interface Shape {
  kind: Kind;
  rot: number;
  mask: number;
}

const SHAPES: Shape[] = [];
for (const kind of ["straight", "corner", "tee", "cap"] as const) {
  for (let rot = 0; rot < 4; rot++) {
    const mask = rotateMask(baseMask(kind), rot);
    if (!SHAPES.some((shape) => shape.kind === kind && shape.mask === mask)) SHAPES.push({ kind, rot, mask });
  }
}

function classify(mask: number): Shape {
  const shape = SHAPES.find((item) => item.mask === mask && item.kind !== "cap") ?? SHAPES.find((item) => item.mask === mask);
  if (!shape) throw new Error(`No tile for openings ${mask}`);
  return shape;
}

function popcount(mask: number): number {
  return [N, E, S, W].reduce((count, bit) => count + ((mask & bit) === 0 ? 0 : 1), 0);
}

const keyOf = (row: number, col: number) => row * 100 + col;
const coordOf = (key: number): Coord => [Math.floor(key / 100), key % 100];

interface Tree {
  source: number;
  parent: Map<number, number | null>;
  nodes: number[];
  golden: number | null;
  spur: number[];
}

function growTree(spec: SurgeBoardSpec, rand: () => number, wantGolden: boolean): Tree | null {
  const size = spec.size;
  const pick = <T,>(items: readonly T[]): T => items[Math.floor(rand() * items.length)]!;
  const parent = new Map<number, number | null>();
  const degree = new Map<number, number>();
  const nodes: number[] = [];

  const homes: Coord[] = [];
  const inset = size >= 6 ? 1 : 0;
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const edge = Math.min(row, col, size - 1 - row, size - 1 - col);
      if (edge <= inset) homes.push([row, col]);
    }
  }
  const source = pick(homes);
  const sourceKey = keyOf(source[0], source[1]);
  parent.set(sourceKey, null);
  degree.set(sourceKey, 0);

  const free = (row: number, col: number) =>
    row >= 0 && col >= 0 && row < size && col < size && !parent.has(keyOf(row, col));

  const walk = (from: Coord, reach: readonly [number, number]): number | null => {
    const target = reach[0] + Math.floor(rand() * (reach[1] - reach[0] + 1));
    let at = from;
    let heading: (typeof DIRS)[number] | null = null;
    let steps = 0;
    for (let step = 0; step < target; step++) {
      const open = DIRS.filter((dir) => free(at[0] + dir.dr, at[1] + dir.dc));
      if (open.length === 0) break;
      const dir: (typeof DIRS)[number] = heading && open.includes(heading) && rand() > 0.6 ? heading : pick(open);
      const next: Coord = [at[0] + dir.dr, at[1] + dir.dc];
      const nextKey = keyOf(next[0], next[1]);
      const atKey = keyOf(at[0], at[1]);
      parent.set(nextKey, atKey);
      degree.set(nextKey, 1);
      degree.set(atKey, (degree.get(atKey) ?? 0) + 1);
      heading = dir;
      at = next;
      steps++;
    }
    if (steps < reach[0]) return null;
    return keyOf(at[0], at[1]);
  };

  /** A pipe with two links and a free neighbor, where a new walk can branch off as a tee. */
  const branchPoints = () =>
    [...parent.keys()].filter((cellKey) => {
      if (cellKey === sourceKey || nodes.includes(cellKey) || degree.get(cellKey) !== 2) return false;
      const [row, col] = coordOf(cellKey);
      return DIRS.some((dir) => free(row + dir.dr, col + dir.dc));
    });

  const first = walk(source, spec.reach);
  if (first === null) return null;
  nodes.push(first);
  for (let count = 1; count < spec.nodes; count++) {
    const branches = branchPoints();
    if (branches.length === 0) return null;
    const end = walk(coordOf(pick(branches)), spec.reach);
    if (end === null) return null;
    nodes.push(end);
  }

  let golden: number | null = null;
  const spur: number[] = [];
  if (wantGolden) {
    const branches = branchPoints();
    if (branches.length > 0) {
      const from = pick(branches);
      const before = new Set(parent.keys());
      const end = walk(coordOf(from), [1, 2]);
      if (end !== null) {
        golden = end;
        for (let cursor: number | null = end; cursor !== null && cursor !== from; cursor = parent.get(cursor) ?? null) {
          spur.unshift(cursor);
        }
      } else {
        // Roll back a spur that stopped short, so the tree stays exactly as grown.
        for (const cellKey of [...parent.keys()]) {
          if (!before.has(cellKey)) parent.delete(cellKey);
        }
      }
    }
  }

  return { source: sourceKey, parent, nodes, golden, spur };
}

function link(masks: Map<number, number>, a: number, b: number) {
  const [ar, ac] = coordOf(a);
  const [br, bc] = coordOf(b);
  const dir = DIRS.find((item) => item.dr === br - ar && item.dc === bc - ac);
  if (!dir) throw new Error("link is not orthogonal");
  masks.set(a, (masks.get(a) ?? 0) | dir.bit);
  masks.set(b, (masks.get(b) ?? 0) | dir.opposite);
}

function forbiddenAt(row: number, col: number, masks: Map<number, number>, size: number): number {
  let forbidden = 0;
  for (const dir of DIRS) {
    const nr = row + dir.dr;
    const nc = col + dir.dc;
    if (nr < 0 || nc < 0 || nr >= size || nc >= size) continue;
    const neighbor = masks.get(keyOf(nr, nc));
    if (neighbor != null && neighbor & dir.opposite) forbidden |= dir.bit;
  }
  return forbidden;
}

function chooseFiller(forbidden: number, rand: () => number): Shape {
  const options = SHAPES.filter((shape) => shape.kind !== "cap" && (shape.mask & forbidden) === 0);
  const pool = options.length > 0 ? options : SHAPES.filter((shape) => shape.kind === "cap" && (shape.mask & forbidden) === 0);
  if (pool.length === 0) throw new Error("No isolated filler");
  return pool[Math.floor(rand() * pool.length)]!;
}

/** Clockwise quarter-turns off the solved facing. A straight only has one wrong facing. */
function scrambleTurns(kind: Kind, rand: () => number): number {
  if (kind === "straight") return 1;
  return 1 + Math.floor(rand() * 3);
}

function cellsOf(tiles: readonly TileModel[], use: "solution" | "initial"): Cell[] {
  return tiles.map((tile) => ({ kind: tile.kind, rotation: use === "solution" ? tile.solution : tile.initial, role: tile.role }));
}

function spreadOrder(paths: readonly (readonly number[])[]): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const longest = Math.max(0, ...paths.map((path) => path.length));
  for (let step = 0; step < longest; step++) {
    for (const path of paths) {
      const cell = path[step];
      if (cell === undefined || seen.has(cell)) continue;
      seen.add(cell);
      order.push(cell);
    }
  }
  return order;
}

function tapsToSolve(tiles: readonly TileModel[]): number {
  let taps = 0;
  for (const tile of tiles) {
    if (!tile.onRoute) continue;
    let turns = 0;
    while (!sameOpenings(tile.kind, tile.initial + turns, tile.solution)) turns++;
    taps += turns;
  }
  return taps;
}

function buildBoard(spec: SurgeBoardSpec, tree: Tree, rand: () => number, id: number): SurgeBoard {
  const size = spec.size;
  const masks = new Map<number, number>();
  for (const [cellKey, from] of tree.parent) {
    if (from !== null) link(masks, from, cellKey);
  }
  const targets = new Set(tree.nodes);
  for (const cellKey of [tree.source, ...tree.nodes]) {
    if (popcount(masks.get(cellKey) ?? 0) !== 1) throw new Error("A terminal needs exactly one opening");
  }
  for (const mask of masks.values()) {
    if (popcount(mask) > 3) throw new Error("Cross fitting");
  }

  const spur = new Set(tree.spur);
  const tiles: TileModel[] = [];
  const fillers: TileModel[] = [];
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const cellKey = keyOf(row, col);
      const routed = masks.has(cellKey);
      const shape = routed ? classify(masks.get(cellKey)!) : chooseFiller(forbiddenAt(row, col, masks, size), rand);
      if (!routed) masks.set(cellKey, shape.mask);
      const role: Role = cellKey === tree.source ? "start" : targets.has(cellKey) ? "end" : "play";
      const onRoute = routed && !spur.has(cellKey);
      const turns = routed ? scrambleTurns(shape.kind, rand) : Math.floor(rand() * 4);
      const tile: TileModel = {
        kind: shape.kind,
        solution: shape.rot,
        initial: (shape.rot + turns) % 4,
        role,
        onRoute,
        fixed: false,
      };
      tiles.push(tile);
      if (!routed) fillers.push(tile);
    }
  }

  // A scrambled opening can still bridge to every node through the fillers. Turn fillers until one is dark.
  for (let guard = 0; guard < 64 && fillers.length > 0; guard++) {
    if (!reachTargets(cellsOf(tiles, "initial")).complete) break;
    const tile = fillers[guard % fillers.length]!;
    tile.initial = (tile.initial + 1) % 4;
  }
  if (reachTargets(cellsOf(tiles, "initial")).complete) throw new Error("Board spawned solved");

  const solved = reachTargets(cellsOf(tiles, "solution"));
  if (!solved.complete || solved.paths.length !== targets.size) throw new Error("Solved board misses a node");

  const index = (cellKey: number) => {
    const [row, col] = coordOf(cellKey);
    return row * size + col;
  };
  return {
    id,
    name: spec.boss ? "High Voltage" : `Surge ${spec.board}`,
    blurb: "",
    theme: spec.theme,
    size,
    rows: size,
    cols: size,
    tiles,
    solutionPath: spreadOrder(solved.paths),
    par: tapsToSolve(tiles),
    spec,
    golden: tree.golden === null ? null : index(tree.golden),
    goldenSpur: tree.spur.map(index),
  };
}

/** Stable seed for one board of one run. */
export function surgeBoardSeed(runSeed: number, board: number): number {
  return (Math.imul(runSeed >>> 0, 2654435761) ^ Math.imul(board, 40503)) >>> 0;
}

/**
 * The board dealt at `board` (1-based) in the run seeded by `runSeed`. The same
 * pair always deals the same board. Every board is solvable, starts unsolved, and
 * has every route tile turned off its solution.
 */
export function generateSurgeBoard(runSeed: number, board: number): SurgeBoard {
  const spec = surgeBoardSpec(board);
  const seed = surgeBoardSeed(runSeed, board);
  const wantGolden = spec.golden;
  for (let attempt = 0; attempt < 400; attempt++) {
    const rand = mulberry32(seed + attempt * 7919);
    // Late attempts drop the golden spur, so a crowded board still deals.
    const tree = growTree(spec, rand, wantGolden && attempt < 300);
    if (!tree) continue;
    try {
      const built = buildBoard(spec, tree, rand, seed);
      if (built.par < spec.minTaps) continue;
      return built;
    } catch {
      // This tree could not be filled cleanly. Try the next one.
    }
  }
  throw new Error(`Could not deal Surge board ${board}`);
}
