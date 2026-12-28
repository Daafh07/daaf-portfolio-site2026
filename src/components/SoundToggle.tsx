"use client";

import { useSyncExternalStore } from "react";
import { sound, type SoundStatus } from "@/lib/sound/engine";

// The server cannot know the visitor's choice, so it renders "on"; React corrects it after hydrating.
const onServer = (): SoundStatus => "on";
const LABELS: Record<SoundStatus, string> = { on: "Sound on", off: "Sound off", waiting: "Tap for sound" };

const useSoundStatus = () => useSyncExternalStore(sound.subscribe, sound.status, onServer);

/** During the intro, in words. */
export function SoundToggle({ className = "" }: { className?: string }) {
  const status = useSoundStatus();

  return (
    <button
      type="button"
      data-sound-toggle
      aria-label="Sound effects"
      aria-pressed={status === "on"}
      onClick={() => sound.toggle()}
      className={`inline-flex min-h-11 items-center rounded-full px-4 text-[13px] font-medium transition-[opacity,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 ${status === "waiting" ? "bg-current/15" : "opacity-80 hover:opacity-100"} ${className}`}
    >
      {LABELS[status]}
    </button>
  );
}

/** In the menu, as a small speaker: with waves when it plays, crossed out when it does not. */
export function SoundButton() {
  const status = useSoundStatus();

  return (
    <button
      type="button"
      data-sound-toggle
      aria-label="Sound effects"
      aria-pressed={status === "on"}
      title={LABELS[status]}
      onClick={() => sound.toggle()}
      className="inline-flex size-11 items-center justify-center rounded-full text-fg transition-transform duration-[120ms] ease-out focus-visible:outline-2 focus-visible:outline-fg active:scale-[0.94]"
    >
      <svg viewBox="0 0 24 24" aria-hidden data-glass-paths className="w-[22px]" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.600C3.700 11.200 3.800 13 4.100 14.500L7.300 14.600L11.600 18.200C11.900 14.200 11.900 9.800 11.500 5.800L7.200 9.400Z" />
        {status === "on" ? (
          <path d="M15 9.300C16.300 11 16.300 13.100 15.100 14.800M17.700 6.900C20.400 9.900 20.400 14.200 17.800 17.200" />
        ) : (
          <path d="M15.500 9.700C17 11.200 18.600 12.700 20.300 14.400M20.200 9.600C18.700 11.300 17.100 12.900 15.600 14.500" />
        )}
      </svg>
    </button>
  );
}
