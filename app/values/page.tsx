import { ValuesClient } from "@/components/values-client";
import { SiteHeader } from "@/components/site-header";

export default function ValuesPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <h1 className="text-2xl font-semibold">Values compass</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          Values are directions — never fully finished.
        </p>
        <ValuesClient />
      </main>
    </>
  );
}