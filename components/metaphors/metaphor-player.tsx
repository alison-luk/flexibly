"use client";

import type { MetaphorAction, MetaphorId } from "@/lib/types";
import { AnchorScene } from "@/components/metaphors/anchor-scene";
import { FishStreamScene } from "@/components/metaphors/fish-stream-scene";
import { RadioScene } from "@/components/metaphors/radio-scene";
import { TvScene } from "@/components/metaphors/tv-scene";
import { CarsWindowScene } from "@/components/metaphors/cars-window-scene";

const actionHandlers: Record<MetaphorAction, (fn?: () => void) => () => void> = {
  "drop-anchor": (fn) => () => fn?.(),
  "fish-drag-out": (fn) => () => fn?.(),
  "radio-off": (fn) => () => fn?.(),
  "tv-off": (fn) => () => fn?.(),
  "car-release": (fn) => () => fn?.(),
};

type Props = {
  metaphor: MetaphorId;
  requiredAction?: MetaphorAction;
  onActionComplete?: (action: MetaphorAction) => void;
  fieldValues?: Record<string, string | number | string[]>;
};

export function MetaphorPlayer({ metaphor, requiredAction, onActionComplete, fieldValues }: Props) {
  const complete = (action: MetaphorAction) => onActionComplete?.(action);

  switch (metaphor) {
    case "anchor":
      return (
        <AnchorScene
          onDrop={actionHandlers["drop-anchor"](() => complete("drop-anchor"))}
        />
      );
    case "stream-fish":
      return (
        <FishStreamScene onDragOut={actionHandlers["fish-drag-out"](() => complete("fish-drag-out"))} />
      );
    case "radio":
      return (
        <RadioScene
          stationLabel={String(fieldValues?.stickyThought ?? "")}
          onOff={actionHandlers["radio-off"](() => complete("radio-off"))}
        />
      );
    case "tv":
      return <TvScene onOff={actionHandlers["tv-off"](() => complete("tv-off"))} />;
    case "cars":
      return <CarsWindowScene onRelease={actionHandlers["car-release"](() => complete("car-release"))} />;
    default:
      return null;
  }
}