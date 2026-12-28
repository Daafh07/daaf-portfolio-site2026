"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/Button";
import { RiseWords } from "@/components/motion/RiseWords";
import { toOrantir } from "@/data/links";
import { sound } from "@/lib/sound/engine";

// "Work": what I make at ORANTIR. The stories are on orantir.com, so everything here goes there. Names, sentences and
// pictures are the ones of orantir.com/en/work. On a wide screen it is a list next to one big picture that follows
// the name you point at; on a smaller one you slide along the pictures.
const WORK = [
  { slug: "intermezzo", path: "/work/intermezzo", name: "Intermezzo ice cream", line: "A planner, a team app and an iPad in the shop for two ice cream shops in Tilburg." },
  { slug: "ros", path: "/work/ros", name: "ROS", line: "The contacts were never gone. They were sitting in 107,000 emails." },
  { slug: "praktijk-mosie", path: "/work/praktijk-mosie-project-1", name: "Praktijk Mosie", line: "A familiar look, rearranged for more calm, overview and ease of use." },
  { slug: "marea-soft-touch", path: "/work/marea-soft-touch", name: "Marea Soft Touch", line: "An address, email and a first website for a new practice in Goirle." },
  { slug: "wivon", path: "/work/wivon", name: "WIVON", line: "A chimney sweeping company lets AI prepare the planning, the worklists and the email." },
  { slug: "internetneeds", path: "/editions/internetneeds", name: "InternetNeeds", line: "Our own product: a place to share what the internet is still missing." },
];

export function Work() {
  const [active, setActive] = useState(0);
  const show = (i: number) => {
    if (i !== active) sound.play("cardDeal", i / (WORK.length - 1));
    setActive(i);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="overflow-x-clip pt-16 pb-48 md:pt-20 md:pb-72">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-end justify-between gap-x-10 gap-y-7 px-6">
        <h2 id="work-title" className="max-w-[8em] font-display text-[clamp(40px,6.3vw,88px)] leading-[1.02] text-balance text-fg">
          <RiseWords text="What came of it so far." />
        </h2>
        <Button href={toOrantir("/work")} className="h-12 px-6 text-[16px] md:mb-3">
          All work on orantir.com
        </Button>
      </div>

      <div className="mx-auto mt-14 hidden max-w-[1080px] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 px-6 lg:grid">
        <ul>
          {WORK.map(({ slug, path, name, line }, i) => (
            <li key={slug}>
              <span aria-hidden className="block h-px bg-fg/20" />
              <a
                href={toOrantir(path)}
                onPointerEnter={() => show(i)}
                onFocus={() => show(i)}
                className="block py-[18px] text-fg outline-offset-[-2px] focus-visible:outline-2 focus-visible:outline-fg"
              >
                <span className="flex items-center justify-between gap-4 font-display text-[28px] leading-[1.15]">
                  {name}
                  <svg viewBox="0 0 24 24" aria-hidden data-glass-paths className={`w-6 shrink-0 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${active === i ? "" : "-translate-x-2 opacity-0"}`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12.300C8 11.600 14 12.300 20.500 12M14.500 5.500C16.500 7.800 18.400 10 20.500 12C18.400 13.900 16.600 16 14.800 18.400" />
                  </svg>
                </span>
                <span className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(.22,.9,.24,1)] motion-reduce:transition-none ${active === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="min-h-0 overflow-hidden">
                    <span className="block max-w-[24rem] pt-2 text-[17px] leading-[1.5] text-sub text-pretty">{line}</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
          <li aria-hidden>
            <span className="block h-px bg-fg/20" />
          </li>
        </ul>
        {/* It runs off the right side of the screen, as the strings further down do. */}
        <a href={toOrantir(WORK[active].path)} tabIndex={-1} aria-hidden className="relative block min-h-[500px] overflow-hidden rounded-l-[24px] bg-raised lg:mr-[min(-24px,calc(516px-50vw))]">
          {WORK.map(({ slug }, i) => (
            <Image
              key={slug}
              src={`/work/${slug}.avif`}
              alt=""
              fill
              sizes="(min-width: 1024px) 60vw, 1px"
              className="object-cover transition-[opacity,scale] duration-700 ease-[cubic-bezier(.22,.9,.24,1)] motion-reduce:transition-none"
              style={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.04 }}
            />
          ))}
        </a>
      </div>

      <ul className="mt-10 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 [scrollbar-width:none] lg:hidden">
        {WORK.map(({ slug, path, name, line }) => (
          <li key={slug} className="w-[82vw] max-w-[440px] shrink-0 snap-start">
            <a href={toOrantir(path)} className="block rounded-[24px] text-fg outline-offset-2 transition-transform duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-fg active:scale-[0.985]">
              <Image src={`/work/${slug}.avif`} alt="" width={1240} height={800} sizes="(min-width: 1024px) 1px, 82vw" className="block aspect-[31/22] w-full rounded-[24px] bg-raised object-cover" />
              <span className="mt-5 block font-display text-[26px] leading-[1.15]">{name}</span>
              <span className="mt-2 block text-[17px] leading-[1.5] text-sub text-pretty">{line}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
