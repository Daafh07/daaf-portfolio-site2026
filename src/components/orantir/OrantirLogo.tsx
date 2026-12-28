import type { CSSProperties } from "react";
import { LOGO } from "./logoData";

// The wordmark ORANTIR/, which folds into O/ (see .orantir-logo in globals.css). The slash slides, and
// the letters come out from behind it: the curtain moves along with the slash and cuts them off.
export function OrantirLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={LOGO.viewBox} role="img" aria-label="ORANTIR" data-glass-paths fill="currentColor" className={`orantir-logo overflow-visible ${className}`}>
      <defs>
        <clipPath id="orantir-curtain">
          <path d={LOGO.clip} />
        </clipPath>
      </defs>
      <g className="logo-all" style={{ "--shift": `${LOGO.shift}px` } as CSSProperties}>
        <path d={LOGO.o} />
        <g className="logo-curtain">
          <g clipPath="url(#orantir-curtain)">
            <g className="logo-letters">
              {LOGO.rest.map((letter) => (
                <path key={letter} d={letter} />
              ))}
            </g>
          </g>
        </g>
        <path className="logo-slash" d={LOGO.slash} />
      </g>
    </svg>
  );
}
