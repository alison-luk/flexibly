export type TimeChoice = "30s" | "2min" | "5min";
export type SituationChoice =
  | "alone"
  | "public"
  | "anxiety"
  | "numb"
  | "racing"
  | "sleep";

export function recommendAnchor(time: TimeChoice, situation: SituationChoice): string {
  if (time === "30s" || situation === "public") return "anchor-brief";
  if (situation === "anxiety" || situation === "racing") return "anchor-feet-floor";
  if (situation === "numb") return "anchor-touch";
  if (situation === "sleep") return "anchor-breath-notice";
  if (time === "5min") return "anchor-full";
  if (situation === "alone") return "anchor-five-senses";
  return "anchor-discreet";
}