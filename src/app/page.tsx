import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { IntroSequence } from "@/components/intro/IntroSequence";
import { BreakThrough } from "@/components/orantir/BreakThrough";
import { OrantirWorld } from "@/components/orantir/OrantirWorld";
import { Path } from "@/components/path/Path";
import { School } from "@/components/school/School";
import { Vision } from "@/components/vision/Vision";
import { Work } from "@/components/work/Work";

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
        <Work />
        <Vision />
        <Path />
        <School />
        <Contact />
      </main>
    </>
  );
}
