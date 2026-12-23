import { SiteHeader } from "@/components/site-header";
import { WelcomeFlow } from "@/components/welcome-flow";

export default function WelcomePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg flex-1 px-4 py-6">
        <WelcomeFlow />
      </main>
    </>
  );
}