import type { Status } from "./compare";

export interface LatLng {
  lat: number;
  lng: number;
}

const EARTH_RADIUS_KM = 6371;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** Great-circle distance in kilometres (haversine). */
export function distanceKm(a: LatLng, b: LatLng): number {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Initial compass bearing from a to b, in degrees clockwise from north. */
export function bearing(a: LatLng, b: LatLng): number {
  const dLng = rad(b.lng - a.lng);
  const y = Math.sin(dLng) * Math.cos(rad(b.lat));
  const x =
    Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) -
    Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

const ARROWS = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"] as const;

/** Arrow pointing from a towards b. */
export function arrow(a: LatLng, b: LatLng): string {
  return ARROWS[Math.round(bearing(a, b) / 45) % 8]!;
}

/** A guess this close counts as correct. */
export const CORRECT_KM = 25;
/** A guess this close counts as near (yellow when sharing). */
export const NEAR_KM = 100;

export function distanceStatus(km: number): Status {
  if (km <= CORRECT_KM) return "correct";
  if (km <= NEAR_KM) return "partial";
  return "wrong";
}

/** Guesses are stored as "lat,lng" strings. */
export function encodeLatLng(p: LatLng): string {
  return `${p.lat.toFixed(4)},${p.lng.toFixed(4)}`;
}

export function decodeLatLng(s: string): LatLng | undefined {
  const [lat, lng] = s.split(",").map(Number);
  if (lat === undefined || lng === undefined) return undefined;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;
  return { lat, lng };
}

export interface Point {
  x: number;
  y: number;
}

/**
 * Index of the candidate nearest to `click`, if it is within `maxPx` pixels;
 * otherwise -1. Used to snap a click onto a place marker.
 */
export function nearestWithin(
  click: Point,
  candidates: readonly Point[],
  maxPx: number,
): number {
  let best = -1;
  let bestDist = maxPx;
  candidates.forEach((c, i) => {
    const d = Math.hypot(c.x - click.x, c.y - click.y);
    if (d <= bestDist) {
      best = i;
      bestDist = d;
    }
  });
  return best;
}
