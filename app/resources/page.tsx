import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataBackup } from "@/components/data-backup";
import { cn } from "@/lib/utils";

export default function ResourcesPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg space-y-6 px-4 py-6">
        <h1 className="text-2xl font-semibold">Resources & safety</h1>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Not therapy</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            Flexibly teaches ACT-informed skills for everyday use. It does not diagnose, treat, or
            replace care from a qualified mental health professional.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">If you need urgent help</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            If you are in danger or might harm yourself or others, contact local emergency services
            or a crisis line in your country right away.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>Values, goals, and practice notes are stored only in this browser on your device.</p>
            <DataBackup />
          </CardContent>
        </Card>
        <Link href="/resources/troubleshooting" className={cn(buttonVariants({ variant: "secondary" }))}>
          Practice troubleshooting
        </Link>
        <Link href="/" className={cn(buttonVariants({ variant: "ghost" }))}>
          Back home
        </Link>
      </main>
    </>
  );
}