import { useState } from "preact/hooks";

/** One line saying how the game ended, with a Share button. */
export function ResultLine(props: { text: string; shareText: () => string }) {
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
    <p class="result">
      {props.text}{" "}
      <button type="button" onClick={share}>
        {copied ? "Copied" : "Share"}
      </button>
    </p>
  );
}
