import type { Exercise } from "@/lib/types";

/** Single anchor practice for v1 — chooser still collects context for future variants. */
export const ANCHOR_EXERCISE_ID = "anchor";

export const ANCHOR_EXERCISES: Exercise[] = [
  {
    id: ANCHOR_EXERCISE_ID,
    title: "Drop anchor",
    description: "Acknowledge, connect with your body, and engage with the world.",
    durationLabel: "~2 min",
    tags: ["Help now"],
    category: "anchor",
    metaphor: "anchor",
    whenHelps: "Overwhelm, anxiety, racing thoughts, or when you need to arrive in the present.",
    whatToExpect:
      "Three short beats: acknowledge what is here, then a timed connect-and-engage with the anchor drop when you start.",
    whenNotWorking: "See troubleshooting for a lighter pivot or try body scan / spotlight.",
    steps: [
      {
        type: "text",
        title: "Acknowledge",
        body: "Notice what your mind says and what sensations are here. You do not have to fix them — name them quietly: “I’m noticing…”",
      },
      {
        type: "anchorTimer",
        title: "Connect & engage",
        body: "Press your feet into the floor and feel your weight in the chair. As the timer runs, look around: name five things you can see and two sounds you can hear.",
        seconds: 60,
        label: "Stay with body and world while the timer runs",
      },
      {
        type: "rating",
        field: "present",
        label: "How present do you feel now? (0–10)",
        min: 0,
        max: 10,
      },
    ],
  },
];