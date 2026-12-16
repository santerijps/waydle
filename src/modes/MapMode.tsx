import * as L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "preact/hooks";
import { EVENTS } from "../data/events";
import { PLACES } from "../data/places";
import { ABOUT_EVENTS } from "../data/about/events";
import { GiveUp } from "../game/GiveUp";
import { ResultLine } from "../game/ResultLine";
import { useDailyGame } from "../game/useDailyGame";
import {
  arrow,
  decodeLatLng,
  distanceKm,
  distanceStatus,
  encodeLatLng,
  nearestWithin,
  type LatLng,
} from "../lib/geo";

const MAX_GUESSES = 5;
/** Guesses before "Give up" appears. */
const GIVE_UP_AFTER = 3;
/** A click this close (in screen pixels) to a place dot snaps onto it. */
const SNAP_PX = 10;
/** Same colours as the tiles in styles.css. */
const STATUS_COLOR = {
  correct: "#2e7d32",
  partial: "#b45309",
  wrong: "#b91c1c",
} as const;

/** Click where the event happened. */
export function MapMode() {
  const game = useDailyGame({
    mode: "map",
    seed: 0x3a9,
    maxGuesses: MAX_GUESSES,
    giveUpAfter: GIVE_UP_AFTER,
  });
  const event = EVENTS[game.index]!;
  const [pending, setPending] = useState<LatLng | null>(null);
  const mapDiv = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);

  const guesses = game.guesses
    .map(decodeLatLng)
    .filter((p): p is LatLng => p !== undefined)
    .map((p) => ({ p, km: distanceKm(p, event) }));

  // Create the map once.
  useEffect(() => {
    if (!mapDiv.current) return;
    // Start zoomed to fit every event in the game, which says nothing about today's.
    const m = L.map(mapDiv.current).fitBounds(
      L.latLngBounds(EVENTS.map((e) => [e.lat, e.lng])),
      { padding: [16, 16] },
    );
    // No place labels: modern town names would give answers away.
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 9,
        attribution: "Tiles &copy; Esri, USGS, NOAA",
      },
    ).addTo(m);
    // Unlabeled dots for known biblical places. Clicks pass through to the map.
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
    return () => m.remove();
  }, []);

  // Clicking places (or moves) the pending pin while the game is on.
  // A click close to a dot snaps onto that place.
  useEffect(() => {
    const m = map.current;
    if (!m || game.done) return;
    const pinAt = (point: L.Point) => {
      const i = nearestWithin(
        point,
        PLACES.map((p) => m.latLngToContainerPoint([p.lat, p.lng])),
        SNAP_PX,
      );
      const p = PLACES[i];
      setPending(
        p ? { lat: p.lat, lng: p.lng } : m.containerPointToLatLng(point),
      );
    };
    const onClick = (e: L.LeafletMouseEvent) => pinAt(e.containerPoint);
    // Keyboard: arrow keys pan the map (Leaflet), Enter pins the centre.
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
    guesses.forEach(({ p, km }, i) => {
      L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          className: `guess-pin ${distanceStatus(km)}`,
          html: String(i + 1),
          iconSize: [22, 22],
        }),
        keyboard: false,
      })
        .bindTooltip(`Guess ${i + 1}: ${Math.round(km)} km`)
        .addTo(g);
    });
    if (pending && !game.done)
      L.circleMarker([pending.lat, pending.lng], {
        radius: 8,
        weight: 3,
        color: "#111",
        fillColor: "#fff",
        fillOpacity: 1,
      }).addTo(g);
    if (game.done) {
      L.circleMarker([event.lat, event.lng], {
        radius: 9,
        weight: 3,
        color: "#fff",
        fillColor: STATUS_COLOR.correct,
        fillOpacity: 1,
      })
        .bindTooltip(event.place, { permanent: true, direction: "top" })
        .addTo(g);
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.current?.flyTo([event.lat, event.lng], 7, {
        animate: !reduce,
        duration: 1.2,
      });
    }
  }, [game.guesses, pending, game.done, event]);

  const count = game.guesses.length;

  function submit() {
    if (!pending) return;
    game.guess(
      encodeLatLng(pending),
      distanceStatus(distanceKm(pending, event)) === "correct",
    );
    setPending(null);
  }

  return (
    <section class="game">
      <h2 class="prompt">Where did this happen?</h2>
      <p class="clue">{event.title}.</p>

      <div ref={mapDiv} class="map" aria-label="Map. Tap to place a pin." />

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
            <p class="hint">
              Guess {count + 1} of {MAX_GUESSES}. Tap the map to place a pin, or
              move it with the arrow keys and press Enter.
            </p>
            <button
              type="button"
              class="primary"
              disabled={!pending}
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
          {[...guesses].reverse().map(({ p, km }, i) => {
            const n = guesses.length - i;
            const status = distanceStatus(km);
            return (
              <li key={n} class={`tile name-tile map-guess ${status}`}>
                <span class="guess-no" aria-hidden="true">
                  {n}
                </span>
                <span class="sr-only">Guess {n}: </span>
                {status === "correct"
                  ? event.place
                  : `${Math.round(km)} km ${arrow(p, event)}`}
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
