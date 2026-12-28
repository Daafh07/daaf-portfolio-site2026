import { Button } from "@/components/Button";
import { Drip } from "@/components/motion/Drip";
import { LiveDot } from "@/components/motion/LiveDot";
import { Reveal } from "@/components/motion/Reveal";
import { RiseWords } from "@/components/motion/RiseWords";
import { CONTACT } from "@/data/contact";
import { DRAWINGS } from "@/components/orantir/drawings";
import { DrawnOnce } from "@/components/orantir/DrawnOnce";
import { ClosingWordmark } from "./ClosingWordmark";

// "Let's build something": what to send and how to reach me. A network shows up here once its address is
// filled in (data/contact.ts). Under it my name, up to its ankles in the water of the footer.
const NETWORKS = [
  { label: "LinkedIn", href: CONTACT.linkedin },
  { label: "Instagram", href: CONTACT.instagram },
];

export function Contact() {
  return (
    <section id="contact" className="relative bg-bg">
      <Drip color="var(--bg)" index={0} />
      <div className="mx-auto w-full max-w-[1080px] px-6 pt-12 md:pt-20">
        <h2 className="font-display text-[clamp(44px,7vw,100px)] leading-[1.02] text-balance text-fg">
          <RiseWords text="Let’s build something." />
        </h2>
        <div className="md:flex md:items-center md:justify-between md:gap-16">
          <Reveal>
            <div className="mt-8 max-w-[34rem] text-[17px] leading-[1.6] text-sub text-pretty md:mt-10 md:text-[19px]">
              <p>Tell me what you have in mind, even if it is still a mess.</p>
              <p className="mt-[1.2em]">
                I take on a few projects at a time, next to my job and my own products. Send me a short message with what you want to make and who it is for, and I will tell you honestly whether I am the right person for it.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href={`mailto:${CONTACT.email}`}>{CONTACT.email}</Button>
              {NETWORKS.map(
                ({ label, href }) =>
                  href && (
                    <Button key={label} tone="quiet" href={href} target="_blank" rel="noreferrer">
                      {label}
                    </Button>
                  ),
              )}
            </div>
            <p className="mt-6 flex items-center gap-3 text-[16px] text-sub">
              <LiveDot />
              Open for new projects
            </p>
          </Reveal>
          <DrawnOnce drawing={DRAWINGS.email} className="mt-10 ml-auto w-[190px] shrink-0 -rotate-3 md:mt-0 md:mr-10 md:w-[330px]" />
        </div>
      </div>

      <div className="overflow-x-clip px-6 pt-24 pb-6 [container-type:inline-size] md:pt-40 md:pb-3">
        <ClosingWordmark />
      </div>
    </section>
  );
}
