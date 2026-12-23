"use client";

import { Button } from "@/components/ui/button";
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
      <svg
        viewBox="0 0 360 160"
        className="h-40 w-full touch-pan-x rounded-lg bg-muted/50"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          setPos(Math.max(0, Math.min(1, x)));
        }}
        role="img"
        aria-label="Fish beside stream"
      >
        <rect width="360" height="160" className="fill-muted/30" />
        <rect x="0" y="70" width="360" height="90" className="fill-primary/20" />
        <ellipse cx={80 + pos * 200} cy={dipped ? 100 : 55} rx="22" ry="12" className="fill-primary" />
        <text x="180" y="150" textAnchor="middle" className="fill-foreground text-xs">
          {dipped ? "In the stream" : "Beside the stream"}
        </text>
      </svg>
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => { setPos(0.2); }}>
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