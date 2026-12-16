/**
 * The Waydle mark: a road winding up to an Orthodox cross.
 * Kept in step with logo.svg, which is the favicon. The ring is drawn only
 * in dark mode (styles.css), where the black tile would melt into the page.
 */
export function Logo() {
  return (
    <svg class="logo" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="4" fill="#111" />
      <rect
        class="logo-ring"
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="3.5"
        stroke-width="1"
      />
      <path
        d="M8 32 C8 24 20.5 23 20.5 17.5 C20.5 13.8 15.2 13 15.2 10.6 L16.8 10.6 C16.8 12.6 23.5 13.8 23.5 17.5 C23.5 24.5 15 25 15.5 32 Z"
        fill="#fff"
      />
      <g fill="#fff">
        <rect x="15.4" y="1.4" width="1.2" height="8" />
        <rect x="14.3" y="2.5" width="3.4" height="0.9" />
        <rect x="13.2" y="4.1" width="5.6" height="1" />
        <rect
          x="14.1"
          y="7.15"
          width="3.8"
          height="0.9"
          transform="rotate(22 16 7.6)"
        />
      </g>
    </svg>
  );
}
