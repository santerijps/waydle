import type { ComponentChildren } from "preact";

/** How the game ended. */
export function ResultLine(props: { children: ComponentChildren }) {
  return (
    <div class="result" role="status">
      <p>{props.children}</p>
    </div>
  );
}
