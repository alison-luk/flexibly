"use client";

import { useId, useMemo } from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";

type SpotlightSceneProps = {
  feeling: string;
  onFeelingChange: (value: string) => void;
  /** 0 = narrow beam, 100 = wide gentle light (making room) */
  openness: number;
  onOpennessChange: (value: number) => void;
};

export function SpotlightScene({
  feeling,
  onFeelingChange,
  openness,
  onOpennessChange,
}: SpotlightSceneProps) {
  const gradId = useId().replace(/:/g, "");
  const display = feeling.trim() || "your feeling";
  const radius = 40 + (openness / 100) * 55;
  const innerOpacity = 0.55 + (openness / 100) * 0.25;

  const guidance = useMemo(() => {
    if (!feeling.trim()) {
      return "Name what you feel — then place it in the light. You are not fixing it; you are noticing.";
    }
    if (openness < 35) {
      return "A tight spotlight. See if you can widen the light slightly — making a little room around the feeling.";
    }
    if (openness < 70) {
      return "The feeling is here, in the open. You can have this and still choose what you do next.";
    }
    return "Wide light — holding the feeling with space around it. Breathe. Nothing to push away.";
  }, [feeling, openness]);

  return (
    <div className="flex flex-col gap-6">
      <div
        className="aura-scene-canvas relative mx-auto aspect-[4/3] w-full max-w-md"
        role="img"
        aria-label={`Spotlight on ${display}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden>
          <defs>
            <radialGradient id={gradId} cx="50%" cy="42%" r="50%">
              <stop offset="0%" stopColor="oklch(0.97 0.06 85)" stopOpacity={innerOpacity} />
              <stop offset="50%" stopColor="oklch(0.88 0.1 320)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="oklch(0.85 0.08 275)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="oklch(0.55 0.1 290 / 0.35)" />
          <rect width="400" height="300" fill="oklch(0.92 0.04 280 / 0.5)" />
          <ellipse cx="200" cy="118" rx={radius * 2.2} ry={radius * 2.6} fill={`url(#${gradId})`} />
          <path
            d="M200 280 L120 40 L160 40 Z"
            fill="oklch(0.75 0.08 285 / 0.25)"
          />
          <path
            d="M200 280 L280 40 L240 40 Z"
            fill="oklch(0.75 0.08 285 / 0.25)"
          />
          <text
            x="200"
            y="125"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="oklch(0.38 0.06 275)"
            style={{ fontSize: feeling.trim() ? 22 : 16, fontWeight: 600 }}
          >
            {display.length > 28 ? `${display.slice(0, 26)}…` : display}
          </text>
        </svg>
      </div>

      <div className="space-y-2">
        <Label htmlFor="spotlight-feeling">What feeling is here?</Label>
        <Input
          id="spotlight-feeling"
          value={feeling}
          onChange={(e) => onFeelingChange(e.target.value)}
          placeholder="e.g. anxiety, grief, restlessness"
          autoComplete="off"
        />
      </div>

      <div className="space-y-3">
        <OpennessLabels openness={openness} />
        <Slider
          id="spotlight-openness"
          min={0}
          max={100}
          step={1}
          value={[openness]}
          onValueChange={(v) => onOpennessChange(Array.isArray(v) ? v[0] : v)}
          aria-valuetext={`Openness ${openness} percent`}
        />
        <p className="text-sm leading-relaxed text-muted-foreground">{guidance}</p>
      </div>
    </div>
  );
}

function OpennessLabels({ openness }: { openness: number }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <Label htmlFor="spotlight-openness">Space around the feeling</Label>
      <span className="text-sm text-muted-foreground">
        {openness < 40 ? "Focused" : openness < 75 ? "Room to breathe" : "Wide hold"}
      </span>
    </div>
  );
}