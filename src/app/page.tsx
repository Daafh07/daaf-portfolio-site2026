import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { IntroSequence } from "@/components/intro/IntroSequence";
import { BreakThrough } from "@/components/orantir/BreakThrough";
import { OrantirWorld } from "@/components/orantir/OrantirWorld";
import { Path } from "@/components/path/Path";
import { Projects } from "@/components/projects/Projects";

export default function Home() {
  return (
    <>
      <IntroSequence />
      <main>
        <Hero />
        <About />
        <BreakThrough>
          <OrantirWorld />
        </BreakThrough>
        <Projects />
        <Path />
        <Contact />
      </main>
    </>
  );
}
