"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef } from "react";
import { Drip } from "@/components/motion/Drip";

// What I believe in, under water. The words light up one by one while you scroll, as if you read them aloud, and a
// line is drawn under the last two.
const BELIEF = "I want technology to make more possible. For everyone, not just for big companies. Computers can take over the dull work, but a person always has";
const ENDING = "the last word.";
const DIM = 0.3; // how light a word is before its turn

export function Vision() {
  const section = useRef<HTMLElement>(null);
  const text = useRef<HTMLHeadingElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: text, offset: ["start 0.82", "end 0.55"] });

  const read = (progress: number) => {
    const words = text.current?.querySelectorAll<HTMLElement>("[data-word]") ?? [];
    const at = still ? words.length : progress * (words.length + 1);
    words.forEach((word, i) => (word.style.opacity = String(DIM + (1 - DIM) * Math.min(1, Math.max(0, at - i)))));
    text.current?.toggleAttribute("data-read", at >= words.length);
  };
  useMotionValueEvent(scrollYProgress, "change", read);
  useEffect(() => read(scrollYProgress.get()));

  // The menu takes the colour of the sea for as long as it is over it.
  useEffect(() => {
    const page = document.documentElement;
    const leave = () => page.dataset.world === "sea" && delete page.dataset.world;
    const observer = new IntersectionObserver(([entry]) => void (entry.isIntersecting ? (page.dataset.world = "sea") : leave()), { rootMargin: "-36px 0px -95% 0px" });
    if (section.current) observer.observe(section.current);
    return () => {
      observer.disconnect();
      leave();
    };
  }, []);

  return (
    <section ref={section} id="vision" aria-label="What I believe in" className="sea relative">
      <Drip color="var(--sea)" index={2} />
      <div className="mx-auto max-w-[1080px] px-6 pt-20 pb-56 md:pt-32 md:pb-80">
        <h2 ref={text} className="vision max-w-[17em] font-display text-[clamp(34px,5.6vw,78px)] leading-[1.1] text-pretty text-fg">
          {BELIEF.split(" ").map((word, i) => (
            <span key={i}>
              <span data-word>{word}</span>{" "}
            </span>
          ))}
          <span className="relative inline-block whitespace-nowrap">
            <span data-word>{ENDING}</span>
            <svg viewBox="0 0 300 24" aria-hidden data-glass-paths className="absolute inset-x-0 top-[88%] w-full overflow-visible">
              <path className="pen" pathLength={1} d="M3 13C40 5 72 18 112 12C150 6 178 17 214 11C246 6 272 14 297 8" />
            </svg>
          </span>
        </h2>
      </div>
    </section>
  );
}
