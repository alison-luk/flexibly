import Link from "next/link";
import { ANCHOR_EXERCISE_ID, ANCHOR_EXERCISES } from "@/content/exercises/anchors";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const anchor = ANCHOR_EXERCISES[0];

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
        <Link href={`/practice/${ANCHOR_EXERCISE_ID}`}>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{anchor?.title}</CardTitle>
              <CardDescription>{anchor?.description}</CardDescription>
              {anchor?.whenHelps && (
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">When it helps: </span>
                  {anchor.whenHelps}
                </p>
              )}
            </CardHeader>
          </Card>
        </Link>
      </main>
    </>
  );
}