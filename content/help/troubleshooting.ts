export type TroubleshootCard = {
  id: string;
  title: string;
  body: string;
  exerciseId?: string;
  href?: string;
};

export const TROUBLESHOOTING_CARDS: TroubleshootCard[] = [
  {
    id: "thoughts-pull-away",
    title: "Thoughts keep pulling me away",
    body: "That is what minds do. Name the thought (“I’m noticing the story that…”), then return to one outward sense: see three colors or feel your feet.",
    exerciseId: "defusion-radio",
  },
  {
    id: "feel-nothing-body",
    title: "I feel nothing in my body",
    body: "Start smaller: notice contact points — feet, seat, hands on your lap. Texture and temperature count.",
    exerciseId: "anchor-touch",
  },
  {
    id: "in-meeting",
    title: "I'm in a meeting or in public",
    body: "Use a discreet anchor: soften your gaze, press feet into the floor, slow exhale without changing your face.",
    exerciseId: "anchor-discreet",
  },
  {
    id: "panic-spike",
    title: "Anxiety or panic is spiking",
    body: "Skip breath control if it backfires. Orient to the room: five things you see, feet on floor, name the date out loud.",
    exerciseId: "anchor-feet-floor",
  },
  {
    id: "cant-sleep",
    title: "I can't sleep",
    body: "Drop the goal of sleeping. Let the body rest. Notice soundscape or heaviness of the blanket — no fixing.",
    exerciseId: "anchor-sound",
  },
  {
    id: "numb-spaced-out",
    title: "I feel numb or spaced out",
    body: "Touch three textures: fabric, skin, surface under you. Say each one quietly.",
    exerciseId: "anchor-touch",
  },
  {
    id: "fighting-feeling",
    title: "I keep fighting a feeling",
    body: "Try making room: spotlight the feeling, widen the beam, or run the short making-room exercise.",
    href: "/practice/acceptance-making-room",
  },
  {
    id: "anchor-not-working",
    title: "Anchor isn't helping today",
    body: "Different tools for different days. Try defusion (radio or cars) or acceptance (body scan). There is no single right order.",
    href: "/help/anchor",
  },
];