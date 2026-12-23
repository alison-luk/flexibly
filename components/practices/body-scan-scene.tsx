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

/**
 * Front-facing figure (head, neck, shoulders, torso, legs, feet).
 * Single path for clip + fill.
 */
const BODY_SHAPE_PATH =
  "M100 26c-19 0-33 13-33 32 0 9 4 17 10 23v2c-18 5-28 20-30 38-8 4-15 12-17 24-5 26 3 52 18 66-6 12-10 26-10 42 0 11 3 21 8 29-5 8-8 18-8 29 0 18 10 32 26 40 3 20 19 34 46 34s43-14 46-34c16-8 26-22 26-40 0-11-3-21-8-29 5-8 8-18 8-29 0-16-4-30-10-42 15-14 23-40 18-66-2-12-9-20-17-24-2-18-12-33-30-38v-2c6-6 10-14 10-23 0-19-14-32-33-32z";

type BodyScanSceneProps = {
  progress: number;
  onProgressChange: (value: number) => void;
};

/** Locked layout heights — region copy wraps inside without shifting the card. */
const FIGURE_FRAME_CLASS = "h-[280px] w-[17.5rem] max-w-full";
const REGION_COPY_HEIGHT_CLASS = "h-[5.75rem]";

export function BodyScanScene({ progress, onProgressChange }: BodyScanSceneProps) {
  const scanY = useMemo(() => scanYForProgress(progress), [progress]);
  const region = useMemo(() => regionForProgress(progress), [progress]);
  const span = regionSpanPercent(region);

  const { viewHeight, bodyTop, bodyBottom } = BODY_SCAN_SVG;
  const bodyHeight = bodyBottom - bodyTop;
  const focusBandHeight = Math.max(14, (span / 100) * bodyHeight * 0.55);
  const focusBandY = Math.max(
    bodyTop,
    Math.min(bodyBottom - focusBandHeight, scanY - focusBandHeight / 2),
  );

  const scannedHeight = bodyBottom - scanY + 8;

  return (
    <div className="mx-auto flex w-full max-w-[17.5rem] flex-col gap-5">
      <div
        className={`relative mx-auto shrink-0 overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-b from-card to-accent/30 shadow-sm ${FIGURE_FRAME_CLASS}`}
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
      </div>

      <div
        className={`${REGION_COPY_HEIGHT_CLASS} shrink-0 space-y-1 overflow-hidden px-0.5`}
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="line-clamp-1 text-sm font-semibold text-foreground">{region.label}</p>
        <p className="line-clamp-3 text-sm leading-snug text-muted-foreground">{region.prompt}</p>
      </div>

      <div className="flex h-[4.25rem] shrink-0 flex-col justify-center gap-3">
        <Label htmlFor="body-scan-slider" className="line-clamp-2 leading-snug">
          Move the scan line (toes → head)
        </Label>
        <Slider
          id="body-scan-slider"
          min={0}
          max={100}
          step={1}
          value={[progress]}
          onValueChange={(v) => onProgressChange(Array.isArray(v) ? v[0] : v)}
          aria-valuetext={`${region.label}`}
        />
      </div>
    </div>
  );
}