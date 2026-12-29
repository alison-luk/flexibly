"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { completeOnboarding } from "@/lib/store";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function WelcomeFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [safetyOk, setSafetyOk] = useState(false);

  function finish(path: string) {
    completeOnboarding(safetyOk);
    router.push(path);
  }

  return (
    <div className="flex flex-col gap-6">
      {step === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Welcome to Flexibly</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed">
            <p>
              A calm space to practice ACT-inspired skills: unhook from thoughts, make room for
              feelings, and move toward what matters.
            </p>
            <p className="text-muted-foreground">
              This is not therapy or crisis care. Everything you write stays on this device.
            </p>
            <Button type="button" onClick={() => setStep(1)}>
              Continue
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Safety first</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <p className="leading-relaxed text-muted-foreground">
              If you are in danger or might harm yourself or others, contact local emergency
              services or a crisis line in your country before using this app.
            </p>
            <label className="flex cursor-pointer items-start gap-2">
              <Checkbox
                checked={safetyOk}
                onCheckedChange={(c) => setSafetyOk(c === true)}
              />
              <span>I understand this app supports everyday skills, not emergency care.</span>
            </label>
            <div className="flex gap-2">
              <Button type="button" variant="secondary" onClick={() => setStep(0)}>
                Back
              </Button>
              <Button type="button" disabled={!safetyOk} onClick={() => setStep(2)}>
                Continue
              </Button>
            </div>
            <Link href="/resources" className={cn(buttonVariants({ variant: "link", size: "sm" }), "px-0")}>
              Read full disclaimer
            </Link>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Where would you like to start?</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button type="button" onClick={() => finish(`/practice/anchor?run=${Date.now()}`)}>
              Drop anchor
            </Button>
            <Button type="button" variant="secondary" onClick={() => finish("/learn/happiness-trap")}>
              Learn path — happiness trap lesson
            </Button>
            <Button type="button" variant="outline" onClick={() => finish("/")}>
              Go to home dashboard
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}