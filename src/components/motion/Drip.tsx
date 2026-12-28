"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// The top edge of a coloured world: ink that wells up over the one before it while you scroll.
const EDGES = [
  "M0 141V84C120 30 250 18 400 60C530 97 650 122 790 84C910 52 970 6 1110 12C1250 18 1330 74 1440 60V141Z",
  "M0 141V52C90 78 190 104 310 78C440 50 500 2 650 10C800 18 850 96 1000 100C1150 104 1260 30 1440 66V141Z",
  "M0 141V96C140 108 220 40 370 30C520 20 590 88 740 92C890 96 1010 34 1130 30C1260 26 1350 58 1440 40V141Z",
];

export function Drip({ color, index }: { color: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[72px] md:h-[150px]">
      <motion.svg viewBox="0 0 1440 140" preserveAspectRatio="none" data-glass-paths className="block h-full w-full" style={{ scaleY: still ? 1 : scaleY, originY: 1 }}>
        <path d={EDGES[index % EDGES.length]} style={{ fill: color }} />
      </motion.svg>
    </div>
  );
}
