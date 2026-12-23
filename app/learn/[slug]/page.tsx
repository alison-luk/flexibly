import { SiteHeader } from "@/components/site-header";
import { LearnLessonClient } from "@/components/learn-lesson-client";
import { LEARN_MODULES } from "@/content/modules";

export function generateStaticParams() {
  return LEARN_MODULES.map((m) => ({ slug: m.slug }));
}

export default async function LearnLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <LearnLessonClient slug={slug} />
      </main>
    </>
  );
}