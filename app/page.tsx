import { HomeDashboard } from "@/components/home-dashboard";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg flex-1 px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Flexibly</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            ACT-inspired skills for psychological flexibility.
          </p>
        </div>
        <HomeDashboard />
      </main>
    </>
  );
}