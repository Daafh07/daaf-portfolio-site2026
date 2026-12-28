// Where a project lives. What I make at ORANTIR has its own page on orantir.com; school projects are on the homepage.
export const ORANTIR = "https://orantir.com/en";
const AT_ORANTIR: Record<string, string | undefined> = {
  intermezzo: `${ORANTIR}/work/intermezzo`,
  internetneeds: `${ORANTIR}/editions/internetneeds`,
};
export const projectLink = (slug: string) => AT_ORANTIR[slug] ?? "/#school";
