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

/** A wrong place this close to the answer counts as near (orange). */
export const NEAR_KM = 100;

/**
 * Only the answer's own dot is correct; another place is near if it's within
 * NEAR_KM of the answer, and wrong beyond that.
 */
export function guessStatus(guess: string, answer: string, km: number): Status {
  if (guess === answer) return "correct";
  return km <= NEAR_KM ? "partial" : "wrong";
}

/** Index of the place nearest to `p` on the ground, or -1 if there are none. */
export function nearestPlace(p: LatLng, places: readonly LatLng[]): number {
  let best = -1;
  let bestKm = Infinity;
  places.forEach((q, i) => {
    const km = distanceKm(p, q);
    if (km < bestKm) {
      best = i;
      bestKm = km;
    }
  });
  return best;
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

/** A tap within this many pixels of two dots could have meant either. */
export const CROWDED_PX = 12;
/** ...if it's this close to equally far from both. */
const TIE_PX = 3;

/**
 * What a tap at `click` chooses among the dots on screen: the nearest dot,
 * however far; or, if it's about as close to a second dot and both are within
 * CROWDED_PX, nothing yet ("zoom"), because there's no telling which was
 * meant. A tap on or next to one dot picks it, even with others close by.
 * `canZoom` false (fully zoomed in) always picks the nearest.
 */
export function pickDot(
  click: Point,
  dots: readonly Point[],
  canZoom: boolean,
): { pick: number } | "zoom" | null {
  const order = dots
    .map((d, i) => ({ i, px: Math.hypot(d.x - click.x, d.y - click.y) }))
    .sort((a, b) => a.px - b.px);
  const [first, second] = order;
  if (!first) return null;
  const crowded =
    second !== undefined &&
    second.px <= CROWDED_PX &&
    second.px - first.px < TIE_PX;
  return crowded && canZoom ? "zoom" : { pick: first.i };
}

/**
 * Index of the candidate nearest to `click`, if it is within `maxPx` pixels;
 * otherwise -1. Used to find the dot under the mouse.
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
