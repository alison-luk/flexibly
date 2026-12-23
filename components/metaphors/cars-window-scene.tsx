"use client";

import { useCallback, useState } from "react";

type Props = { onRelease?: () => void };

const SAMPLE_LABELS = ["Worry", "Old story", "What if…", "Judgment", "Planning"];

function CarIcon({
  x,
  y,
  label,
  faded,
  onTap,
}: {
  x: number;
  y: number;
  label: string | null;
  faded: boolean;
  onTap: () => void;
}) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="cursor-pointer"
      opacity={faded ? 0.35 : 1}
      onClick={onTap}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onTap();
        }
      }}
    >
      <rect x={-26} y={-6} width={52} height={14} rx={4} className="fill-primary" />
      <rect x={-14} y={-14} width={22} height={10} rx={3} className="fill-primary/80" />
      <circle cx={-14} cy={10} r={5} className="fill-muted-foreground/50" />
      <circle cx={14} cy={10} r={5} className="fill-muted-foreground/50" />
      {label ? (
        <text x={0} y={28} textAnchor="middle" fontSize={10} className="fill-foreground font-medium">
          {label}
        </text>
      ) : (
        <text x={0} y={28} textAnchor="middle" fontSize={9} className="fill-muted-foreground">
          tap to label
        </text>
      )}
    </g>
  );
}

export function CarsWindowScene({ onRelease }: Props) {
  const [labels, setLabels] = useState<(string | null)[]>([null, null, null]);
  const [passed, setPassed] = useState([false, false, false]);
  const [labelIndex, setLabelIndex] = useState(0);

  const tapCar = useCallback(
    (i: number) => {
      if (passed[i]) return;

      if (!labels[i]) {
        setLabels((prev) => {
          const next = [...prev];
          next[i] = SAMPLE_LABELS[labelIndex % SAMPLE_LABELS.length];
          return next;
        });
        setLabelIndex((n) => n + 1);
        return;
      }

      setPassed((prev) => {
        const next = [...prev];
        next[i] = true;
        return next;
      });
      onRelease?.();
    },
    [labelIndex, labels, onRelease, passed],
  );

  return (
    <div className="space-y-2">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-b from-muted/40 to-card shadow-sm">
        <svg
          viewBox="0 0 360 200"
          className="aspect-[18/10] h-auto w-full"
          role="img"
          aria-label="Room window with traffic passing outside"
        >
          <defs>
            <linearGradient id="carsSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.55} />
              <stop offset="100%" stopColor="var(--muted)" stopOpacity={0.25} />
            </linearGradient>
            <clipPath id="carsWindowGlass">
              <rect x={62} y={42} width={236} height={88} rx={2} />
            </clipPath>
          </defs>

          {/* Interior wall */}
          <rect width={360} height={200} className="fill-muted/35" />

          {/* Window frame */}
          <rect
            x={48}
            y={28}
            width={264}
            height={118}
            rx={4}
            className="fill-card stroke-border"
            strokeWidth={3}
          />
          <rect x={56} y={36} width={248} height={100} className="fill-muted/20" />

          {/* Outside view (through glass) */}
          <g clipPath="url(#carsWindowGlass)">
            <rect x={62} y={42} width={236} height={88} fill="url(#carsSky)" />
            {/* distant horizon */}
            <rect x={62} y={98} width={236} height={32} className="fill-muted/50" />
            {/* road */}
            <rect x={62} y={108} width={236} height={22} className="fill-muted-foreground/25" />
            <line
              x1={62}
              y1={119}
              x2={298}
              y2={119}
              className="stroke-background/60"
              strokeWidth={2}
              strokeDasharray="14 10"
            />
            {/* Cars on the road */}
            {[0, 1, 2].map((i) => (
              <g
                key={i}
                className="transition-transform duration-[1600ms] ease-in"
                transform={`translate(${passed[i] ? 150 : 0} 0)`}
              >
                <CarIcon
                  x={92 + i * 78}
                  y={112}
                  label={labels[i]}
                  faded={passed[i]}
                  onTap={() => tapCar(i)}
                />
              </g>
            ))}
          </g>

          {/* Mullion */}
          <line x1={180} y1={36} x2={180} y2={136} className="stroke-border" strokeWidth={2} />

          {/* Interior sill */}
          <rect x={48} y={146} width={264} height={14} rx={2} className="fill-muted" />
          <rect x={40} y={160} width={280} height={40} className="fill-card/90" />

          <text x={180} y={186} textAnchor="middle" fontSize={11} className="fill-muted-foreground">
            You stay inside — traffic passes outside
          </text>
        </svg>
      </div>
      <p className="text-center text-sm text-muted-foreground">
        Tap to label a thought, tap again to let the car pass.
      </p>
    </div>
  );
}