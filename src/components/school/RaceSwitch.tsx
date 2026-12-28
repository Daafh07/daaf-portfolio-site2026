"use client";

import Image from "next/image";
import { useState } from "react";
import { sound } from "@/lib/sound/engine";
import { Laptop } from "./devices";

// The three finished races of PitWall: pick one, and the whole site changes with it.
const RACES = ["Monaco", "Barcelona", "Austria"];

export function RaceSwitch() {
  const [race, setRace] = useState(0);
  return (
    <div>
      <div role="group" aria-label="Pick a race" className="flex w-fit rounded-full bg-raised p-1">
        {RACES.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={race === i}
            onClick={() => {
              sound.play("stickerPop");
              setRace(i);
            }}
            className={`h-11 cursor-pointer rounded-full px-5 text-[16px] font-medium transition-colors duration-150 outline-offset-2 focus-visible:outline-2 focus-visible:outline-fg ${race === i ? "bg-fg text-bg" : "text-fg"}`}
          >
            {name}
          </button>
        ))}
      </div>
      <Laptop screen="" sizes="" className="mt-8 w-full md:mt-10">
        {RACES.map((name, i) => (
          <Image
            key={name}
            src={`/school/pitwall-${name.toLowerCase()}.avif`}
            alt={race === i ? `The cover of the ${name} weekend` : ""}
            fill
            sizes="(min-width: 1080px) 890px, 86vw"
            className="rounded-[1.2cqw] object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none"
            style={{ opacity: race === i ? 1 : 0 }}
          />
        ))}
      </Laptop>
    </div>
  );
}
