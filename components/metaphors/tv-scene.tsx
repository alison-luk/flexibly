"use client";

import { Button } from "@/components/ui/button";
import { SceneFrame } from "@/components/scene-frame";
import { useState } from "react";

type Props = { onOff?: () => void };

export function TvScene({ onOff }: Props) {
  const [on, setOn] = useState(true);
  const [ch, setCh] = useState(0);
  const shows = ["I'm not enough", "What if…", "Old rerun"];

  function powerOff() {
    setOn(false);
    onOff?.();
  }

  return (
    <div className="space-y-2">
      <SceneFrame layoutClassName="h-36 w-full">
        <svg viewBox="0 0 360 140" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="360" height="140" fill="oklch(0.96 0.025 240 / 0.3)" />
          <rect
            x="70"
            y="20"
            width="220"
            height="100"
            rx="10"
            fill="oklch(0.88 0.05 280 / 0.9)"
            stroke="oklch(0.72 0.07 275 / 0.35)"
            strokeWidth={1.5}
          />
          <rect
            x="82"
            y="32"
            width="196"
            height="76"
            rx={4}
            fill={on ? "oklch(0.99 0.02 285 / 0.95)" : "oklch(0.9 0.03 280 / 0.6)"}
          />
          <text x="180" y="75" textAnchor="middle" fontSize="11" fill="oklch(0.42 0.05 275)">
            {on ? shows[ch] : "Screen off — you're still here"}
          </text>
        </svg>
      </SceneFrame>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setCh((c) => (c + 1) % 3)}>
          Channel
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={powerOff}>
          Power off
        </Button>
      </div>
    </div>
  );
}