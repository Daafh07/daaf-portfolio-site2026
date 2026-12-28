"use client";

import { useState } from "react";
import { sound } from "@/lib/sound/engine";

// EduCheck, small: tap a day until it is right, and the ring counts along. In the colours of the app.
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const STATES = [
  { name: "Present", color: "#c27df5" },
  { name: "Late", color: "#3f7bf2" },
  { name: "Absent", color: "#d92323" },
];
const RING = "M60 12A48 48 0 0 1 60 108A48 48 0 0 1 60 12";

export function AttendanceRing() {
  const [week, setWeek] = useState([0, 0, 1, 0, 2]);
  const share = STATES.map((_, state) => (week.filter((day) => day === state).length / DAYS.length) * 100);

  return (
    <div className="grid items-center gap-8 rounded-[24px] bg-[#fbf5ff] p-6 text-[#1c1224] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14 md:p-12">
      <div className="relative mx-auto w-full max-w-[300px]">
        <svg viewBox="0 0 120 120" aria-hidden data-glass-paths className="block w-full" fill="none" strokeWidth={17}>
          {STATES.map(({ name, color }, i) => {
            const before = share.slice(0, i).reduce((sum, part) => sum + part, 0);
            return (
              <path key={name} d={RING} pathLength={100} stroke={color} strokeDasharray={`${share[i]} ${200 - share[i]}`} strokeDashoffset={-before} className="transition-[stroke-dasharray,stroke-dashoffset] duration-500 ease-[cubic-bezier(.22,.9,.24,1)] motion-reduce:transition-none" />
            );
          })}
        </svg>
        <p aria-live="polite" className="absolute inset-0 grid place-content-center text-center">
          <span className="font-display text-[44px] leading-none tabular-nums">{Math.round(share[0])}%</span>
          <span className="mt-1 text-[16px]">present</span>
        </p>
      </div>
      <ul>
        {DAYS.map((day, i) => {
          const state = STATES[week[i]];
          return (
            <li key={day}>
              {i > 0 && <span aria-hidden className="block h-px bg-[#1c1224]/15" />}
              <button
                type="button"
                aria-label={`${day}: ${state.name}. Change it.`}
                onClick={() => {
                  sound.play("stickerPop");
                  setWeek(week.map((old, j) => (j === i ? (old + 1) % STATES.length : old)));
                }}
                className="flex h-14 w-full cursor-pointer items-center justify-between gap-4 text-left text-[17px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#1c1224]"
              >
                <span className="font-medium">{day}</span>
                <span className="flex items-center gap-2.5">
                  <span className="h-3 w-3 rounded-full transition-colors duration-200" style={{ backgroundColor: state.color }} />
                  {state.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
