import type { Exercise } from "@/lib/types";

const defusionClose: Exercise["steps"] = [
  {
    type: "rating",
    field: "hooked",
    label: "How hooked by that thought now? (0–10)",
    min: 0,
    max: 10,
  },
];

export const DEFUSION_EXERCISES: Exercise[] = [
  {
    id: "defusion-radio",
    title: "Radio mind",
    description: "The mind broadcasts — you choose the volume.",
    durationLabel: "~3 min",
    category: "defusion",
    metaphor: "radio",
    steps: [
      { type: "text", body: "Pick a sticky thought. Imagine it as a radio station playing in the background." },
      {
        type: "input",
        field: "stickyThought",
        label: "Sticky thought",
        placeholder: "e.g. I might fail",
      },
      {
        type: "metaphorInteract",
        metaphor: "radio",
        hint: "Turn the radio off or down — the thought can stay without running the show.",
        requiredAction: "radio-off",
      },
      ...defusionClose,
    ],
  },
  {
    id: "defusion-tv",
    title: "TV thoughts",
    description: "Watch the show without stepping into the set.",
    durationLabel: "~3 min",
    category: "defusion",
    metaphor: "tv",
    steps: [
      { type: "input", field: "stickyThought", label: "Thought as a TV program", placeholder: "Title of the show" },
      {
        type: "metaphorInteract",
        metaphor: "tv",
        hint: "Change channel or turn the TV off. You remain in the room.",
        requiredAction: "tv-off",
      },
      ...defusionClose,
    ],
  },
  {
    id: "defusion-cars",
    title: "Cars at the window",
    description: "Thoughts pass outside — you stay inside.",
    durationLabel: "~3 min",
    category: "defusion",
    metaphor: "cars",
    steps: [
      { type: "text", body: "Sit by the window in your mind. Traffic is thoughts and feelings passing." },
      {
        type: "metaphorInteract",
        metaphor: "cars",
        hint: "Tap a car to label a thought, then let it pass.",
        requiredAction: "car-release",
      },
      ...defusionClose,
    ],
  },
  {
    id: "defusion-fish",
    title: "Stream and fish",
    description: "Notice when you are dipped into the stream vs beside it.",
    durationLabel: "~2 min",
    category: "defusion",
    metaphor: "stream-fish",
    steps: [
      {
        type: "metaphorInteract",
        metaphor: "stream-fish",
        hint: "Drag the fish between the bank and the stream, or use the buttons. Step onto the bank to continue.",
        requiredAction: "fish-drag-out",
      },
      {
        type: "slider",
        field: "dippedIn",
        label: "How dipped-in right now?",
        min: 0,
        max: 10,
      },
      ...defusionClose,
    ],
  },
];