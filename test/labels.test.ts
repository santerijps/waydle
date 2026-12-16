import { describe, expect, test } from "bun:test";
import { LABEL_GAP, labelBox, pickLabels } from "../src/lib/labels";

const view = { w: 600, h: 400 };
/** Just the indices of the names shown. */
const shown = (...args: Parameters<typeof pickLabels>) =>
  pickLabels(...args).map((l) => l.i);

describe("pickLabels", () => {
  test("names far apart all show, right of their dots", () => {
    const dots = [
      { x: 50, y: 50, w: 60 },
      { x: 300, y: 200, w: 60 },
      { x: 100, y: 350, w: 60 },
    ];
    expect(pickLabels(dots, view)).toEqual([
      { i: 0, side: "right" },
      { i: 1, side: "right" },
      { i: 2, side: "right" },
    ]);
  });

  test("of two crowded dots, only the first is named", () => {
    // Zoomed out: Jerusalem and Bethany are a few pixels apart.
    const dots = [
      { x: 200, y: 200, w: 60 },
      { x: 203, y: 201, w: 50 },
    ];
    expect(shown(dots, view)).toEqual([0]);
  });

  test("zoomed in, the same places spread out and both are named", () => {
    const dots = [
      { x: 200, y: 200, w: 60 },
      { x: 200, y: 240, w: 50 },
    ];
    expect(shown(dots, view)).toEqual([0, 1]);
  });

  test("a name goes left when a dot is in the way on the right", () => {
    // Like a coastal town with an inland town just east of it.
    const dots = [
      { x: 140, y: 100, w: 40 },
      { x: 100, y: 100, w: 80 },
    ];
    expect(pickLabels(dots, view)).toEqual([
      { i: 0, side: "right" },
      { i: 1, side: "left" },
    ]);
  });

  test("a name never covers another place's dot", () => {
    // Dots on both sides: no room for the middle one's name.
    const dots = [
      { x: 60, y: 100, w: 20 },
      { x: 100, y: 100, w: 80 },
      { x: 140, y: 100, w: 20 },
    ];
    expect(shown(dots, view)).toEqual([0, 2]);
  });

  test("names stay clear of pins and controls", () => {
    const dot = { x: 100, y: 100, w: 60 };
    const both = [labelBox(dot, "right"), labelBox(dot, "left")];
    expect(shown([dot], view, both)).toEqual([]);
    expect(shown([dot], view, [{ x: 0, y: 0, w: 40, h: 80 }])).toEqual([0]);
  });

  test("names cut off by the edge of the map are left out", () => {
    // Too close to the right edge: the name goes left instead.
    expect(pickLabels([{ x: 560, y: 100, w: 60 }], view)).toEqual([
      { i: 0, side: "left" },
    ]);
    expect(shown([{ x: 100, y: 2, w: 60 }], view)).toEqual([]);
    // The name would fit, but its dot is off the map.
    expect(shown([{ x: -5, y: 100, w: 60 }], view)).toEqual([]);
  });

  test("a name starts just beside its dot", () => {
    expect(labelBox({ x: 10, y: 20, w: 30 }).x).toBe(10 + LABEL_GAP);
    expect(labelBox({ x: 100, y: 20, w: 30 }, "left").x).toBe(
      100 - LABEL_GAP - 30,
    );
  });
});
