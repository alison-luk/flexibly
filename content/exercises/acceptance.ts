import type { Exercise } from "@/lib/types";

export const ACCEPTANCE_EXERCISES: Exercise[] = [
  {
    id: "acceptance-making-room",
    title: "Making room",
    description: "Allow a difficult feeling to be here without fighting it.",
    durationLabel: "~4 min",
    category: "acceptance",
    steps: [
      {
        type: "text",
        body: "Pick one sensation or emotion you have been trying to push away. You do not have to like it — only make a little space.",
      },
      {
        type: "input",
        field: "feeling",
        label: "What are you making room for?",
        placeholder: "e.g. tight chest, dread, anger",
      },
      {
        type: "rating",
        field: "intensityBefore",
        label: "How intense is it now? (0–10)",
        min: 0,
        max: 10,
      },
      {
        type: "text",
        body: "Breathe slowly. On each exhale, imagine your body softening around the feeling — like making room in a crowded room. Nothing to fix, only to notice.",
      },
      { type: "timer", seconds: 45, label: "Stay with it — softening on the exhale" },
      {
        type: "text",
        body: "If your mind argues (“This is wrong”), thank it and return to sensation. The goal is willingness, not enjoyment.",
      },
      {
        type: "rating",
        field: "intensityAfter",
        label: "Intensity now? (0–10)",
        min: 0,
        max: 10,
      },
      {
        type: "text",
        body: "Intensity may or may not change. The skill is dropping the struggle. Try spotlight or body scan anytime for more practice.",
      },
    ],
  },
];