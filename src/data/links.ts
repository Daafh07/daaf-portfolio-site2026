import { schoolProject } from "./school";

// Where a project lives. What I make at ORANTIR has its own page on orantir.com; school projects have a page here.
export const ORANTIR = "https://orantir.com/en";

/** A page on orantir.com. `via=daaf` tells it where you came from, so it can show the way back. */
export const toOrantir = (path = "") => `${ORANTIR}${path}?via=daaf`;

const AT_ORANTIR: Record<string, string | undefined> = {
  intermezzo: toOrantir("/work/intermezzo"),
  internetneeds: toOrantir("/editions/internetneeds"),
};
export const projectLink = (slug: string) => AT_ORANTIR[slug] ?? (schoolProject(slug) ? `/projects/${slug}` : "/#school");
