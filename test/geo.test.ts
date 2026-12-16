import { describe, expect, test } from "bun:test";
import {
  arrow,
  bearing,
  decodeLatLng,
  distanceKm,
  encodeLatLng,
  guessStatus,
  nearestPlace,
  nearestWithin,
  pickDot,
} from "../src/lib/geo";

const jerusalem = { lat: 31.778, lng: 35.235 };
const bethlehem = { lat: 31.705, lng: 35.2 };
const athens = { lat: 37.972, lng: 23.723 };

describe("distanceKm", () => {
  test("is zero for the same point and symmetric", () => {
    expect(distanceKm(jerusalem, jerusalem)).toBe(0);
    expect(distanceKm(jerusalem, athens)).toBeCloseTo(
      distanceKm(athens, jerusalem),
      6,
    );
  });

  test("matches known distances", () => {
    // Jerusalem to Bethlehem is about 9 km; Jerusalem to Athens about 1,250 km.
    expect(distanceKm(jerusalem, bethlehem)).toBeGreaterThan(7);
    expect(distanceKm(jerusalem, bethlehem)).toBeLessThan(11);
    expect(distanceKm(jerusalem, athens)).toBeGreaterThan(1200);
    expect(distanceKm(jerusalem, athens)).toBeLessThan(1300);
  });

  // A player read these two the other way round, because the guess tiles
  // weren't numbered. The numbers themselves are right.
  test("Tyre is further from Gaza than Caesarea is", () => {
    const gaza = { lat: 31.5, lng: 34.466 };
    const tyre = { lat: 33.271, lng: 35.196 };
    const caesarea = { lat: 32.5, lng: 34.892 };
    expect(Math.round(distanceKm(tyre, gaza))).toBe(209);
    expect(Math.round(distanceKm(caesarea, gaza))).toBe(118);
    expect(arrow(tyre, gaza)).toBe("↓");
  });
});

describe("bearing and arrow", () => {
  test("cardinal directions", () => {
    const o = { lat: 0, lng: 0 };
    expect(bearing(o, { lat: 1, lng: 0 })).toBeCloseTo(0, 6);
    expect(bearing(o, { lat: 0, lng: 1 })).toBeCloseTo(90, 6);
    expect(bearing(o, { lat: -1, lng: 0 })).toBeCloseTo(180, 6);
    expect(bearing(o, { lat: 0, lng: -1 })).toBeCloseTo(270, 6);
    expect(arrow(o, { lat: 1, lng: 0 })).toBe("↑");
    expect(arrow(o, { lat: 0, lng: -1 })).toBe("←");
    expect(arrow(o, { lat: 1, lng: 1 })).toBe("↗");
  });

  test("Athens is north-west of Jerusalem", () => {
    expect(arrow(jerusalem, athens)).toBe("↖");
  });
});

describe("guessStatus", () => {
  test("only the answer's own place is correct", () => {
    expect(guessStatus("Jerusalem", "Jerusalem", 0)).toBe("correct");
    // Bethany is 3 km from Jerusalem, but it's a different place.
    expect(guessStatus("Bethany", "Jerusalem", 3)).toBe("partial");
  });
  test("other places are near within 100 km, wrong beyond", () => {
    expect(guessStatus("Joppa", "Jerusalem", 100)).toBe("partial");
    expect(guessStatus("Tyre", "Jerusalem", 101)).toBe("wrong");
  });
});

describe("nearestPlace", () => {
  test("finds the closest place on the ground", () => {
    const places = [jerusalem, bethlehem, athens];
    expect(nearestPlace({ lat: 31.7, lng: 35.19 }, places)).toBe(1);
    expect(nearestPlace({ lat: 38, lng: 24 }, places)).toBe(2);
    expect(nearestPlace(jerusalem, [])).toBe(-1);
  });
});

describe("pickDot", () => {
  const far = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
  ];
  test("picks the nearest dot, however far the tap is", () => {
    expect(pickDot({ x: 30, y: 200 }, far, true)).toEqual({ pick: 0 });
    expect(pickDot({ x: 60, y: 0 }, far, true)).toEqual({ pick: 1 });
  });
  test("a tap on or next to a dot picks it, even with a neighbour close by", () => {
    // Like Jerusalem with Bethany 5px away.
    const pair = [
      { x: 0, y: 0 },
      { x: 5, y: 0 },
    ];
    expect(pickDot({ x: 0, y: 0 }, pair, true)).toEqual({ pick: 0 });
    expect(pickDot({ x: -1, y: 1 }, pair, true)).toEqual({ pick: 0 });
  });
  test("a tap between two dots it can't tell apart zooms in", () => {
    const pair = [
      { x: 0, y: 0 },
      { x: 8, y: 0 },
    ];
    expect(pickDot({ x: 4, y: 1 }, pair, true)).toBe("zoom");
    // Fully zoomed in: take the nearest.
    expect(pickDot({ x: 3, y: 0 }, pair, false)).toEqual({ pick: 0 });
  });
  test("no dots, no pick", () => {
    expect(pickDot({ x: 0, y: 0 }, [], true)).toBeNull();
  });
});

describe("encode and decode", () => {
  test("round-trips to 4 decimals", () => {
    expect(decodeLatLng(encodeLatLng({ lat: 31.77812, lng: -35.2 }))).toEqual({
      lat: 31.7781,
      lng: -35.2,
    });
  });

  test("rejects junk", () => {
    expect(decodeLatLng("")).toBeUndefined();
    expect(decodeLatLng("abc,1")).toBeUndefined();
    expect(decodeLatLng("1")).toBeUndefined();
  });
});

describe("nearestWithin", () => {
  const pts = [
    { x: 0, y: 0 },
    { x: 20, y: 0 },
  ];
  test("picks the closest candidate in range", () => {
    expect(nearestWithin({ x: 14, y: 0 }, pts, 10)).toBe(1);
    expect(nearestWithin({ x: 3, y: 4 }, pts, 10)).toBe(0);
  });
  test("returns -1 when nothing is in range", () => {
    expect(nearestWithin({ x: 10, y: 30 }, pts, 10)).toBe(-1);
    expect(nearestWithin({ x: 0, y: 0 }, [], 10)).toBe(-1);
  });
});
