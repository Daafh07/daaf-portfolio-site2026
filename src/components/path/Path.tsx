"use client";

import { useRef } from "react";
import { RiseWords } from "@/components/motion/RiseWords";
import { PathString, type Pluck } from "./PathString";

// "How I got here": everything I started still goes on, so every start is a string that runs off the right side
// of the screen. Each one begins a little later than the one before it. The longer it has been going, the
// thicker the string and the lower its note, as on a guitar.
const STARTS = [
  { title: "Websites", since: "Since I was thirteen", body: "It began as a hobby, long before it was my work or my study.", weight: 13 },
  { title: "PLUS", since: "Since March 2022", body: "I started on the shop floor of this supermarket. I’ve led a team since November 2025, and that’s where I learned to keep people organised when everything happens at once.", weight: 9.5 },
  { title: "Fontys", since: "Since August 2025", body: "I study ICT. I finished the first year with a 10 out of 10, and now I’m in my second.", weight: 7 },
  { title: "mijnlabtest", since: "Since August 2026", body: "Full-stack developer. I design and build the internal platforms our teams work with every day.", weight: 4.5 },
  { title: "ORANTIR", since: "Since 2026", body: "My own company. Everything above comes together here.", weight: 2.5 },
];
const STRUM = 105; // ms between two strings when they are all played

export function Path() {
  const strings = useRef<(Pluck | null)[]>([]);

  const strum = () => strings.current.forEach((pluck, i) => setTimeout(() => pluck?.(0.24, 26), i * STRUM));

  return (
    <section id="experience" aria-labelledby="path-title" className="overflow-x-clip pt-20 pb-40 md:pt-32 md:pb-60">
      <div className="mx-auto w-full max-w-[1080px] px-6">
        <h2 id="path-title" className="max-w-[10em] font-blur text-[clamp(40px,6.3vw,88px)] leading-[1.02] text-balance text-fg">
          <RiseWords text="Everything I started, I still do." />
        </h2>

        <ol className="mt-20 flex flex-col gap-12 md:mt-28 md:gap-14">
          {STARTS.map(({ title, since, body, weight }, i) => (
            // On a phone the steps are small, so the text keeps its room.
            <li key={title} className="ml-[calc(var(--step)*14px)] md:ml-[calc(var(--step)*9.5%)]" style={{ "--step": i } as React.CSSProperties}>
              <div className="lg:flex lg:items-end lg:gap-10">
                <h3 className="shrink-0 font-blur text-[34px] leading-none text-fg md:text-[52px]">{title}</h3>
                <div className="mt-3 max-w-[25rem] text-[16px] leading-[1.55] font-medium text-pretty md:text-[17px] lg:mt-0">
                  <p className="font-bold text-fg">{since}</p>
                  <p className="text-sub">{body}</p>
                </div>
              </div>
              <PathString ref={(pluck) => void (strings.current[i] = pluck)} weight={weight} level={i / (STARTS.length - 1)} />
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-14">
          <button
            type="button"
            onClick={strum}
            className="h-12 cursor-pointer rounded-full bg-fg px-6 text-[16px] font-bold text-bg transition-transform duration-[120ms] ease-out outline-offset-4 focus-visible:outline-2 focus-visible:outline-fg active:scale-[0.97]"
          >
            Play them all
          </button>
          <p className="text-[17px] font-bold text-sub">Or pluck one yourself.</p>
        </div>
      </div>
    </section>
  );
}
