"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshotState, readState, resetStoreSnapshotCache } from "@/lib/store";
import type { AppState } from "@/lib/types";

const STORAGE_KEY = "flexibly-app-v1";

function getServerSnapshot(): AppState {
  return getServerSnapshotState();
}

function subscribe(cb: () => void) {
  const onLocal = () => cb();
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      resetStoreSnapshotCache();
      cb();
    }
  };
  window.addEventListener("flexibly-store", onLocal);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("flexibly-store", onLocal);
    window.removeEventListener("storage", onStorage);
  };
}

export function useAppStore(): AppState {
  return useSyncExternalStore(subscribe, readState, getServerSnapshot);
}