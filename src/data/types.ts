// A project as stored in Supabase (table "projects", see supabase/projects.sql). The footer lists them; where each
// one leads is in links.ts. The table also still holds the measurements of the old tiles, unused.
export type Project = {
  slug: string;
  name: string;
  color: string;
  /** The name's colour when the project colour is too dark to read on the page. */
  hoverLabelColor?: string;
};
