import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const PRACTICES = [
  {
    href: "/practice/body-scan",
    title: "Body scan",
    description: "Toes to head — drag the scan line up the body.",
    tag: "Open up",
  },
  {
    href: "/practice/spotlight",
    title: "Spotlight",
    description: "Name a feeling and put it in the light.",
    tag: "Acceptance",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-lg flex-1 flex-col gap-6 px-4 py-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Practice</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            ACT-inspired skills for psychological flexibility. Not a substitute for professional
            care.
          </p>
        </div>
        <div className="grid gap-3">
          {PRACTICES.map((p) => (
            <Link key={p.href} href={p.href} className="block transition-opacity hover:opacity-90">
              <Card className="h-full">
                <CardHeader>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {p.tag}
                  </p>
                  <CardTitle className="text-lg">{p.title}</CardTitle>
                  <CardDescription>{p.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}