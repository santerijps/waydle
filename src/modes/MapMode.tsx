import * as L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "preact/hooks";
import { EVENTS } from "../data/events";
import { PLACES } from "../data/places";
import { ABOUT_EVENTS } from "../data/about/events";
import { GiveUp } from "../game/GiveUp";
import { ResultLine } from "../game/ResultLine";
import { ARROW_KEYS, panStep } from "../lib/keyPan";
import { type Box, LABEL_GAP, pickLabels, type Side } from "../lib/labels";
import { load, save, STORAGE_PREFIX } from "../lib/stats";
import { useDailyGame } from "../game/useDailyGame";
import {
  arrow,
  decodeLatLng,
  distanceKm,
  encodeLatLng,
  guessStatus,
  nearestPlace,
  nearestWithin,
  pickDot,
  type LatLng,
} from "../lib/geo";

const MAX_GUESSES = 5;
/** Guesses before "Give up" appears. */
const GIVE_UP_AFTER = 3;
/** The mouse this close (in screen pixels) to a dot names it. */
const HOVER_PX = 10;
/** Remembers whether the player turned place names on. Off by default. */
const NAMES_KEY = `${STORAGE_PREFIX}map:names`;
/** Same colours as the tiles in styles.css. */
const STATUS_COLOR = {
  correct: "#2e7d32",
  partial: "#b45309",
  wrong: "#b91c1c",
} as const;

/**
 * Arrow keys glide the map while held, Shift for fine aiming; + and − zoom
 * around the centre. Returns a function that removes the handlers.
 */
function keyboardPan(m: L.Map): () => void {
  const el = m.getContainer();
  el.tabIndex = 0;
  const held = new Set<string>();
  let fine = false;
  let frame = 0;
  let since = 0;
  let last = 0;
  // Leaflet pans by whole pixels; carry the fraction so slow pans stay even.
  let carry = { x: 0, y: 0 };

  const tick = (now: number) => {
    // Keep going while any key is held, even through a frame that moves 0px.
    if (held.size === 0) {
      frame = 0;
      carry = { x: 0, y: 0 };
      return;
    }
    const [dx, dy] = panStep(held, now - since, now - last, fine);
    last = now;
    const x = dx + carry.x;
    const y = dy + carry.y;
    const step = { x: Math.round(x), y: Math.round(y) };
    carry = { x: x - step.x, y: y - step.y };
    if (step.x || step.y) m.panBy([step.x, step.y], { animate: false });
    frame = requestAnimationFrame(tick);
  };

  const onDown = (e: KeyboardEvent) => {
    fine = e.shiftKey;
    if (ARROW_KEYS.includes(e.key)) {
      e.preventDefault();
      el.classList.add("keyboard-nav");
      if (held.size === 0) since = last = performance.now();
      held.add(e.key);
      if (!frame) frame = requestAnimationFrame(tick);
    } else if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      el.classList.add("keyboard-nav");
      m.zoomIn();
    } else if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      el.classList.add("keyboard-nav");
      m.zoomOut();
    }
  };
  const onUp = (e: KeyboardEvent) => {
    fine = e.shiftKey;
    held.delete(e.key);
  };
  // Letting go of everything: stop, e.g. when focus leaves mid-press.
  const release = () => held.clear();
  const onPointer = () => el.classList.remove("keyboard-nav");

  el.addEventListener("keydown", onDown);
  el.addEventListener("keyup", onUp);
  el.addEventListener("blur", release);
  el.addEventListener("pointerdown", onPointer);
  return () => {
    cancelAnimationFrame(frame);
    el.removeEventListener("keydown", onDown);
    el.removeEventListener("keyup", onUp);
    el.removeEventListener("blur", release);
    el.removeEventListener("pointerdown", onPointer);
  };
}

/** Box of each element matching `selector`, relative to the map. */
function boxesOf(el: HTMLElement, selector: string): Box[] {
  const c = el.getBoundingClientRect();
  return [...el.querySelectorAll(selector)].map((n) => {
    const r = n.getBoundingClientRect();
    return { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height };
  });
}

