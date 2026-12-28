# Daaf Heijnekamp, portfolio

Personal portfolio of Daaf Heijnekamp, creative developer and designer. The design lives in Figma
("Showcase Portfolio S3", section "V6 - Na eerste testronde"), which is the source of truth for
the hero, the intro, the menu and the footer. Everything else was designed in code.

Next.js 16 (App Router, TypeScript), Tailwind CSS v4 and Motion. Deployed on Vercel. The projects
come from Supabase.

> This Next.js version has breaking changes. Read [AGENTS.md](AGENTS.md) and the guides in
> `node_modules/next/dist/docs/` before writing Next-specific code.

## Getting started

```bash
npm install
npm run dev        # http://localhost:4000
```

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Development server                    |
| `npm run build`     | Production build                      |
| `npm run start`     | Serve the production build            |
| `npm run lint`      | ESLint                                |
| `npm run typecheck` | TypeScript, no emit                   |

## Structure

```
src/
  app/                    The homepage, projects/[slug] (a page for each school project), root layout (fonts, intro gate script), global CSS and tokens
  components/
    hero/                 The hero: wordmark and the six floating icons (positions in stickers.ts)
    intro/                The intro, see below
    about/                "Who I am": one big sentence, my story, and photos you can pull and that shoot back (all the feel in PULL, in PullPhoto.tsx)
    orantir/              The way into ORANTIR's world: you shoot the D through the glass, or just scroll (BreakSling.tsx, the feel is in FEEL), the sea cracks and falls apart (shards.ts), and O/ unfolds to ORANTIR/. The moments are at the top of BreakThrough.tsx. Behind it OrantirWorld.tsx: why I started ORANTIR, along one line that draws itself while you scroll (route.ts works out the stretches between the drawings, drawings.ts holds the drawings), and the hill with the fox that leads back to my own world
    work/                 "Work": what I make at ORANTIR, as a list with one big picture (on a phone: a row you swipe). Each leads to its page on orantir.com
    vision/               What I believe in, in words that light up while you scroll
    school/               "Made at school": every project is a screen on the beach at its own hour of the day (Scene.tsx, devices.tsx). On the project page you can try something: AylaMemory, RaceSwitch, TileWall or AttendanceRing
    path/                 "How I got here": a string for everything I started, that you can pluck; it stops where something ended (the texts are in Path.tsx, the feel of a string in FEEL, in PathString.tsx)
    contact/              "Let's build something" (data/contact.ts has the email and the two links) and the closing wordmark
    Footer.tsx            The footer on every page: ORANTIR and the mail address, the sections, the work (data/work.ts), the school projects (from Supabase), and the way back to the game with the D
    motion/               Reveal (lifts content in when it scrolls into view), RiseWords, Drip (the wave at the top of a section) LiveDot, and World (a section in its own colours; the menu takes them over while it is there)
    GlassCursor.tsx       Liquid glass cursor, on every page: big lens on the hero, mini ball elsewhere, grows to fit buttons, links and icons
    Nav.tsx               Fixed menu: out of sight while the hero is on screen, fades in once it has scrolled behind the bar (always visible on pages without a hero)
    Button.tsx            A link as a pill, in the colours of the world it is in
    SoundToggle.tsx       Sound on/off: in words during the intro ("Tap for sound" on a phone that still waits for a tap), a speaker in the menu
  data/                   types.ts: the shape of a project; getProjects.ts: reads them from Supabase; links.ts: the way to orantir.com (with ?via=daaf so that site can show the way back); work.ts: what I make at ORANTIR; school.ts: the texts and pictures of the school projects
  lib/
    glass/                WebGL lens (lens.ts), the painter that redraws what lies under it (scene.ts) and the magnet/snap logic (magnet.ts)
    sound/                Web Audio engine, the sound designs (no audio files; one-shot sounds, and a continuous "swirl" layer that follows how fast something moves) and the vibration that goes with them
  fonts/                  Blur Bold (mine), Manrope and Geist (ORANTIR)
public/
  hero/                   Icons around the wordmark
  ui/                     Shared UI artwork
  work/                   The pictures of ORANTIR's cases, copied from orantir.com
```

## The intro

On the homepage, once per session (and again on reload), unless the visitor prefers reduced motion:
a slingshot mini game (shoot the D at the white canvas), then the letters rise, fly to the big
wordmark, the icons pop in, the curtain opens and everything lands on the real hero.

- `intro/introGate.ts` is a tiny inline script that decides before first paint whether the intro plays.
- `intro/IntroSequence.tsx` is the director: it moves through the phases.
- `intro/measureIntro.ts` measures where the real hero elements are, so the animation lands on them exactly.
- `intro/slingshot/` is the mini game (physics in `slingshotPhysics.ts`).
- **All timings and physics live in `intro/introConfig.ts`**, with a comment per value. Start there to tweak.

## The version before the redesign

The portfolio as it was until December 2026 is kept as the git tag `portfolio-v1`.

## Design tokens

The style is that of ORANTIR, in the colours of the coast: background `#cfdde5`,
foreground `#0f1518`, and `#305166` for the sea (class `sea`: the intro, the page that breaks, the vision and the footer).
ORANTIR's own world stays sand. Headings in Manrope, body in Geist; Blur Bold is only for the name "Daaf".
Every picture is a drawing in ORANTIR's hand (one line, soft patches of colour): `public/hero` around my name,
`components/orantir/drawings.ts` for the rest, copied from ORANTIR's own set. Photos are black and
white until you pull them. The coast in the hero is `components/hero/Shore.tsx`; its sun stands where it stands for the visitor.

## Notes

- `src/fonts/Blur-Bold.ttf` is a commercial typeface (Neville Brody, FontShop) and is included in this
  repository because the site needs it to build. Check that your license covers web use and redistribution.
- The glass lens redraws the page under it by hand (`src/lib/glass/scene.ts`), so a new kind of
  element (a background image, a border, a shadow) has to be taught to it. To check the painter
  against the real page, add the attribute `data-glass-raw` to `<html>` in the devtools: the lens
  then shows what was painted, without bending it.
- Supabase: copy `.env.example` to `.env.local` and fill in the project URL and the publishable key
  (never the service_role key); on Vercel set the same two variables. Run `supabase/projects.sql`
  once in the SQL editor to create the table, its read-only rule and the starting projects. Without
  these the site stops with a message saying what is missing.
