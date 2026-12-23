"use client";

import { useState } from "react";

type Props = { onRelease?: () => void };

export function CarsWindowScene({ onRelease }: Props) {
  const [labels, setLabels] = useState(["", "", ""]);

  return (
    <svg viewBox="0 0 360 180" className="h-44 w-full rounded-lg bg-muted/50" role="img" aria-label="Window and passing cars">
      <rect width="360" height="180" className="fill-muted/30" />
      <rect x="40" y="30" width="280" height="120" className="fill-background stroke-border" strokeWidth="4" />
      <rect x="48" y="100" width="264" height="42" className="fill-muted" />
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(${90 + i * 70}, 115})`}
          className="cursor-pointer"
          onClick={() => {
            const next = [...labels];
            next[i] = next[i] || "thought";
            setLabels(next);
            onRelease?.();
          }}
        >
          <rect x="-20" y="-12" width="40" height="22" rx="4" className="fill-primary" />
          {labels[i] && (
            <text x="0" y="22" textAnchor="middle" fontSize="9" className="fill-muted-foreground">
              {labels[i]}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}