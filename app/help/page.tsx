import Link from "next/link";
import { ANCHOR_EXERCISES } from "@/content/exercises/anchors";
import { HelpChooser } from "@/components/help-chooser";
import { HelpFavorites, HelpRecentlyHelped } from "@/components/help-extras";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function HelpPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-lg flex-col gap-6 px-4 py-6">
        <div>
          <h1 className="text-2xl font-semibold">Help now</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Grounding when you need it — pick a path or browse anchors.
          </p>
        </div>
        <HelpChooser />
        <div>
          <h2 className="mb-2 text-lg font-semibold">Favorites</h2>
          <HelpFavorites />
        </div>
        <div>
          <h2 className="mb-2 text-lg font-semibold">Recently helped</h2>
          <HelpRecentlyHelped />
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Troubleshooting</h2>
            <Link href="/help/troubleshooting" className={cn(buttonVariants({ variant: "link", size: "sm" }), "px-0")}>
              View all
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            Stuck? Browse gentle pivots when a practice isn&apos;t landing.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-semibold">Quick acceptance</h2>
          <div className="grid gap-2">
            <Link href="/practice/body-scan" className={cn(buttonVariants({ variant: "secondary" }), "justify-start")}>
              Body scan
            </Link>
            <Link href="/practice/spotlight" className={cn(buttonVariants({ variant: "secondary" }), "justify-start")}>
              Spotlight on a feeling
            </Link>
          </div>
        </div>
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">All anchors</h2>
            <Link href="/help/anchor" className={cn(buttonVariants({ variant: "link", size: "sm" }), "px-0")}>
              Full hub
            </Link>
          </div>
          <ul className="flex flex-col gap-2">
            {ANCHOR_EXERCISES.map((m) => (
              <li key={m.id}>
                <Link href={`/practice/${m.id}`}>
                  <Card>
                    <CardHeader className="py-3">
                      <AnchorRow title={m.title} duration={m.durationLabel} tags={m.tags} />
                      <CardDescription className="text-xs">{m.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link href="/" className={cn(buttonVariants({ variant: "ghost" }))}>
          Back home
        </Link>
      </main>
    </>
  );
}

function AnchorRow({
  title,
  duration,
  tags,
}: {
  title: string;
  duration: string;
  tags?: string[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <CardTitle className="text-base">{title}</CardTitle>
      <span className="text-xs text-muted-foreground">{duration}</span>
      {tags?.map((t) => (
        <Badge key={t} variant="outline">
          {t}
        </Badge>
      ))}
    </div>
  );
}