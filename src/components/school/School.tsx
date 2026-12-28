import Link from "next/link";
import { Drip } from "@/components/motion/Drip";
import { Reveal } from "@/components/motion/Reveal";
import { RiseWords } from "@/components/motion/RiseWords";
import { World } from "@/components/motion/World";
import { SCHOOL, type SchoolProject } from "@/data/school";
import { Scene } from "./Scene";

// "School", on the beach: four projects, each with its own landscape. The second column starts higher than the first,
// because the title takes the first place on the left.
function Card({ project }: { project: SchoolProject }) {
  return (
    <Reveal>
      <Link href={`/projects/${project.slug}`} className="group block rounded-[24px] text-fg outline-offset-8 transition-transform duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-fg active:scale-[0.985]">
        <Scene project={project} className="relative aspect-[3/2] rounded-[24px]" />
        <span className="mt-5 flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-5">
          <span className="font-display text-[28px] leading-[1.1] md:text-[32px]">{project.name}</span>
          <span className="text-[16px] text-sub">{project.how}</span>
        </span>
      </Link>
    </Reveal>
  );
}

export function School() {
  const [pave, pitwall, wall, educheck] = SCHOOL;
  return (
    <World name="sand" id="school" aria-labelledby="school-title" className="relative">
      <Drip color="var(--bg)" index={1} />
      <div className="mx-auto grid max-w-[1080px] gap-x-8 gap-y-14 px-6 pt-14 pb-44 md:grid-cols-2 md:pt-24 md:pb-72">
        <div className="flex flex-col gap-14 md:gap-20">
          <div className="md:pb-6">
            <h2 id="school-title" className="font-display text-[clamp(40px,6.3vw,88px)] leading-[1.02] text-fg">
              <RiseWords text="Made at school." />
            </h2>
            <p className="mt-5 max-w-[26rem] text-[17px] leading-[1.6] text-sub text-pretty md:text-[19px]">I study ICT at Fontys. These are the projects I like to show, and you can try something in all four.</p>
          </div>
          <Card project={pave} />
          <Card project={pitwall} />
        </div>
        <div className="flex flex-col gap-14 md:gap-20 md:pt-44">
          <Card project={wall} />
          <Card project={educheck} />
        </div>
      </div>
    </World>
  );
}
