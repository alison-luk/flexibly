import type { Exercise } from "@/lib/types";

export const ANCHOR_EXERCISE_ID = "anchor";

export const ANCHOR_EXERCISES: Exercise[] = [
  {
    id: ANCHOR_EXERCISE_ID,
    title: "Drop anchor",
    description: "One tap to start — feet, breath, and the room around you.",
    durationLabel: "~1 min",
    tags: ["Help now"],
    category: "anchor",
    metaphor: "anchor",
    steps: [
      {
        type: "anchorTimer",
        body: "Tap the anchor or press Start. Feel your feet on the floor and name what you see and hear while the timer runs.",
        seconds: 35,
        label: "Stay with body and surroundings",
      },
    ],
  },
];