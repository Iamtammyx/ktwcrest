"use client";

import { useEffect, useRef } from "react";
import { createTechEngine, type TechCanvasScenes } from "@/lib/tech-canvas/engine";
import { compactScene, wideScene } from "@/lib/tech-canvas/scene";
import { cn } from "@/lib/utils";

const defaultScenes: TechCanvasScenes = { wide: wideScene, compact: compactScene };

type Props = {
  /** Scenes for wide (≥1024px) and compact layouts. */
  scenes?: TechCanvasScenes;
  className?: string;
};

/**
 * Decorative, cursor-responsive technology backdrop.
 *
 * Place it inside an element marked `data-tech-root`, alongside
 * `data-tech-stage`, `data-tech-card` and `data-tech-clear` children (see
 * lib/tech-canvas/engine.ts). It is hidden from assistive technology and
 * never receives pointer events, so it cannot get in the way of the content.
 */
export function InteractiveTechnologyCanvas({
  scenes = defaultScenes,
  className,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const root =
      canvas.closest<HTMLElement>("[data-tech-root]") ?? canvas.parentElement;
    if (!root) return;
    const engine = createTechEngine(canvas, root, scenes);
    return () => engine.destroy();
  }, [scenes]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("tech-canvas pointer-events-none select-none", className)}
    />
  );
}
