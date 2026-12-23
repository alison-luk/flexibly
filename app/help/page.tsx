import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const QUICK_PRACTICES = [
  {
    href: "/practice/body-scan",
    title: "Body scan",
    description: "Scan from toes to head with a moving line.",
  },
  {
    href: "/practice/spotlight",
    title: "Spotlight",
    description: "Place a feeling in the light and widen the beam.",
  },
];

export default function HelpPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-lg flex-1 flex-col gap-6 px-4 py-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Help now</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Grounding and acceptance practices you can use in a few minutes.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {QUICK_PRACTICES.map((p) => (
            <Card key={p.href}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{p.title}</CardTitle>
                <CardDescription>{p.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={p.href} className={cn(buttonVariants({ size: "sm" }))}>
                  Start
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        <Link href="/" className={cn(buttonVariants({ variant: "ghost" }))}>
          Back home
        </Link>
      </main>
    </>
  );
}