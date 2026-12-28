import { cacheLife } from "next/cache";
import Link from "next/link";
import { PlayAgain } from "@/components/intro/PlayAgain";
import { Reveal } from "@/components/motion/Reveal";
import { Drip } from "@/components/motion/Drip";
import { World } from "@/components/motion/World";
import { LOGO } from "@/components/orantir/logoData";
import { CONTACT } from "@/data/contact";
import { getProjects } from "@/data/getProjects";
import { toOrantir } from "@/data/links";
import { schoolProject } from "@/data/school";
import { WORK } from "@/data/work";

// The footer, on every page, under water: it washes over the end of the page. First ORANTIR and how to reach me,
// then the sections of the homepage, the work (the same list as on the homepage) and the school projects (which ones,
// and in what order, comes from Supabase). LinkedIn and Instagram show up once their address is in data/contact.ts.
const PAGES = [
  { href: "/#about", label: "About me" },
  { href: "/#orantir", label: "Why ORANTIR" },
  { href: "/#vision", label: "Vision" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];
const NETWORKS = [
  { label: "LinkedIn", href: CONTACT.linkedin },
  { label: "Instagram", href: CONTACT.instagram },
];

// A line that draws itself under the words on hover. On a touch screen every link is tall enough for a thumb.
const LINE =
  "relative after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 group-hover:after:scale-x-100 motion-reduce:after:transition-none";
const LINK =
  "group inline-flex items-center rounded-sm transition-colors duration-150 outline-offset-4 hover:text-fg focus-visible:outline-2 focus-visible:outline-fg pointer-coarse:min-h-11";

// Looked up once a day, so the pages stay static.
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

type Item = { href: string; label: string };

// The columns come in one after the other (`index` sets the order).
function Column({ title, index, items, className = "" }: { title: string; index: number; items: Item[]; className?: string }) {
  return (
    <Reveal delay={index * 0.1} className={className}>
      <nav aria-label={title}>
        <h2 className="text-[15px] font-medium text-fg">{title}</h2>
        <ul className="mt-4 grid gap-2.5 text-[15px] leading-[1.4] text-muted pointer-coarse:mt-1.5 pointer-coarse:gap-0">
          {items.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={LINK}>
                <span className={LINE}>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Reveal>
  );
}

export async function Footer() {
  const [projects, year] = await Promise.all([getProjects(), currentYear()]);
  const school = projects.map(({ slug }) => schoolProject(slug)).filter((project) => project !== undefined);

  return (
    <footer>
      <World name="sea" className="relative">
        <Drip color="var(--sea)" index={1} />
        <div className="mx-auto w-full max-w-[1080px] px-6 pt-10 pb-8 md:pt-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-[minmax(0,2.1fr)_repeat(3,minmax(0,1fr))] lg:gap-x-10">
            <Reveal className="col-span-full lg:col-span-1">
              <a href={toOrantir()} className="block w-fit rounded-sm text-fg outline-offset-8 focus-visible:outline-2 focus-visible:outline-fg">
                <svg viewBox={LOGO.viewBox} role="img" aria-label="ORANTIR" data-glass-paths fill="currentColor" className="-ml-[5px] w-[min(78vw,320px)]">
                  <path d={LOGO.o} />
                  {LOGO.rest.map((letter) => (
                    <path key={letter} d={letter} />
                  ))}
                  <path d={LOGO.slash} />
                </svg>
              </a>
              <p className="mt-6 max-w-[21rem] text-[17px] leading-[1.5] text-sub text-pretty">
                The company I started, and where most of my work comes from now.
              </p>
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[17px] font-medium text-fg pointer-coarse:mt-2 pointer-coarse:gap-y-0">
                <a href={`mailto:${CONTACT.email}`} className={LINK}>
                  <span className={LINE}>{CONTACT.email}</span>
                </a>
                {NETWORKS.map(
                  ({ label, href }) =>
                    href && (
                      <a key={label} href={href} target="_blank" rel="noreferrer" className={LINK}>
                        <span className={LINE}>{label}</span>
                      </a>
                    ),
                )}
              </p>
            </Reveal>
            <Column title="This site" index={1} items={PAGES} className="max-sm:order-1" />
            <Column title="Work" index={2} items={WORK.map(({ path, name }) => ({ href: toOrantir(path), label: name }))} />
            <Column title="School" index={3} items={school.map(({ slug, name }) => ({ href: `/projects/${slug}`, label: name }))} className="max-sm:order-2" />
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-fg/20 pt-5 text-[14px] text-muted md:mt-20">
            <p>© {year} Daaf Heijnekamp</p>
            {/* There is no game with reduced motion. */}
            <PlayAgain className={`${LINK} motion-reduce:hidden`}>
              <span className={LINE}>Pull the D again</span>
            </PlayAgain>
          </div>
        </div>
      </World>
    </footer>
  );
}
