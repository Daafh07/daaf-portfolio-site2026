import { DRAWINGS } from "@/components/orantir/drawings";
import { LineDrawing } from "@/components/orantir/LineDrawing";
import type { WorldName } from "@/components/motion/World";
import type { SchoolProject } from "@/data/school";
import { Laptop, Phone } from "./devices";

// A school project on the beach: the real screen stands in the sand, with the sea and the sun behind it. Every
// project has its own hour of the day. The fox is ORANTIR's, on a day out.
type Hour = { world?: WorldName; sky: string; sun: string; far: string; near: string; sand: string; at: string; fox: "foxAsleep" | "foxAwake" };
export const HOURS: Record<string, Hour> = {
  "npulse-pave": { world: "dawn", sky: "#dce8ee", sun: "#f3e8cf", far: "#b8cbd6", near: "#a0b7c5", sand: "#ddd1b7", at: "16%", fox: "foxAwake" },
  pitwall: { world: "sage", sky: "#c2cab6", sun: "#efe6d2", far: "#a9b69f", near: "#93a48c", sand: "#d9ceb3", at: "78%", fox: "foxAsleep" },
  livewall: { world: "sea", sky: "#305166", sun: "#e9dfc8", far: "#3f6379", near: "#53778d", sand: "#cbbf9f", at: "20%", fox: "foxAwake" },
  educheck: { world: "mist", sky: "#a7bdca", sun: "#f3e8cf", far: "#93adbc", near: "#7f9cad", sand: "#ddd1b7", at: "74%", fox: "foxAsleep" },
};
const SUN =
  "M1263.5 372.9c-.4 6-2.700 11.800-4.700 17.600-2 6-3.500 13-7.300 17.900-3.800 4.800-9.400 8.200-15.200 11.200-6.400 3.400-14.500 5.600-21.900 7.700-7.200 2-14.800 5.200-21.700 4.700-6.500-.5-12.900-3.500-18.700-7.100-6.300-3.900-12.200-10.200-17.200-16.100-5-5.900-10.400-12.400-12.800-19.300-2.300-6.300-2.700-13.500-2.100-20 .6-6.500 2.900-13.400 5.800-18.900 2.700-5.100 6.300-9.100 10.700-13.200 5-4.600 11.800-9.300 18.100-12.700 5.900-3.400 12-6.100 18.500-7.900 6.900-1.900 14.600-3.800 21.800-3.200 7.200.7 15.500 3.400 21.500 7.200 5.500 3.500 9.700 8.900 13.500 14.300 3.900 5.700 7.600 12.500 9.600 19 1.800 6.100 2.600 12.700 2.100 18.800z";
const SHEET = { viewBox: "0 0 1200 800", preserveAspectRatio: "xMidYMax slice", "data-glass-paths": true, "aria-hidden": true, className: "absolute inset-0 h-full w-full" } as const;

/** Its box is never higher than two thirds of its width, so the ground is always where the devices stand.
 *  `open`: at the top of a page, where on a wide screen the text stands on the left. */
export function Scene({ project, open, className = "" }: { project: SchoolProject; open?: boolean; className?: string }) {
  const hour = HOURS[project.slug];
  const screens = open ? project.screens : project.screens.slice(0, 1);
  const place = open ? `inset-x-0 justify-center lg:left-auto ${project.device === "laptop" || screens.length > 1 ? "lg:right-[max(6cqw,calc(50cqw-540px))]" : "lg:right-[20cqw]"}` : "inset-x-0 justify-center";
  return (
    <div aria-hidden className={`overflow-hidden [container-type:inline-size] ${className}`} style={{ backgroundColor: hour.sky }}>
      <svg viewBox="1141 312 123 121" data-glass-paths className={`absolute top-[12%] left-[var(--at)] w-[24cqw] -translate-x-1/2 overflow-visible ${open ? "lg:left-[86%] lg:w-[20cqw]" : ""}`} style={{ "--at": hour.at } as React.CSSProperties}>
        <path d={SUN} fill={hour.sun} />
      </svg>
      <svg {...SHEET}>
        <path fill={hour.far} d="M0 520C120 498 220 470 360 478C500 486 580 520 720 514C880 506 960 456 1080 456C1130 456 1170 466 1200 474V801H0Z" />
        <path fill={hour.near} d="M0 606C160 590 300 612 460 604C640 596 760 574 920 580C1040 584 1130 604 1200 600V801H0Z" />
      </svg>
      <div className={`absolute bottom-[6.7cqw] flex items-end ${place}`}>
        {project.device === "laptop" ? (
          <Laptop screen={screens[0]} preload={open} sizes={open ? "(min-width: 1024px) 50vw, 72vw" : "(min-width: 768px) 420px, 72vw"} className={open ? "w-[74cqw] lg:w-[46cqw]" : "w-[74cqw]"} />
        ) : (
          screens.map((screen, i) => (
            <Phone key={screen} screen={screen} preload={open} sizes={open ? "(min-width: 1024px) 18vw, 28vw" : "(min-width: 768px) 150px, 28vw"} className={`${open ? "w-[26cqw] lg:w-[17cqw]" : "w-[25cqw]"} ${i ? "-mb-[1.5cqw] -ml-[3cqw] rotate-[5deg]" : ""}`} />
          ))
        )}
      </div>
      <svg {...SHEET}>
        <path fill={hour.sand} d="M0 716C150 700 280 722 440 714C600 706 700 696 860 706C1000 714 1100 722 1200 708V801H0Z" />
        <path fill="none" stroke="#1b1d18" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinecap="round" d="M-10 717C150 700 280 722 440 714C600 706 700 696 860 706C1000 714 1100 722 1210 707" />
      </svg>
      <LineDrawing drawing={DRAWINGS[hour.fox]} className={`beach-fox absolute bottom-[1.8cqw] w-[15cqw] ${open ? "left-[6cqw] lg:left-[31cqw] lg:w-[9cqw]" : "left-[4cqw]"}`} />
    </div>
  );
}
