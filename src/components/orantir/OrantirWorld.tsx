"use client";

import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { sound } from "@/lib/sound/engine";
import { toOrantir } from "@/data/links";
import { DRAWINGS, type Drawing } from "./drawings";
import { LineDrawing, WashFilter } from "./LineDrawing";
import { across, along, through, type Point } from "./route";

// Why I started ORANTIR, told along one line. Every drawing of ORANTIR is a single line; here they are strung
// together into one that draws itself while you scroll, and ends on the hill my own coast starts with.
//
// The line is drawn as far as a pen that sits at this height of the screen (0 is the top, 1 the bottom).
const PEN = 0.74;
const EDGE = 13; // px between the line and the side of a phone, where it runs past the text

type Stop = { title: string; body: string; drawing: Drawing; link?: { label: string; href: string } };

const STOPS: Stop[] = [
  { title: "It began as a hobby", body: "I was thirteen when I made my first website. More and more people asked me to make something for them, until it was no longer just a hobby.", drawing: DRAWINGS.website },
  { title: "Small businesses fall in between", body: "Between an expensive agency and a freelancer who is gone after launch. I wanted to be the one who stays.", drawing: DRAWINGS.shop },
  { title: "I wanted to do it my way", body: "To make my own choices and build something that is really mine. In 2026 that became ORANTIR.", drawing: DRAWINGS.compass },
  {
    title: "Room for my own ideas",
    body: "InternetNeeds began as a private project: a place to write down what the internet is still missing. Now it is the first product ORANTIR released.",
    drawing: DRAWINGS.launch,
    link: { label: "About InternetNeeds", href: toOrantir("/editions/internetneeds") },
  },
];

// The hill on a sheet of 1440 x 220, stretched to the width of the screen, and where the line lands on it.
const HILL = "M0 152C170 150 300 104 500 92C720 79 850 46 1060 44C1230 43 1340 84 1440 112V221H0Z";
const LANDING = { x: 500 / 1440, y: 92 / 220 };

