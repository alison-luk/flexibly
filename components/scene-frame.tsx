import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SceneFrameProps = {
  children: ReactNode;
  className?: string;
  canvasClassName?: string;
  /** e.g. aspect-[18/10] h-48 min-h-[10rem] */
  layoutClassName?: string;
};

export function SceneFrame({
  children,
  className,
  canvasClassName,
  layoutClassName = "min-h-[9rem] w-full",
}: SceneFrameProps) {
  return (
    <div className={cn("mx-auto w-full max-w-md", className)}>
      <div className={cn("aura-scene-canvas", layoutClassName, canvasClassName)}>{children}</div>
    </div>
  );
}