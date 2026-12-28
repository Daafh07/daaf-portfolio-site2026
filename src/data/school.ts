// The school projects. Each has a page of its own (/projects/<slug>, the addresses of the old site) and a card on the
// homepage. The pictures are photos of the real screens, in public/school.
export type Shot = { src: string; title: string; text: string };
export type SchoolProject = {
  slug: string;
  name: string;
  /** With whom and for whom. */
  how: string;
  when: string;
  title: string;
  intro: string;
  question: string;
  made: string;
  /** What I did in it. Only filled in when I said so myself. */
  did?: string[];
  device: "phone" | "laptop";
  /** The screens in the landscape at the top. The first one is on the card. */
  screens: string[];
  shotsTitle?: string;
  shots: Shot[];
  note?: string;
  tryTitle: string;
};

export const SCHOOL: SchoolProject[] = [
  {
    slug: "npulse-pave",
    name: "PAVE",
    how: "With a team, for Npuls",
    when: "autumn 2026",
    title: "Everything you can do, in one place.",
    intro: "PAVE helps students collect proof of what they have learned, and use it on their way to a job.",
    question: "You learn at school, at work and on an internship. How do you show that to someone who wasn’t there?",
    made: "A vault for your diplomas, projects and experience. Next to it is Ayla, an AI assistant who helps you take the next step. On your iPhone, on your Apple Watch and on the web.",
    did: ["The iPhone app", "The Apple Watch app", "Bringing the website in line"],
    device: "phone",
    screens: ["pave-listens", "pave-vault"],
    shotsTitle: "It’s your story, so you stay in charge.",
    shots: [
      { src: "pave-vault", title: "The vault", text: "Everything you have done, with a label that says whether it has been confirmed." },
      { src: "pave-listens", title: "Talk to Ayla", text: "Type your question, or just say it." },
      { src: "pave-memory", title: "What Ayla knows", text: "Sorted in folders. You can remove something, or turn it off altogether." },
    ],
    note: "The app is in Dutch. The details on these screens are made up.",
    tryTitle: "You decide what she remembers.",
  },
  {
    slug: "pitwall",
    name: "PitWall",
    how: "On my own",
    when: "June 2026",
    title: "Every race its own colours.",
    intro: "A site for the 2026 Formula 1 season. I designed it in Figma and built it on my own.",
    question: "Every race has a date, a track and a schedule. But Monaco is not Austria. How do you let people feel that?",
    made: "A page for each race, with the track in 3D and the times of the weekend. A calendar of the whole season, and a clock that counts down to the start. Three races are finished, and a few other pages still say “work in progress”.",
    did: ["The design", "The whole site"],
    device: "laptop",
    screens: ["pitwall-monaco"],
    shotsTitle: "From the harbour to the starting grid.",
    shots: [
      { src: "pitwall-race-monaco", title: "The race", text: "Scroll past the cover and the weekend starts: the track, the distance and all the times." },
      { src: "pitwall-calendar", title: "The season", text: "All the races in one long list." },
    ],
    tryTitle: "Where are we going?",
  },
  {
    slug: "livewall",
    name: "Thank You Wall",
    how: "With a team, for Livewall",
    when: "May 2026",
    title: "A thank you that stays on the wall.",
    intro: "For Livewall we turned a thank you to their partners into a room full of Delft blue tiles, in 3D in your browser.",
    question: "How do you thank the people you work with, in a way they want to keep?",
    made: "The idea: every partner gets a real tile, with a code on the back. Online that code opens a door. Behind it all the tiles fly to their places, and yours lights up.",
    did: ["The design", "The 3D tile wall", "The rooms and the decor", "Bringing everything together"],
    device: "laptop",
    screens: ["wall-done"],
    shotsTitle: "Come in.",
    shots: [
      { src: "wall-house", title: "The house", text: "You arrive outside, and go in through the front door." },
      { src: "wall-code", title: "The code", text: "The one on the back of your tile opens the tile room." },
      { src: "wall-tiles", title: "The wall", text: "The tiles come flying in, one after the other, until everyone has a place." },
    ],
    tryTitle: "Put one in place yourself.",
  },
  {
    slug: "educheck",
    name: "EduCheck",
    how: "With a group",
    when: "January 2026",
    title: "Were you there?",
    intro: "An app that shows students how often they were present, late or absent.",
    question: "You know you missed a class or two. But how many was it really?",
    made: "One ring that says it all, and under it every day of the past weeks. In four languages, and with a dark mode for the early hours.",
    device: "phone",
    screens: ["educheck-attendance"],
    shots: [],
    tryTitle: "How was your week?",
  },
];

export const schoolProject = (slug: string) => SCHOOL.find((project) => project.slug === slug);
