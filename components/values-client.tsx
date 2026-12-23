"use client";

import { type ReactNode, useState } from "react";
import { DOMAIN_OPTIONS, type ValueEntry } from "@/lib/types";
import { addValue, setPinnedValue, updateValue } from "@/lib/store";
import { useAppStore } from "@/hooks/use-app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ValuesClient() {
  const { values } = useAppStore();
  const active = values.filter((v: ValueEntry) => !v.archived);

  return (
    <div className="space-y-6">
      <AddValueDialog />
      {active.length === 0 ? (
        <p className="text-sm text-muted-foreground">No values yet — add what matters in your words.</p>
      ) : (
        <ul className="space-y-3">
          {active.map((v: ValueEntry) => (
            <li key={v.id}>
              <ValueCard id={v.id} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AddValueDialog() {
  const [open, setOpen] = useState(false);
  const [domainId, setDomainId] = useState("relationships");
  const [customDomainLabel, setCustomDomain] = useState("");
  const [statement, setStatement] = useState("");
  const [importance, setImportance] = useState(8);
  const [alignment, setAlignment] = useState(5);

  function save() {
    if (!statement.trim()) return;
    addValue({
      domainId,
      customDomainLabel: domainId === "other" ? customDomainLabel : undefined,
      statement: statement.trim(),
      importance,
      alignmentToday: alignment,
    });
    setOpen(false);
    setStatement("");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button type="button">Add value</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New value</DialogTitle>
        </DialogHeader>
        <ValueFormFields
          domainId={domainId}
          setDomainId={setDomainId}
          customDomainLabel={customDomainLabel}
          setCustomDomain={setCustomDomain}
          statement={statement}
          setStatement={setStatement}
          importance={importance}
          setImportance={setImportance}
          alignment={alignment}
          setAlignment={setAlignment}
          onSave={save}
        />
      </DialogContent>
    </Dialog>
  );
}

function ValueCard({ id }: { id: string }) {
  const { values, preferences } = useAppStore();
  const v = values.find((x: ValueEntry) => x.id === id);
  const [editOpen, setEditOpen] = useState(false);
  if (!v) return null;
  const domain =
    DOMAIN_OPTIONS.find((d) => d.id === v.domainId)?.label ?? v.customDomainLabel ?? "Value";
  const gap = v.importance - v.alignmentToday;
  const pinned = preferences.pinnedValueId === v.id;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{domain}</CardTitle>
        <p className="text-sm">{v.statement}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-xs text-muted-foreground">
          Importance {v.importance}/10 · Lived {v.alignmentToday}/10 · Gap {gap}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="secondary" onClick={() => setEditOpen(true)}>
            Edit
          </Button>
          <Button
            type="button"
            size="sm"
            variant={pinned ? "default" : "outline"}
            onClick={() => setPinnedValue(pinned ? undefined : v.id)}
          >
            {pinned ? "Pinned on home" : "Pin to home"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => updateValue(v.id, { archived: true })}
          >
            Archive
          </Button>
        </div>
      </CardContent>
      <EditValueDialog value={v} open={editOpen} onOpenChange={setEditOpen} />
    </Card>
  );
}

function EditValueDialog({
  value,
  open,
  onOpenChange,
}: {
  value: ValueEntry;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const [domainId, setDomainId] = useState(value.domainId);
  const [customDomainLabel, setCustomDomain] = useState(value.customDomainLabel ?? "");
  const [statement, setStatement] = useState(value.statement);
  const [importance, setImportance] = useState(value.importance);
  const [alignment, setAlignment] = useState(value.alignmentToday);

  function save() {
    if (!statement.trim()) return;
    updateValue(value.id, {
      domainId,
      customDomainLabel: domainId === "other" ? customDomainLabel : undefined,
      statement: statement.trim(),
      importance,
      alignmentToday: alignment,
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit value</DialogTitle>
        </DialogHeader>
        <ValueFormFields
          domainId={domainId}
          setDomainId={setDomainId}
          customDomainLabel={customDomainLabel}
          setCustomDomain={setCustomDomain}
          statement={statement}
          setStatement={setStatement}
          importance={importance}
          setImportance={setImportance}
          alignment={alignment}
          setAlignment={setAlignment}
          onSave={save}
        />
      </DialogContent>
    </Dialog>
  );
}

function ValueFormFields(props: {
  domainId: string;
  setDomainId: (s: string) => void;
  customDomainLabel: string;
  setCustomDomain: (s: string) => void;
  statement: string;
  setStatement: (s: string) => void;
  importance: number;
  setImportance: (n: number) => void;
  alignment: number;
  setAlignment: (n: number) => void;
  onSave: () => void;
}) {
  return (
    <div className="space-y-4">
      <DomainPicker domainId={props.domainId} setDomainId={props.setDomainId} />
      {props.domainId === "other" && (
        <Input
          placeholder="Custom area"
          value={props.customDomainLabel}
          onChange={(e) => props.setCustomDomain(e.target.value)}
        />
      )}
      <div className="space-y-2">
        <Label>Value statement</Label>
        <Textarea
          value={props.statement}
          onChange={(e) => props.setStatement(e.target.value)}
          placeholder="What kind of person do you want to be here?"
          rows={3}
        />
      </div>
      <SliderField label="Importance" value={props.importance} onChange={props.setImportance} />
      <SliderField label="Lived this week" value={props.alignment} onChange={props.setAlignment} />
      <Button type="button" onClick={props.onSave}>
        Save
      </Button>
    </div>
  );
}

function DomainPicker({
  domainId,
  setDomainId,
}: {
  domainId: string;
  setDomainId: (s: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {DOMAIN_OPTIONS.map((d) => (
        <Button
          key={d.id}
          type="button"
          size="sm"
          variant={domainId === d.id ? "default" : "secondary"}
          onClick={() => setDomainId(d.id)}
        >
          {d.label}
        </Button>
      ))}
    </div>
  );
}

function SliderField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <SliderGroup label={label} value={value}>
      <Slider
        min={0}
        max={10}
        value={[value]}
        onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
      />
    </SliderGroup>
  );
}

function SliderGroup({
  label,
  value,
  children,
}: {
  label: string;
  value: number;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <Label>{label}</Label>
        <span>{value}/10</span>
      </div>
      {children}
    </div>
  );
}