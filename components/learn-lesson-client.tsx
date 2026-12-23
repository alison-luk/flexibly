"use client";

import Link from "next/link";
import { LEARN_MODULES } from "@/content/modules";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { updateState } from "@/lib/store";

export function LearnLessonClient({ slug }: { slug: string }) {
  const module = LEARN_MODULES.find((m) => m.slug === slug);

  if (!module) {
    return <p className="px-4 py-8">Lesson not found.</p>;
  }

  function markDone() {
    updateState((s) => ({
      ...s,
      pathProgress: { ...s.pathProgress, [slug]: true },
    }));
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>{module.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed">
          {module.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </CardContent>
      </Card>
      {module.slug === "acceptance" && (
        <div className="grid gap-2">
          <Link href="/practice/body-scan" className={cn(buttonVariants({ variant: "secondary" }))}>
            Body scan scene
          </Link>
          <Link href="/practice/spotlight" className={cn(buttonVariants({ variant: "secondary" }))}>
            Spotlight scene
          </Link>
        </div>
      )}
      {module.slug === "values" && (
        <Link href="/values" className={cn(buttonVariants())}>
          Open values compass
        </Link>
      )}
      {module.slug === "committed-action" && (
        <Link href="/actions" className={cn(buttonVariants())}>
          Add a committed action
        </Link>
      )}
      {module.exerciseId && (
        <Link href={`/practice/${module.exerciseId}`} className={cn(buttonVariants())}>
          Start practice
        </Link>
      )}
      <button type="button" className={cn(buttonVariants({ variant: "outline" }))} onClick={markDone}>
        Mark lesson complete
      </button>
      <Link href="/learn" className={cn(buttonVariants({ variant: "ghost" }))}>
        All lessons
      </Link>
    </div>
  );
}