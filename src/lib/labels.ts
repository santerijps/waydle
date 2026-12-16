/**
 * Which place names fit on the map without overlapping. Zoomed out, the dots
 * crowd together and few names fit; zoomed in, more and more appear.
 */

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A place dot on screen, with the width of its name in pixels. */
export interface Dot {
  x: number;
  y: number;
  w: number;
}

/** Which side of its dot a name sits on. */
export type Side = "right" | "left";

/** Gap between a dot and the start of its name. */
export const LABEL_GAP = 7;
/** Height of a name, with room for its halo. */
export const LABEL_H = 14;
/** Room each dot takes, so a name never covers another place's dot. */
const DOT = 10;

/** Where a dot's name goes on the given side, centred on the dot. */
export function labelBox(d: Dot, side: Side = "right"): Box {
  const x = side === "right" ? d.x + LABEL_GAP : d.x - LABEL_GAP - d.w;
  return { x, y: d.y - LABEL_H / 2, w: d.w, h: LABEL_H };
}

function overlaps(a: Box, b: Box): boolean {
  return (
    a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
  );
}

/**
 * The names to show, as dot index and side. Dots earlier in the list win when
 * names would collide, so the more important places should come first; the
 * same order also keeps names from swapping around while panning. A name goes
 * right of its dot, or left if the right is taken. It must be wholly inside
 * the view, and stays clear of other dots and of the `avoid` boxes (pins, map
 * controls).
 */
export function pickLabels(
  dots: readonly Dot[],
  view: { w: number; h: number },
  avoid: readonly Box[] = [],
): { i: number; side: Side }[] {
  const dotBoxes = dots.map((d) => ({
    x: d.x - DOT / 2,
    y: d.y - DOT / 2,
    w: DOT,
    h: DOT,
  }));
  const taken: Box[] = [...avoid];
  const picked: { i: number; side: Side }[] = [];

  const fits = (d: Dot, i: number, box: Box) =>
    box.x >= 0 &&
    box.y >= 0 &&
    box.x + box.w <= view.w &&
    box.y + box.h <= view.h &&
    !taken.some((t) => overlaps(box, t)) &&
    // Dots almost on top of this one are one blob with it, which this name
    // stands for; any other dot must stay uncovered.
    !dotBoxes.some(
      (b, j) =>
        j !== i &&
        Math.hypot(dots[j]!.x - d.x, dots[j]!.y - d.y) > DOT &&
        overlaps(box, b),
    );

  dots.forEach((d, i) => {
    // The dot must be on screen too, not only its name.
    if (d.x < 0 || d.y < 0 || d.x > view.w || d.y > view.h) return;
    // One name per blob of dots, the first one's.
    const blob = picked.some(
      ({ i: j }) => Math.hypot(dots[j]!.x - d.x, dots[j]!.y - d.y) <= DOT,
    );
    if (blob) return;
    for (const side of ["right", "left"] as const) {
      const box = labelBox(d, side);
      if (fits(d, i, box)) {
        taken.push(box);
        picked.push({ i, side });
        return;
      }
    }
  });
  return picked;
}
