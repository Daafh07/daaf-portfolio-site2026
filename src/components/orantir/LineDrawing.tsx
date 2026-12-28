import type { Ref } from "react";
import type { Drawing } from "./drawings";

/**
 * One of ORANTIR's drawings: a single line over soft patches of colour. How far it has been drawn is the CSS
 * variable --drawn (0 to 1, see globals.css). Decoration only: the text next to it says what it means.
 */
export function LineDrawing({ drawing, className = "", ref }: { drawing: Drawing; className?: string; ref?: Ref<SVGSVGElement> }) {
  return (
    <svg ref={ref} viewBox="0 0 160 160" aria-hidden data-glass-paths className={`line-drawing overflow-visible ${className}`}>
      <g className="patches" filter="url(#orantir-wash)">
        {drawing.patches.map(([d, color]) => (
          <path key={d} d={d} fill={color} opacity={0.9} />
        ))}
      </g>
      <path className="pen" pathLength={1} d={drawing.line} />
    </svg>
  );
}

/** The rough, printed edge of the patches. Once on the page is enough. */
export function WashFilter() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <filter id="orantir-wash" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={7} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={6} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves={2} seed={2} result="g" />
        <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.32 1.02" result="ga" />
        <feComposite in="d" in2="ga" operator="in" />
      </filter>
    </svg>
  );
}
