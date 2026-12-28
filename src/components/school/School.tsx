"use client";

import { useId, useState, type ReactNode } from "react";
import { RiseWords } from "@/components/motion/RiseWords";
import { DRAWINGS } from "@/components/orantir/drawings";
import { LineDrawing } from "@/components/orantir/LineDrawing";
import { sound } from "@/lib/sound/engine";
import { AylaMemory } from "./AylaMemory";
import { TileWall } from "./TileWall";

// "School": four quiet lines. Open one to read what it is and what I did, and for two of them to try something.
type SchoolProject = { name: string; how: string; story: string[]; extra: ReactNode };

const PROJECTS: SchoolProject[] = [
  {
    name: "PAVE",
    how: "With a team, for Npuls",
    story: [
      "Students collect proof of what they can do, and Ayla, an AI assistant, helps them on their way to a job. What she remembers about you stays yours to manage.",
      "I built the app for iPhone and Apple Watch, and later helped bring the website in line with it.",
    ],
    extra: <AylaMemory />,
  },
  {
    name: "Thank You Wall",
    how: "With a team, for Livewall",
    story: [
      "How do you thank the partners you work with? With a wall of Delft blue tiles, in 3D in your browser. Every partner gets a tile, and when it clicks into place, the whole wall feels it.",
      "I worked on the design, the 3D wall and the rooms around it, and brought everyone’s parts together.",
    ],
    extra: <TileWall />,
  },
  {
    name: "PitWall",
    how: "On my own",
    story: ["A dashboard for the Formula 1 season. I made it from start to finish."],
    extra: <LineDrawing drawing={DRAWINGS.speed} className="w-[150px] md:w-[190px]" />,
  },
  {
    name: "EduCheck",
    how: "With a group",
    story: ["An app that keeps track of attendance."],
    extra: <LineDrawing drawing={DRAWINGS.check} className="w-[150px] md:w-[190px]" />,
  },
];

export function School() {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <section id="school" aria-labelledby="school-title" className="pt-6 pb-40 md:pb-56">
      <div className="mx-auto grid max-w-[1080px] px-6 gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="school-title" className="font-display text-[clamp(38px,5vw,64px)] leading-[1.03] text-fg">
            <RiseWords text="Made at school." />
          </h2>
          <p className="mt-5 max-w-[24rem] text-[17px] leading-[1.6] text-sub text-pretty">For my ICT study at Fontys. Open one to see what I did.</p>
        </div>

        <ul>
          {PROJECTS.map(({ name, how, story, extra }, i) => {
            const isOpen = open === i;
            return (
              <li key={name}>
                <span aria-hidden className="block h-px bg-fg/20" />
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${i}`}
                    onClick={() => {
                      sound.play(isOpen ? "stickerHome" : "stickerPop");
                      setOpen(isOpen ? null : i);
                    }}
                    className="flex w-full cursor-pointer items-center gap-5 py-5 text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-fg md:py-6"
                  >
                    <span className="flex flex-1 flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between md:gap-6">
                      <span className="font-display text-[26px] leading-[1.1] text-fg md:text-[32px]">{name}</span>
                      <span className="text-[16px] text-sub">{how}</span>
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-raised text-fg">
                      <svg viewBox="0 0 24 24" aria-hidden data-glass-paths className="w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                        <path d="M4 12.200C9 11.700 15 12.300 20 11.900" />
                        <path d="M12.100 4C11.700 9 12.300 15 11.900 20" className="origin-center transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: isOpen ? "scaleY(0)" : undefined }} />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div id={`${id}-${i}`} inert={!isOpen} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,.9,.24,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex max-w-[34rem] flex-col gap-4 pt-1 text-[17px] leading-[1.6] text-sub text-pretty">
                      {story.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                    </div>
                    <div className="pt-8 pb-10 text-fg">{extra}</div>
                  </div>
                </div>
              </li>
            );
          })}
          <li aria-hidden>
            <span className="block h-px bg-fg/20" />
          </li>
        </ul>
      </div>
    </section>
  );
}
