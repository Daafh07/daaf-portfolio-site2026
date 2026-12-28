// A project as stored in Supabase (table "projects", see supabase/projects.sql). The footer lists them and
// each has a page under /projects/[slug]. The four on the homepage, with their stories, are written in
// components/projects/Projects.tsx. The table also still holds the measurements of the old tiles, unused.
export type Project = {
  slug: string;
  name: string;
  color: string;
  /** The name's colour when the project colour is too dark to read on the page. */
  hoverLabelColor?: string;
};
