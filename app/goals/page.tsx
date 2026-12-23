import { GoalsClient } from "@/components/goals-actions-client";
import { SiteHeader } from "@/components/site-header";

export default function GoalsPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <h1 className="text-2xl font-semibold">Goals</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          Achievable milestones linked to your values.
        </p>
        <GoalsClient />
      </main>
    </>
  );
}