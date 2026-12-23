import Link from "next/link";
import { AnchorHubClient } from "@/components/anchor-hub-client";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function AnchorHubPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <h1 className="text-2xl font-semibold">Drop anchor</h1>
        <p className="mt-1 mb-2 text-sm text-muted-foreground">
          Acknowledge · connect with body · engage with the world.
        </p>
        <Link href="/help/troubleshooting" className={cn(buttonVariants({ variant: "link", size: "sm" }), "mb-6 inline-block px-0")}>
          When it&apos;s not working →
        </Link>
        <AnchorHubClient />
      </main>
    </>
  );
}