"use client";

import { useMemo } from "react";
import {
  BODY_SCAN_SVG,
  regionForProgress,
  regionSpanPercent,
  scanYForProgress,
} from "@/lib/body-scan-regions";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

/** Front-facing figure: head, torso, arms, legs (single clip + stroke). */
const BODY_SHAPE_PATH =
  "M100 28c-20 0-34 14-34 34 0 10 5 18 12 24-14 6-22 18-24 34-6 2-14 8-16 18-4 18 2 36 12 48-8 14-12 32-12 52 0 10-2 18-6 24-6 8-10 20-10 34 0 16 8 28 20 36 4 22 22 38 48 38s44-16 48-38c12-8 20-20 20-36 0-14-4-26-10-34-4-6-6-14-6-24 0-20-4-38-12-52 10-12 16-30 12-48-2-10-10-16-16-18-2-16-10-28-24-34 7-6 12-14 12-24 0-20-14-34-34-34z";

type BodyScanSceneProps = {
  progress: number;
  onProgressChange: (value: number) => void;
};

export function BodyScanScene({ progress, onProgressChange }: BodyScanSceneProps) {
  const scanY = useMemo(() => scanYForProgress(progress), [progress]);
  const region = useMemo(() => regionForProgress(progress), [progress]);
  const span = regionSpanPercent(region);

  const { viewHeight, bodyTop, bodyBottom } = BODY_SCAN_SVG;
  const bodyHeight = bodyBottom - bodyTop;

  const focusBandHeight = Math.max(12, (span / 100) * bodyHeight);
  const focusBandY = Math.max(
    bodyTop,
    Math.min(bodyBottom - focusBandHeight, scanY - focusBandHeight / 2),
  );

  const scannedHeight = bodyBottom - scanY + 8;

  /** Outer frame grows subtly with the active region (feet = compact, chest/head = taller). */
  const containerHeightPx = 220 + span * 2.8 + progress * 0.35;
  const containerWidthRem = 11 + span * 0.12;

  return (
    <div className="flex flex-col gap-6">
      <div
        className="relative mx-auto w-full rounded-2xl border border-border/80 bg-gradient-to-b from-card to-accent/30 shadow-sm transition-[height,width,max-width] duration-500 ease-out"
        style={{
          height: `${containerHeightPx}px`,
          maxWidth: `${containerWidthRem}rem`,
        }}
        aria-label="Body scan illustration"
        role="img"
      >
        <svg
          viewBox={`0 0 200 ${viewHeight}`}
          className="absolute inset-0 h-full w-full p-3"
          aria-hidden
        >
          <defs>
            <clipPath id="bodyScanShape">
              <path d={BODY_SHAPE_PATH} />
            </clipPath>
            <linearGradient id="scannedFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="focusBandFill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.08" />
              <stop offset="50%" stopColor="var(--primary)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <path
            d={BODY_SHAPE_PATH}
            fill="var(--muted)"
            fillOpacity={0.55}
            stroke="var(--border)"
            strokeWidth={1.5}
            strokeLinejoin="round"
          />

          <rect
            x={0}
            y={scanY}
            width={200}
            height={scannedHeight}
            clipPath="url(#bodyScanShape)"
            fill="url(#scannedFill)"
          />

          <rect
            x={52}
            y={focusBandY}
            width={96}
            height={focusBandHeight}
            rx={focusBandHeight / 3}
            clipPath="url(#bodyScanShape)"
            fill="url(#focusBandFill)"
            className="transition-all duration-300 ease-out"
          />

          <line
            x1={40}
            y1={scanY}
            x2={160}
            y2={scanY}
            stroke="var(--primary)"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <circle cx={160} cy={scanY} r={4} fill="var(--primary)" />

          <text
            x={100}
            y={18}
            textAnchor="middle"
            className="fill-muted-foreground"
            style={{ fontSize: 11 }}
          >
            {Math.round(progress)}% toward head
          </text>
        </svg>

        <div
          className="pointer-events-none absolute bottom-3 left-1/2 max-w-[90%] -translate-x-1/2 rounded-full border border-primary/20 bg-card/90 px-3 py-1 text-center text-xs font-medium text-foreground shadow-sm transition-all duration-300"
          aria-hidden
        >
          {region.label}
        </div>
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