import { Suspense } from "react";
import { ALL_EXERCISES } from "@/content/exercises";
import { PracticeExerciseClient } from "@/components/practice-exercise-client";
import { SiteHeader } from "@/components/site-header";

export function generateStaticParams() {
  return ALL_EXERCISES.map((e) => ({ id: e.id }));
}

function PracticeLoading() {
  return <p className="text-sm text-muted-foreground">Loading practice…</p>;
}

async function PracticeByIdContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PracticeExerciseClient id={id} />;
}

export default function PracticeByIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg flex-1 px-4 py-6">
        <Suspense fallback={<PracticeLoading />}>
          <PracticeByIdContent params={params} />
        </Suspense>
      </main>
    </>
  );
}