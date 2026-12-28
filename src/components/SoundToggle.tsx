"use client";

import { useSyncExternalStore } from "react";
import { sound } from "@/lib/sound/engine";

// The server cannot know the visitor's choice, so it renders "on"; React corrects it after hydrating.
const enabledOnServer = () => true;

export function SoundToggle({ className = "" }: { className?: string }) {
  const enabled = useSyncExternalStore(sound.subscribe, sound.isEnabled, enabledOnServer);

  return (
    <button
      type="button"
      data-sound-toggle
      aria-label="Sound effects"
      aria-pressed={enabled}
      onClick={() => sound.toggle()}
      className={`rounded-full px-3 py-1.5 text-xs font-normal transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 opacity-80 hover:opacity-100 ${className}`}
    >
      Sound {enabled ? "on" : "off"}
    </button>
  );
}
