"use client";

import { useRef } from "react";
import { useEnter } from "@/components/motion/useEnter";
import type { Drawing } from "./drawings";
import { LineDrawing } from "./LineDrawing";

/** A drawing of ORANTIR that draws itself when it scrolls into view. */
export function DrawnOnce({ drawing, className = "" }: { drawing: Drawing; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const enter = useEnter(ref);
  return (
    <div ref={ref} aria-hidden data-drawn={enter || undefined} className={`drawn-once ${className}`}>
      <LineDrawing drawing={drawing} className="w-full" />
    </div>
  );
}
