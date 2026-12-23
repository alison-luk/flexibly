"use client";

import { useState } from "react";
import { useAppStore } from "@/hooks/use-app-store";
import type { ActionEntry, GoalEntry, ValueEntry } from "@/lib/types";
import { addGoal, addAction, completeAction, updateGoal } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function GoalsClient() {
  const { goals, values } = useAppStore();
  const [title, setTitle] = useState("");
  const [valueId, setValueId] = useState(values[0]?.id ?? "");

  function save() {
    if (!title.trim() || !valueId) return;
    addGoal({ valueId, title: title.trim(), status: "active" });
    setTitle("");
  }

  const active = goals.filter((g: GoalEntry) => g.status === "active");

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Add goal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs text-muted-foreground">Milestones that express a value — not who you are.</p>
          <Label htmlFor="goal-value">Linked value</Label>
          <Select value={valueId} onValueChange={(v) => v && setValueId(v)}>
            <SelectTrigger id="goal-value" className="w-full">
              <SelectValue placeholder="Choose value" />
            </SelectTrigger>
            <SelectContent>
              {values.filter((v: ValueEntry) => !v.archived).map((v: ValueEntry) => (
                <SelectItem key={v.id} value={v.id}>
                  {v.statement.slice(0, 40)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Goal title"
          />
          <Button type="button" onClick={save} disabled={!values.length}>
            Save goal
          </Button>
        </CardContent>
      </Card>
      <ul className="space-y-2">
        {active.map((g: GoalEntry) => (
          <li key={g.id}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between py-3">
                <CardTitle className="text-sm font-medium">{g.title}</CardTitle>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => updateGoal(g.id, { status: "done" })}
                >
                  Done
                </Button>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ActionsClient() {
  const { actions, values } = useAppStore();
  const [title, setTitle] = useState("");
  const [valueId, setValueId] = useState(values[0]?.id ?? "");
  const [dueToday, setDueToday] = useState(true);

  function save() {
    if (!title.trim() || !valueId) return;
    addAction({ valueId, title: title.trim(), dueToday });
    setTitle("");
  }

  const open = actions.filter((a: ActionEntry) => !a.completedAt);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Committed action</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Select value={valueId} onValueChange={(v) => v && setValueId(v)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Value" />
            </SelectTrigger>
            <SelectContent>
              {values.filter((v: ValueEntry) => !v.archived).map((v: ValueEntry) => (
                <SelectItem key={v.id} value={v.id}>
                  {v.statement.slice(0, 40)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Smallest next step" />
          <label className="flex items-center gap-2 text-sm">
            <Checkbox checked={dueToday} onCheckedChange={(c) => setDueToday(c === true)} />
            Due today
          </label>
          <Button type="button" onClick={save} disabled={!values.length}>
            Add action
          </Button>
        </CardContent>
      </Card>
      <ul className="space-y-2">
        {open.map((a: ActionEntry) => (
          <li key={a.id}>
            <Card>
              <CardContent className="flex items-center gap-3 py-3">
                <Checkbox
                  checked={false}
                  onCheckedChange={() => completeAction(a.id)}
                  aria-label={`Complete ${a.title}`}
                />
                <span className="text-sm">{a.title}</span>
                {a.dueToday && (
                  <span className="ml-auto text-xs text-muted-foreground">Today</span>
                )}
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}