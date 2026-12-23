export type BodyScanRegion = {
  min: number;
  max: number;
  label: string;
  prompt: string;
};

/** Progress 0 = toes, 100 = crown of head */
export const BODY_SCAN_REGIONS: BodyScanRegion[] = [
  {
    min: 0,
    max: 12,
    label: "Feet & toes",
    prompt: "Notice sensations in your feet. No need to change anything — just feel.",
  },
  {
    min: 12,
    max: 28,
    label: "Legs",
    prompt: "Scan calves and thighs. Tension, warmth, tingling, or nothing at all is fine.",
  },
  {
    min: 28,
    max: 42,
    label: "Hips & belly",
    prompt: "Bring attention to your belly and hips. Let the breath move naturally.",
  },
  {
    min: 42,
    max: 58,
    label: "Chest & back",
    prompt: "Notice your chest and upper back. What is here right now?",
  },
  {
    min: 58,
    max: 72,
    label: "Hands & arms",
    prompt: "Sense your shoulders, arms, and hands. Soften if you can; notice if you can’t.",
  },
  {
    min: 72,
    max: 88,
    label: "Neck & throat",
    prompt: "Attention to neck and throat. Many feelings live here — allow them.",
  },
  {
    min: 88,
    max: 100,
    label: "Face & head",
    prompt: "Forehead, jaw, eyes. You’ve scanned the whole body. Rest in what you noticed.",
  },
];

export function regionForProgress(progress: number): BodyScanRegion {
  const p = Math.max(0, Math.min(100, progress));
  return (
    BODY_SCAN_REGIONS.find((r) => p >= r.min && p < r.max) ??
    BODY_SCAN_REGIONS[BODY_SCAN_REGIONS.length - 1]
  );
}

export function regionSpanPercent(region: BodyScanRegion): number {
  return region.max - region.min;
}

/** Vertical span of the body in SVG units (toes → crown). */
export const BODY_SCAN_SVG = {
  viewHeight: 380,
  bodyTop: 36,
  bodyBottom: 348,
} as const;

export function scanYForProgress(progress: number): number {
  const t = Math.max(0, Math.min(100, progress)) / 100;
  const { bodyTop, bodyBottom } = BODY_SCAN_SVG;
  return bodyBottom - t * (bodyBottom - bodyTop);
}