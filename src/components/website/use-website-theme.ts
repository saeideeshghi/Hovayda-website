"use client";
import { useSyncExternalStore } from "react";

const key = "hovayda-home-theme";
const eventName = "hovayda-home-theme-change";
function readChoice() {
  try {
    return localStorage.getItem(key) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}
function apply(mode: string) {
  document.querySelector(".website-shell")?.setAttribute("data-mode", mode);
}
function subscribe(notify: () => void) {
  const restore = () => {
    apply(readChoice());
    notify();
  };
  restore();
  window.addEventListener("storage", restore);
  window.addEventListener(eventName, notify);
  return () => {
    window.removeEventListener("storage", restore);
    window.removeEventListener(eventName, notify);
  };
}
function snapshot() {
  return document.querySelector(".website-shell")?.getAttribute("data-mode") ?? "light";
}

export function useWebsiteTheme() {
  const mode = useSyncExternalStore(subscribe, snapshot, () => "light");
  function toggleTheme() {
    const next = mode === "dark" ? "light" : "dark";
    apply(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      /* In-memory switching still works. */
    }
    window.dispatchEvent(new Event(eventName));
  }
  return { dark: mode === "dark", toggleTheme };
}
