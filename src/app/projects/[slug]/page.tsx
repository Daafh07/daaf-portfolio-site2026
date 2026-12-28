import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Drip } from "@/components/motion/Drip";
import { Reveal } from "@/components/motion/Reveal";
import { RiseWords } from "@/components/motion/RiseWords";
import { World } from "@/components/motion/World";
import { WashFilter } from "@/components/orantir/LineDrawing";
import { AttendanceRing } from "@/components/school/AttendanceRing";
import { AylaMemory } from "@/components/school/AylaMemory";
import { Phone } from "@/components/school/devices";
import { RaceSwitch } from "@/components/school/RaceSwitch";
import { HOURS, Scene } from "@/components/school/Scene";
import { TileWall } from "@/components/school/TileWall";
import { SCHOOL, schoolProject, type SchoolProject } from "@/data/school";

// The page of a school project: the landscape it opens with, the question and the answer, the real screens under
// water, something to try, and the way to the next one. What it says is in data/school.ts.
type Props = { params: Promise<{ slug: string }> };

const TRY: Record<string, ReactNode> = {
  "npulse-pave": <AylaMemory />,
  livewall: <TileWall />,
  pitwall: <RaceSwitch />,
  educheck: <AttendanceRing />,
};
const H2 = "font-display text-[clamp(36px,5vw,68px)] leading-[1.04] text-balance text-fg";
const INNER = "mx-auto max-w-[1080px] px-6";

// The four pages are made at build time, so there is nothing to wait for that needs a placeholder.
export const instant = false;
export const generateStaticParams = () => SCHOOL.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = schoolProject((await params).slug);
  return project ? { title: `${project.name} | Daaf Heijnekamp`, description: project.intro } : {};
}

