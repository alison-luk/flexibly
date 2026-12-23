"use client";

import { Label } from "@/components/ui/label";
import { useState } from "react";

type Props = { onOff?: () => void };

export function RadioScene({ onOff }: Props) {
  const [on, setOn] = useState(true);

  return (
    <div className="space-y-2">
      <svg viewBox="0 0 360 140" className="h-36 w-full rounded-lg bg-muted/50">
        <rect x="80" y="30" width="200" height="80" rx="8" className="fill-muted" />
        <circle cx="120" cy="70" r="28" className="fill-background stroke-border" />
        <text x="120" y="75" textAnchor="middle" fontSize="10" className="fill-muted-foreground">
          Worry FM
        </text>
        {on && (
          <>
            <path d="M200 50 Q210 40 220 50" className="stroke-primary" fill="none" />
            <path d="M260 50 Q275 35 290 50" className="stroke-primary" fill="none" />
          </>
        )}
      </svg>
      <div className="flex items-center gap-2">
        <Label htmlFor="radio-power">Power</Label>
        <input
          id="radio-power"
          type="checkbox"
          checked={on}
          onChange={(e) => {
            const next = e.target.checked;
            setOn(next);
            if (!next) onOff?.();
          }}
        />
        <span className="text-sm text-muted-foreground">{on ? "On" : "Off"}</span>
      </div>
    </div>
  );
}