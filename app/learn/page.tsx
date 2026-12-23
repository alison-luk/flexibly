import { LearnPathList } from "@/components/learn-path-list";
import { SiteHeader } from "@/components/site-header";

export default function LearnPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <h1 className="text-2xl font-semibold">Learn path</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          Short lessons on ACT skills — about 10 minutes each.
        </p>
        <LearnPathList />
      </main>
    </>
  );
}