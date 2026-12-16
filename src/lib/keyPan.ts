/**
 * Smooth keyboard panning for the map: the map glides while an arrow key is
 * held, instead of jumping a fixed step per key press. It starts slowly, so a
 * quick tap is a small nudge for aiming, and speeds up the longer it's held.
 * Shift keeps it slow for fine aiming.
 */

export const ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];

/** Pixels per second. */
export const START_SPEED = 220;
export const MAX_SPEED = 800;
export const FINE_SPEED = 70;
/** Milliseconds of holding to go from START_SPEED to MAX_SPEED. */
export const RAMP_MS = 900;

/** Current speed in pixels per second, after holding for `heldMs`. */
export function panSpeed(heldMs: number, fine: boolean): number {
  if (fine) return FINE_SPEED;
  const t = Math.min(1, Math.max(0, heldMs / RAMP_MS));
  return START_SPEED + (MAX_SPEED - START_SPEED) * t * t;
}

/**
 * How far to pan this frame, in pixels, for the arrow keys held. Opposite
 * keys cancel out, and diagonals move at the same speed as straight lines.
 */
export function panStep(
  held: ReadonlySet<string>,
  heldMs: number,
  dtMs: number,
  fine: boolean,
): [number, number] {
  const x = (held.has("ArrowRight") ? 1 : 0) - (held.has("ArrowLeft") ? 1 : 0);
  const y = (held.has("ArrowDown") ? 1 : 0) - (held.has("ArrowUp") ? 1 : 0);
  if (x === 0 && y === 0) return [0, 0];
  const len = Math.hypot(x, y);
  // A frame's timestamp can be a moment before the key press, so never go
  // backwards; and cap it, so a stall (e.g. a background tab) can't fling the map.
  const dt = Math.min(Math.max(dtMs, 0), 50);
  const d = (panSpeed(heldMs, fine) * dt) / 1000;
  return [(x / len) * d, (y / len) * d];
}
