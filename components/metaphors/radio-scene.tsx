"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { SceneFrame } from "@/components/scene-frame";
import { Slider } from "@/components/ui/slider";
import { useCallback, useState } from "react";

type Props = {
  onOff?: () => void;
  /** Sticky thought from the exercise step, shown on the radio display */
  stationLabel?: string;
};

export function RadioScene({ onOff, stationLabel }: Props) {
  const [on, setOn] = useState(true);
  const [volume, setVolume] = useState(72);
  const [actionDone, setActionDone] = useState(false);

  const display =
    stationLabel && stationLabel.trim().length > 0
      ? stationLabel.trim().length > 22
        ? `${stationLabel.trim().slice(0, 20)}…`
        : stationLabel.trim()
      : "Worry FM";

  const level = on ? volume : 0;

  const finish = useCallback(() => {
    if (actionDone) return;
    setActionDone(true);
    onOff?.();
  }, [actionDone, onOff]);

  function powerOff() {
    setOn(false);
    setVolume(0);
    finish();
  }

  function applyVolume(next: number) {
    const v = Math.max(0, Math.min(100, next));
    setVolume(v);
    if (v === 0) {
      setOn(false);
      finish();
    } else {
      setOn(true);
    }
  }

  const knobAngle = -140 + (level / 100) * 280;
  const waveOpacity = level / 100;

  return (
    <div className="space-y-3">
      <SceneFrame layoutClassName="h-44 w-full">
        <svg viewBox="0 0 360 176" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="360" height="176" fill="oklch(0.97 0.02 295 / 0.2)" />
          {/* Antenna */}
          <line
            x1="272"
            y1="24"
            x2="296"
            y2="8"
            stroke="oklch(0.55 0.05 275)"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <circle cx="296" cy="8" r="3" fill="oklch(0.62 0.08 275)" />
          {/* Body */}
          <rect
            x="52"
            y="28"
            width="256"
            height="118"
            rx="16"
            fill="oklch(0.91 0.04 285 / 0.95)"
            stroke="oklch(0.72 0.07 275 / 0.45)"
            strokeWidth={1.5}
          />
          {/* Speaker grille */}
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={82 + col * 14}
                cy={58 + row * 14}
                r={3.2}
                fill="oklch(0.75 0.06 275 / 0.35)"
              />
            )),
          )}
          {/* Display */}
          <rect
            x="172"
            y="44"
            width="118"
            height="44"
            rx="6"
            fill="oklch(0.25 0.04 280 / 0.85)"
          />
          <text
            x="231"
            y="64"
            textAnchor="middle"
            fontSize="9"
            fill="oklch(0.75 0.12 150)"
            fontFamily="monospace"
          >
            FM {on ? "ON" : "OFF"}
          </text>
          <text
            x="231"
            y="80"
            textAnchor="middle"
            fontSize="11"
            fill="oklch(0.88 0.08 145)"
            fontWeight={600}
          >
            {on ? display : "—"}
          </text>
          {/* Volume knob */}
          <g transform="translate(118, 122)">
            <circle r="22" fill="oklch(0.99 0.02 280)" stroke="oklch(0.7 0.07 275 / 0.5)" strokeWidth={1.5} />
            <g transform={`rotate(${knobAngle})`}>
              <line
                x1="0"
                y1="-4"
                x2="0"
                y2="-14"
                stroke="oklch(0.5 0.08 275)"
                strokeWidth={3}
                strokeLinecap="round"
              />
            </g>
            <text y="34" textAnchor="middle" fontSize="9" fill="oklch(0.48 0.05 275)">
              VOL
            </text>
          </g>
          {/* Power LED */}
          <circle
            cx="248"
            cy="124"
            r="5"
            fill={on ? "oklch(0.68 0.18 145)" : "oklch(0.55 0.03 275)"}
          />
          <text x="248" y="142" textAnchor="middle" fontSize="8" fill="oklch(0.5 0.05 275)">
            PWR
          </text>
          {/* Sound waves */}
          {level > 0 && (
            <g opacity={0.25 + waveOpacity * 0.65}>
              <path
                d="M302 72 Q312 62 322 72"
                stroke="oklch(0.58 0.1 275)"
                strokeWidth={2}
                fill="none"
              />
              {level > 30 && (
                <path
                  d="M308 72 Q322 54 336 72"
                  stroke="oklch(0.58 0.1 275)"
                  strokeWidth={2}
                  fill="none"
                  opacity={waveOpacity}
                />
              )}
              {level > 60 && (
                <path
                  d="M314 72 Q334 46 354 72"
                  stroke="oklch(0.58 0.1 275)"
                  strokeWidth={2}
                  fill="none"
                  opacity={waveOpacity * 0.85}
                />
              )}
            </g>
          )}
        </svg>
      </SceneFrame>

      <div className="space-y-3 rounded-xl border border-white/50 bg-card/60 p-3 backdrop-blur-sm">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="radio-volume">Volume</Label>
            <span className="text-xs font-medium text-muted-foreground">
              {on ? `${Math.round(volume)}%` : "Off"}
            </span>
          </div>
          <Slider
            id="radio-volume"
            min={0}
            max={100}
            step={5}
            value={[level]}
            onValueChange={(v) => applyVolume(Array.isArray(v) ? v[0] : v)}
            aria-valuetext={on ? `${volume} percent` : "off"}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => applyVolume(volume - 25)}
            disabled={!on && volume === 0}
          >
            Turn down
          </Button>
          <Button type="button" size="sm" variant="default" onClick={powerOff}>
            Power off
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Turn the volume down or switch off — the station can play without you tuning in.
        </p>
      </div>
    </div>
  );
}