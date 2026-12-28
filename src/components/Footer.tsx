import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Drip } from "@/components/motion/Drip";
import { CONTACT } from "@/data/contact";
import { getProjects } from "@/data/getProjects";
import { projectLink, toOrantir } from "@/data/links";
import { schoolProject } from "@/data/school";

// The footer, on every page: four columns (the pages, the projects, where else to find me, and how
// this site is made), under water: it washes over the end of every page. The projects come from
// Supabase; each links to its story on orantir.com, and a school project to its own page here. On a phone the columns wrap two by two.
const PAGES = [
  { href: "/#about", label: "About" },
  { href: "/#orantir", label: "ORANTIR" },
  { href: "/#work", label: "Work" },
  { href: "/#vision", label: "Vision" },
  { href: "/#experience", label: "Experience" },
  { href: "/#school", label: "School" },
  { href: "/#contact", label: "Contact" },
];
const COLOPHON = ["Designed in Figma", "Built in code", "Hosted on Vercel"];

// A line that draws itself under a link on hover.
const LINK =
  "relative w-fit transition-colors duration-150 hover:text-fg after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-fg after:transition-transform after:duration-300 hover:after:scale-x-100";

// The columns come in one after the other (`index` sets the order).
function Column({ title, index, children }: { title: string; index: number; children: React.ReactNode }) {
  return (
    <Reveal delay={index * 0.1} className="flex w-[145px] flex-col gap-[14px] md:w-auto md:flex-1">
      <p className="font-medium text-fg">{title}</p>
      {children}
    </Reveal>
  );
}

export async function Footer() {
  const projects = await getProjects();
  const elsewhere = [
    { label: "orantir.com", href: toOrantir() },
    { label: "LinkedIn", href: CONTACT.linkedin },
    { label: "Instagram", href: CONTACT.instagram },
  ];

  return (
    <footer className="sea relative">
      <Drip color="var(--sea)" index={1} />
      <div className="mx-auto w-full max-w-[1080px] px-6 pt-6 pb-14">
      <div className="flex flex-wrap gap-x-6 gap-y-8 py-10 text-[14px] font-normal text-muted md:flex-nowrap md:gap-x-10">
        <Column title="Pages" index={0}>
          {PAGES.map((page) => (
            <Link key={page.href} href={page.href} className={LINK}>
              {page.label}
            </Link>
          ))}
        </Column>
        <Column title="Projects" index={1}>
          {projects.map((project) => (
            <Link key={project.slug} href={projectLink(project.slug)} className={LINK}>
              {schoolProject(project.slug)?.name ?? project.name}
            </Link>
          ))}
        </Column>
        <Column title="Elsewhere" index={2}>
          {elsewhere.map(
            ({ label, href }) =>
              href && (
                <a key={label} href={href} target="_blank" rel="noreferrer" className={LINK}>
                  {label}
                </a>
              ),
          )}
        </Column>
        <Column title="Colophon" index={3}>
          {COLOPHON.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </Column>
      </div>
      <div className="flex justify-center pt-7 text-[13px] font-normal text-muted md:justify-between">
        <p>© 2026 Daaf</p>
        <a href={`mailto:${CONTACT.email}`} className={`hidden md:block ${LINK}`}>
          {CONTACT.email}
        </a>
      </div>
      </div>
    </footer>
  );
}
