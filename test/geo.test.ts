import { describe, expect, test } from "bun:test";
import {
  arrow,
  bearing,
  decodeLatLng,
  distanceKm,
  distanceStatus,
  encodeLatLng,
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

describe("distanceStatus", () => {
  test("thresholds", () => {
    expect(distanceStatus(0)).toBe("correct");
    expect(distanceStatus(25)).toBe("correct");
    expect(distanceStatus(26)).toBe("partial");
    expect(distanceStatus(100)).toBe("partial");
    expect(distanceStatus(101)).toBe("wrong");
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
