import type { ComponentProps } from "react";

const TONES = {
  strong: "bg-fg text-bg",
  quiet: "bg-raised text-fg",
};

/** A link that looks like a button: the pill of ORANTIR. It takes the colours of the world it is in. */
export function Button({ tone = "strong", className = "h-12 px-6 text-[16px]", children, ...props }: ComponentProps<"a"> & { tone?: keyof typeof TONES }) {
  return (
    <a
      data-glass-snap
      className={`inline-flex items-center justify-center rounded-full leading-none font-medium outline-offset-4 transition-transform duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-fg active:scale-[0.97] ${TONES[tone]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
