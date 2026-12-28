"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent } from "react";
import { sound } from "@/lib/sound/engine";
import { Button } from "@/components/Button";
import { SoundButton } from "@/components/SoundToggle";
import { INTRO } from "@/components/intro/introConfig";

// The links start with "/" so they also work from a page other than the homepage.
const LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#orantir", label: "ORANTIR" },
  { href: "/#work", label: "Work" },
  { href: "/#vision", label: "Vision" },
  { href: "/#experience", label: "Experience" },
  { href: "/#school", label: "School" },
];

// Height of the bar on desktop. The hero counts as "passed" once it has scrolled behind it.
const BAR = 72;

// The fixed menu. While the hero is on screen the menu stays out of sight (globals.css hides it on
// every page that has a hero); it fades in once the hero has scrolled behind the bar. Pages
// without a hero show it right away. This component only reports whether the hero is passed, with
// the attribute data-past-hero. The links sit in a capsule, as on orantir.com. On a phone only the wordmark, the sound button and the Contact button are shown.
// A click on the logo plays the intro again, without the game. On the homepage that happens on the
// page that is already open (the click keeps the page "touched", so the browser allows sound); from
// another page it leaves a note and goes to the homepage, whose intro finds the note. Not with
// reduced motion (no intro then) or with a modifier key (open in a new tab): those keep the plain link.
function replayIntro(event: MouseEvent<HTMLAnchorElement>, push: (href: string) => void) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  event.preventDefault();
  if (location.pathname === "/") {
    window.dispatchEvent(new Event(INTRO.replayEvent));
    return;
  }
  try {
    sessionStorage.setItem(INTRO.replayKey, String(Date.now()));
  } catch {}
  push("/");
}

export function Nav() {
  const router = useRouter();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    let observer: IntersectionObserver | undefined;
    let watching: Element | null = null;

    const connect = () => {
      const hero = document.getElementById("top");
      if (hero === watching) return;
      observer?.disconnect();
      watching = hero;
      if (!hero) {
        nav.removeAttribute("data-past-hero");
        return;
      }
      // Passed = no longer in sight AND above the screen (not "not reached yet", the hero is first anyway).
      observer = new IntersectionObserver(
        ([entry]) => {
          const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          if (passed && !nav.hasAttribute("data-past-hero")) sound.play("contentIn", 0.2);
          nav.toggleAttribute("data-past-hero", passed);
        },
        { rootMargin: `-${BAR}px 0px 0px 0px` },
      );
      observer.observe(hero);
    };

    connect();
    // The hero comes and goes when you move between pages, as the menu stays.
    const pages = new MutationObserver(connect);
    pages.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer?.disconnect();
      pages.disconnect();
    };
  }, []);

  return (
    <header ref={ref} className="site-nav fixed inset-x-0 top-0 z-40">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-6 md:h-[72px]">
        <Link href="/#top" onClick={(event) => replayIntro(event, router.push)} className="font-blur text-2xl leading-none text-fg">
          Daaf
        </Link>
        <ul className="hidden h-11 items-center rounded-full bg-raised px-2 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="flex h-9 items-center rounded-full px-3.5 text-sm font-medium text-sub transition-colors duration-150 hover:bg-bg hover:text-fg"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <SoundButton />
          <Button href="/#contact" className="h-10 px-5 text-[15px]">
            Contact
          </Button>
        </div>
      </nav>
    </header>
  );
}
