"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { recommendAnchor, type SituationChoice, type TimeChoice } from "@/lib/anchor-chooser";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const TIMES: { id: TimeChoice; label: string }[] = [
  { id: "30s", label: "~30s" },
  { id: "2min", label: "~2 min" },
  { id: "5min", label: "~5 min" },
];

const SITUATIONS: { id: SituationChoice; label: string }[] = [
  { id: "alone", label: "Alone" },
  { id: "public", label: "Public / discreet" },
  { id: "anxiety", label: "Anxious" },
  { id: "numb", label: "Spaced out" },
  { id: "racing", label: "Racing thoughts" },
  { id: "sleep", label: "Can’t sleep" },
];

export function HelpChooser() {
  const [time, setTime] = useState<TimeChoice>("2min");
  const [situation, setSituation] = useState<SituationChoice>("alone");
  const router = useRouter();

  return (
    <div className="space-y-4 rounded-xl border p-4">
      <div className="space-y-2">
        <Label>How much time?</Label>
        <div className="flex flex-wrap gap-2">
          {TIMES.map((t) => (
            <Button
              key={t.id}
              type="button"
              size="sm"
              variant={time === t.id ? "default" : "secondary"}
              onClick={() => setTime(t.id)}
            >
              {t.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label>What’s going on?</Label>
        <div className="flex flex-wrap gap-2">
          {SITUATIONS.map((s) => (
            <Button
              key={s.id}
              type="button"
              size="sm"
              variant={situation === s.id ? "default" : "secondary"}
              onClick={() => setSituation(s.id)}
            >
              {s.label}
            </Button>
          ))}
        </div>
      </div>
      <Button
        type="button"
        className="w-full"
        onClick={() =>
          router.push(`/practice/${recommendAnchor(time, situation)}?run=${Date.now()}`)
        }
      >
        Drop anchor
      </Button>
    </div>
  );
}