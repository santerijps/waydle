import { useEffect, useRef, useState } from "preact/hooks";

/**
 * "Give up" with a second step, so one stray tap can't end the game and
 * break the streak.
 */
export function GiveUp(props: { onGiveUp: () => void }) {
  const [asking, setAsking] = useState(false);
  const opened = useRef(false);
  const giveUpRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  // Keep focus on the control that replaced the one just pressed.
  useEffect(() => {
    if (asking) confirmRef.current?.focus();
    else if (opened.current) giveUpRef.current?.focus();
    opened.current = asking;
  }, [asking]);

  if (!asking)
    return (
      <div class="give-up">
        <button
          type="button"
          class="link"
          ref={giveUpRef}
          onClick={() => setAsking(true)}
        >
          Give up
        </button>
      </div>
    );

  return (
    <div class="give-up" role="group" aria-label="Give up?">
      <span>Show the answer? This counts as a loss.</span>
      <button
        type="button"
        class="link"
        ref={confirmRef}
        onClick={props.onGiveUp}
      >
        Show it
      </button>
      <button type="button" class="link" onClick={() => setAsking(false)}>
        Keep guessing
      </button>
    </div>
  );
}
