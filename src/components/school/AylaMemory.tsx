"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { sound } from "@/lib/sound/engine";

// What PAVE stands for, small: you decide what the assistant remembers. The student is made up.
const MEMORIES = ["Studies design in Tilburg", "Wants to work with people", "Finished an internship in May", "Rather not in a big office"];

export function AylaMemory() {
  const [memories, setMemories] = useState(MEMORIES);
  const forgotten = MEMORIES.length - memories.length;
  const answer = !forgotten
    ? "This is what I remember about you. Is anything here that shouldn’t be?"
    : memories.length
      ? "Forgotten. I won’t use it any more."
      : "Now I know nothing about you. That’s up to you.";

  const forget = (memory: string) => {
    sound.play("stickerHome");
    setMemories(memories.filter((other) => other !== memory));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-[430px] max-w-[560px] flex-col rounded-[28px] bg-[#f7f4ec] p-5 text-[#16291f] md:min-h-[480px] md:p-8">
        <p className="font-display text-[24px] leading-none md:text-[30px]">Ayla</p>
        <p aria-live="polite" className="mt-4 min-h-[3em] max-w-[24rem] text-[18px] leading-[1.45] font-medium text-pretty md:text-[21px]">
          {answer}
        </p>
        <ul className="mt-5 flex flex-col gap-2">
          <AnimatePresence initial={false} mode="popLayout">
            {memories.map((memory) => (
              <motion.li
                key={memory}
                layout
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="flex min-h-14 items-center justify-between gap-3 rounded-[16px] bg-[#e8ebdf] py-1.5 pr-1.5 pl-4 text-[16px] leading-[1.3] font-normal md:pl-5 md:text-[17px]"
              >
                {memory}
                <button
                  type="button"
                  aria-label={`Forget: ${memory}`}
                  onClick={() => forget(memory)}
                  className="h-11 shrink-0 cursor-pointer rounded-[12px] bg-[#cfe0d3] px-4 text-[15px] font-medium transition-transform duration-[120ms] ease-out outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#16291f] active:scale-[0.96]"
                >
                  Forget
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {forgotten > 0 && (
          <button
            type="button"
            onClick={() => {
              sound.play("stickerPop");
              setMemories(MEMORIES);
            }}
            className="mt-auto h-11 w-fit cursor-pointer rounded-[12px] bg-[#2c5445] px-5 text-[15px] font-medium text-[#f7f4ec] transition-transform duration-[120ms] ease-out outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#16291f] active:scale-[0.97]"
          >
            Tell her again
          </button>
        )}
      </div>
      <p className="mt-5 text-[17px] leading-[1.6] font-medium">Let her forget something. This student is made up.</p>
    </MotionConfig>
  );
}
