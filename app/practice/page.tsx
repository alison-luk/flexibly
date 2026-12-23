import Link from "next/link";
import { ALL_EXERCISES } from "@/content/exercises";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PracticeLibraryPage() {
  const grouped = {
    anchor: ALL_EXERCISES.filter((e) => e.category === "anchor"),
    defusion: ALL_EXERCISES.filter((e) => e.category === "defusion"),
    acceptance: ALL_EXERCISES.filter((e) => e.category === "acceptance"),
    lessons: ALL_EXERCISES.filter((e) => e.category === "lesson" || e.category === "values"),
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-lg flex-col gap-8 px-4 py-6">
        <h1 className="text-2xl font-semibold">Practice library</h1>
        <PracticeSection title="Anchor" items={grouped.anchor} />
        <PracticeSection title="Defusion" items={grouped.defusion} />
        <PracticeSection title="Acceptance" items={grouped.acceptance} />
        <section>
          <h2 className="mb-3 text-lg font-semibold">Scenes</h2>
          <PracticeLinks
            items={[
              { id: "body-scan", title: "Body scan", href: "/practice/body-scan", duration: "~5 min" },
              { id: "spotlight", title: "Spotlight", href: "/practice/spotlight", duration: "~3 min" },
            ]}
          />
        </section>
        <PracticeSection title="Learn exercises" items={grouped.lessons} />
      </main>
    </>
  );
}

function PracticeSection({
  title,
  items,
}: {
  title: string;
  items: { id: string; title: string; description: string; durationLabel: string; tags?: string[] }[];
}) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      <div className="flex flex-col gap-3">
        {items.map((e) => (
          <Link key={e.id} href={`/practice/${e.id}`}>
            <Card>
              <CardHeader className="pb-2">
                <PracticeCardTitle title={e.title} tags={e.tags} duration={e.durationLabel} />
                <CardDescription>{e.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}

function PracticeLinks({
  items,
}: {
  items: { id: string; title: string; href: string; duration: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((e) => (
        <Link key={e.id} href={e.href}>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{e.title}</CardTitle>
              <CardDescription>{e.duration}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}

function PracticeCardTitle({
  title,
  tags,
  duration,
}: {
  title: string;
  tags?: string[];
  duration: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <CardTitle className="text-base">{title}</CardTitle>
      <span className="text-xs text-muted-foreground">{duration}</span>
      {tags?.map((t) => (
        <Badge key={t} variant="secondary">
          {t}
        </Badge>
      ))}
    </div>
  );
}