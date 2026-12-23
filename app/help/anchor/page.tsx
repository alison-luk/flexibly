import Link from "next/link";
import { ANCHOR_EXERCISES } from "@/content/exercises/anchors";
import { SiteHeader } from "@/components/site-header";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AnchorHubPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <h1 className="text-2xl font-semibold">Drop anchor</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          Acknowledge · connect with body · engage with the world.
        </p>
        <div className="flex flex-col gap-3">
          {ANCHOR_EXERCISES.map((e) => (
            <Link key={e.id} href={`/practice/${e.id}`}>
              <Card>
                <CardHeader>
                  <div className="flex flex-wrap gap-2">
                    <CardTitle className="text-base">{e.title}</CardTitle>
                    <span className="text-xs text-muted-foreground">{e.durationLabel}</span>
                    {e.tags?.map((t) => (
                      <Badge key={t} variant="secondary">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <CardDescription>{e.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}