function Shots({ project }: { project: SchoolProject }) {
  const { device, shots } = project;
  if (device === "phone")
    return (
      // Three phones on one line, as things on a shelf. On a small screen you slide along them.
      <ul className="-mx-6 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:mt-20 md:grid md:grid-cols-3 md:gap-12 md:overflow-visible md:px-0">
        {shots.map(({ src, title, text }) => (
          <li key={src} className="w-[68vw] shrink-0 snap-center md:w-auto">
            <Phone screen={src} alt={`${title}, in the app`} sizes="(min-width: 768px) 310px, 68vw" />
            <h3 className="mt-7 font-display text-[24px] leading-[1.15]">{title}</h3>
            <p className="mt-2 text-[17px] leading-[1.55] text-sub text-pretty">{text}</p>
          </li>
        ))}
      </ul>
    );
  return (
    <ul className="mt-12 flex flex-col gap-14 md:mt-16 md:gap-24">
      {shots.map(({ src, title, text }, i) => (
        <li key={src}>
          <Reveal className={`md:flex md:items-end md:gap-10 ${i % 2 ? "md:flex-row-reverse" : ""}`}>
            <Image src={`/school/${src}.avif`} alt={`${title}, a photo of the screen`} width={1600} height={1000} sizes="(min-width: 1080px) 740px, (min-width: 768px) 70vw, 92vw" className="block h-auto w-full rounded-[16px] md:w-[72%] md:rounded-[24px]" />
            <div className="mt-5 md:mt-0 md:flex-1 md:pb-3">
              <h3 className="font-display text-[24px] leading-[1.15] md:text-[28px]">{title}</h3>
              <p className="mt-2 text-[17px] leading-[1.55] text-sub text-pretty">{text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export default async function SchoolPage({ params }: Props) {
  const project = schoolProject((await params).slug);
  if (!project) notFound();
  const next = SCHOOL[(SCHOOL.indexOf(project) + 1) % SCHOOL.length];
  const hour = HOURS[project.slug];

  return (
    <main>
      <WashFilter />
      {/* On a small screen the text stands above the landscape, on a wide screen in its sky. */}
      <World name={hour.world} className="relative" style={{ backgroundColor: hour.sky }}>
        <Scene project={project} open className="relative aspect-[3/2] max-lg:hidden lg:absolute! lg:inset-0 lg:aspect-auto" />
        <div className={`${INNER} relative pt-28 md:pt-36 lg:min-h-[max(740px,52vw)]`}>
          <div className={project.device === "phone" ? "lg:max-w-[28rem]" : "lg:max-w-[24rem]"}>
            <Link href="/#school" className="-ml-1 inline-flex h-11 items-center gap-2 px-1 text-[16px] font-medium text-fg outline-offset-2 focus-visible:outline-2 focus-visible:outline-fg">
              <svg viewBox="0 0 24 24" aria-hidden data-glass-paths className="w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.700C16 12.400 10 11.700 3.500 12M9.500 5.500C7.500 7.800 5.600 10 3.500 12C5.600 13.900 7.400 16 9.200 18.400" />
              </svg>
              School
            </Link>
            <h1 className="mt-5 font-display text-[clamp(42px,5vw,72px)] leading-[1.02] text-balance text-fg">{project.title}</h1>
            <p className="mt-6 max-w-[30rem] text-[18px] leading-[1.55] text-sub text-pretty md:text-[19px]">{project.intro}</p>
            <p className="mt-6 text-[16px] font-medium text-fg">
              {project.name}, {project.when}. {project.how}.
            </p>
          </div>
        </div>
        <Scene project={project} open className="relative mt-6 aspect-[3/2] lg:hidden" />
      </World>

      <section className={`${INNER} pt-20 md:pt-28`}>
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-[26px] leading-[1.15] text-fg">The question</h2>
            <p className="mt-3 text-[18px] leading-[1.6] text-sub text-pretty md:text-[20px]">{project.question}</p>
          </div>
          <div>
            <h2 className="font-display text-[26px] leading-[1.15] text-fg">What {project.how === "On my own" ? "I" : "we"} made</h2>
            <p className="mt-3 text-[18px] leading-[1.6] text-sub text-pretty md:text-[20px]">{project.made}</p>
          </div>
        </div>
        {project.did && (
          <>
            <span aria-hidden className="mt-14 block h-px bg-fg/20 md:mt-20" />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 pt-7">
              <h2 className="mr-3 text-[17px] font-medium text-fg max-md:w-full">What I did</h2>
              {project.did.map((part) => (
                <span key={part} className="rounded-full bg-raised px-4 py-2 text-[16px] leading-[1.25] text-fg">{part}</span>
              ))}
            </div>
          </>
        )}
      </section>

      {project.shots.length > 0 && (
        <World name="sea" className="relative mt-44 md:mt-64">
          <Drip color="var(--sea)" index={2} />
          <div className={`${INNER} pt-12 pb-20 md:pt-20 md:pb-32`}>
            <h2 className={H2}>
              <RiseWords text={project.shotsTitle ?? project.name} />
            </h2>
            <Shots project={project} />
            {project.note && <p className="mt-10 text-[16px] text-muted md:mt-14">{project.note}</p>}
          </div>
        </World>
      )}

      <section className={`${INNER} py-24 md:py-36`}>
        <h2 className={H2}>
          <RiseWords text={project.tryTitle} />
        </h2>
        <div className="mt-10 text-fg md:mt-14">{TRY[project.slug]}</div>
      </section>

      <Link href={`/projects/${next.slug}`} className="group relative block pb-44 text-fg outline-offset-[-8px] focus-visible:outline-2 focus-visible:outline-fg md:pb-64">
        <span className={`${INNER} grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16`}>
          <span>
            <span className="text-[17px] font-medium text-sub">Next project</span>
            <span className="mt-2 block font-display text-[clamp(36px,5vw,68px)] leading-[1.04]">{next.name}</span>
          </span>
          <Scene project={next} className="relative aspect-[3/2] rounded-[24px]" />
        </span>
      </Link>
    </main>
  );
}
