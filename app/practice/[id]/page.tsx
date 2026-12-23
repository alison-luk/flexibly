import { ALL_EXERCISES } from "@/content/exercises";
import { PracticeExerciseClient } from "@/components/practice-exercise-client";
import { SiteHeader } from "@/components/site-header";

export function generateStaticParams() {
  return ALL_EXERCISES.map((e) => ({ id: e.id }));
}

export default async function PracticeByIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg flex-1 px-4 py-6">
        <PracticeExerciseClient id={id} />
      </main>
    </>
  );
}