// One stretch of the line, drawn while the pen goes from `from` to `to` (px from the top of the section).
type Stretch = { element: SVGElement; from: number; to: number; stop?: number };

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function OrantirWorld() {
  const section = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const hill = useRef<SVGSVGElement>(null);
  const drawings = useRef<(SVGSVGElement | null)[]>([]);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const routes = useRef<(SVGPathElement | null)[]>([]);
  const stretches = useRef<Stretch[]>([]);
  const reached = useRef(0); // how many stops the pen has passed, for the sound
  const still = useReducedMotion();

  // How far the pen is, from 0 (top of the section) to 1 (its end), with a little weight behind it.
  const { scrollYProgress } = useScroll({ target: section, offset: [`start ${PEN}`, `end ${PEN}`] });
  const pen = useSpring(scrollYProgress, { stiffness: 170, damping: 32, mass: 0.6 });

  const draw = (progress: number) => {
    const height = section.current?.offsetHeight ?? 0;
    const y = still ? Infinity : progress * height;
    let passed = 0;
    for (const { element, from, to, stop } of stretches.current) {
      const drawn = clamp((y - from) / (to - from));
      element.style.setProperty("--drawn", drawn.toFixed(4));
      if (stop !== undefined && drawn > 0.5) passed = stop + 1;
    }
    if (passed > reached.current && !still) sound.play("timelineStep", passed / STOPS.length);
    reached.current = passed;
  };
  useMotionValueEvent(pen, "change", draw);

  // Where everything is. The stretches between the drawings depend on it, so they follow every resize.
  useEffect(() => {
    const element = section.current;
    if (!element) return;

    const measure = () => {
      // On the way to another page this section is hidden and its parts are already gone: nothing to measure.
      if (!heading.current || !hill.current || !element.offsetWidth) return;
      const origin = element.getBoundingClientRect();
      const box = (target: Element) => {
        const rect = target.getBoundingClientRect();
        return { left: rect.left - origin.left, right: rect.right - origin.left, top: rect.top - origin.top, bottom: rect.bottom - origin.top };
      };
      const wide = matchMedia("(min-width: 768px)").matches;
      const sheets = drawings.current.filter((sheet) => sheet !== null);
      const boxes = sheets.map(box);
      const lines = rows.current.filter((row) => row !== null).map(box);
      const ends = sheets.map((sheet, i) => {
        const line = sheet.querySelector<SVGPathElement>(".pen")!;
        const scale = (boxes[i].right - boxes[i].left) / 160;
        const place = ({ x, y }: DOMPoint): Point => ({ x: boxes[i].left + x * scale, y: boxes[i].top + y * scale });
        // The line runs on in the direction it had: `into` lies just before its start, `out` just after its end.
        const length = line.getTotalLength();
        const onward = (at: Point, before: Point) => {
          const size = Math.hypot(at.x - before.x, at.y - before.y) || 1;
          const reach = wide ? 24 : 9;
          return { x: at.x + ((at.x - before.x) / size) * reach, y: at.y + ((at.y - before.y) / size) * reach };
        };
        const start = place(line.getPointAtLength(0));
        const end = place(line.getPointAtLength(length));
        return { start, end, into: onward(start, place(line.getPointAtLength(5))), out: onward(end, place(line.getPointAtLength(length - 5))) };
      });
      const under = box(heading.current);
      const ground = box(hill.current);
      const landing = { x: LANDING.x * origin.width, y: ground.top + LANDING.y * (ground.bottom - ground.top) };

      const list: Stretch[] = [];
      let penAt = under.bottom + 12;
      const add = (target: SVGElement, to: number, stop?: number) => {
        list.push({ element: target, from: penAt, to: Math.max(to, penAt + 1), stop });
        penAt = Math.max(to, penAt + 1);
      };

      sheets.forEach((sheet, i) => {
        const route = routes.current[i];
        if (!route) return;
        const { start, into } = ends[i];
        if (i === 0) {
          // From under the heading to the first drawing.
          const from = { x: under.left + 6, y: under.bottom + 22 };
          const side = Math.max(9, start.x - 34);
          route.setAttribute("d", through([from, { x: from.x + 76, y: from.y - 2 }, { x: from.x + 98, y: from.y + 26 }, { x: from.x + 52, y: from.y + 62 }, { x: side, y: (from.y + start.y) / 2 + 20 }, { x: side + 2, y: start.y - 20 }, into, start]));
        } else {
          const { end, out } = ends[i - 1];
          const space = { top: lines[i - 1].bottom, bottom: lines[i].top };
          // Stay beside the drawings: on the side where the line comes out, or goes in.
          const beside = (point: Point, at: number) => {
            const outside = point.x > (boxes[at].left + boxes[at].right) / 2;
            if (!wide) return outside ? origin.width - EDGE : EDGE;
            return outside ? Math.max(point.x + 20, boxes[at].right - 6) : Math.min(point.x - 20, boxes[at].left + 6);
          };
          const [exit, entry] = [beside(end, i - 1), beside(start, i)];
          route.setAttribute("d", wide ? across({ from: end, out, into, to: start }, exit, entry, space, i % 2 === 1) : along({ from: end, out, into, to: start }, exit, entry, space));
        }
        add(route, Math.max(boxes[i].top + 20, Math.min(start.y, boxes[i].top + 60)));
        add(sheet, boxes[i].bottom - 20, i);
      });

      // The last stretch: down from the paper plane, and onto the hill.
      const last = routes.current[sheets.length];
      if (last) {
        const { end, out } = ends[sheets.length - 1];
        const side = wide ? end.x + 46 : origin.width - EDGE - 5;
        const low = lines[lines.length - 1].bottom;
        last.setAttribute(
          "d",
          through([
            end,
            out,
            { x: side, y: end.y + 34 },
            { x: side, y: (end.y + low) / 2 + 30 },
            { x: side - origin.width * 0.05, y: low + 10 },
            { x: landing.x - origin.width * 0.1, y: (low + landing.y) / 2 },
            { x: landing.x - origin.width * 0.14, y: landing.y - 18 },
            { x: landing.x - origin.width * 0.06, y: landing.y + 5 },
            landing,
          ]),
        );
        add(last, landing.y);
      }
      stretches.current = list;
      draw(pen.get());
    };

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- draw only reads refs and `still`
  }, [pen, still]);

  return (
    <section ref={section} aria-labelledby="orantir-story" className="relative overflow-x-clip bg-[#E6E1D6] text-[#121411]">
      <WashFilter />
      <svg aria-hidden data-glass-paths className="line-route pointer-events-none absolute inset-0 h-full w-full">
        {[...STOPS, null].map((_, i) => (
          <path key={i} ref={(path) => void (routes.current[i] = path)} className="pen" pathLength={1} />
        ))}
      </svg>

      <div className="mx-auto w-full max-w-[1080px] px-6 pt-10 md:pt-20">
        <h2 ref={heading} id="orantir-story" className="max-w-[13em] font-[family-name:var(--font-manrope)] text-[clamp(34px,5.4vw,68px)] leading-[1.04] font-bold tracking-[-0.04em] text-balance">
          One line, from a hobby to a company of my own.
        </h2>

        <ol className="mt-32 flex flex-col gap-28 md:mt-28 md:gap-36">
          {STOPS.map(({ title, body, drawing, link }, i) => (
            <li key={title} ref={(row) => void (rows.current[i] = row)} className="flex flex-col gap-11 md:grid md:grid-cols-2 md:items-center md:gap-28">
              <LineDrawing
                ref={(sheet) => void (drawings.current[i] = sheet)}
                drawing={drawing}
                className={`w-[210px] md:w-[min(100%,360px)] ${i % 2 ? "self-end md:order-2 md:justify-self-end" : "self-start"}`}
              />
              <div>
                <h3 className="font-[family-name:var(--font-manrope)] text-[clamp(28px,3.4vw,44px)] leading-[1.08] font-bold tracking-[-0.035em] text-balance">{title}</h3>
                <p className="mt-4 max-w-[27rem] font-[family-name:var(--font-geist)] text-[17px] leading-[1.55] text-[#2E322B] text-pretty md:text-[19px]">{body}</p>
                {link && (
                  <a
                    href={link.href}
                    className="mt-7 inline-flex h-12 items-center rounded-full bg-[#121411] px-6 font-[family-name:var(--font-geist)] text-[16px] font-medium text-[#F7F4EC] transition-transform duration-[120ms] ease-out active:scale-[0.97]"
                  >
                    {link.label}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="relative mt-44 md:mt-52">
        <Fox />
        <svg ref={hill} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden data-glass-paths className="pointer-events-none relative block h-[150px] w-full md:h-[220px]">
          <path d={HILL} className="fill-bg" />
        </svg>
      </div>
    </section>
  );
}

// ORANTIR's fox, asleep on the hill. Wake it and it sits up for a while.
const AWAKE = 4500; // ms

function Fox() {
  const [awake, setAwake] = useState(false);
  useEffect(() => {
    if (!awake) return;
    const timer = setTimeout(() => setAwake(false), AWAKE);
    return () => clearTimeout(timer);
  }, [awake]);

  return (
    <button
      type="button"
      aria-label="Wake the fox"
      data-awake={awake || undefined}
      onClick={() => {
        if (!awake) sound.play("grab");
        setAwake(true);
      }}
      className="fox absolute bottom-[calc(80%-34px)] left-[73%] h-[130px] w-[130px] -translate-x-1/2 cursor-pointer md:bottom-[calc(80%-46px)] md:h-[180px] md:w-[180px]"
    >
      <LineDrawing drawing={DRAWINGS.foxAsleep} className="fox-asleep absolute inset-0" />
      <LineDrawing drawing={DRAWINGS.foxAwake} className="fox-awake absolute inset-0" />
    </button>
  );
}
