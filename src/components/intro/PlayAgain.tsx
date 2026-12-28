"use client";

import type { ReactNode } from "react";
import { INTRO } from "./introConfig";

/** The way back to the game with the D: a new visit to the homepage, as if you have not seen the intro yet. */
export function PlayAgain({ className, children }: { className?: string; children: ReactNode }) {
  const forget = () => {
    try {
      sessionStorage.removeItem(INTRO.storageKey);
    } catch {}
  };
  return (
    // A plain link on purpose: only a page that really loads decides whether the intro plays (introGate.ts).
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href="/" onClick={forget} className={className}>
      {children}
    </a>
  );
}
