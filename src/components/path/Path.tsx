"use client";

import { useRef } from "react";
import { Drip } from "@/components/motion/Drip";
import { RiseWords } from "@/components/motion/RiseWords";
import { PathString, type Pluck } from "./PathString";

// "How I got here", a list whose lines are strings. Each one runs off the right side of the screen, because it still
// goes on. The longer it has been going, the thicker the string and the lower its note, as on a guitar. What has ended has a string that stops (`reach`, a part of the screen), and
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
      <div className="overflow-x-clip pt-16 pb-44 md:pt-20 md:pb-64">
      <div className="mx-auto w-full max-w-[1080px] px-6">
        <h2 id="path-title" className="max-w-[10em] font-display text-[clamp(40px,6.3vw,88px)] leading-[1.02] text-balance text-fg">
          <RiseWords text="One thing led to another." />
        </h2>

        <ol className="mt-12 md:mt-16">
          {STARTS.map(({ title, since, body, weight, reach, dotted }, i) => (
            <li key={title} className="pt-3 md:pt-4">
              <div className="grid gap-x-10 gap-y-1.5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-baseline">
                <h3 className="font-display text-[34px] leading-none text-fg md:text-[48px]">{title}</h3>
                <div className="max-w-[34rem] text-[17px] leading-[1.55] text-pretty">
                  <p className="font-medium text-fg">{since}</p>
                  <p className="text-sub">{body}</p>
                </div>
              </div>
              <PathString ref={(pluck) => void (strings.current[i] = pluck)} weight={weight} reach={reach} dotted={dotted} level={i / (STARTS.length - 1)} />
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-8">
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
