import type { Exercise } from "@/lib/types";
import { ANCHOR_EXERCISES } from "@/content/exercises/anchors";
import { DEFUSION_EXERCISES } from "@/content/exercises/defusion";

export const ALL_EXERCISES: Exercise[] = [...ANCHOR_EXERCISES, ...DEFUSION_EXERCISES];

export function getExercise(id: string): Exercise | undefined {
  return ALL_EXERCISES.find((e) => e.id === id);
}

export function exercisesByCategory(category: Exercise["category"]) {
  return ALL_EXERCISES.filter((e) => e.category === category);
}