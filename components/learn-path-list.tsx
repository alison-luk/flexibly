"use client";

import Link from "next/link";
import { LEARN_MODULES } from "@/content/modules";
import { useAppStore } from "@/hooks/use-app-store";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function LearnPathList() {
  const { pathProgress } = useAppStore();

  return (
    <ol className="flex flex-col gap-3">
      {LEARN_MODULES.map((m, i) => (
        <li key={m.slug}>
          <Link href={`/learn/${m.slug}`}>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-medium text-muted-foreground">Lesson {i + 1}</p>
                  {pathProgress[m.slug] && <Badge variant="secondary">Done</Badge>}
                </div>
                <CardTitle className="text-lg">{m.title}</CardTitle>
                <CardDescription>{m.summary}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </li>
      ))}
    </ol>
  );
}