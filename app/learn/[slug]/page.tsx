import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { LearnLessonClient } from "@/components/learn-lesson-client";
import { LEARN_MODULES } from "@/content/modules";

export function generateStaticParams() {
  return LEARN_MODULES.map((m) => ({ slug: m.slug }));
}

async function LearnLessonContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <LearnLessonClient slug={slug} />;
}

export default function LearnLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading lesson…</p>}>
          <LearnLessonContent params={params} />
        </Suspense>
      </main>
    </>
  );
}