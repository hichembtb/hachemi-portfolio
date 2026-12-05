"use client";

import { useSyncExternalStore } from "react";
import { defaultTheme, getTheme, themeStorageKey, type ThemeId } from "./config";

/* The `data-theme` attribute on <html> is the source of truth. */

export const currentTheme = () => getTheme(document.documentElement.dataset.theme);

// Keeps the choice across navigations when storage is blocked.
let chosen: ThemeId | null = null;

export const storedThemeId = (): ThemeId => {
  if (chosen) return chosen;
  try {
    return getTheme(localStorage.getItem(themeStorageKey)).id;
  } catch {
    return defaultTheme; // storage can be blocked
  }
};

export function applyTheme(id: ThemeId) {
  const root = document.documentElement;
  if (root.dataset.theme !== id) root.dataset.theme = id;
  syncThemeColor();
}

function syncThemeColor() {
  const { themeColor } = currentTheme();
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    if (meta.getAttribute("content") !== themeColor) meta.setAttribute("content", themeColor);
  });
}

/** Next.js re-renders the meta tag on navigation, so keep correcting it. */
export function watchThemeColor() {
  const observer = new MutationObserver(syncThemeColor);
  observer.observe(document.head, { childList: true, subtree: true, attributeFilter: ["content"] });
  return () => observer.disconnect();
}

/** Saves the choice and switches, wiping out from `origin` where supported. */
export function setTheme(id: ThemeId, origin?: { x: number; y: number }) {
  chosen = id;
  try {
    localStorage.setItem(themeStorageKey, id);
  } catch {
    // The choice then lasts for this visit only.
  }

  const root = document.documentElement;
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyTheme(id);
    return;
  }
  root.style.setProperty("--wipe-x", `${origin?.x ?? window.innerWidth}px`);
  root.style.setProperty("--wipe-y", `${origin?.y ?? 0}px`);
  root.dataset.switching = "";
  document
    .startViewTransition(() => applyTheme(id))
    .finished.finally(() => delete root.dataset.switching);
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  const onStorage = (event: StorageEvent) => {
    if (event.key !== themeStorageKey) return;
    chosen = null; // another tab chose; read it afresh
    applyTheme(storedThemeId());
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}

/** The server and the first client render always see the default theme. */
export const useTheme = () =>
  getTheme(useSyncExternalStore(subscribe, () => currentTheme().id, () => defaultTheme));
