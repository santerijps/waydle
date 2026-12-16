import { describe, expect, test } from "bun:test";
import {
  FINE_SPEED,
  MAX_SPEED,
  panSpeed,
  panStep,
  RAMP_MS,
  START_SPEED,
} from "../src/lib/keyPan";

const keys = (...k: string[]) => new Set(k);

describe("panSpeed", () => {
  test("starts slow, speeds up while held, then levels off", () => {
    expect(panSpeed(0, false)).toBe(START_SPEED);
    expect(panSpeed(RAMP_MS / 2, false)).toBeGreaterThan(START_SPEED);
    expect(panSpeed(RAMP_MS / 2, false)).toBeLessThan(MAX_SPEED);
    expect(panSpeed(RAMP_MS, false)).toBe(MAX_SPEED);
    expect(panSpeed(RAMP_MS * 5, false)).toBe(MAX_SPEED);
  });

  test("Shift stays slow however long it's held", () => {
    expect(panSpeed(0, true)).toBe(FINE_SPEED);
    expect(panSpeed(RAMP_MS * 5, true)).toBe(FINE_SPEED);
  });
});

describe("panStep", () => {
  test("moves in the arrow's direction, by speed × time", () => {
    const [x, y] = panStep(keys("ArrowRight"), 0, 16, false);
    expect(x).toBeCloseTo((START_SPEED * 16) / 1000);
    expect(y).toBe(0);
    expect(panStep(keys("ArrowUp"), 0, 16, false)[1]).toBeLessThan(0);
    expect(panStep(keys("ArrowLeft"), 0, 16, false)[0]).toBeLessThan(0);
  });

  test("a quick tap is a small nudge", () => {
    // About one key press: a tenth of a second at the starting speed.
    let moved = 0;
    for (let t = 0; t < 100; t += 16)
      moved += panStep(keys("ArrowDown"), t, 16, false)[1];
    expect(moved).toBeGreaterThan(10);
    expect(moved).toBeLessThan(40);
  });

  test("diagonals are as fast as straight lines", () => {
    const [x, y] = panStep(keys("ArrowRight", "ArrowDown"), 0, 16, false);
    expect(Math.hypot(x, y)).toBeCloseTo((START_SPEED * 16) / 1000);
  });

  test("no keys or opposite keys don't move", () => {
    expect(panStep(keys(), 0, 16, false)).toEqual([0, 0]);
    expect(panStep(keys("ArrowLeft", "ArrowRight"), 0, 16, false)).toEqual([
      0, 0,
    ]);
  });

  test("never moves backwards, even if a frame is stamped before the key press", () => {
    const [x] = panStep(keys("ArrowRight"), -5, -5, false);
    expect(x).toBe(0);
  });

  test("a long stall between frames can't fling the map", () => {
    const [x] = panStep(keys("ArrowRight"), RAMP_MS, 2000, false);
    expect(x).toBeLessThanOrEqual((MAX_SPEED * 50) / 1000);
  });
});
