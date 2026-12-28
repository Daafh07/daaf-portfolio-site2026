"use client";

import { useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { sound } from "@/lib/sound/engine";

// The Thank You Wall, small: put a tile in place and the wave runs through the wall, with light in the seams.
const COLUMNS = 7;
const ROWS = 5;
const WAVE = { delay: 62, duration: 520 }; // ms: how much later each next ring of tiles moves, and how long it moves

// Delft blue on a sheet of 40 x 40, a line each: a tulip, a windmill, a boat and a flower.
const CORNERS = "M0 7C4 7 7 4 7 0M33 0C33 4 36 7 40 7M40 33C36 33 33 36 33 40M7 40C7 36 4 33 0 33";
const PICTURES = [
  "M20 32V20M20 20C14 20 12 14 13 9L17 13L20 8L23 13L27 9C28 14 26 20 20 20M20 29C16 29 13 27 12 22M20 29C24 29 27 27 28 22",
  "M15 32L18 19H22L25 32ZM20 17L11 8M20 17L29 8M20 17L11 26M20 17L29 26M11 8L15 7M29 8L30 12M29 26L25 27M11 26L10 22",
  "M9 25H31L27 31H13ZM20 25V8M20 9C26 12 29 17 29 22H20M18 12L11 22H18M7 35C10 33 13 37 16 35C19 33 22 37 25 35C28 33 31 37 34 35",
  "M20 16C17 9 23 9 20 16M24 18C30 14 32 19 24 18M23 23C30 26 26 31 23 23M17 23C14 31 10 26 17 23M16 18C8 19 10 14 16 18M20 16C23 16 24.500 18 24 20C23.500 23 22 24 20 24C18 24 16.500 23 16 20C15.500 18 17 16 20 16Z",
];
const pictureOf = (index: number) => PICTURES[(index * 5 + Math.floor(index / COLUMNS) * 3) % PICTURES.length];
const FIRST = [1, 4, 9, 13, 15, 18, 26, 30, 33];

export function TileWall() {
  const [placed, setPlaced] = useState(FIRST);
  const tiles = useRef<(HTMLDivElement | null)[]>([]);
  const wall = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const total = COLUMNS * ROWS;
  const full = placed.length === total;

  const place = (index: number) => {
    setPlaced((now) => (now.includes(index) ? now : [...now, index]));
    sound.play("letterLand", 0.8);
    if (still) return;
    const [column, row] = [index % COLUMNS, Math.floor(index / COLUMNS)];
    tiles.current.forEach((tile, i) => {
      const distance = Math.hypot((i % COLUMNS) - column, Math.floor(i / COLUMNS) - row);
      const depth = Math.max(0.03, 0.2 - distance * 0.028);
      const frames = distance ? [1, 1 - depth, 1 + depth * 0.25, 1] : [1.35, 0.9, 1.04, 1];
      tile?.animate(frames.map((scale) => ({ transform: `scale(${scale})` })), { duration: WAVE.duration, delay: distance * WAVE.delay, easing: "ease-out" });
    });
    wall.current?.animate([{ backgroundColor: "#0a1436" }, { backgroundColor: "#ffc845", offset: 0.25 }, { backgroundColor: "#0a1436" }], { duration: 1300, easing: "ease-out" });
  };

  // For the button (and the keyboard): an empty place somewhere in the wall.
  const placeOne = () => {
    if (full) return setPlaced(FIRST);
    const empty = Array.from({ length: total }, (_, i) => i).filter((i) => !placed.includes(i));
    place(empty[(placed.length * 11) % empty.length]); // scattered, not in a row
  };

  return (
    <div>
      <div ref={wall} aria-hidden className="grid gap-[3px] rounded-[14px] bg-[#0a1436] p-[5px] md:gap-1 md:p-2" style={{ gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))` }}>
        {Array.from({ length: total }, (_, i) => (
          <div key={i} ref={(tile) => void (tiles.current[i] = tile)} onClick={() => place(i)} className="aspect-square cursor-pointer rounded-[4px] bg-[#f2f5fb]">
            {placed.includes(i) && (
              <svg viewBox="0 0 40 40" data-glass-paths className="block h-full w-full" fill="none" stroke="#2344ad" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
                <path d={CORNERS} />
                <path d={pictureOf(i)} />
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="button"
          onClick={placeOne}
          className="h-12 cursor-pointer rounded-full bg-white px-6 text-[16px] font-bold text-[#13235c] transition-transform duration-[120ms] ease-out outline-offset-4 focus-visible:outline-2 focus-visible:outline-white active:scale-[0.97]"
        >
          {full ? "Start a new wall" : "Place a tile"}
        </button>
        <p className="text-[17px] font-bold">{full ? "Everyone has been thanked." : "Or tap an empty one."}</p>
      </div>
    </div>
  );
}
