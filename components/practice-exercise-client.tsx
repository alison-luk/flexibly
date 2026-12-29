"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
  const searchParams = useSearchParams();
  const run = searchParams.get("run");
  const [playerKey, setPlayerKey] = useState(
    () => run ?? `${id}-${typeof window !== "undefined" ? Date.now() : "0"}`,
  );
  useEffect(() => {
    if (run) setPlayerKey(run);
  }, [run]);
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

  const finishHref =
    exercise.category === "anchor" ? "/" : exercise.category === "lesson" ? "/learn" : "/";

  function handleFinish() {
    router.push(finishHref);
  }

  return (
    <div className="space-y-4">
      {(exercise.whenHelps || exercise.whatToExpect || exercise.whenNotWorking) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Before you start</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            {exercise.whenHelps && (
              <p>
                <span className="font-medium text-foreground">When this helps: </span>
                {exercise.whenHelps}
              </p>
            )}
            {exercise.whatToExpect && (
              <p>
                <span className="font-medium text-foreground">What to expect: </span>
                {exercise.whatToExpect}
              </p>
            )}
            {exercise.whenNotWorking && (
              <p>
                <span className="font-medium text-foreground">If it&apos;s not working: </span>
                {exercise.whenNotWorking}{" "}
                <Link href="/resources/troubleshooting" className="underline">
                  Troubleshooting
                </Link>
              </p>
            )}
          </CardContent>
        </Card>
      )}
      <Card>
        <CardHeader>
          <CardTitle>{exercise.title}</CardTitle>
          <CardDescription>
            {exercise.durationLabel} · {exercise.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ExercisePlayer key={playerKey} exercise={exercise} onFinish={handleFinish} />
        </CardContent>
      </Card>
    </div>
  );
}