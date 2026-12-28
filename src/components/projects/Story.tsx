"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { RiseWords } from "@/components/motion/RiseWords";
import { Drip } from "./Drip";
import { OriginLabel } from "./OriginLabel";

type StoryProps = {
  slug: string;
  name: string;
  /** The colour of this world. Dark enough for white text. */
  ink: string;
  index: number;
  link?: { label: string; href: string };
  /** The thing you can touch. */
  demo: ReactNode;
  children: ReactNode;
};

/** One project: its name as big as it gets, its story, and something to touch. The menu takes its colour. */
export function Story({ slug, name, ink, index, link, demo, children }: StoryProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const page = document.documentElement;
    const leave = () => {
      if (page.dataset.ink !== ink) return; // the next world has already taken over
      delete page.dataset.ink;
      page.style.removeProperty("--ink");
    };
    // Only the strip at the top of the screen counts: that is where the menu is.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return leave();
        page.dataset.ink = ink;
        page.style.setProperty("--ink", ink);
      },
      { rootMargin: "-36px 0px -95% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      leave();
    };
  }, [ink]);

  return (
    <article ref={ref} aria-label={name} className="relative text-white" style={{ backgroundColor: ink }}>
      <Drip color={ink} index={index} />
      <div className="mx-auto w-full max-w-[1080px] px-6 pt-8 pb-40 md:pt-10 md:pb-72">
        <h3 className="font-blur text-[clamp(38px,10.4vw,124px)] leading-[0.98]">
          <RiseWords text={name} />
        </h3>
        <OriginLabel slug={slug} className="mt-5 md:mt-7" />
        <div className="mt-10 grid gap-12 md:mt-16 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
          <div>
            <div className="flex max-w-[27rem] flex-col gap-5 text-[17px] leading-[1.6] font-medium text-pretty md:text-[18px]">{children}</div>
            {link && (
              <a
                href={link.href}
                className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-6 text-[16px] font-bold transition-transform duration-[120ms] ease-out outline-offset-4 focus-visible:outline-2 focus-visible:outline-white active:scale-[0.97]"
                style={{ color: ink }}
              >
                {link.label}
              </a>
            )}
          </div>
          <div className="min-w-0">{demo}</div>
        </div>
      </div>
    </article>
  );
}
