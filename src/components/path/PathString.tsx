"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useImperativeHandle, useRef, type PointerEvent, type Ref } from "react";
import { useEnter } from "@/components/motion/useEnter";
import { sound } from "@/lib/sound/engine";

/** Pluck the string at `place` (0 is its start, 1 its end), `pull` px away from rest. */
export type Pluck = (place: number, pull: number) => void;

// A string that behaves like one: its shape is a sum of waves (a half wave, two halves, three...), each with
// its own speed and each dying out in its own time, the short ones first. Where you pluck it decides how
// much of each there is.
const WAVES = 6;
const POINTS = 56; // how many points the line is drawn with
const FEEL = {
  far: 32, // px the string can be pulled
  speed: [3.6, 6.2], // swings per second of the whole string, for the lowest and the highest one
  fade: 1.5, // how fast it comes to rest: higher is sooner
  grow: 1100, // ms in which it runs from its start to the side of the screen
};
const HEIGHT = 72; // px of the strip that listens to the pointer
const REST = HEIGHT / 2;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export function PathString({ ref, weight, level, reach = 1, dotted }: { ref: Ref<Pluck>; weight: number; level: number; reach?: number; dotted?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const enter = useEnter(box);
  const still = useReducedMotion();
  // Everything that moves, outside of React: how much there is of each wave, when it was let go, how far it has grown.
  const state = useRef({ waves: new Array<number>(WAVES).fill(0), since: 0, held: false, grown: 1, growFrom: 0, frame: 0 });
  const finger = useRef(false); // whether the last press was a finger
  const hand = useRef<{ y: number; at: number } | null>(null); // where the pointer was, to know when it crosses

  const draw = useCallback(
    (now: number) => {
      const s = state.current;
      const width = box.current?.offsetWidth ?? 0;
      const seconds = s.held ? 0 : (now - s.since) / 1000;
      const speed = FEEL.speed[0] + (FEEL.speed[1] - FEEL.speed[0]) * level;
      if (s.growFrom) s.grown = 1 - (1 - clamp((now - s.growFrom) / FEEL.grow, 0, 1)) ** 4;
      if (s.grown === 1) s.growFrom = 0;

      const sizes = s.waves.map((size, i) => size * Math.exp(-FEEL.fade * (1 + i * 0.45) * seconds) * Math.cos(2 * Math.PI * speed * (i + 1) * seconds));
      const alive = s.waves.some((size, i) => Math.abs(size) * Math.exp(-FEEL.fade * (1 + i * 0.45) * seconds) > 0.15);
      let d = `M0 ${REST}`;
      if (!alive) d += `H${(width * s.grown).toFixed(1)}`;
      else
        for (let p = 1; p <= POINTS; p++) {
          const place = p / POINTS;
          const y = sizes.reduce((sum, size, i) => sum + size * Math.sin((i + 1) * Math.PI * place), REST);
          d += `L${(width * s.grown * place).toFixed(1)} ${y.toFixed(2)}`;
        }
      path.current?.setAttribute("d", d);
      return (alive && !s.held) || s.growFrom > 0;
    },
    [level],
  );

  const run = useCallback(() => {
    const s = state.current;
    cancelAnimationFrame(s.frame);
    const step = (now: number) => {
      if (draw(now)) s.frame = requestAnimationFrame(step);
    };
    s.frame = requestAnimationFrame(step);
  }, [draw]);

  /** Bends the string to a point: how much of each wave that takes. */
  const bend = useCallback((place: number, pull: number) => {
    const at = clamp(place, 0.06, 0.94);
    state.current.waves = state.current.waves.map((_, i) => ((2 * pull) / ((i + 1) ** 2 * Math.PI ** 2 * at * (1 - at))) * Math.sin((i + 1) * Math.PI * at));
  }, []);

  const pluck = useCallback<Pluck>(
    (place, pull) => {
      sound.play("pluck", level);
      if (still) return;
      bend(place, pull);
      state.current.since = performance.now();
      state.current.held = false;
      run();
    },
    [bend, run, still, level],
  );
  useImperativeHandle(ref, () => pluck, [pluck]);

  // It is not there until it scrolls into view; then it runs to the side of the screen.
  useEffect(() => {
    const s = state.current;
    if (still) s.grown = 1;
    else if (!enter) s.grown = 0;
    else if (s.grown < 1) s.growFrom = performance.now();
    run();
    return () => cancelAnimationFrame(s.frame);
  }, [enter, still, run]);

  // The strip gets wider and narrower with the screen.
  useEffect(() => {
    const observer = new ResizeObserver(run);
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [run]);

  const where = (event: PointerEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { place: (event.clientX - rect.left) / rect.width, y: event.clientY - rect.top - REST };
  };

  // A mouse plucks the string by crossing it, or takes hold of it and lets go. A finger taps it, so that it
  // can still scroll the page.
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const { place, y } = where(event);
    if (state.current.held) {
      if (still) return;
      bend(place, clamp(y, -FEEL.far, FEEL.far));
      return run();
    }
    const before = hand.current;
    hand.current = { y, at: event.timeStamp };
    if (!before || event.buttons || Math.sign(before.y) === Math.sign(y) || y === 0) return;
    const quick = Math.abs(y - before.y) / Math.max(1, event.timeStamp - before.at); // px per ms
    pluck(place, Math.sign(y) * clamp(6 + quick * 9, 6, 22));
  };
  const release = (event: PointerEvent) => {
    if (!state.current.held) return;
    state.current.held = false;
    hand.current = null;
    const { place, y } = where(event);
    pluck(place, clamp(y, -FEEL.far, FEEL.far));
  };

  return (
    <div
      ref={box}
      aria-hidden
      className="relative mt-1 cursor-grab touch-manipulation select-none active:cursor-grabbing"
      style={{ height: HEIGHT, width: `${reach * 100}vw` }}
      onPointerMove={move}
      onPointerLeave={() => void (hand.current = null)}
      onPointerDown={(event) => {
        finger.current = event.pointerType !== "mouse";
        if (finger.current || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        state.current.held = true;
        void sound.unlock();
        move(event);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={(event) => {
        if (!finger.current) return; // the mouse has already plucked by letting go
        const rect = event.currentTarget.getBoundingClientRect();
        void sound.unlock().then(() => pluck((event.clientX - rect.left) / rect.width, 24));
      }}
    >
      <svg data-glass-paths className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-sea">
        <path ref={path} d={`M0 ${REST}H4000`} fill="none" stroke="currentColor" strokeWidth={weight} strokeDasharray={dotted ? "0.1 18" : undefined} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
