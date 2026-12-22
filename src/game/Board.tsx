import type { ComponentChildren } from "preact";
import { useRef } from "preact/hooks";
import type { Cell, Column, Direction, Status } from "../lib/compare";
import { hyphenate } from "../lib/hyphenate";

export interface BoardRow {
  key: string;
  name: string;
  /** Shown at the far end of a name tile, e.g. a king's country. */
  note?: string;
  status: Status;
  cells: Cell[];
}

const SAY: Record<Status, string> = {
  correct: "correct",
  partial: "partly correct",
  wrong: "wrong",
};

/** Down when the answer is older or earlier in the Bible, up when later. */
const ARROW: Record<Direction, string> = { earlier: "↓", later: "↑" };

/** Screen-reader text for a tile: its result, and where the answer lies. */
function say(status: Status, direction?: Direction): string {
  return direction ? `${SAY[status]}, answer is ${direction}` : SAY[status];
}

/**
 * The guesses, newest first. With columns, each guess is one row of tiles
 * that scrolls sideways when it doesn't fit (swipe, scroll bar, keyboard or
 * mouse drag). Without, each guess is a single name tile.
 */
export function Board(props: {
  columns?: readonly Column[];
  rows: BoardRow[];
}) {
  const { columns, rows } = props;
  if (rows.length === 0) return null;

  if (!columns)
    return (
      <ol class="name-list" aria-label="Your guesses">
        {rows.map((r) => (
          <li key={r.key} class={`tile name-tile ${r.status}`}>
            {r.name}
            {r.note && (
              <span class="note">
                <span class="sr-only">, </span>
                {r.note}
              </span>
            )}
            <span class="sr-only">, {SAY[r.status]}</span>
          </li>
        ))}
      </ol>
    );

  return (
    <DragScroll label="Guesses, scrolls sideways">
      <div class="grid" role="table" aria-label="Your guesses">
        <div class="grid-row grid-head" role="row">
          <span role="columnheader" class="name-col">
            Guess
          </span>
          {columns.map((c) => (
            <span key={c.key} role="columnheader">
              {c.label}
            </span>
          ))}
        </div>
        {rows.map((r) => (
          <div key={r.key} class="grid-row" role="row">
            <span role="rowheader" class="tile name-col">
              {hyphenate(r.name)}
            </span>
            {r.cells.map((cell, i) => (
              <span
                key={cell.key}
                role="cell"
                class={`tile ${cell.status}`}
                style={{ animationDelay: `${(i + 1) * 110}ms` }}
              >
                {cell.direction && (
                  <span class="arrow" aria-hidden="true">
                    {ARROW[cell.direction]}
                  </span>
                )}
                <span>{cell.value}</span>
                <span class="sr-only">
                  , {say(cell.status, cell.direction)}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </DragScroll>
  );
}

/**
 * A sideways-scrolling region. Touch swipes and the scroll bar work natively;
 * this adds click-and-drag for a mouse, and keyboard scrolling via tabindex.
 */
function DragScroll(props: { label: string; children: ComponentChildren }) {
  const drag = useRef<{ x: number; left: number } | null>(null);
  return (
    <div
      class="scroller"
      role="region"
      aria-label={props.label}
      tabIndex={0}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (drag.current)
          e.currentTarget.scrollLeft =
            drag.current.left - (e.clientX - drag.current.x);
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      {props.children}
    </div>
  );
}
