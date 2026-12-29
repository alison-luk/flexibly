import type { ActionEntry, AppState, GoalEntry, ValueEntry } from "@/lib/types";

const STORAGE_KEY = "flexibly-app-v1";

const EMPTY_STATE: AppState = {
  profile: { safetyAcknowledged: false, onboardingDone: false },
  pathProgress: {},
  preferences: { favoriteAnchorIds: [] },
  values: [],
  goals: [],
  actions: [],
  exerciseLog: [],
};

/** Fresh defaults (for merges). Prefer `readState()` for subscriptions. */
export function defaultState(): AppState {
  return {
    ...EMPTY_STATE,
    profile: { ...EMPTY_STATE.profile },
    pathProgress: {},
    preferences: { favoriteAnchorIds: [] },
    values: [],
    goals: [],
    actions: [],
    exerciseLog: [],
  };
}

let snapshotCache: { raw: string | null; state: AppState } | null = null;

export function resetStoreSnapshotCache() {
  snapshotCache = null;
}

function loadRaw(): AppState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (snapshotCache && snapshotCache.raw === raw) return snapshotCache.state;
    if (!raw) {
      snapshotCache = { raw: null, state: EMPTY_STATE };
      return EMPTY_STATE;
    }
    const state = { ...defaultState(), ...JSON.parse(raw) } as AppState;
    snapshotCache = { raw, state };
    return state;
  } catch {
    snapshotCache = { raw: null, state: EMPTY_STATE };
    return EMPTY_STATE;
  }
}

/** Stable reference for useSyncExternalStore until localStorage changes. */
export function readState(): AppState {
  return loadRaw();
}

/** SSR + hydration first paint — must not read localStorage (avoids hydration mismatch). */
export function getServerSnapshotState(): AppState {
  return EMPTY_STATE;
}

export function writeState(next: AppState) {
  const raw = JSON.stringify(next);
  localStorage.setItem(STORAGE_KEY, raw);
  snapshotCache = { raw, state: next };
  window.dispatchEvent(new Event("flexibly-store"));
}

export function patchState(patch: Partial<AppState>) {
  writeState({ ...loadRaw(), ...patch });
}

export function updateState(updater: (prev: AppState) => AppState) {
  writeState(updater(loadRaw()));
}

export function newId() {
  return crypto.randomUUID();
}

export function addValue(entry: Omit<ValueEntry, "id" | "createdAt" | "updatedAt">) {
  const now = new Date().toISOString();
  updateState((s) => ({
    ...s,
    values: [
      ...s.values,
      { ...entry, id: newId(), createdAt: now, updatedAt: now },
    ],
  }));
}

export function updateValue(id: string, patch: Partial<ValueEntry>) {
  updateState((s) => ({
    ...s,
    values: s.values.map((v) =>
      v.id === id ? { ...v, ...patch, updatedAt: new Date().toISOString() } : v,
    ),
  }));
}

export function addGoal(entry: Omit<GoalEntry, "id" | "createdAt">) {
  updateState((s) => ({
    ...s,
    goals: [...s.goals, { ...entry, id: newId(), createdAt: new Date().toISOString() }],
  }));
}

export function updateGoal(id: string, patch: Partial<GoalEntry>) {
  updateState((s) => ({
    ...s,
    goals: s.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)),
  }));
}

export function addAction(entry: Omit<ActionEntry, "id" | "createdAt">) {
  updateState((s) => ({
    ...s,
    actions: [...s.actions, { ...entry, id: newId(), createdAt: new Date().toISOString() }],
  }));
}

export function completeAction(id: string) {
  updateState((s) => ({
    ...s,
    actions: s.actions.map((a) =>
      a.id === id ? { ...a, completedAt: new Date().toISOString() } : a,
    ),
  }));
}

export function logExercise(exerciseId: string, ratings?: { hooked?: number; present?: number }) {
  updateState((s) => ({
    ...s,
    exerciseLog: [
      {
        id: newId(),
        exerciseId,
        finishedAt: new Date().toISOString(),
        ...ratings,
      },
      ...s.exerciseLog.slice(0, 49),
    ],
  }));
}

export function completeOnboarding(safetyAcknowledged: boolean) {
  updateState((s) => ({
    ...s,
    profile: { ...s.profile, onboardingDone: true, safetyAcknowledged },
  }));
}

export function setPinnedValue(id: string | undefined) {
  updateState((s) => ({
    ...s,
    preferences: { ...s.preferences, pinnedValueId: id },
  }));
}

export function exportStateJson(): string {
  return JSON.stringify(loadRaw(), null, 2);
}

export function importStateJson(raw: string): boolean {
  try {
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed.profile || !Array.isArray(parsed.values)) return false;
    writeState({ ...defaultState(), ...parsed });
    return true;
  } catch {
    return false;
  }
}

export function toggleFavoriteAnchor(id: string) {
  updateState((s) => {
    const set = new Set(s.preferences.favoriteAnchorIds);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    return {
      ...s,
      preferences: { ...s.preferences, favoriteAnchorIds: [...set] },
    };
  });
}