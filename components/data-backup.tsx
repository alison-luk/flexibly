"use client";

import { useRef, useState } from "react";
import { exportStateJson, importStateJson } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function DataBackup() {
  const [message, setMessage] = useState<string | null>(null);
  const [importText, setImportText] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  function exportFile() {
    const blob = new Blob([exportStateJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `flexibly-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Download started.");
  }

  function importFromText() {
    const ok = importStateJson(importText);
    setMessage(ok ? "Import successful — reload if views look stale." : "Import failed. Check JSON.");
  }

  function onFile(file: File | null) {
    if (!file) return;
    file.text().then((t) => {
      setImportText(t);
      const ok = importStateJson(t);
      setMessage(ok ? "Import from file successful." : "Import failed.");
    });
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Export or import values, goals, actions, and progress (JSON). Keep backups private.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" onClick={exportFile}>
          Download backup
        </Button>
        <Button type="button" variant="outline" onClick={() => fileRef.current?.click()}>
          Import file
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
        />
      </div>
      <Textarea
        rows={4}
        value={importText}
        onChange={(e) => setImportText(e.target.value)}
        placeholder="Paste backup JSON to import"
      />
      <Button type="button" size="sm" onClick={importFromText} disabled={!importText.trim()}>
        Import from text
      </Button>
      {message && <p className="text-xs text-muted-foreground">{message}</p>}
    </div>
  );
}