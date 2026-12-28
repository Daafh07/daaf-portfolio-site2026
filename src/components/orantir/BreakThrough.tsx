"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { toOrantir } from "@/data/links";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { sound } from "@/lib/sound/engine";
import { Drip } from "@/components/motion/Drip";
import { OrantirLogo } from "./OrantirLogo";
import { SHARDS, type Shard } from "./shards";

// The way from my world into ORANTIR's. The screen stays still while you scroll: the D from the intro
// comes flying in, hits the sea, the page cracks and falls apart, and behind it lies ORANTIR.
//
// `SCROLL` is how long that takes. The rest are moments on the way, from 0 (the section fills the screen)
// to 1 (it lets go again).
const SCROLL = 260; // svh of scrolling
const HIT = 0.24; // the D hits the page
const CRACKED = 0.42; // the cracks have reached the edges and the page lets go
const FALLEN = 0.8; // the last shard is gone
const OPEN = 0.66; // O/ unfolds to ORANTIR/

// The menu takes the colour of the sea, and ORANTIR's once its world is behind it. After that it is mine again.
const dressMenu = (inside: boolean, open: boolean) => {
  if (inside) document.documentElement.dataset.world = open || matchMedia("(prefers-reduced-motion: reduce)").matches ? "orantir" : "sea";
  else delete document.documentElement.dataset.world;
};

const between = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)));

// What is written on the page that breaks. Every shard carries its own copy, so the words break with it.
function Page() {
  return (
    <div className="sea flex h-full w-full flex-col items-center justify-between py-[17svh] text-center font-display text-[clamp(38px,9.4vw,148px)] leading-none text-fg">
      <span>Time to break</span>
      <span>the internet.</span>
    </div>
  );
}

