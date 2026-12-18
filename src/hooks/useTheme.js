import { useSyncExternalStore } from "react";

/*
  Single source of truth for the light/dark theme.
  Behaviour is unchanged from the original ThemeToggle: the theme is stored
  in localStorage under "portfolio-theme" and applied as data-theme on <html>.
  Keeping it in one shared store means every ThemeToggle on the page stays
  in sync.
*/

const STORAGE_KEY = "portfolio-theme";
const listeners = new Set();

function readStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

let currentTheme = readStoredTheme();
document.documentElement.setAttribute("data-theme", currentTheme);

function setTheme(next) {
  currentTheme = next;
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage unavailable (private mode) — theme still applies */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function toggleTheme() {
  setTheme(currentTheme === "light" ? "dark" : "light");
}

export default function useTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    () => currentTheme,
    () => "light",
  );
  return { theme, toggleTheme };
}
