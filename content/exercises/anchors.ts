import type { Exercise } from "@/lib/types";

function anchorSteps(variant: {
  acknowledge: string;
  connect: string;
  engage: string;
}): Exercise["steps"] {
  return [
    { type: "text", title: "Acknowledge", body: variant.acknowledge },
  {
      type: "metaphorInteract",
      metaphor: "anchor",
      hint: "Drop the anchor when you are ready — or use the button below the scene.",
      requiredAction: "drop-anchor",
    },
    { type: "text", title: "Connect", body: variant.connect },
    { type: "text", title: "Engage", body: variant.engage },
    {
      type: "rating",
      field: "present",
      label: "How present do you feel now? (0–10)",
    },
  ];
}

export const ANCHOR_EXERCISES: Exercise[] = [
  {
    id: "anchor-full",
    title: "Full anchor",
    description: "Acknowledge, connect with body, engage with the world.",
    durationLabel: "~3 min",
    tags: ["Learn"],
    category: "anchor",
    metaphor: "anchor",
    whenHelps: "Overwhelm, mind racing, or when you need a full reset.",
    whatToExpect: "Three short phases — acknowledge, body connect, outward senses. A rating at the end.",
    whenNotWorking: "Try a shorter anchor or troubleshooting for racing thoughts.",
    steps: anchorSteps({
      acknowledge:
        "Notice what your mind says and what sensations are here. Name them quietly: “I’m noticing…”",
      connect:
        "Press your feet into the floor. Straighten your spine slightly. Feel weight in the chair.",
      engage: "Look around. Name five things you can see and two sounds you can hear.",
    }),
  },
  {
    id: "anchor-brief",
    title: "Brief anchor",
    description: "A fast reset when feelings spike.",
    durationLabel: "45–60s",
    tags: ["Spike"],
    category: "anchor",
    metaphor: "anchor",
    steps: [
      { type: "text", body: "Name one feeling or thought. You don’t have to fix it." },
      {
        type: "metaphorInteract",
        metaphor: "anchor",
        hint: "Drop anchor — feet, breath, one look around.",
        requiredAction: "drop-anchor",
      },
      { type: "rating", field: "present", label: "Present now? (0–10)" },
    ],
  },
  {
    id: "anchor-feet-floor",
    title: "Feet and floor",
    description: "When you feel restless or stuck in your head.",
    durationLabel: "~2 min",
    tags: ["Anxious"],
    category: "anchor",
    metaphor: "anchor",
    steps: anchorSteps({
      acknowledge: "What urge or worry is loudest? Let it be here while you drop anchor.",
      connect: "Push feet down. Notice toes, arches, heels. Wiggle toes once.",
      engage: "Name three blue (or neutral) things you can see without turning your head much.",
    }),
  },
  {
    id: "anchor-five-senses",
    title: "Five senses outward",
    description: "Emphasize the world outside the mind.",
    durationLabel: "~2–3 min",
    category: "anchor",
    steps: [
      { type: "text", body: "Acknowledge inner noise — then deliberately shift outward." },
      { type: "timer", seconds: 30, label: "Notice 5 see · 4 touch · 3 hear" },
      {
        type: "metaphorInteract",
        metaphor: "anchor",
        hint: "Optional: drop anchor to mark the shift.",
      },
      { type: "rating", field: "present", label: "How hooked do you feel? (0–10)", min: 0, max: 10 },
    ],
  },
  {
    id: "anchor-discreet",
    title: "Discreet anchor",
    description: "Minimal movement — meetings, transit, public places.",
    durationLabel: "60–90s",
    tags: ["Public"],
    category: "anchor",
    steps: [
      { type: "text", body: "Eyes open. Name what you feel in one word, silently." },
      { type: "text", body: "Press tongue to roof of mouth. Feel seat/floor. Slow exhale." },
      { type: "text", body: "Pick one object in view and study its shape for 10 seconds." },
      { type: "rating", field: "present", label: "Present enough to choose your next move? (0–10)" },
    ],
  },
  {
    id: "anchor-sound",
    title: "Soundscape",
    description: "Let hearing anchor you.",
    durationLabel: "~2 min",
    category: "anchor",
    steps: [
      { type: "text", body: "Close eyes if safe. Notice nearest sound, then a distant sound." },
      { type: "timer", seconds: 45, label: "Listen without labeling" },
      { type: "rating", field: "present", label: "Calmer or clearer? (0–10)" },
    ],
  },
  {
    id: "anchor-breath-notice",
    title: "Breath noticing",
    description: "Notice breath — not control it.",
    durationLabel: "~2 min",
    tags: ["Sleep"],
    category: "anchor",
    steps: [
      { type: "text", body: "Feel air at nostrils or belly rise. If breath feels scary, open your eyes and look at one object." },
      { type: "timer", seconds: 40, label: "Gentle noticing" },
      { type: "rating", field: "present", label: "How settled? (0–10)" },
    ],
  },
  {
    id: "anchor-touch",
    title: "Touch points",
    description: "When you feel spaced out or numb.",
    durationLabel: "~90s",
    category: "anchor",
    steps: [
      { type: "text", body: "Name texture of clothes on skin, chair beneath you, hands touching each other." },
      {
        type: "metaphorInteract",
        metaphor: "anchor",
        hint: "Drop anchor after naming three textures.",
        requiredAction: "drop-anchor",
      },
      { type: "rating", field: "present", label: "More in your body? (0–10)" },
    ],
  },
];