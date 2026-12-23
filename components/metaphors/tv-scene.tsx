"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

type Props = { onOff?: () => void };

export function TvScene({ onOff }: Props) {
  const [on, setOn] = useState(true);
  const [ch, setCh] = useState(0);
  const shows = ["I'm not enough", "What if…", "Old rerun"];

  function powerOff() {
    setOn(false);
    onOff?.();
  }

  return (
    <div className="space-y-2">
      <svg viewBox="0 0 360 140" className="h-36 w-full rounded-lg bg-muted/50">
        <rect x="70" y="20" width="220" height="100" rx="6" className="fill-muted" />
        <rect x="82" y="32" width="196" height="76" className={on ? "fill-background" : "fill-muted"} />
        <text x="180" y="75" textAnchor="middle" fontSize="11" className="fill-foreground">
          {on ? shows[ch] : "Screen off — you're still here"}
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setCh((c) => (c + 1) % 3)}>
          Channel
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={powerOff}>
          Power off
        </Button>
      </div>
    </div>
  );
}