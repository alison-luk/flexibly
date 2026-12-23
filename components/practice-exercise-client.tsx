"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getExercise } from "@/content/exercises";
import { ExercisePlayer } from "@/components/exercise-player";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PracticeExerciseClient({ id }: { id: string }) {
  const router = useRouter();
  const exercise = getExercise(id);

  if (!exercise) {
    return (
      <div className="space-y-4 py-8">
        <p>Practice not found.</p>
        <Link href="/practice" className={cn(buttonVariants({ variant: "link" }))}>
          Back to library
        </Link>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{exercise.title}</CardTitle>
        <CardDescription>
          {exercise.durationLabel} · {exercise.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ExercisePlayer exercise={exercise} onFinish={() => router.push("/")} />
      </CardContent>
    </Card>
  );
}