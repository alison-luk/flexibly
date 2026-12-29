"use client";

import { Button } from "@/components/ui/button";
import { SceneFrame } from "@/components/scene-frame";
import { cn } from "@/lib/utils";
import { useCallback, useId, useRef, useState } from "react";

type Props = {
  dippedIn?: boolean;
  onDragOut?: () => void;
};

/** 0 = on the bank (beside thoughts), 1 = deep in the stream (fused). */
function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

const THOUGHTS = ["What if…", "I'm not enough", "They'll notice", "Don't mess up"];

function FishShape({
  cx,
  cy,
  inStream,
  wobble,
}: {
  cx: number;
  cy: number;
  inStream: boolean;
  wobble: number;
}) {
  const flip = inStream ? 1 : -1;
  const tailWag = inStream ? Math.sin(wobble) * 4 : 0;

  return (
    <g
      transform={`translate(${cx}, ${cy}) scale(${flip}, 1) translate(${-cx}, ${-cy})`}
      style={{ transition: "transform 0.35s ease" }}
    >
      <ellipse cx={cx + 14} cy={cy} rx={22} ry={12} fill="oklch(0.7 0.14 275)" />
      <ellipse cx={cx + 24} cy={cy - 1} rx={8} ry={5} fill="oklch(0.62 0.12 275)" />
      <path
        d={`M ${cx - 6} ${cy} Q ${cx - 20 + tailWag} ${cy - 8} ${cx - 28} ${cy} Q ${cx - 20 + tailWag} ${cy + 8} ${cx - 6} ${cy} Z`}
        fill="oklch(0.65 0.13 280)"
      />
      <circle cx={cx + 20} cy={cy - 3} r={2.2} fill="oklch(0.35 0.05 275)" />
      <circle cx={cx + 21} cy={cy - 3.5} r={0.8} fill="oklch(0.95 0.02 280)" />
    </g>
  );
}

