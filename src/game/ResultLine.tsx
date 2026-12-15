import type { ComponentChildren } from "preact";

/** The end-of-game line, with a short note about the answer under it. */
export function ResultLine(props: {
  children: ComponentChildren;
  about?: string;
}) {
  return (
    <div class="result" role="status">
      <p>{props.children}</p>
      {props.about && <p class="about">{props.about}</p>}
    </div>
  );
}
