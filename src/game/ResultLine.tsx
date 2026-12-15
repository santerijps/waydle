import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";

/** How the game ended, with a Share button. */
export function ResultLine(props: {
  children: ComponentChildren;
  shareText: () => string;
}) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const text = props.shareText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your result:", text);
    }
  }

  return (
    <div class="result" role="status">
      <p>{props.children}</p>
      <button type="button" class="secondary" onClick={share}>
        {copied ? "Copied" : "Share"}
      </button>
    </div>
  );
}
