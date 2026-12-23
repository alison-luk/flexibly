"use client";

import Link from "next/link";
import { LEARN_MODULES } from "@/content/modules";
import { useAppStore } from "@/hooks/use-app-store";
import type { ActionEntry } from "@/lib/types";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const TILES = [
  { href: "/help", title: "Drop anchor", sub: "Help now" },
  { href: "/practice/defusion-radio", title: "Radio mind", sub: "Defusion" },
  { href: "/practice/defusion-tv", title: "TV thoughts", sub: "Defusion" },
  { href: "/practice/defusion-cars", title: "Window & cars", sub: "Defusion" },
  { href: "/practice/defusion-fish", title: "Stream & fish", sub: "Fusion" },
] as const;

export function HomeDashboard() {
  const { actions, pathProgress, profile, values, preferences } = useAppStore();
  const nextAction = actions.find((a: ActionEntry) => !a.completedAt);
  const nextLesson =
    LEARN_MODULES.find((m) => !pathProgress[m.slug]) ?? LEARN_MODULES[0];
  const pinned = values.find(
    (v) => v.id === preferences.pinnedValueId && !v.archived,
  );

  return (
    <div className="flex flex-col gap-6">
      {pinned && (
        <Card>
          <CardHeader>
            <p className="text-xs font-medium uppercase text-muted-foreground">Pinned value</p>
            <CardTitle className="text-lg leading-snug">{pinned.statement}</CardTitle>
            <CardDescription>
              <Link href="/values" className="underline underline-offset-2">
                Edit values
              </Link>
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {nextAction && (
        <Card>
          <CardHeader>
            <p className="text-xs font-medium uppercase text-muted-foreground">Next small step</p>
            <CardTitle className="text-lg">{nextAction.title}</CardTitle>
            <CardDescription>
              <Link href="/actions" className="underline underline-offset-2">
                View all actions
              </Link>
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader>
          <p className="text-xs font-medium uppercase text-muted-foreground">Continue learning</p>
          <Link href={`/learn/${nextLesson.slug}`}>
            <CardTitle className="text-lg">{nextLesson.title}</CardTitle>
          </Link>
          <CardDescription>{nextLesson.summary}</CardDescription>
        </CardHeader>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Practice scenes</h2>
        <div className="grid grid-cols-2 gap-2">
          {TILES.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="rounded-xl border border-border/70 bg-gradient-to-br from-card to-accent/40 p-3 shadow-sm transition-colors hover:border-primary/25 hover:shadow-md"
            >
              <p className="text-sm font-semibold">{t.title}</p>
              <p className="text-xs text-muted-foreground">{t.sub}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <Link href="/practice/body-scan" className="rounded-lg border px-3 py-2">
          Body scan
        </Link>
        <Link href="/practice/spotlight" className="rounded-lg border px-3 py-2">
          Spotlight
        </Link>
        <Link href="/values" className="rounded-lg border px-3 py-2">
          Values
        </Link>
        <Link href="/practice" className="rounded-lg border px-3 py-2">
          Library
        </Link>
        <Link href="/learn" className="rounded-lg border px-3 py-2">
          Learn
        </Link>
        <Link href="/resources" className="rounded-lg border px-3 py-2">
          Resources
        </Link>
      </div>

      {!profile.safetyAcknowledged && (
        <p className="text-xs text-muted-foreground">
          <Link href="/resources" className="underline">
            Read safety & disclaimer
          </Link>
        </p>
      )}
    </div>
  );
}