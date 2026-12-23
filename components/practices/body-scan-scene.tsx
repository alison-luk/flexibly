"use client";

import { useMemo } from "react";
import { regionForProgress } from "@/lib/body-scan-regions";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const VIEW_HEIGHT = 320;
const BODY_TOP = 48;
const BODY_BOTTOM = 292;

function progressToScanY(progress: number) {
  const t = progress / 100;
  return BODY_BOTTOM - t * (BODY_BOTTOM - BODY_TOP);
}

type BodyScanSceneProps = {
  progress: number;
  onProgressChange: (value: number) => void;
};

export function BodyScanScene({ progress, onProgressChange }: BodyScanSceneProps) {
  const scanY = useMemo(() => progressToScanY(progress), [progress]);
  const region = useMemo(() => regionForProgress(progress), [progress]);
  const scannedFraction = progress / 100;

  return (
    <div className="flex flex-col gap-6">
      <div
        className="relative mx-auto w-full max-w-xs rounded-xl border bg-muted/40"
        aria-label="Body scan illustration"
        role="img"
      >
        <svg
          viewBox={`0 0 200 ${VIEW_HEIGHT}`}
          className="h-auto w-full"
          aria-hidden
        >
          <defs>
            <clipPath id="bodySilhouette">
              <path d="M100 44c-18 0-32 14-32 36 0 8 4 16 8 22-6 4-10 12-10 22v24c0 28 14 44 34 44s34-16 34-44v-24c0-10-4-18-10-22 4-6 8-14 8-22 0-22-14-36-32-36z" />
            </clipPath>
            <linearGradient id="scannedFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <rect width="200" height={VIEW_HEIGHT} fill="transparent" />

          <path
            d="M100 44c-18 0-32 14-32 36 0 8 4 16 8 22-6 4-10 12-10 22v24c0 28 14 44 34 44s34-16 34-44v-24c0-10-4-18-10-22 4-6 8-14 8-22 0-22-14-36-32-36z"
            fill="var(--muted)"
            stroke="var(--border)"
            strokeWidth="1.5"
          />

          <rect
            x="0"
            y={scanY}
            width="200"
            height={BODY_BOTTOM - scanY + 20}
            clipPath="url(#bodySilhouette)"
            fill="url(#scannedFill)"
          />

          <line
            x1="28"
            y1={scanY}
            x2="172"
            y2={scanY}
            stroke="var(--primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="172" cy={scanY} r="4" fill="var(--primary)" />

          <text
            x="100"
            y={16}
            textAnchor="middle"
            className="fill-muted-foreground text-[10px]"
            style={{ fontSize: 11 }}
          >
            {Math.round(scannedFraction * 100)}% toward head
          </text>
        </svg>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="body-scan-slider">Move the scan line (toes → head)</Label>
          <span className="text-sm font-medium text-foreground">{region.label}</span>
        </div>
        <Slider
          id="body-scan-slider"
          min={0}
          max={100}
          step={1}
          value={[progress]}
          onValueChange={(v) => onProgressChange(Array.isArray(v) ? v[0] : v)}
          aria-valuetext={`${region.label}`}
        />
        <p className="text-sm leading-relaxed text-muted-foreground">{region.prompt}</p>
      </div>
    </div>
  );
}