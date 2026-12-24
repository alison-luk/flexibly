"use client";

import { Button } from "@/components/ui/button";
import { SceneFrame } from "@/components/scene-frame";
import { useState } from "react";

type Props = {
  dippedIn?: boolean;
  onDragOut?: () => void;
};

export function FishStreamScene({ onDragOut }: Props) {
  const [pos, setPos] = useState(0.5);
  const dipped = pos < 0.45;

  return (
    <div className="space-y-2">
      <SceneFrame layoutClassName="h-40 w-full touch-pan-x">
        <svg
          viewBox="0 0 360 160"
          className="absolute inset-0 h-full w-full"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            setPos(Math.max(0, Math.min(1, x)));
          }}
          role="img"
          aria-label="Fish beside stream"
        >
          <rect width="360" height="160" fill="oklch(0.96 0.02 160 / 0.35)" />
          <rect x="0" y="68" width="360" height="92" rx="8" fill="oklch(0.82 0.1 230 / 0.45)" />
          <path
            d="M0 95 Q90 88 180 94 T360 90"
            fill="none"
            stroke="oklch(1 0 0 / 0.35)"
            strokeWidth="2"
          />
          <ellipse
            cx={80 + pos * 200}
            cy={dipped ? 100 : 52}
            rx="26"
            ry="14"
            fill="oklch(0.72 0.12 275)"
          />
          <ellipse
            cx={68 + pos * 200}
            cy={dipped ? 100 : 52}
            rx="6"
            ry="4"
            fill="oklch(0.95 0.02 280)"
          />
          <text x="180" y="148" textAnchor="middle" fill="oklch(0.48 0.05 275)" style={{ fontSize: 12 }}>
            {dipped ? "In the stream" : "Beside the stream"}
          </text>
        </svg>
      </SceneFrame>
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setPos(0.2)}>
          Dipped in
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            setPos(0.85);
            onDragOut?.();
          }}
        >
          Beside stream
        </Button>
      </div>
    </div>
  );
}