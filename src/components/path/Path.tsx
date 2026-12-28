"use client";

import { useRef } from "react";
import { Drip } from "@/components/motion/Drip";
import { RiseWords } from "@/components/motion/RiseWords";
import { PathString, type Pluck } from "./PathString";

// "How I got here": every start is a string that runs off the right side of the screen, because it still goes on.
// Each one begins a little later than the one before it. The longer it has been going, the thicker the string and
// the lower its note, as on a guitar. What has ended has a string that stops (`reach`, a part of the screen), and
// what is still a secret is only dots.
type Start = { title: string; since: string; body: string; weight: number; reach?: number; dotted?: boolean };
const STARTS: Start[] = [
  { title: "Websites", since: "Since I was thirteen", body: "It began as a hobby, long before it was my work or my study.", weight: 13 },
  { title: "PLUS", since: "March 2022 to January 2027", body: "I started on the shop floor of this supermarket and ended up leading a team. That’s where I learned to keep people organised when everything happens at once.", weight: 9.5, reach: 0.6 },
  { title: "Fontys", since: "Since August 2025", body: "I study ICT. I finished the first year with a 10 out of 10, and now I’m in my second.", weight: 7 },
  { title: "mijnlabtest", since: "Since August 2026", body: "Full-stack developer. I design and build the internal platforms our teams work with every day.", weight: 5.5 },
  { title: "ORANTIR", since: "Since 2026", body: "My own company. Everything above comes together here.", weight: 4 },
  { title: "Still a secret", since: "Not out yet", body: "I’m building something new. I can’t tell you what it is, but keep an eye out.", weight: 5, dotted: true },
];
const STRUM = 105; // ms between two strings when they are all played

export function Path() {
  const strings = useRef<(Pluck | null)[]>([]);

  const strum = () => strings.current.forEach((pluck, i) => setTimeout(() => pluck?.(0.24, 26), i * STRUM));

  return (
    <section id="experience" aria-labelledby="path-title" className="relative bg-bg">
      <Drip color="var(--bg)" index={0} />
      <div className="overflow-x-clip pt-16 pb-36 md:pt-20 md:pb-52">
      <div className="mx-auto w-full max-w-[1080px] px-6">
        <h2 id="path-title" className="max-w-[10em] font-display text-[clamp(40px,6.3vw,88px)] leading-[1.02] text-balance text-fg">
          <RiseWords text="One thing led to another." />
        </h2>

        <ol className="mt-20 flex flex-col gap-12 md:mt-28 md:gap-14">
          {STARTS.map(({ title, since, body, weight, reach, dotted }, i) => (
            // On a phone the steps are small, so the text keeps its room.
            <li key={title} className="ml-[calc(var(--step)*14px)] md:ml-[calc(var(--step)*8%)]" style={{ "--step": i } as React.CSSProperties}>
              <div className="lg:flex lg:items-end lg:gap-10">
                <h3 className="shrink-0 font-display text-[34px] leading-none text-fg md:text-[52px]">{title}</h3>
                <div className="mt-3 max-w-[25rem] text-[16px] leading-[1.55] font-normal text-pretty md:text-[17px] lg:mt-0">
                  <p className="font-medium text-fg">{since}</p>
                  <p className="text-sub">{body}</p>
                </div>
              </div>
              <PathString ref={(pluck) => void (strings.current[i] = pluck)} weight={weight} reach={reach} dotted={dotted} level={i / (STARTS.length - 1)} />
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-14">
          <button
            type="button"
            onClick={strum}
            className="h-12 cursor-pointer rounded-full bg-fg px-6 text-[16px] font-medium text-bg transition-transform duration-[120ms] ease-out outline-offset-4 focus-visible:outline-2 focus-visible:outline-fg active:scale-[0.97]"
          >
            Play them all
          </button>
          <p className="text-[17px] font-medium text-sub">Or pluck one yourself.</p>
        </div>
      </div>
      </div>
    </section>
  );
}
