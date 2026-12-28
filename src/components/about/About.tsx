import { RiseWords } from "@/components/motion/RiseWords";
import { PullPhoto } from "./PullPhoto";

// "Who I am": one big sentence, my story in two short paragraphs, and photos that lie loosely around
// them. Every photo can be pulled and shoots back, like the D in the intro.
export function About() {
  return (
    <section id="about" className="overflow-x-clip pt-16 pb-28 md:pt-28 md:pb-44">
      <div className="mx-auto grid max-w-[1080px] grid-cols-2 gap-x-5 px-6 gap-y-12 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
        <h2 className="col-span-2 font-display text-[clamp(40px,6.3vw,88px)] leading-[1.02] text-fg md:col-span-8">
          <RiseWords text={"I’ve been building websites since I\u00a0was thirteen."} />
        </h2>

        <PullPhoto
          src="/photos/fan/left.jpg"
          alt="Daaf in the garden, with a boy in a white cap on his shoulders"
          sizes="(min-width: 768px) 380px, 80vw"
          tilt={4}
          index={0}
          className="col-span-2 mx-auto w-[78%] md:col-span-4 md:mt-10 md:w-full"
        />

        <div className="col-span-2 max-w-[34rem] text-[17px] leading-[1.6] font-normal text-sub md:col-span-5 md:col-start-5 md:row-start-2 md:-mt-10 md:text-[19px]">
          <p>
            Hi, I’m Daaf. What started as a hobby grew into software, integrations and AI automation. These days I
            study ICT, work as a developer, and run my own company, ORANTIR.
          </p>
          <p className="mt-[1.2em]">
            I design what I build and build what I design. I love helping people move forward with something I made. And
            I like it when things simply work.
          </p>
          <p className="mt-[1.2em] text-fg">The photos? Go on, pull one.</p>
        </div>

        <PullPhoto
          src="/photos/fan/mid-left.jpg"
          alt="Daaf from behind, walking along the beach after sunset"
          sizes="(min-width: 768px) 280px, 45vw"
          tilt={-6}
          index={1}
          className="md:col-span-3 md:col-start-1 md:row-start-2 md:-mt-6"
        />
        <PullPhoto
          src="/photos/fan/mid-right.jpg"
          alt="Daaf signing papers at a standing table, in bright pink light"
          sizes="(min-width: 768px) 240px, 45vw"
          tilt={5}
          index={2}
          className="mt-10 md:col-span-3 md:col-start-10 md:row-start-2 md:mt-14"
        />
      </div>
    </section>
  );
}
