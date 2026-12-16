import { save, STORAGE_PREFIX } from "./stats";

export type Theme = "light" | "dark";

/** Read before the first paint by the script in index.html: keep in step. */
export const THEME_KEY = `${STORAGE_PREFIX}theme`;

/** The page colour of each theme, for the browser's own chrome. */
const THEME_COLOR: Record<Theme, string> = {
  light: "#ffffff",
  dark: "#121212",
};

/** The theme the page is showing, as index.html set it. */
export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** Shows a theme and remembers it, overriding the device's own setting. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
  save(localStorage, THEME_KEY, theme);
}
