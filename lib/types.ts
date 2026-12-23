export type MetaphorId = "anchor" | "stream-fish" | "radio" | "tv" | "cars";

export type MetaphorAction =
  | "drop-anchor"
  | "fish-drag-out"
  | "radio-off"
  | "tv-off"
  | "car-release";

export type ExerciseStep =
  | { type: "text"; title?: string; body: string }
  | {
      type: "input";
      field: string;
      label: string;
      placeholder?: string;
      multiline?: boolean;
    }
  | {
      type: "slider";
      field: string;
      label: string;
      min?: number;
      max?: number;
    }
  | { type: "timer"; seconds: number; label: string }
  | {
      type: "anchorTimer";
      title?: string;
      body: string;
      seconds: number;
      label: string;
    }
  | {
      type: "choice";
      field: string;
      label: string;
      options: { value: string; label: string }[];
    }
  | {
      type: "metaphorInteract";
      metaphor: MetaphorId;
      hint: string;
      requiredAction?: MetaphorAction;
    }
  | { type: "rating"; field: string; label: string; min?: number; max?: number }
  | {
      type: "checklist";
      field: string;
      label: string;
      options: { value: string; label: string }[];
    }
  | {
      type: "saveValue";
      statementField: string;
      domainField?: string;
      importanceField?: string;
      alignmentField?: string;
    }
  | {
      type: "saveGoal";
      titleField: string;
      valueIdField?: string;
      useLatestValue?: boolean;
    }
  | {
      type: "saveAction";
      titleField: string;
      useLatestValue?: boolean;
      dueToday?: boolean;
    };

export type Exercise = {
  id: string;
  title: string;
  description: string;
  durationLabel: string;
  tags?: string[];
  metaphor?: MetaphorId;
  category: "anchor" | "defusion" | "acceptance" | "values" | "lesson";
  steps: ExerciseStep[];
  whenHelps?: string;
  whatToExpect?: string;
  whenNotWorking?: string;
};

export type LearnModule = {
  slug: string;
  title: string;
  summary: string;
  metaphor?: MetaphorId;
  exerciseId?: string;
  body: string[];
};

export type ValueEntry = {
  id: string;
  createdAt: string;
  updatedAt: string;
  domainId: string;
  customDomainLabel?: string;
  statement: string;
  importance: number;
  alignmentToday: number;
  note?: string;
  archived?: boolean;
};

export type GoalEntry = {
  id: string;
  valueId: string;
  title: string;
  description?: string;
  targetDate?: string;
  status: "active" | "done" | "archived";
  createdAt: string;
};

export type ActionEntry = {
  id: string;
  valueId: string;
  goalId?: string;
  title: string;
  dueToday?: boolean;
  completedAt?: string;
  createdAt: string;
};

export type ExerciseLogEntry = {
  id: string;
  exerciseId: string;
  finishedAt: string;
  hooked?: number;
  present?: number;
};

export type AppState = {
  profile: {
    safetyAcknowledged: boolean;
    onboardingDone: boolean;
  };
  pathProgress: Record<string, boolean>;
  preferences: {
    favoriteAnchorIds: string[];
    pinnedValueId?: string;
  };
  values: ValueEntry[];
  goals: GoalEntry[];
  actions: ActionEntry[];
  exerciseLog: ExerciseLogEntry[];
};

export const DOMAIN_OPTIONS = [
  { id: "relationships", label: "Relationships" },
  { id: "health", label: "Health" },
  { id: "growth", label: "Growth" },
  { id: "work", label: "Work" },
  { id: "leisure", label: "Leisure" },
  { id: "community", label: "Community" },
  { id: "spirituality", label: "Spirituality" },
  { id: "other", label: "Other" },
] as const;