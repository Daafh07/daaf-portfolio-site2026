"use client";

import { useEffect, useRef } from "react";
import { useIntroDone } from "@/components/intro/useIntroDone";

// The coast under the name, in the colours of the coast and with the hand of ORANTIR: soft land and water,
// and one single line that is the sea, becomes a boat, and is the sea again. The sun stands where it stands
// for the visitor: left in the morning, high at noon, right in the evening.
const DAY = { from: 6, to: 21 }; // hours; before and after that it rests on the horizon

const LINE =
  "M-20 176C20 170 44 186 82 184C120 182 138 166 176 168C214 170 232 187 270 185C308 183 326 167 364 169C402 171 420 188 458 186C496 184 514 168 552 170C590 172 608 189 646 187C684 185 704 170 742 171C772 172 790 181 812 181" +
  // along the bottom of the hull, round the deck, up the mast, down the sail, and under the boat back to sea
  "C850 185 890 186 924 181C936 172 945 162 951 149C926 154 902 156 876 156C875 118 874 78 874 40C896 72 916 104 930 138C912 141 892 142 875 141C875 147 875 151 874 156C846 157 820 156 792 151C797 163 804 173 812 181" +
  "C838 199 872 200 904 190C940 178 968 170 1004 171C1042 172 1060 187 1098 186C1136 185 1154 169 1192 170C1230 171 1248 188 1286 186C1324 184 1342 168 1380 169C1412 170 1436 181 1462 180";

export function Shore() {
  const ref = useRef<HTMLDivElement>(null);
  const ready = useIntroDone();

  useEffect(() => {
    const now = new Date();
    const day = (now.getHours() + now.getMinutes() / 60 - DAY.from) / (DAY.to - DAY.from);
    const at = Math.min(1, Math.max(0, day));
    ref.current?.style.setProperty("--sun-x", at.toFixed(3));
    ref.current?.style.setProperty("--sun-y", Math.sin(at * Math.PI).toFixed(3));
  }, []);

  return (
    <div ref={ref} aria-hidden data-drawn={ready || undefined} className="shore pointer-events-none absolute inset-0 overflow-hidden">
      {/* The grain of ORANTIR's landscapes: a little of the page shows through, as in print. */}
      <svg width="0" height="0" className="absolute">
        <filter id="shore-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.55 1.02" result="g" />
          <feComposite in="SourceGraphic" in2="g" operator="in" />
        </filter>
      </svg>
      <svg viewBox="1141 312 123 121" data-glass-paths className="shore-sun absolute overflow-visible">
        <path d="M1263.5 372.9c-.4 6-2.7 11.8-4.7 17.6-2 6-3.5 13-7.3 17.9-3.8 4.8-9.4 8.2-15.2 11.2-6.4 3.4-14.5 5.6-21.9 7.7-7.2 2-14.8 5.2-21.7 4.7-6.5-.5-12.9-3.5-18.7-7.1-6.3-3.9-12.2-10.2-17.2-16.1-5-5.9-10.4-12.4-12.8-19.3-2.3-6.3-2.7-13.5-2.1-20 .6-6.5 2.9-13.4 5.8-18.9 2.7-5.1 6.3-9.1 10.7-13.2 5-4.6 11.8-9.3 18.1-12.7 5.9-3.4 12-6.1 18.5-7.9 6.9-1.9 14.6-3.8 21.8-3.2 7.2.7 15.5 3.4 21.5 7.2 5.5 3.5 9.7 8.9 13.5 14.3 3.9 5.7 7.6 12.5 9.6 19 1.8 6.1 2.6 12.7 2.1 18.8z" />
      </svg>
      {/* The water stands still in a layer of its own, so its grain is not drawn again while the line moves. */}
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" data-glass-paths className="absolute inset-x-0 bottom-0 h-[max(210px,20.84vw)] w-full">
        <g filter="url(#shore-grain)">
          <path className="fill-[#b8cbd6]" d="M0 96C130 88 220 52 380 56C520 60 610 96 760 92C900 88 1000 38 1150 40C1280 42 1360 74 1440 70V301H0Z" />
          <path className="fill-[#a7bdca]" d="M0 146C180 138 330 120 520 128C720 136 860 152 1050 138C1220 126 1330 122 1440 132V301H0Z" />
          <path className="fill-[#95adbd]" d="M0 206C160 196 300 214 480 208C680 200 820 190 1000 202C1180 214 1320 202 1440 196V301H0Z" />
        </g>
      </svg>
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" data-glass-paths className="absolute inset-x-0 bottom-0 h-[max(210px,20.84vw)] w-full">
        <path className="fill-[#f7f4ec]" d="M874 40C896 72 916 104 930 138C912 141 892 142 875 141Z" />
        <path className="pen" pathLength={1} d={LINE} />
        <path className="fill-bg" d="M0 268C140 246 280 240 460 254C660 270 820 282 1010 264C1180 248 1320 242 1440 256V301H0Z" />
      </svg>
    </div>
  );
}
