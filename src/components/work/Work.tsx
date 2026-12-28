import Image from "next/image";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/motion/Reveal";
import { RiseWords } from "@/components/motion/RiseWords";
import { ORANTIR } from "@/data/links";

// "Work": what I make at ORANTIR. The stories are on orantir.com, so every card goes there. Names, sentences and
// pictures are the ones of orantir.com/en/work.
const WORK = [
  { slug: "intermezzo", href: "/work/intermezzo", name: "Intermezzo ice cream", line: "A planner, a team app and an iPad in the shop for two ice cream shops in Tilburg." },
  { slug: "ros", href: "/work/ros", name: "ROS", line: "The contacts were never gone. They were sitting in 107,000 emails." },
  { slug: "praktijk-mosie", href: "/work/praktijk-mosie-project-1", name: "Praktijk Mosie", line: "A familiar look, rearranged for more calm, overview and ease of use." },
  { slug: "marea-soft-touch", href: "/work/marea-soft-touch", name: "Marea Soft Touch", line: "An address, email and a first website for a new practice in Goirle." },
  { slug: "wivon", href: "/work/wivon", name: "WIVON", line: "A chimney sweeping company lets AI prepare the planning, the worklists and the email." },
  { slug: "internetneeds", href: "/editions/internetneeds", name: "InternetNeeds", line: "Our own product: a place to share what the internet is still missing." },
];

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-20 pb-52 md:pt-28 md:pb-72">
      <div className="mx-auto max-w-[1080px] px-6">
        <h2 id="work-title" className="max-w-[12em] font-display text-[clamp(38px,5.4vw,76px)] leading-[1.03] text-balance text-fg">
          <RiseWords text="What came of it so far." />
        </h2>
        <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.6] text-sub text-pretty md:text-[19px]">
          This is what I make at ORANTIR. Pick one to read its story on orantir.com.
        </p>

        <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {WORK.map(({ slug, href, name, line }, i) => (
            <li key={slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <a
                  href={ORANTIR + href}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-raised text-fg outline-offset-4 transition-transform duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-fg active:scale-[0.985]"
                >
                  <span className="relative block aspect-[31/20] overflow-hidden">
                    <Image
                      src={`/work/${slug}.avif`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 350px, (min-width: 768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,.9,.24,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="flex items-center justify-between gap-4 font-display text-[23px] leading-[1.15]">
                      {name}
                      <svg viewBox="0 0 24 24" aria-hidden data-glass-paths className="w-5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 12.300C8 11.600 14 12.300 20.500 12M14.500 5.500C16.500 7.800 18.400 10 20.500 12C18.400 13.900 16.600 16 14.800 18.400" />
                      </svg>
                    </span>
                    <span className="mt-2.5 text-[16px] leading-[1.5] text-sub text-pretty">{line}</span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <Button href={`${ORANTIR}/work`} className="mt-10 h-12 px-6 text-[16px]">
          All work on orantir.com
        </Button>
      </div>
    </section>
  );
}
