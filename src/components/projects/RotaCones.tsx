"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { sound } from "@/lib/sound/engine";

// The rota of an ice cream shop, small: every day is a cone and every scoop is someone working. A dashed scoop
// is a shift nobody has yet. The week is made up.
const WEEK = [
  { day: "Monday", needed: 2, start: 2 },
  { day: "Tuesday", needed: 2, start: 1 },
  { day: "Wednesday", needed: 2, start: 2 },
  { day: "Thursday", needed: 2, start: 2 },
  { day: "Friday", needed: 3, start: 3 },
  { day: "Saturday", needed: 3, start: 1 },
  { day: "Sunday", needed: 3, start: 2 },
];
const FLAVOURS = ["#ffe7b0", "#ff8fbd", "#b5d98c", "#8a4f33", "#ffd23f"];

// On a sheet of 60 x 150. A scoop has a wavy edge at the bottom, where it was pressed onto the one below.
const CONE = "M9 86H51L31.500 144Q30 147 28.500 144Z";
const WAFFLE = "M17 87L36 131M30 87L41 113M43 87L24 131M30 87L19 113";
const scoop = (level: number) => {
  const y = 78 - level * 27;
  return `M7 ${y}C7 ${y - 31} 53 ${y - 31} 53 ${y}C55 ${y + 9} 46 ${y + 12} 42 ${y + 7}C38 ${y + 13} 31 ${y + 13} 28 ${y + 7}C24 ${y + 13} 16 ${y + 12} 14 ${y + 7}C9 ${y + 10} 5 ${y + 6} 7 ${y}Z`;
};

export function RotaCones() {
  const [working, setWorking] = useState(WEEK.map(({ start }) => start));
  const [news, setNews] = useState("");
  const open = WEEK.reduce((sum, { needed }, i) => sum + needed - working[i], 0);

  const tap = (i: number) => {
    const { day, needed } = WEEK[i];
    const full = working[i] === needed;
    sound.play(full ? "stickerHome" : "stickerPop");
    setWorking(working.map((count, other) => (other === i ? count + (full ? -1 : 1) : count)));
    setNews(full ? `Someone can’t make it on ${day} after all.` : needed - working[i] === 1 ? `${day} is covered.` : `One more needed on ${day}.`);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* data-glass-free: the lens stays small here, so you see the scoop fall. */}
      <ol data-glass-free className="grid grid-cols-7 rounded-[26px] bg-[#4d0028] px-1.5 pt-6 pb-4 md:px-5 md:pt-9 md:pb-6">
        {WEEK.map(({ day, needed }, i) => (
          <li key={day}>
            <button
              type="button"
              aria-label={`${day}: ${working[i]} of ${needed} working`}
              onClick={() => tap(i)}
              className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-[14px] py-1 transition-transform duration-[120ms] ease-out outline-offset-2 focus-visible:outline-2 focus-visible:outline-white active:scale-[0.95]"
            >
              <svg viewBox="0 0 60 150" aria-hidden data-glass-paths className="block w-[86%] max-w-[66px] overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={CONE} fill="#eeb05a" />
                <path d={WAFFLE} stroke="#b8742b" strokeWidth={2} />
                {Array.from({ length: needed }, (_, level) => (
                  <path key={level} d={scoop(level)} stroke="#e58bb5" strokeWidth={2} strokeDasharray="4 5" style={{ opacity: level >= working[i] ? 1 : 0 }} />
                ))}
                <AnimatePresence initial={false}>
                  {Array.from({ length: working[i] }, (_, level) => (
                    <motion.path
                      key={level}
                      d={scoop(level)}
                      fill={FLAVOURS[(i * 2 + level) % FLAVOURS.length]}
                      initial={{ y: -46, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -30, opacity: 0, transition: { duration: 0.16 } }}
                      transition={{ y: { type: "spring", stiffness: 520, damping: 22 }, opacity: { duration: 0.1 } }}
                    />
                  ))}
                </AnimatePresence>
              </svg>
              <span className="font-blur text-[15px] leading-none text-white md:text-[20px]">{day.slice(0, 2)}</span>
            </button>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="mt-5 min-h-[3.2em] text-[17px] leading-[1.6] font-bold text-pretty">
        {!news ? "Every scoop is someone working. Tap a day to fill the gaps in this made-up week." : open === 0 ? "Every shift is covered. The shops can open." : `${news} ${open} ${open === 1 ? "shift" : "shifts"} still open.`}
      </p>
    </MotionConfig>
  );
}
