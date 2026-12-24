"use client";

import { Button } from "@/components/ui/button";
import { SceneFrame } from "@/components/scene-frame";
import { useState } from "react";

type Props = {
  dropped?: boolean;
  onDrop?: () => void;
};

const ANCHOR_STROKE = "oklch(0.48 0.09 275)";
const ANCHOR_FILL = "oklch(0.58 0.1 275)";

/** Nautical anchor icon (ring, shank, stock, flukes) — hangs from the chain at `y`. */
function AnchorGraphic({ y }: { y: number }) {
  const chainEnd = y - 18;
  return (
    <>
      <line
        x1={180}
        y1={30}
        x2={180}
        y2={chainEnd}
        stroke={ANCHOR_STROKE}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray={y > 50 ? "0" : "5 4"}
      />
      <g transform={`translate(180, ${y})`}>
        <circle cx={0} cy={-14} r={4.2} fill="none" stroke={ANCHOR_STROKE} strokeWidth={2.2} />
        <line
          x1={0}
          y1={-9.5}
          x2={0}
          y2={9}
          stroke={ANCHOR_STROKE}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
        <line
          x1={-11}
          y1={1}
          x2={11}
          y2={1}
          stroke={ANCHOR_STROKE}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
        <path
          d="M -11 1 C -12.5 15 -5.5 23 0 21 C 5.5 23 12.5 15 11 1 Z"
          fill={ANCHOR_FILL}
          stroke={ANCHOR_STROKE}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </g>
    </>
  );
}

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
      <SceneFrame layoutClassName="h-48 w-full cursor-pointer" canvasClassName="cursor-pointer">
        <svg
          viewBox="0 0 360 200"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Boat and anchor — tap to drop"
          onClick={drop}
          onKeyDown={(e) => e.key === "Enter" && drop()}
        >
          <defs>
            <linearGradient id="anchorWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.92 0.06 240)" stopOpacity={0.9} />
              <stop offset="100%" stopColor="oklch(0.85 0.08 275)" stopOpacity={0.85} />
            </linearGradient>
          </defs>
          <rect width="360" height="200" fill="oklch(0.97 0.02 285 / 0.3)" />
          <path
            d="M0 128 Q60 118 120 126 T240 122 T360 118 L360 200 L0 200 Z"
            fill="url(#anchorWater)"
          />
          <path
            d="M0 132 Q90 124 180 130 T360 126"
            fill="none"
            stroke="oklch(1 0 0 / 0.45)"
            strokeWidth="2"
          />
          <ellipse cx="180" cy="108" rx="52" ry="14" fill="oklch(0.88 0.05 250 / 0.5)" />
          <AnchorGraphic y={dropY} />
          <text x="180" y="108" textAnchor="middle" fill="oklch(0.45 0.05 275)" style={{ fontSize: 11 }}>
            {dropped ? "Moored in the moment" : "Tap to drop anchor"}
          </text>
        </svg>
      </SceneFrame>
      <Button type="button" variant="secondary" size="sm" onClick={drop}>
        Drop anchor
      </Button>
    </div>
  );
}