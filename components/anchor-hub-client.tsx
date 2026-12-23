"use client";

import Link from "next/link";
import { ANCHOR_EXERCISES } from "@/content/exercises/anchors";
import { FavoriteAnchorButton } from "@/components/help-extras";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function AnchorHubClient() {
  return (
    <div className="flex flex-col gap-3">
      {ANCHOR_EXERCISES.map((e) => (
        <Link key={e.id} href={`/practice/${e.id}`} className="block">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  <CardTitle className="text-base">{e.title}</CardTitle>
                  <span className="text-xs text-muted-foreground">{e.durationLabel}</span>
                  {e.tags?.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
                <FavoriteAnchorButton exerciseId={e.id} />
              </div>
              <CardDescription>{e.description}</CardDescription>
              {e.whenHelps && (
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">When it helps: </span>
                  {e.whenHelps}
                </p>
              )}
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}