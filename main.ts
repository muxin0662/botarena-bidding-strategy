// BotArena deterministic bidding strategy.
//
// How it chooses a bid (the short note the brief asks for):
//   cost = 3 points per capacity unit of the order's size.
//   - Pass when no valid bid exists: the order is bigger than the
//     capacity left, or its ceiling is not above its cost.
//   - Otherwise bid inside (cost, ceiling]: start from the cost and add a
//     share of the room between cost and ceiling. The share grows when
//     capacity is scarce against the orders still to come (few units left
//     for many orders: only take high-margin orders), shrinks when capacity
//     is plentiful or the duel is nearly over (leftover capacity is
//     worthless: bid near cost to win the order), and grows slightly with
//     the order's size (a big order earns few points per unit, so it is
//     only worth taking at a high price; a small order earns many points
//     per unit, so it is worth chasing with a low bid).
//   - Seat 1 wins equal bids, so from seat 2 the bid is one point lower
//     (when that still stays above cost): seat 2 must strictly undercut
//     to win. From seat 1 the bid stands as computed.
//   - The result is clamped to [cost + 1, ceiling], so the bid is always
//     a whole number above cost and never above the ceiling.
// Every answer is a pure function of the five numbers on its own line:
// no randomness, no clock, no network, no state carried between lines.
// The same input file always produces the same answer file, byte for byte.
//
// Run: node main.ts
//   Reads the single test file from $MAKEFUN_INPUT_DIR (default /input)
//   and writes the answers to $MAKEFUN_OUTPUT_DIR (default /output).
//   Input line 1 is N; the next N lines are `order size ceiling capacity
//   seat`. Output is N lines: `pass` or a plain whole-number bid.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COST_PER_UNIT = 3;

interface Moment {
  order: number;
  size: number;
  ceiling: number;
  capacity: number;
  seat: number;
}

function bidFor(m: Moment): string {
  // A malformed moment (a missing or non-numeric field) can never produce
  // a valid bid: pass instead of answering "NaN", which the checker
  // rejects and fails the whole test.
  if (
    ![m.order, m.size, m.ceiling, m.capacity, m.seat].every(Number.isFinite)
  ) {
    return "pass";
  }
  const cost = COST_PER_UNIT * m.size;
  // No valid bid exists: pass.
  if (m.size > m.capacity) return "pass";
  if (m.ceiling <= cost) return "pass";

  const room = m.ceiling - cost; // > 0 here
  const ordersLeft = 31 - m.order; // orders remaining, this one included
  // Fraction of the maximum remaining demand (5 units x orders left)
  // that the capacity left could still serve: 0 = starved, 1 = plenty.
  const cover = Math.min(1, Math.max(0, m.capacity / (5 * ordersLeft)));
  const scarcity = 1 - cover;
  // Scarce capacity -> demand margin; plentiful/late capacity -> chase wins.
  // Bigger orders earn less per unit -> only take them at a higher price.
  let frac = 0.25 + 0.55 * scarcity + 0.1 * ((m.size - 1) / 4);
  if (frac < 0.05) frac = 0.05;
  if (frac > 0.95) frac = 0.95;

  let bid = cost + Math.floor(room * frac);
  // Seat 1 wins ties, so seat 2 must strictly undercut to win.
  if (m.seat === 2 && bid > cost + 1) bid -= 1;
  // Clamp so the bid is always valid: above cost, never above ceiling.
  if (bid <= cost) bid = cost + 1;
  if (bid > m.ceiling) bid = m.ceiling;
  return String(bid);
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
  if (files.length !== 1) {
    throw new Error(
      `expected exactly one .in file in ${inputDir}, found ${files.length}`,
    );
  }
  const inFile = files[0];
  const id = inFile.slice(0, -".in".length);
  const text = readFileSync(join(inputDir, inFile), "utf8");
  const lines = text.split("\n");
  const n = Number(lines[0]);
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const parts = lines[1 + i].trim().split(/\s+/).map(Number);
    const [order, size, ceiling, capacity, seat] = parts;
    out.push(bidFor({ order, size, ceiling, capacity, seat }));
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, `${id}.out`), out.join("\n") + "\n", "utf8");
}

main();
