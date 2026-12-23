"use client";

import Link from "next/link";
import { useState } from "react";
import { BodyScanScene } from "@/components/practices/body-scan-scene";
import { SiteHeader } from "@/components/site-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function BodyScanPage() {
  const [progress, setProgress] = useState(0);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-lg flex-1 flex-col gap-6 px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle>Body scan</CardTitle>
            <CardDescription>
              Move the line slowly from toes to head. Notice each region without trying to fix or
              relax on command.
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[28.5rem]">
            <BodyScanScene progress={progress} onProgressChange={setProgress} />
          </CardContent>
        </Card>
        <div className="flex gap-2">
          <Button variant="secondary" className="flex-1" onClick={() => setProgress(0)}>
            Start at toes
          </Button>
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
            Back home
          </Link>
        </div>
      </main>
    </>
  );
}