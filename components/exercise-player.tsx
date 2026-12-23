"use client";

import { useMemo, useState } from "react";
import type { Exercise, MetaphorAction } from "@/lib/types";
import { MetaphorPlayer } from "@/components/metaphors/metaphor-player";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { logExercise } from "@/lib/store";

type Props = {
  exercise: Exercise;
  onFinish?: () => void;
};

export function ExercisePlayer({ exercise, onFinish }: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const [fields, setFields] = useState<Record<string, string | number>>({});
  const [metaphorDone, setMetaphorDone] = useState<Partial<Record<MetaphorAction, boolean>>>({});
  const [timerLeft, setTimerLeft] = useState<number | null>(null);

  const step = exercise.steps[stepIndex];
  const isLast = stepIndex >= exercise.steps.length - 1;

  const canContinue = useMemo(() => {
    if (!step || step.type !== "metaphorInteract" || !step.requiredAction) return true;
    return Boolean(metaphorDone[step.requiredAction]);
  }, [step, metaphorDone]);

  function setField(key: string, value: string | number) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  function next() {
    if (step?.type === "timer" && timerLeft !== null && timerLeft > 0) return;
    if (!canContinue) return;
    if (isLast) {
      const hooked = typeof fields.hooked === "number" ? fields.hooked : undefined;
      const present = typeof fields.present === "number" ? fields.present : undefined;
      logExercise(exercise.id, { hooked, present });
      onFinish?.();
      return;
    }
    setStepIndex((i) => i + 1);
    setTimerLeft(null);
  }

  function back() {
    setStepIndex((i) => Math.max(0, i - 1));
    setTimerLeft(null);
  }

  if (!step) return null;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-muted-foreground">
        Step {stepIndex + 1} of {exercise.steps.length}
      </p>

      {step.type === "text" && (
        <div className="space-y-2">
          {step.title && <h3 className="font-semibold">{step.title}</h3>}
          <p className="text-sm leading-relaxed">{step.body}</p>
        </div>
      )}

      {step.type === "input" && (
        <div className="space-y-2">
          <Label htmlFor={step.field}>{step.label}</Label>
          {step.multiline ? (
            <Textarea
              id={step.field}
              value={String(fields[step.field] ?? "")}
              onChange={(e) => setField(step.field, e.target.value)}
              placeholder={step.placeholder}
            />
          ) : (
            <Input
              id={step.field}
              value={String(fields[step.field] ?? "")}
              onChange={(e) => setField(step.field, e.target.value)}
              placeholder={step.placeholder}
            />
          )}
        </div>
      )}

      {step.type === "slider" && (
        <div className="space-y-3">
          <Label>{step.label}</Label>
          <Slider
            min={step.min ?? 0}
            max={step.max ?? 10}
            value={[Number(fields[step.field] ?? step.min ?? 0)]}
            onValueChange={(v) =>
              setField(step.field, Array.isArray(v) ? v[0] : v)
            }
          />
          <p className="text-sm font-medium">{fields[step.field] ?? step.min ?? 0}</p>
        </div>
      )}

      {step.type === "rating" && (
        <div className="space-y-3">
          <Label>{step.label}</Label>
          <Slider
            min={step.min ?? 0}
            max={step.max ?? 10}
            value={[Number(fields[step.field] ?? 5)]}
            onValueChange={(v) =>
              setField(step.field, Array.isArray(v) ? v[0] : v)
            }
          />
          <p className="text-sm font-medium">{fields[step.field] ?? 5} / {step.max ?? 10}</p>
        </div>
      )}

      {step.type === "choice" && (
        <div className="space-y-2">
          <Label>{step.label}</Label>
          <div className="flex flex-col gap-2">
            {step.options.map((o) => (
              <Button
                key={o.value}
                type="button"
                variant={fields[step.field] === o.value ? "default" : "secondary"}
                onClick={() => setField(step.field, o.value)}
              >
                {o.label}
              </Button>
            ))}
          </div>
        </div>
      )}

      {step.type === "timer" && (
        <TimerStep
          seconds={step.seconds}
          label={step.label}
          timerLeft={timerLeft}
          onStart={() => setTimerLeft(step.seconds)}
          onTick={setTimerLeft}
        />
      )}

      {step.type === "metaphorInteract" && (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{step.hint}</p>
          <MetaphorPlayer
            metaphor={step.metaphor}
            requiredAction={step.requiredAction}
            onActionComplete={(action) =>
              setMetaphorDone((m) => ({ ...m, [action]: true }))
            }
          />
        </div>
      )}

      <div className="flex gap-2">
        {stepIndex > 0 && (
          <Button type="button" variant="secondary" onClick={back}>
            Back
          </Button>
        )}
        <Button type="button" className="flex-1" disabled={!canContinue} onClick={next}>
          {isLast ? "Finish" : "Continue"}
        </Button>
      </div>
    </div>
  );
}

function TimerStep({
  seconds,
  label,
  timerLeft,
  onStart,
  onTick,
}: {
  seconds: number;
  label: string;
  timerLeft: number | null;
  onStart: () => void;
  onTick: (n: number | null) => void;
}) {
  const [running, setRunning] = useState(false);

  function start() {
    onStart();
    setRunning(true);
    let left = seconds;
    const id = window.setInterval(() => {
      left -= 1;
      onTick(left);
      if (left <= 0) {
        window.clearInterval(id);
        setRunning(false);
      }
    }, 1000);
  }

  return (
    <div className="space-y-2">
      <p className="font-medium">{label}</p>
      <p className="text-2xl font-semibold tabular-nums">
        {timerLeft === null ? seconds : timerLeft}s
      </p>
      <Button type="button" variant="secondary" disabled={running} onClick={start}>
        Start timer
      </Button>
    </div>
  );
}