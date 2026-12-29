import Link from "next/link";
import { TROUBLESHOOTING_CARDS } from "@/content/help/troubleshooting";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function TroubleshootingPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-6">
        <h1 className="text-2xl font-semibold">Troubleshooting</h1>
        <p className="text-sm text-muted-foreground">
          When a practice isn&apos;t landing, try one of these gentle pivots.
        </p>
        <ul className="flex flex-col gap-3">
          {TROUBLESHOOTING_CARDS.map((card) => (
            <li key={card.id}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{card.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>{card.body}</p>
                  {card.exerciseId && (
                    <Link
                      href={`/practice/${card.exerciseId}`}
                      className={cn(buttonVariants({ size: "sm" }))}
                    >
                      Try suggested practice
                    </Link>
                  )}
                  {card.href && (
                    <Link href={card.href} className={cn(buttonVariants({ size: "sm", variant: "secondary" }))}>
                      Open resource
                    </Link>
                  )}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
        <Link href="/resources" className={cn(buttonVariants({ variant: "ghost" }))}>
          Back to resources
        </Link>
      </main>
    </>
  );
}