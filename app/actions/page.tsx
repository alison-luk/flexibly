import { ActionsClient } from "@/components/goals-actions-client";
import { SiteHeader } from "@/components/site-header";

export default function ActionsPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <h1 className="text-2xl font-semibold">Committed actions</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          The smallest step you can take toward what matters.
        </p>
        <ActionsClient />
      </main>
    </>
  );
}