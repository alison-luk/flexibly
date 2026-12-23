"use client";

import Link from "next/link";
import { useState } from "react";
import { SpotlightScene } from "@/components/practices/spotlight-scene";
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

export default function SpotlightPage() {
  const [feeling, setFeeling] = useState("");
  const [openness, setOpenness] = useState(45);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-lg flex-1 flex-col gap-6 px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle>Spotlight</CardTitle>
            <CardDescription>
              Put a feeling in the light — not to judge or eliminate it, but to see it clearly and
              make a little space around it.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SpotlightScene
              feeling={feeling}
              onFeelingChange={setFeeling}
              openness={openness}
              onOpennessChange={setOpenness}
            />
          </CardContent>
        </Card>
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
          Back home
        </Link>
      </main>
    </>
  );
}