export function FishStreamScene({ onDragOut }: Props) {
  const streamId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ active: boolean; pointerId: number } | null>(null);
  const [fusion, setFusion] = useState(0.72);
  const [fishX, setFishX] = useState(0.5);
  const [tick, setTick] = useState(0);

  const inStream = fusion > 0.42;
  const bankHighlight = !inStream;

  const clientToFusion = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const nx = clamp01((clientX - rect.left) / rect.width);
    const ny = clamp01((clientY - rect.top) / rect.height);
    const fusionFromY = clamp01((ny - 0.22) / 0.48);
    return { fusion: fusionFromY, fishX: nx };
  }, []);

  const moveFish = useCallback((clientX: number, clientY: number) => {
    const next = clientToFusion(clientX, clientY);
    if (!next) return;
    setFusion(next.fusion);
    setFishX(next.fishX);
    setTick((t) => t + 1);
  }, [clientToFusion]);

  const releaseBeside = useCallback(
    (fusionLevel: number) => {
      if (fusionLevel < 0.42) onDragOut?.();
    },
    [onDragOut],
  );

  const goBeside = useCallback(() => {
    setFusion(0.12);
    setFishX(0.55);
    onDragOut?.();
  }, [onDragOut]);

  const goIn = useCallback(() => {
    setFusion(0.88);
    setFishX(0.45);
  }, []);

  const fishCx = 72 + fishX * 216;
  const fishCy = 48 + fusion * 62;

  return (
    <div className="space-y-3">
      <p className="text-muted-foreground text-center text-xs leading-relaxed sm:text-sm">
        Thoughts flow like a stream. Drag the fish onto the grass to watch them pass — in the water, you
        get pulled along with them.
      </p>
      <SceneFrame layoutClassName="h-52 w-full select-none touch-none">
        <svg
          ref={svgRef}
          viewBox="0 0 360 180"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Interactive stream metaphor: drag the fish between the stream and the bank"
          onPointerMove={(e) => {
            if (!dragRef.current?.active || dragRef.current.pointerId !== e.pointerId) return;
            moveFish(e.clientX, e.clientY);
          }}
          onPointerUp={(e) => {
            if (!dragRef.current || dragRef.current.pointerId !== e.pointerId) return;
            dragRef.current = null;
            (e.currentTarget as SVGSVGElement).releasePointerCapture(e.pointerId);
            const next = clientToFusion(e.clientX, e.clientY);
            releaseBeside(next?.fusion ?? fusion);
          }}
          onPointerCancel={(e) => {
            if (!dragRef.current || dragRef.current.pointerId !== e.pointerId) return;
            dragRef.current = null;
            const next = clientToFusion(e.clientX, e.clientY);
            releaseBeside(next?.fusion ?? fusion);
          }}
        >
          <defs>
            <linearGradient id={`${streamId}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.94 0.04 250 / 0.9)" />
              <stop offset="55%" stopColor="oklch(0.92 0.05 165 / 0.75)" />
            </linearGradient>
            <linearGradient id={`${streamId}-water`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.84 0.11 235 / 0.65)" />
              <stop offset="100%" stopColor="oklch(0.78 0.12 230 / 0.8)" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${streamId}-sky)`} />

          {/* Bank */}
          <g>
            <rect
              x="0"
              y="0"
              width="360"
              height="78"
              fill="oklch(0.9 0.06 145 / 0.55)"
              className={cn(
                "transition-opacity duration-300",
                bankHighlight ? "opacity-100" : "opacity-85",
              )}
            />
            <path
              d="M0 78 Q60 72 120 76 T240 74 T360 78 L360 0 L0 0 Z"
              fill="oklch(0.86 0.08 130 / 0.4)"
            />
            <rect
              x="8"
              y="8"
              width="344"
              height="64"
              rx="12"
              fill="none"
              stroke={bankHighlight ? "oklch(0.58 0.1 165)" : "oklch(0.75 0.05 165 / 0.5)"}
              strokeWidth={bankHighlight ? 2 : 1}
              strokeDasharray={bankHighlight ? "none" : "4 6"}
              className="transition-all duration-300"
            />
            <text x="180" y="24" textAnchor="middle" fill="oklch(0.45 0.06 155)" style={{ fontSize: 10 }}>
              Bank — notice thoughts passing
            </text>
          </g>

          {/* Stream */}
          <rect x="0" y="78" width="360" height="102" fill={`url(#${streamId}-water)`} />
          <path
            className="stream-flow-line"
            d="M-20 108 Q80 100 180 108 T380 104"
            fill="none"
            stroke="oklch(1 0 0 / 0.4)"
            strokeWidth="2.5"
            strokeDasharray="12 10"
          />
          <path
            className="stream-flow-line stream-flow-line-slow"
            d="M-20 128 Q100 122 200 128 T400 124"
            fill="none"
            stroke="oklch(1 0 0 / 0.25)"
            strokeWidth="2"
            strokeDasharray="8 14"
          />

          {THOUGHTS.map((label, i) => {
            const baseX = 40 + i * 82;
            return (
              <g key={label} className="stream-thought" style={{ animationDelay: `${i * 1.4}s` }}>
                <rect
                  x={baseX}
                  y={96 + (i % 2) * 14}
                  width={72}
                  height={22}
                  rx="11"
                  fill="oklch(0.97 0.02 280 / 0.85)"
                  stroke="oklch(0.82 0.06 275 / 0.7)"
                />
                <text
                  x={baseX + 36}
                  y={111 + (i % 2) * 14}
                  textAnchor="middle"
                  fill="oklch(0.42 0.05 275)"
                  style={{ fontSize: 9 }}
                >
                  {label}
                </text>
              </g>
            );
          })}

          <text x="180" y="168" textAnchor="middle" fill="oklch(0.5 0.06 235)" style={{ fontSize: 10 }}>
            {inStream ? "In the stream — fused with thoughts" : "Beside the stream — room to choose"}
          </text>

          <FishShape cx={fishCx} cy={fishCy} inStream={inStream} wobble={tick * 0.35} />

          <g
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.stopPropagation();
              dragRef.current = { active: true, pointerId: e.pointerId };
              (e.currentTarget.ownerSVGElement as SVGSVGElement).setPointerCapture(e.pointerId);
              moveFish(e.clientX, e.clientY);
            }}
          >
            <circle cx={fishCx} cy={fishCy} r={28} fill="transparent" />
          </g>
        </svg>
      </SceneFrame>
      <div className="flex flex-wrap justify-center gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={goIn}>
          In the stream
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={goBeside}>
          Step onto the bank
        </Button>
      </div>
    </div>
  );
}