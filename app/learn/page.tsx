import Link from "next/link";
import { LEARN_MODULES } from "@/content/modules";
import { SiteHeader } from "@/components/site-header";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LearnPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-6">
        <h1 className="text-2xl font-semibold">Learn path</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          Short lessons on ACT skills — about 10 minutes each.
        </p>
        <ol className="flex flex-col gap-3">
          {LEARN_MODULES.map((m, i) => (
            <li key={m.slug}>
              <Link href={`/learn/${m.slug}`}>
                <Card>
                  <CardHeader>
                    <p className="text-xs font-medium text-muted-foreground">Lesson {i + 1}</p>
                    <CardTitle className="text-lg">{m.title}</CardTitle>
                    <CardDescription>{m.summary}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}