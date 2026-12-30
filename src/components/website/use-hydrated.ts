"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Keep client-only actions inert until React can handle the first interaction.
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
