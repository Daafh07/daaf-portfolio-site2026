import type { ReactNode } from "react";
import { RiseWords } from "@/components/motion/RiseWords";
import { AylaMemory } from "./AylaMemory";
import { Drip } from "./Drip";
import { NeedsList } from "./NeedsList";
import { RotaCones } from "./RotaCones";
import { Story } from "./Story";
import { TileWall } from "./TileWall";

// "Work": four projects, each a world in its own colour with one thing in it you can touch, and that thing
// shows what the project is about. The colours run into each other like ink (Drip).
type Project = { slug: string; name: string; ink: string; story: string[]; link?: { label: string; href: string }; demo: ReactNode };

const PROJECTS: Project[] = [
  {
    slug: "intermezzo",
    name: "Intermezzo",
    ink: "#d6006c",
    story: [
      "Two ice cream shops in Tilburg, and a team that is free on different days every week. That came in on forms full of crosses, and the rota was made by hand in Excel.",
      "Now there is an app. The team sees when they work, says when they can and swaps shifts on their phone. The planner makes the rota in the browser, and in the shop everyone clocks in on the iPad.",
    ],
    link: { label: "See the app", href: "https://orantir.com/en/work/intermezzo" },
    demo: <RotaCones />,
  },
  {
    slug: "internetneeds",
    name: "InternetNeeds",
    ink: "#2451e8",
    story: [
      "Everyone runs into something that doesn’t exist online yet. Here you write it down, others say they miss it too, and makers can pick it up.",
      "I started it on my own, and now it’s the first product of ORANTIR. I designed it, built it, and I still run it.",
    ],
    link: { label: "Visit InternetNeeds", href: "https://www.internetneeds.com" },
    demo: <NeedsList />,
  },
  {
    slug: "npulse-pave",
    name: "PAVE",
    ink: "#2c5445",
    story: [
      "Students collect proof of what they can do, and Ayla, an AI assistant, helps them on their way to a job. What she remembers about you stays yours to manage.",
      "I built the app for iPhone and Apple Watch, and later helped bring the website in line with it.",
    ],
    demo: <AylaMemory />,
  },
  {
    slug: "livewall",
    name: "Thank You Wall",
    ink: "#13235c",
    story: [
      "How do you thank the partners you work with? With a wall of Delft blue tiles, in 3D in your browser. Every partner gets a tile, and when it clicks into place, the whole wall feels it.",
      "I worked on the design, the 3D wall and the rooms around it, and brought everyone’s parts together.",
    ],
    demo: <TileWall />,
  },
];

export function Projects() {
  return (
    <div id="work">
      <div className="mx-auto w-full max-w-[1080px] px-6 pt-24 pb-52 md:pt-32 md:pb-72">
        <h2 className="max-w-[11em] font-blur text-[clamp(40px,6.3vw,88px)] leading-[1.02] text-balance text-fg">
          <RiseWords text="Four things I made. You can touch them all." />
        </h2>
        <p className="mt-8 max-w-[34rem] text-[17px] leading-[1.6] font-medium text-sub text-pretty md:mt-10 md:text-[19px]">
          The first two come from ORANTIR, my own company. The other two are school projects, made with a team at Fontys.
        </p>
      </div>

      {PROJECTS.map(({ slug, name, ink, story, link, demo }, index) => (
        <Story key={slug} slug={slug} name={name} ink={ink} index={index} link={link} demo={demo}>
          {story.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Story>
      ))}

      {/* Back to the dark page, with what came before. */}
      <div className="relative bg-bg">
        <Drip color="var(--bg)" index={PROJECTS.length} />
        <p className="mx-auto w-full max-w-[1080px] px-6 pt-10 pb-28 text-[17px] leading-[1.6] font-medium text-sub text-pretty md:text-[19px]">
          Two more from school: PitWall, a dashboard for the Formula 1 season that I made on my own, and EduCheck, an app that keeps track of attendance, made with a group.
        </p>
      </div>
    </div>
  );
}
