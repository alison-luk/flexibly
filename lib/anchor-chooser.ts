export type TimeChoice = "30s" | "2min" | "5min";
export type SituationChoice =
  | "alone"
  | "public"
  | "anxiety"
  | "numb"
  | "racing"
  | "sleep";

import { ANCHOR_EXERCISE_ID } from "@/content/exercises/anchors";

export function recommendAnchor(_time: TimeChoice, _situation: SituationChoice): string {
  return ANCHOR_EXERCISE_ID;
}