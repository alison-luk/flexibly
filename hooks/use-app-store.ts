"use client";

import { useSyncExternalStore } from "react";
import { defaultState, readState } from "@/lib/store";
import type { AppState } from "@/lib/types";

function getServerSnapshot(): AppState {
  return defaultState();
}

function subscribe(cb: () => void) {
  window.addEventListener("flexibly-store", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("flexibly-store", cb);
    window.removeEventListener("storage", cb);
  };
}

export function useAppStore(): AppState {
  return useSyncExternalStore(subscribe, readState, getServerSnapshot);
}