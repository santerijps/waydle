import * as L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "preact/hooks";
import { APP_NAME } from "../config";
import { EVENTS } from "../data/events";
import { PLACES } from "../data/places";
import { ResultLine } from "../game/ResultLine";
import { useDailyGame } from "../game/useDailyGame";
import { puzzleNumber } from "../lib/daily";
import {
  arrow,
  decodeLatLng,
  distanceKm,
  distanceStatus,
  encodeLatLng,
  nearestWithin,
  type LatLng,
} from "../lib/geo";
import { shareText } from "../lib/share";

const MAX_GUESSES = 5;
/** A click this close (in screen pixels) to a place dot snaps onto it. */
const SNAP_PX = 10;

/** Click where the event happened. */
export function MapMode() {
  const game = useDailyGame({
    mode: "map",
    seed: 0x3a9,
    maxGuesses: MAX_GUESSES,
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
    const onClick = (e: L.LeafletMouseEvent) => {
      const i = nearestWithin(
        e.containerPoint,
        PLACES.map((p) => m.latLngToContainerPoint([p.lat, p.lng])),
        SNAP_PX,
      );
      const p = PLACES[i];
      setPending(p ? { lat: p.lat, lng: p.lng } : e.latlng);
    };
    m.on("click", onClick);
    return () => void m.off("click", onClick);
  }, [game.done]);

  // Redraw markers whenever guesses or the pending pin change.
  useEffect(() => {
    const g = layer.current;
    if (!g) return;
    g.clearLayers();
    for (const { p, km } of guesses)
      L.circleMarker([p.lat, p.lng], { radius: 6, color: "#a33" })
        .bindTooltip(`${Math.round(km)} km`)
        .addTo(g);
    if (pending && !game.done)
      L.circleMarker([pending.lat, pending.lng], { radius: 7 }).addTo(g);
    if (game.done) {
      L.circleMarker([event.lat, event.lng], { radius: 8, color: "#3a7d44" })
        .bindTooltip(event.place, { permanent: true })
        .addTo(g);
      map.current?.setView([event.lat, event.lng], 7);
    }
  }, [game.guesses, pending, game.done, event]);

  function submit() {
    if (!pending) return;
    game.guess(
      encodeLatLng(pending),
      distanceStatus(distanceKm(pending, event)) === "correct",
    );
    setPending(null);
  }

  function share(): string {
    return shareText({
      appName: APP_NAME,
      mode: "Map",
      puzzle: puzzleNumber(new Date()),
      rows: [guesses.map((g) => distanceStatus(g.km))],
      won: game.won,
      guessCount: game.guesses.length,
    });
  }

  return (
    <section>
      <p class="clue">
        {event.title}.{" "}
        {!game.done && `Guess ${game.guesses.length + 1} of ${MAX_GUESSES}.`}
      </p>

      {game.done ? (
        <ResultLine
          text={
            game.won
              ? `${event.place} (${event.ref}), ${game.guesses.length} ${
                  game.guesses.length === 1 ? "guess" : "guesses"
                }.`
              : `It was ${event.place} (${event.ref}).`
          }
          shareText={share}
        />
      ) : (
        <p>
          <button type="button" disabled={!pending} onClick={submit}>
            Guess
          </button>
        </p>
      )}

      <div ref={mapDiv} class="map" />

      {guesses.length > 0 && (
        <ol>
          {guesses.map(({ p, km }, i) => (
            <li key={i}>
              {distanceStatus(km) === "correct"
                ? "Correct"
                : `${Math.round(km)} km ${arrow(p, event)}`}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