/**
 * Place names on the map: as many as fit without overlapping (see
 * pickLabels), updated after every pan and zoom. Hovering a dot, or steering
 * the keyboard crosshair onto it, names it too. Returns `update`, to call
 * when pins change, and `stop`, which takes the names away.
 */
function placeNames(m: L.Map): { update: () => void; stop: () => void } {
  const el = m.getContainer();
  const ctx = document.createElement("canvas").getContext("2d")!;
  const label = (side: Side) =>
    L.tooltip({
      permanent: true,
      direction: side,
      offset: [side === "right" ? LABEL_GAP : -LABEL_GAP, 0],
      className: "place-label",
    });
  // Shown names by place index, with the side each sits on.
  const shown = new Map<number, { side: Side; t: L.Tooltip }>();
  const hover = label("right");
  let widths: number[] = [];

  const points = () =>
    PLACES.map((p) => m.latLngToContainerPoint([p.lat, p.lng]));

  const update = () => {
    if (widths.length === 0) {
      ctx.font = `500 11px ${getComputedStyle(el).fontFamily}`;
      widths = PLACES.map((p) => Math.ceil(ctx.measureText(p.name).width) + 4);
    }
    const size = m.getSize();
    // Stay clear of the zoom buttons, the attribution, pins and their tooltips.
    const avoid = boxesOf(
      el,
      ".leaflet-control, .leaflet-marker-icon, path.leaflet-interactive, .leaflet-tooltip:not(.place-label)",
    );
    const dots = points().map((pt, i) => ({ x: pt.x, y: pt.y, w: widths[i]! }));
    const keep = new Map(
      pickLabels(dots, { w: size.x, h: size.y }, avoid).map((l) => [
        l.i,
        l.side,
      ]),
    );
    // Leave names that stay put alone, so they don't flicker.
    for (const [i, { side, t }] of shown)
      if (keep.get(i) !== side) {
        t.remove();
        shown.delete(i);
      }
    for (const [i, side] of keep)
      if (!shown.has(i)) {
        const p = PLACES[i]!;
        const t = label(side).setLatLng([p.lat, p.lng]).setContent(p.name);
        shown.set(i, { side, t: t.addTo(m) });
      }
  };

  const nameAt = (point: L.Point) => {
    const i = nearestWithin(point, points(), HOVER_PX);
    const p = PLACES[i];
    if (!p || shown.has(i)) return void hover.remove();
    hover.setLatLng([p.lat, p.lng]).setContent(p.name);
    if (!m.hasLayer(hover)) hover.addTo(m);
  };
  // A tap also sends a mousemove; the pin names a tapped place instead.
  let touchedAt = 0;
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "touch") touchedAt = e.timeStamp;
  };
  const onMouseMove = (e: L.LeafletMouseEvent) => {
    if (e.originalEvent.timeStamp - touchedAt > 1000) nameAt(e.containerPoint);
  };
  const onMouseOut = () => hover.remove();
  const onMove = () => {
    if (el.classList.contains("keyboard-nav")) nameAt(m.getSize().divideBy(2));
  };

  m.on("moveend resize", update);
  m.on("mousemove", onMouseMove);
  m.on("mouseout", onMouseOut);
  m.on("move", onMove);
  el.addEventListener("pointerdown", onPointer);
  update();
  return {
    update,
    stop: () => {
      m.off("moveend resize", update);
      m.off("mousemove", onMouseMove);
      m.off("mouseout", onMouseOut);
      m.off("move", onMove);
      el.removeEventListener("pointerdown", onPointer);
      hover.remove();
      for (const { t } of shown.values()) t.remove();
    },
  };
}

