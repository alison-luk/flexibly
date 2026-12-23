"use client";

import Link from "next/link";
import { ANCHOR_EXERCISES } from "@/content/exercises/anchors";
import { getExercise } from "@/content/exercises";
import { useAppStore } from "@/hooks/use-app-store";
import { toggleFavoriteAnchor } from "@/lib/store";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HelpFavorites() {
  const { preferences } = useAppStore();
  const ids = preferences.favoriteAnchorIds;
  if (!ids.length) {
    return (
      <p className="text-sm text-muted-foreground">
        Star anchors in the{" "}
        <Link href="/help/anchor" className="underline">
          anchor hub
        </Link>{" "}
        to pin them here.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {ids.map((id) => {
        const ex = getExercise(id);
        if (!ex) return null;
        return (
          <li key={id}>
            <Link href={`/practice/${id}`}>
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-base">{ex.title}</CardTitle>
                  <CardDescription className="text-xs">{ex.durationLabel}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function HelpRecentlyHelped() {
  const { exerciseLog } = useAppStore();
  const anchorIds = new Set(ANCHOR_EXERCISES.map((e) => e.id));
  const recent = exerciseLog
    .filter((e) => anchorIds.has(e.exerciseId))
    .slice(0, 3);

  if (!recent.length) {
    return (
      <p className="text-sm text-muted-foreground">Completed anchors will show up here.</p>
    );
  }

  return (
    <ul className="space-y-2 text-sm">
      {recent.map((log) => {
        const ex = getExercise(log.exerciseId);
        return (
          <li key={log.id} className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2">
            <Link href={`/practice/${log.exerciseId}`} className="font-medium underline-offset-2 hover:underline">
              {ex?.title ?? log.exerciseId}
            </Link>
            {typeof log.present === "number" && (
              <Badge variant="secondary">Present {log.present}/10</Badge>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function FavoriteAnchorButton({ exerciseId }: { exerciseId: string }) {
  const { preferences } = useAppStore();
  const fav = preferences.favoriteAnchorIds.includes(exerciseId);

  return (
    <Button
      type="button"
      size="sm"
      variant={fav ? "default" : "secondary"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavoriteAnchor(exerciseId);
      }}
      aria-pressed={fav}
    >
      {fav ? "Favorited" : "Favorite"}
    </Button>
  );
}