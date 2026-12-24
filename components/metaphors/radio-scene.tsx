"use client";

import { Label } from "@/components/ui/label";
import { SceneFrame } from "@/components/scene-frame";
import { useState } from "react";

type Props = { onOff?: () => void };

export function RadioScene({ onOff }: Props) {
  const [on, setOn] = useState(true);

  return (
    <div className="space-y-2">
      <SceneFrame layoutClassName="h-36 w-full">
        <svg viewBox="0 0 360 140" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="360" height="140" fill="oklch(0.97 0.02 295 / 0.25)" />
          <rect
            x="80"
            y="30"
            width="200"
            height="80"
            rx="12"
            fill="oklch(0.9 0.04 280 / 0.85)"
            stroke="oklch(0.75 0.06 275 / 0.35)"
            strokeWidth={1.5}
          />
          <circle
            cx="120"
            cy="70"
            r="28"
            fill="oklch(0.99 0.015 280)"
            stroke="oklch(0.7 0.08 275 / 0.4)"
            strokeWidth={1.5}
          />
          <text x="120" y="75" textAnchor="middle" fontSize="10" fill="oklch(0.5 0.06 275)">
            Worry FM
          </text>
          {on && (
            <>
              <path
                d="M200 50 Q210 40 220 50"
                stroke="oklch(0.62 0.1 275)"
                strokeWidth={2}
                fill="none"
              />
              <path
                d="M260 50 Q275 35 290 50"
                stroke="oklch(0.62 0.1 275)"
                strokeWidth={2}
                fill="none"
              />
            </>
          )}
        </svg>
      </SceneFrame>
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