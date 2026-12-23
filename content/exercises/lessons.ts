import type { Exercise } from "@/lib/types";

export const LESSON_EXERCISES: Exercise[] = [
  {
    id: "lesson-happiness-trap",
    title: "Strategies checklist",
    description: "Notice what you do to feel better — and what it costs.",
    durationLabel: "~5 min",
    category: "lesson",
    metaphor: "stream-fish",
    steps: [
      {
        type: "text",
        body: "Most of us were taught to get rid of bad feelings to be happy. Which strategies do you reach for? Tick any that sound familiar.",
      },
      {
        type: "checklist",
        field: "strategies",
        label: "I often try to…",
        options: [
          { value: "distract", label: "Distract or stay busy" },
          { value: "think-positive", label: "Force positive thinking" },
          { value: "avoid", label: "Avoid situations that trigger me" },
          { value: "argue-mind", label: "Argue with my mind" },
          { value: "numb", label: "Numb out (food, scroll, etc.)" },
          { value: "control", label: "Control feelings before acting" },
        ],
      },
      {
        type: "text",
        body: "These can work short-term. Long-term, the struggle to not feel something often keeps us stuck — fused with thoughts, away from what matters.",
      },
      {
        type: "metaphorInteract",
        metaphor: "stream-fish",
        hint: "Drag the fish out beside the stream — fusion is in the water; flexibility is beside it.",
        requiredAction: "fish-drag-out",
      },
      {
        type: "slider",
        field: "dippedIn",
        label: "How dipped-in to the stream do you feel right now?",
        min: 0,
        max: 10,
      },
      {
        type: "rating",
        field: "hooked",
        label: "How hooked by worrying thoughts? (0–10)",
        min: 0,
        max: 10,
      },
    ],
  },
  {
    id: "lesson-values",
    title: "Write a value",
    description: "A direction you want to move in, not a finish line.",
    durationLabel: "~4 min",
    category: "values",
    steps: [
      {
        type: "text",
        body: "Values are how you want to show up when nobody is grading you. Pick an area of life and write one sentence in your own words.",
      },
      {
        type: "choice",
        field: "domainId",
        label: "Life area",
        options: [
          { value: "relationships", label: "Relationships" },
          { value: "health", label: "Health" },
          { value: "growth", label: "Growth" },
          { value: "work", label: "Work" },
          { value: "community", label: "Community" },
          { value: "other", label: "Other" },
        ],
      },
      {
        type: "input",
        field: "valueStatement",
        label: "Value statement",
        placeholder: "e.g. Be kind and present with people I love",
        multiline: true,
      },
      {
        type: "slider",
        field: "importance",
        label: "How important is this?",
        min: 0,
        max: 10,
      },
      {
        type: "slider",
        field: "alignment",
        label: "How much did you live this this week?",
        min: 0,
        max: 10,
      },
      {
        type: "saveValue",
        statementField: "valueStatement",
        domainField: "domainId",
        importanceField: "importance",
        alignmentField: "alignment",
      },
      {
        type: "text",
        body: "Saved to your values compass. The gap between importance and lived this week is information, not failure.",
      },
    ],
  },
  {
    id: "lesson-committed-action",
    title: "One small step",
    description: "The smallest move you could make toward a value today.",
    durationLabel: "~3 min",
    category: "values",
    steps: [
      {
        type: "text",
        body: "Committed action is tiny on purpose. If it feels too easy, you are probably close.",
      },
      {
        type: "input",
        field: "actionTitle",
        label: "My next small step",
        placeholder: "e.g. Send one appreciative text",
      },
      {
        type: "saveAction",
        titleField: "actionTitle",
        useLatestValue: true,
        dueToday: true,
      },
      {
        type: "text",
        body: "It will show on your home screen until you check it off. You can add goals later on the Goals page.",
      },
    ],
  },
];