/** Click where the event happened. */
export function MapMode() {
  const game = useDailyGame({
    mode: "map",
    seed: 0x3a9,
    maxGuesses: MAX_GUESSES,
    giveUpAfter: GIVE_UP_AFTER,
  });
  const event = EVENTS[game.index]!;
  // The dot chosen but not yet guessed, as an index into PLACES.
  const [pending, setPending] = useState<number | null>(null);
  const [showNames, setShowNames] = useState(() =>
    load(localStorage, NAMES_KEY, false),
  );
  const mapDiv = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const names = useRef<ReturnType<typeof placeNames> | null>(null);

  // Guesses are stored as coordinates; each is the dot there. (Games saved
  // before guesses had to be dots show as the nearest dot.)
  const guesses = game.guesses
    .map(decodeLatLng)
    .filter((p): p is LatLng => p !== undefined)
    .map((p) => PLACES[nearestPlace(p, PLACES)]!)
    .map((p) => {
      const km = distanceKm(p, event);
      return { p, km, status: guessStatus(p.name, event.site, km) };
    });
  const guessed = new Set(guesses.map((g) => g.p.name));
  const chosen = pending === null ? null : PLACES[pending]!;

  // Create the map once.
  useEffect(() => {
    if (!mapDiv.current) return;
    // Start zoomed to fit every event in the game, which says nothing about today's.
    // Leaflet's own keyboard control jumps 80px per key press; ours glides (see keyPan).
    const m = L.map(mapDiv.current, { keyboard: false }).fitBounds(
      L.latLngBounds(EVENTS.map((e) => [e.lat, e.lng])),
      { padding: [16, 16] },
    );
    // No labels on the tiles: modern town names would give answers away.
    // The player can turn on the biblical place names instead (placeNames).
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 9,
        attribution: "Tiles &copy; Esri, USGS, NOAA",
      },
    ).addTo(m);
    // Dots for known biblical places: the only things a player can guess.
    // Clicks pass through to the map, which picks the nearest dot.
    for (const p of PLACES)
      L.circleMarker([p.lat, p.lng], {
        radius: 4,
        weight: 1,
        color: "#444",
        fillColor: "#444",
        fillOpacity: 0.7,
        interactive: false,
      }).addTo(m);
    layer.current = L.layerGroup().addTo(m);
    map.current = m;
    const stopKeys = keyboardPan(m);
    return () => {
      stopKeys();
      m.remove();
    };
  }, []);

  // While the game is on, a click chooses the nearest dot. Between dots too
  // close to tell apart, it zooms in on them instead.
  useEffect(() => {
    const m = map.current;
    if (!m || game.done) return;
    const pinAt = (point: L.Point) => {
      const dots = PLACES.map((p) => m.latLngToContainerPoint([p.lat, p.lng]));
      const canZoom = m.getZoom() < m.getMaxZoom();
      const pick = pickDot(point, dots, canZoom);
      if (pick === "zoom")
        m.setZoomAround(point, Math.min(m.getZoom() + 2, m.getMaxZoom()));
      else if (pick) setPending(pick.pick);
    };
    const onClick = (e: L.LeafletMouseEvent) => pinAt(e.containerPoint);
    // Keyboard: arrow keys pan the map (keyboardPan), Enter picks at the centre.
    const el = m.getContainer();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      pinAt(m.getSize().divideBy(2));
    };
    m.on("click", onClick);
    el.addEventListener("keydown", onKey);
    return () => {
      m.off("click", onClick);
      el.removeEventListener("keydown", onKey);
    };
  }, [game.done]);

  // Redraw markers whenever guesses or the pending pin change.
  useEffect(() => {
    const g = layer.current;
    if (!g) return;
    g.clearLayers();
    // Numbered like the guess tiles below the map, so each pin matches its tile.
    guesses.forEach(({ p, km, status }, i) => {
      L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          className: `guess-pin ${status}`,
          html: String(i + 1),
          iconSize: [22, 22],
        }),
        keyboard: false,
      })
        .bindTooltip(`Guess ${i + 1}: ${p.name}, ${Math.round(km)} km`)
        .addTo(g);
    });
    if (chosen && !game.done) {
      const pin = L.circleMarker([chosen.lat, chosen.lng], {
        radius: 8,
        weight: 3,
        color: "#111",
        fillColor: "#fff",
        fillOpacity: 1,
      }).addTo(g);
      // With names on, say which place is chosen: on a phone there's no hover,
      // and the finger hides the dot. With names off, the name shows only
      // once guessed, so tapping around can't reveal every dot's name.
      if (showNames)
        pin
          .bindTooltip(chosen.name, {
            permanent: true,
            direction: "top",
            offset: [0, -8],
          })
          .openTooltip();
    }
    if (game.done) {
      L.circleMarker([event.lat, event.lng], {
        radius: 9,
        weight: 3,
        color: "#fff",
        fillColor: STATUS_COLOR.correct,
        fillOpacity: 1,
      })
        // Offset above the marker, or the tooltip's pointer bites into it.
        .bindTooltip(event.place, {
          permanent: true,
          direction: "top",
          offset: [0, -10],
        })
        .addTo(g);
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.current?.flyTo([event.lat, event.lng], 7, {
        animate: !reduce,
        duration: 1.2,
      });
    }
    // Pins moved: names make way for them.
    names.current?.update();
  }, [game.guesses, pending, game.done, event, showNames]);

  // Place names, while the player has them on.
  useEffect(() => {
    save(localStorage, NAMES_KEY, showNames);
    const m = map.current;
    if (!m || !showNames) return;
    names.current = placeNames(m);
    return () => {
      names.current?.stop();
      names.current = null;
    };
  }, [showNames]);

  const count = game.guesses.length;

  const already = chosen !== null && guessed.has(chosen.name);

  function submit() {
    if (!chosen || already) return;
    game.guess(encodeLatLng(chosen), chosen.name === event.site);
    setPending(null);
  }

  return (
    <section class="game">
      <h2 class="prompt">Where did this happen?</h2>
      <p class="clue">{event.title}.</p>

      <div
        ref={mapDiv}
        class="map"
        aria-label="Map. Tap a dot to choose a place."
      />
      <label class="map-option">
        <input
          type="checkbox"
          checked={showNames}
          onChange={(e) => setShowNames(e.currentTarget.checked)}
        />
        Show place names
      </label>

      {game.done ? (
        <ResultLine about={ABOUT_EVENTS[event.id]}>
          <strong>{event.place}</strong> · {event.ref}
          <br />
          {game.won
            ? `Found in ${count} ${count === 1 ? "guess" : "guesses"}.`
            : game.gaveUp
              ? `You gave up after ${count} ${count === 1 ? "guess" : "guesses"}.`
              : "Not found this time."}
        </ResultLine>
      ) : (
        <>
          <div class="map-actions">
            <p class="hint" aria-live="polite">
              {already
                ? "You've already guessed this place. Choose another dot."
                : `Guess ${count + 1} of ${MAX_GUESSES}. Tap a dot on the map, or move the map with the arrow keys (Shift for fine moves) and press Enter.`}
            </p>
            <button
              type="button"
              class="primary"
              disabled={!chosen || already}
              onClick={submit}
            >
              Guess
            </button>
          </div>
          {game.canGiveUp && <GiveUp onGiveUp={game.giveUp} />}
        </>
      )}

      {guesses.length > 0 && (
        <ol class="name-list" aria-label="Your guesses">
          {[...guesses].reverse().map(({ p, km, status }, i) => {
            const n = guesses.length - i;
            return (
              <li key={n} class={`tile name-tile map-guess ${status}`}>
                <span class="guess-no" aria-hidden="true">
                  {n}
                </span>
                <span class="sr-only">Guess {n}: </span>
                {status === "correct" ? (
                  event.place
                ) : (
                  <span class="guess-text">
                    <span class="guess-place">{p.name}</span>{" "}
                    <span class="guess-km">
                      · {Math.round(km)} km {arrow(p, event)}
                    </span>
                  </span>
                )}
                <span class="sr-only">
                  , {status === "partial" ? "close" : status}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
