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

export function BodyScanScene({ progress, onProgressChange }: BodyScanSceneProps) {
  const scanY = useMemo(() => scanYForProgress(progress), [progress]);
  const region = useMemo(() => regionForProgress(progress), [progress]);
  const span = regionSpanPercent(region);

  const { viewHeight, bodyTop, bodyBottom } = BODY_SCAN_SVG;
  const bodyHeight = bodyBottom - bodyTop;
  const t = progress / 100;

  const focusBandHeight = Math.max(14, 12 + t * 36 + (span / 100) * bodyHeight * 0.35);
  const focusBandY = Math.max(
    bodyTop,
    Math.min(bodyBottom - focusBandHeight, scanY - focusBandHeight / 2),
  );

  const scannedHeight = bodyBottom - scanY + 8;

  /** Frame grows smoothly as the scan moves upward (toes = compact, head = roomier). */
  const containerHeightPx = 228 + t * 112;
  const figureScale = 0.92 + t * 0.12;

  return (
    <div className="flex flex-col gap-6">
      <div
        className="relative mx-auto w-full max-w-[17.5rem] rounded-2xl border border-border/80 bg-gradient-to-b from-card to-accent/30 shadow-sm transition-[height] duration-200 ease-out motion-reduce:transition-none"
        style={{
          height: `${containerHeightPx}px`,
        }}
        aria-label="Body scan illustration"
        role="img"
      >
        <svg
          viewBox={`0 0 200 ${viewHeight}`}
          className="absolute inset-0 h-full w-full origin-center p-3 transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{ transform: `scale(${figureScale})` }}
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