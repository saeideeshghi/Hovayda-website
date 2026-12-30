"use client";

import { useSyncExternalStore } from "react";
import { useHydrated } from "./use-hydrated";

const storageKey = "hovayda-home-theme";
const change = "hovayda-theme-change";

function subscribe(notify: () => void) {
  function sync(event: StorageEvent) {
    if (event.key !== storageKey) return;
    document.documentElement.dataset.theme = event.newValue === "dark" ? "dark" : "light";
    notify();
  }
  window.addEventListener("storage", sync);
  window.addEventListener(change, notify);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener(change, notify);
  };
}

function isDark() {
  return document.documentElement.dataset.theme === "dark";
}

function toggle() {
  const theme = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(change));
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // Switching still works when storage is disabled.
  }
}

export function ThemeToggle({ menu = false }: { menu?: boolean }) {
  const ready = useHydrated();
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  if (menu) {
    return (
      <button
        className="theme-switch"
        type="button"
        role="switch"
        aria-checked={dark}
        disabled={!ready}
        onClick={toggle}
      >
        حالت تیره
        <span aria-hidden="true" />
      </button>
    );
  }
  return (
    <button
      className="theme-toggle"
      type="button"
      disabled={!ready}
      onClick={toggle}
      aria-label="حالت تاریک"
      aria-pressed={dark}
      title={dark ? "حالت روشن" : "حالت تاریک"}
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className="moon" d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" />
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
      </svg>
    </button>
  );
}
