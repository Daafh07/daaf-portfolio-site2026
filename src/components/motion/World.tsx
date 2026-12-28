"use client";

import { useEffect, useRef, type ComponentProps } from "react";

export type WorldName = "sea" | "sand" | "dawn" | "sage" | "mist";

// The section the menu is over now. Two sections can have the same colours, so the name alone does not tell who left.
let current: Element | null = null;

/** A section with colours of its own (globals.css). The menu wears them for as long as it is over the section. */
export function World({ name, className = "", ...props }: ComponentProps<"section"> & { name?: WorldName }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!name) return;
    const page = document.documentElement;
    const section = ref.current;
    const enter = () => {
      current = section;
      page.dataset.world = name;
    };
    const leave = () => {
      if (current !== section) return;
      current = null;
      delete page.dataset.world;
    };
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? enter() : leave()), { rootMargin: "-36px 0px -95% 0px" });
    if (section) observer.observe(section);
    return () => {
      observer.disconnect();
      leave();
    };
  }, [name]);
  return <section ref={ref} className={`${name ?? ""} ${className}`} {...props} />;
}
