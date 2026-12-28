"use client";

import { MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { sound } from "@/lib/sound/engine";

// How InternetNeeds works, small: the more people miss something, the higher it goes.
const NEEDS = ["All receipts in one place", "Menus without a PDF", "A seat on the train", "Who on my street has a ladder?"];

export function NeedsList() {
  // In the order they are shown: the most missed first, and otherwise whoever got there first.
  const [needs, setNeeds] = useState(NEEDS.map((title) => ({ title, count: 0 })));

  const miss = (title: string) => {
    const next = needs.map((need) => (need.title === title ? { ...need, count: need.count + 1 } : need));
    const count = next.find((need) => need.title === title)!.count;
    sound.play("timelineStep", Math.min(1, count / 8));
    setNeeds(next.sort((a, b) => b.count - a.count));
  };

  return (
    <MotionConfig reducedMotion="user">
      <ol className="flex flex-col gap-2.5 md:gap-3">
        {needs.map(({ title, count }) => (
          <motion.li key={title} layout="position" transition={{ type: "spring", stiffness: 420, damping: 32 }}>
            <button
              type="button"
              onClick={() => miss(title)}
              aria-label={`${title}. I miss this too. ${count} so far.`}
              className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[20px] bg-[#0f1c4d] py-3 pr-3 pl-5 text-left transition-transform duration-[120ms] ease-out outline-offset-2 focus-visible:outline-2 focus-visible:outline-white active:scale-[0.98] md:py-3.5 md:pr-3.5 md:pl-7"
            >
              <span className="text-[17px] leading-[1.3] font-bold md:text-[21px]">{title}</span>
              <motion.span
                key={count}
                initial={count ? { scale: 1.35 } : false}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 14 }}
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[15px] font-blur text-[22px] leading-none md:h-[68px] md:w-[68px] md:text-[28px] ${count ? "bg-white text-[#2451e8]" : "bg-[#2b47a8] text-white"}`}
              >
                {count}
              </motion.span>
            </button>
          </motion.li>
        ))}
      </ol>
      <p className="mt-5 text-[17px] leading-[1.6] font-bold text-pretty">Miss one of these? Tap it. Every tap is someone who misses it too. I made these four up, the real ones are on the site.</p>
    </MotionConfig>
  );
}
