"use client";

import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { sound } from "@/lib/sound/engine";

// The advent calendar of Intermezzo, small: the same 21 days with the same games behind them, and gold for the
// days with the better prizes. Taken from the game's own schedule (games.js).
const GAMES = {
  catch: "catch the oliebollen in your ice cream cup",
  stack: "stack the scoops as high as you can",
  fry: "fry the oliebollen",
  sort: "sort them, fast",
  find: "find the golden oliebol",
  memory: "powdered sugar memory",
  sled: "sledding over the Heuvelring",
  scoop: "scoop ice cream to order",
  guess: "guess the flavour",
  throw: "throw the oliebollen",
};
const DAYS: (keyof typeof GAMES)[] = [
  "catch", "stack", "fry", "sort", "find", "memory", "sled",
  "scoop", "catch", "guess", "fry", "throw", "stack", "memory",
  "scoop", "sort", "stack", "find", "throw", "catch", "sled",
];
const GOLD = [5, 10, 15, 21];

export function AdventDoors() {
  const [open, setOpen] = useState<number[]>([]);
  const [last, setLast] = useState<number>();

  const toggle = (day: number) => {
    const opening = !open.includes(day);
    sound.play(opening ? "stickerPop" : "stickerHome");
    setOpen(opening ? [...open, day] : open.filter((other) => other !== day));
    setLast(opening ? day : undefined);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="rounded-[26px] bg-[#0b1c38] p-3 md:p-5">
        <ol className="grid grid-cols-7 gap-1.5 md:gap-2.5">
          {DAYS.map((game, i) => {
            const day = i + 1;
            const isOpen = open.includes(day);
            const gold = GOLD.includes(day);
            return (
              <li key={day}>
                <button
                  type="button"
                  aria-pressed={isOpen}
                  aria-label={`Door ${day}`}
                  onClick={() => toggle(day)}
                  className="relative block aspect-square w-full cursor-pointer rounded-[9px] bg-[#1d3459] outline-offset-2 focus-visible:outline-2 focus-visible:outline-white md:rounded-[14px]"
                >
                  <motion.span className="absolute inset-[9%] block" initial={false} animate={{ scale: isOpen ? 1 : 0.3, opacity: isOpen ? 1 : 0 }} transition={{ type: "spring", stiffness: 380, damping: 15 }}>
                    <Image src="/projects/oliebol.webp" alt="" fill sizes="80px" className="object-contain" />
                  </motion.span>
                  {/* The door itself turns on its left side. */}
                  <motion.span
                    className={`absolute inset-0 flex items-center justify-center rounded-[9px] font-blur text-[clamp(14px,2vw,24px)] leading-none md:rounded-[14px] ${gold ? "bg-[#ffc845] text-[#0b1c38]" : "bg-[#ff4f9f] text-[#0b1c38]"}`}
                    initial={false}
                    animate={{ scaleX: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
                    transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                    style={{ originX: 0 }}
                  >
                    {day}
                  </motion.span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <p aria-live="polite" className="mt-5 min-h-[3.2em] text-[17px] leading-[1.6] font-bold">
        {last ? `Behind door ${last}: ${GAMES[DAYS[last - 1]]}.` : "Open a door. Gold ones had the better prizes."}
      </p>
    </MotionConfig>
  );
}