function ShardPiece({ shard }: { shard: Shard }) {
  const { left, top, width, height, outline } = shard;
  return (
    <div
      className="break-shard absolute"
      style={
        {
          left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%`,
          "--dx": shard.dx, "--dy": shard.dy, "--speed": shard.speed, "--spin": shard.spin,
          "--tilt-x": shard.tiltX, "--tilt-y": shard.tiltY, "--wait": shard.wait,
        } as CSSProperties
      }
    >
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `polygon(${outline.split(" ").map((point) => point.split(",").map((n) => `${n}%`).join(" ")).join(",")})` }}>
        {/* The page at its full size, moved so that this shard shows its own part of it. */}
        <div className="absolute" style={{ width: `${10000 / width}%`, height: `${10000 / height}%`, left: `${(-left / width) * 100}%`, top: `${(-top / height) * 100}%` }}>
          <Page />
        </div>
      </div>
      <Edge outline={outline} />
    </div>
  );
}

// The light on the broken edge.
function Edge({ outline }: { outline: string }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
      <polygon points={outline} fill="none" stroke="#fafafa" strokeOpacity={0.55} strokeWidth={1.25} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** The break, with the rest of ORANTIR's world (`children`) right behind it. */
export function BreakThrough({ children }: { children?: ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null); // everything that is ORANTIR's, for the colours of the menu
  const stage = useRef<HTMLDivElement>(null);
  const letter = useRef<HTMLSpanElement>(null);
  const last = useRef(0);
  const underMenu = useRef(false); // whether this world lies behind the menu bar
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  // Straight to the elements, without a render for every frame.
  const show = (progress: number) => {
    const element = stage.current;
    if (!element || !letter.current) return;
    const fly = between(progress, 0.04, HIT);
    const broken = between(progress, CRACKED, FALLEN);
    element.style.setProperty("--crack", String(between(progress, HIT, CRACKED)));
    element.style.setProperty("--break", String(broken));
    element.toggleAttribute("data-broken", broken > 0);
    element.toggleAttribute("data-open", progress > OPEN);
    dressMenu(underMenu.current, progress > OPEN);
    // The D comes from behind you: huge and see-through at first, then it hits, and drops into the hole.
    const away = 1 - fly;
    const gone = between(broken, 0, 0.35);
    letter.current.style.transform = `translate(-50%, -50%) scale(${(1 + away * away * 9) * (1 - gone)}) rotate(${away * -70 + gone * 120}deg)`;
    letter.current.style.opacity = String(Math.min(1, fly * 1.6));
  };

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    show(progress);
    const passed = (moment: number) => last.current < moment && progress >= moment;
    if (passed(HIT)) sound.play("impact", 1);
    if (passed((HIT + CRACKED) / 2)) sound.play("strain");
    if (passed(CRACKED)) sound.play("shatter");
    last.current = progress;
  });
  // Where the page already is when it loads (a link to a later section, a refresh part way down).
  useEffect(() => {
    last.current = scrollYProgress.get();
    show(last.current);
  });

  useEffect(() => {
    const element = world.current;
    if (!element) return;
    // Only the strip at the top of the screen counts: that is where the menu is.
    const observer = new IntersectionObserver(
      ([entry]) => {
        underMenu.current = entry.isIntersecting;
        dressMenu(underMenu.current, scrollYProgress.get() > OPEN);
      },
      { rootMargin: "-36px 0px -95% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      dressMenu(false, false);
    };
  }, [scrollYProgress]);

  return (
    <div className="relative">
      {/* Stops a little before the end: the last bit is the hill of the coast, and that is mine again. */}
      <div ref={world} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 bottom-[110px]" />
      <section ref={track} id="orantir" aria-label="ORANTIR" className="break-track relative" style={{ height: `${SCROLL + 100}svh` }}>
        <div className="break-pane">
          <Drip color="var(--sea)" index={0} />
        </div>
        <div ref={stage} data-stage className="sticky top-0 h-svh overflow-hidden bg-[#E6E1D6] text-[#121411]" style={{ "--crack": 0, "--break": 0 } as CSSProperties}>
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <OrantirLogo className="w-[min(82vw,760px)]" />
            <div className="break-text">
              <h2 className="mt-10 font-[family-name:var(--font-manrope)] text-[clamp(26px,3.4vw,46px)] leading-[1.08] font-bold tracking-[-0.035em] text-balance md:mt-14">
                Technology should make more possible.
              </h2>
              <p className="mx-auto mt-5 max-w-[34rem] font-[family-name:var(--font-geist)] text-[17px] leading-[1.55] text-[#2E322B] text-pretty md:text-[18px]">
                That’s why I started ORANTIR, a workshop for technology. Websites, software and automation for businesses,
                and products of our own.
              </p>
              <a
                href={toOrantir()}
                className="mt-8 inline-flex h-12 items-center rounded-full bg-[#121411] px-6 font-[family-name:var(--font-geist)] text-[16px] font-medium text-[#F7F4EC] transition-transform duration-[120ms] ease-out active:scale-[0.97]"
              >
                Visit orantir.com
              </a>
            </div>
          </div>

          {/* The sea on top. Decoration for a screen reader: ORANTIR itself is what counts. */}
          <div aria-hidden className="break-pane pointer-events-none absolute inset-0">
            <div className="break-whole absolute inset-0">
              <Page />
              <div className="break-cracks absolute inset-0">
                {SHARDS.map((shard) => (
                  <div key={shard.outline} className="absolute" style={{ left: `${shard.left}%`, top: `${shard.top}%`, width: `${shard.width}%`, height: `${shard.height}%` }}>
                    <Edge outline={shard.outline} />
                  </div>
                ))}
              </div>
            </div>
            <div data-glass-ignore>
              {SHARDS.map((shard) => (
                <ShardPiece key={shard.outline} shard={shard} />
              ))}
            </div>
            <span ref={letter} className="absolute top-1/2 left-1/2 font-blur text-[clamp(90px,15vw,220px)] leading-none text-[#e8f1f5] opacity-0">
              D
            </span>
          </div>
        </div>
      </section>
      {children}
    </div>
  );
}
