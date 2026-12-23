"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

type Props = {
  dropped?: boolean;
  onDrop?: () => void;
};

export function AnchorScene({ dropped: controlled, onDrop }: Props) {
  const [internal, setInternal] = useState(false);
  const dropped = controlled !== undefined ? controlled : internal;
  const dropY = dropped ? 120 : 40;

  function drop() {
    setInternal(true);
    onDrop?.();
  }

  return (
    <div className="flex flex-col gap-2">
      <svg
        viewBox="0 0 360 200"
        className="h-48 w-full cursor-pointer rounded-lg bg-gradient-to-b from-accent/50 to-muted/60"
        role="img"
        aria-label="Boat and anchor — tap to drop"
        onClick={drop}
        onKeyDown={(e) => e.key === "Enter" && drop()}
      >
        <path d="M0 130 Q90 110 180 125 T360 120 L360 200 L0 200 Z" className="fill-muted" />
        <line x1="180" y1={dropY} x2="180" y2="30" className="stroke-foreground" strokeWidth="2" />
        <g transform={`translate(165, ${dropY})`} aria-hidden="true">
          <path d="M15 0 L30 20 L22 20 L22 35 L8 35 L8 20 L0 20 Z" className="fill-primary" />
        </g>
        <text x="180" y="113" textAnchor="middle" className="fill-muted-foreground text-[11px]">
          {dropped ? "Moored" : "Tap anchor"}
        </text>
      </svg>
      <Button type="button" variant="secondary" size="sm" onClick={drop}>
        Drop anchor
      </Button>
    </div>
  );
}