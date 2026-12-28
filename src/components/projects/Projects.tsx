import type { ReactNode } from "react";
import { RiseWords } from "@/components/motion/RiseWords";
import { AdventDoors } from "./AdventDoors";
import { AylaMemory } from "./AylaMemory";
import { Drip } from "./Drip";
import { NeedsList } from "./NeedsList";
import { Story } from "./Story";
import { TileWall } from "./TileWall";

// "Work": four projects, each a world in its own colour with one thing in it you can touch, and that thing
// shows what the project is about. The colours run into each other like ink (Drip).
type Project = { name: string; kind: string; ink: string; story: string[]; link?: { label: string; href: string }; demo: ReactNode };

const PROJECTS: Project[] = [
  {
    name: "Intermezzo",
    kind: "For a client, through ORANTIR",
    ink: "#d6006c",
    story: [
      "Two ice cream shops in Tilburg, and a team that is free on different days every week. The rota was made by hand in Excel. Now there is an app: shifts, swaps and leave on your phone, and clocking in on the iPad in the shop.",
      "And for December, something sweeter: an advent calendar with 21 doors and ten little games behind them.",
    ],
    link: { label: "See the app", href: "https://orantir.com/en/work/intermezzo" },
    demo: <AdventDoors />,
  },
  {
    name: "InternetNeeds",
    kind: "My own product",
    ink: "#2451e8",
    story: [
      "Everyone runs into something that doesn’t exist online yet. Here you write it down, others say they miss it too, and makers can pick it up.",
      "I designed it, built it, and I still run it.",
    ],
    link: { label: "Visit InternetNeeds", href: "https://www.internetneeds.com" },
    demo: <NeedsList />,
  },
  {
    name: "PAVE",
    kind: "With a team at Fontys, for Npuls",
    ink: "#2c5445",
    story: [
      "Students collect proof of what they can do, and Ayla, an AI assistant, helps them on their way to a job. What she remembers about you stays yours to manage.",
      "I built the app for iPhone and Apple Watch, and later helped bring the website in line with it.",
    ],
    demo: <AylaMemory />,
  },
  {
    name: "Thank You Wall",
    kind: "With a student team, for Livewall",
    ink: "#13235c",
    story: [
      "How do you thank the partners you work with? With a wall of Delft blue tiles, in 3D in your browser. Every partner gets a tile, and when it clicks into place, the whole wall feels it.",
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
      </div>

      {PROJECTS.map(({ name, kind, ink, story, link, demo }, index) => (
        <Story key={name} name={name} kind={kind} ink={ink} index={index} link={link} demo={demo}>
          {story.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Story>
      ))}

      {/* Back to the dark page, with what came before. */}
      <div className="relative bg-bg">
        <Drip color="var(--bg)" index={PROJECTS.length} />
        <p className="mx-auto w-full max-w-[1080px] px-6 pt-10 pb-28 text-[17px] leading-[1.6] font-medium text-sub text-pretty md:text-[19px]">
          Before these came PitWall, a dashboard for the Formula 1 season, and EduCheck, an app that keeps track of attendance.
        </p>
      </div>
    </div>
  );
}
