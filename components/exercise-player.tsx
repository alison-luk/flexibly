"use client";

import { useEffect, useMemo, useState } from "react";
import { AnchorScene } from "@/components/metaphors/anchor-scene";
import type { Exercise, ExerciseStep, MetaphorAction } from "@/lib/types";
import { MetaphorPlayer } from "@/components/metaphors/metaphor-player";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { addAction, addGoal, addValue, logExercise, readState } from "@/lib/store";

type Props = {
  exercise: Exercise;
  onFinish?: () => void;
};

export function ExercisePlayer({ exercise, onFinish }: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const [fields, setFields] = useState<Record<string, string | number | string[]>>({});
  const [metaphorDone, setMetaphorDone] = useState<Partial<Record<MetaphorAction, boolean>>>({});
  const [timerLeft, setTimerLeft] = useState<number | null>(null);
  const [anchorDropped, setAnchorDropped] = useState(false);

  const step = exercise.steps[stepIndex];

  useEffect(() => {
    setTimerLeft(null);
    setAnchorDropped(false);
  }, [stepIndex]);
  const isLast = stepIndex >= exercise.steps.length - 1;

  const canContinue = useMemo(() => {
    if (!step) return true;
    if (step.type === "metaphorInteract" && step.requiredAction) {
      return Boolean(metaphorDone[step.requiredAction]);
    }
    if (step.type === "timer" && timerLeft !== null && timerLeft > 0) return false;
    if (step.type === "anchorTimer") return timerLeft === 0;
    if (step.type === "input") {
      return String(fields[step.field] ?? "").trim().length > 0;
    }
    if (step.type === "saveValue") {
      return String(fields[step.statementField] ?? "").trim().length > 0;
    }
    if (step.type === "saveAction") {
      return (
        String(fields[step.titleField] ?? "").trim().length > 0 &&
        readState().values.some((v) => !v.archived)
      );
    }
    if (step.type === "saveGoal") {
      return String(fields[step.titleField] ?? "").trim().length > 0;
    }
    return true;
  }, [step, metaphorDone, timerLeft, fields]);

  function setField(key: string, value: string | number | string[]) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  function toggleChecklist(field: string, value: string, checked: boolean) {
    const prev = fields[field];
    const list = Array.isArray(prev) ? [...prev] : [];
    if (checked && !list.includes(value)) list.push(value);
    if (!checked) {
      const i = list.indexOf(value);
      if (i >= 0) list.splice(i, 1);
    }
    setField(field, list);
  }

  function runSaveStep(s: ExerciseStep) {
    if (s.type === "saveValue") {
      const statement = String(fields[s.statementField] ?? "").trim();
      if (!statement) return false;
      const domainId = s.domainField
        ? String(fields[s.domainField] ?? "relationships")
        : "relationships";
      addValue({
        domainId,
        statement,
        importance: s.importanceField
          ? Number(fields[s.importanceField] ?? 8)
          : 8,
        alignmentToday: s.alignmentField
          ? Number(fields[s.alignmentField] ?? 5)
          : 5,
      });
      return true;
    }
    if (s.type === "saveGoal") {
      const title = String(fields[s.titleField] ?? "").trim();
      if (!title) return false;
      const state = readState();
      const valueId = s.valueIdField
        ? String(fields[s.valueIdField] ?? "")
        : s.useLatestValue
          ? [...state.values].reverse().find((v) => !v.archived)?.id
          : state.values[0]?.id;
      if (!valueId) return false;
      addGoal({ valueId, title, status: "active" });
      return true;
    }
    if (s.type === "saveAction") {
      const title = String(fields[s.titleField] ?? "").trim();
      if (!title) return false;
      const state = readState();
      const valueId = s.useLatestValue
        ? [...state.values].reverse().find((v) => !v.archived)?.id
        : state.values.find((v) => !v.archived)?.id;
      if (!valueId) return false;
      addAction({ valueId, title, dueToday: s.dueToday ?? false });
      return true;
    }
    return true;
  }

  function next() {
    if (!step || !canContinue) return;
    if (
      step.type === "saveValue" ||
      step.type === "saveGoal" ||
      step.type === "saveAction"
    ) {
      if (!runSaveStep(step)) return;
    }
    if (isLast) {
      const hooked = typeof fields.hooked === "number" ? fields.hooked : undefined;
      const present = typeof fields.present === "number" ? fields.present : undefined;
      const ratings = { hooked, present };
      logExercise(exercise.id, ratings);
      onFinish?.();
      return;
    }
    setStepIndex((i) => i + 1);
  }

  function back() {
    setStepIndex((i) => Math.max(0, i - 1));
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
          <p className="text-sm font-medium">
            {fields[step.field] ?? 5} / {step.max ?? 10}
          </p>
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

      {step.type === "checklist" && (
        <div className="space-y-3">
          <Label>{step.label}</Label>
          <ul className="space-y-2">
            {step.options.map((o) => {
              const raw = fields[step.field];
              const selected = Array.isArray(raw) ? raw.includes(o.value) : false;
              return (
                <li key={o.value} className="flex items-center gap-2">
                  <Checkbox
                    checked={selected}
                    onCheckedChange={(c) =>
                      toggleChecklist(step.field, o.value, c === true)
                    }
                  />
                  <span className="text-sm">{o.label}</span>
                </li>
              );
            })}
          </ul>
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

      {step.type === "anchorTimer" && (
        <div className="space-y-4">
          {step.title && <h3 className="font-semibold">{step.title}</h3>}
          <p className="text-sm leading-relaxed">{step.body}</p>
          <AnchorScene
            dropped={anchorDropped}
            onDrop={() => {
              if (timerLeft !== null && timerLeft > 0) return;
              setAnchorDropped(true);
              setMetaphorDone((m) => ({ ...m, "drop-anchor": true }));
              setTimerLeft(step.seconds);
            }}
          />
          <TimerStep
            seconds={step.seconds}
            label={step.label}
            timerLeft={timerLeft}
            onStart={() => {
              setAnchorDropped(true);
              setMetaphorDone((m) => ({ ...m, "drop-anchor": true }));
              setTimerLeft(step.seconds);
            }}
            onTick={setTimerLeft}
          />
          {timerLeft !== null && timerLeft > 0 && (
            <p className="text-xs font-medium text-primary">Timer running… Continue when it ends.</p>
          )}
          {timerLeft === null && (
            <p className="text-xs text-muted-foreground">Tap the anchor or press Start.</p>
          )}
        </div>
      )}

      {step.type === "metaphorInteract" && (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{step.hint}</p>
          {step.requiredAction && !metaphorDone[step.requiredAction] && (
            <p className="text-xs font-medium text-primary">
              Complete the scene above, then Continue.
            </p>
          )}
          <MetaphorPlayer
            metaphor={step.metaphor}
            requiredAction={step.requiredAction}
            fieldValues={fields}
            onActionComplete={(action) =>
              setMetaphorDone((m) => ({ ...m, [action]: true }))
            }
          />
        </div>
      )}

      {(step.type === "saveValue" || step.type === "saveGoal" || step.type === "saveAction") && (
        <p className="text-sm text-muted-foreground">
          Tap continue to save to your device.
        </p>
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
      <Button type="button" disabled={running} onClick={start}>
        Start timer
      </Button>
    </div>
  );
}