"use client";

import type { MotionValue } from "motion/react";
import { useEffect, useRef, type PointerEvent, type RefObject } from "react";
import { sound } from "@/lib/sound/engine";
import { bandPath, clamp, demoPull, softPull, strainOf } from "@/components/intro/slingshot/slingshotPhysics";

// The D from the intro, in its elastic band again, right in the middle of the glass. You pull it towards you and let
// go: it slams into the page. From there the page is scrolled for you, and the break simply follows the scroll
// position as it always does (BreakThrough.tsx). So whoever just scrolls gets the same thing: then the band
// stretches by itself. Scroll back up and you can shoot again. Moments are progress (0 to 1), times are seconds.
const FEEL = {
  pullFrom: 0.03, // scrolling starts to stretch the band here...
  letGo: 0.18, // ...and lets go here
  maxPull: { of: 0.21, min: 100, max: 190 }, // a part of the height of the screen, in px
  minPull: 14, // px; a shorter pull just springs back
  closer: 0.32, // how much bigger the D gets at the longest pull, as it comes towards you
  tremble: 1.8, // px of shaking at the limit
  back: 14, // how fast a pull that was too short goes back
  flight: 0.17, // from letting go to the hit
  flightFrom: 0.45, // the same when the glass does not fill the screen yet
  crack: 0.55, // the cracks run to the edges
  fall: 1.7, // the glass falls and ORANTIR unfolds
  end: 0.88, // where the scrolling stops
  notches: 7,
};

const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const between = (value: number, from: number, to: number) => clamp((value - from) / (to - from), 0, 1);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

type Props = {
  track: RefObject<HTMLElement | null>;
  progress: MotionValue<number>;
  /** The moments of the break: the D hits, the cracks are done, the last shard is gone. */
  hit: number;
  cracked: number;
  fallen: number;
};

export function BreakSling({ track, progress, hit, cracked, fallen }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLButtonElement>(null);
  const band = useRef<SVGPathElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const sim = useRef({
    phase: "rest" as "rest" | "held" | "shot",
    x: 0,
    y: 0,
    grip: null as { id: number; dx: number; dy: number } | null,
    pull: 0, // 0 to 1
    notch: 0,
    taut: false,
    touched: false, // somebody has pulled it, so it need not show how any more
    clock: 0,
    shot: null as { time: number; x: number; y: number; from: number; flight: number } | null,
  });

  const limit = () => clamp((root.current?.clientHeight ?? 0) * FEEL.maxPull.of, FEEL.maxPull.min, FEEL.maxPull.max);

  useEffect(() => {
    const s = sim.current;
    const stage = root.current;
    if (!stage) return;
    let raf = 0;
    let last = 0;

    const scrollTo = (moment: number, from: number, t: number) => {
      const section = track.current;
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      const target = top + moment * (section.offsetHeight - window.innerHeight);
      window.scrollTo({ top: mix(from, target, t), behavior: "instant" });
    };

    // After letting go: first the D flies, then the page scrolls through the break.
    const fly = (dt: number) => {
      const shot = s.shot;
      if (!shot) return;
      const before = shot.time;
      shot.time += dt;
      const t = shot.time;
      if (before < shot.flight) {
        const part = clamp(t / shot.flight, 0, 1);
        s.x = shot.x * (1 - part * part);
        s.y = shot.y * (1 - part * part);
        scrollTo(hit + 0.004, shot.from, part);
        return;
      }
      s.phase = "rest";
      const cracks = between(t, shot.flight, shot.flight + FEEL.crack);
      const falls = between(t, shot.flight + FEEL.crack, shot.flight + FEEL.crack + FEEL.fall);
      const moment = falls > 0 ? mix(cracked, FEEL.end, 1 - (1 - falls) ** 1.6) : mix(hit + 0.004, cracked, 1 - (1 - cracks) ** 2);
      scrollTo(moment, 0, 1);
      if (falls === 1) s.shot = null;
    };

    const step = (dt: number) => {
      fly(dt);
      const p = progress.get();
      s.clock += dt;
      if (s.phase === "held" && p >= hit) {
        s.phase = "rest"; // scrolled on while holding it
        s.grip = null;
      }
      if (s.phase !== "rest" || s.shot) return;
      // Where scrolling puts it: slowly back, and then into the glass.
      const back = easeInOut(between(p, FEEL.pullFrom, FEEL.letGo)) * (1 - between(p, FEEL.letGo, hit) ** 2) * limit() * 0.92;
      const show = !s.touched && p <= FEEL.pullFrom ? demoPull(s.clock) : 0;
      const ease = p > FEEL.pullFrom ? 1 : 1 - Math.exp(-FEEL.back * dt);
      s.x = mix(s.x, 0, ease);
      s.y = show ? show : mix(s.y, back, ease);
    };

    const render = (now: number) => {
      if (!ball.current || !band.current || !hint.current) return;
      const p = progress.get();
      const size = parseFloat(getComputedStyle(ball.current).fontSize);
      const pull = clamp(Math.hypot(s.x, s.y) / limit(), 0, 1);
      const shake = s.phase === "held" ? strainOf(pull) * FEEL.tremble : 0;
      const x = s.x + shake * Math.sin(now * 57);
      const y = s.y + shake * Math.cos(now * 44);
      // Once the glass gives way, the D drops into the hole.
      const gone = between(p, cracked, mix(cracked, fallen, 0.35));
      const scale = (1 + pull * FEEL.closer) * (1 - gone);
      ball.current.style.transform = `translate(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px)) rotate(${gone * 120}deg) scale(${scale.toFixed(4)})`;
      ball.current.style.visibility = gone === 1 ? "hidden" : "";
      ball.current.disabled = p >= hit;

      const [ax, ay] = [stage.clientWidth / 2, stage.clientHeight / 2];
      band.current.setAttribute("d", bandPath(ax, ay, size * 0.5, ax + x, ay + y, size * 0.37 * (1 + pull * FEEL.closer)));
      band.current.style.opacity = String(1 - between(p, hit, hit + 0.05));
      hint.current.style.opacity = s.phase === "rest" && !s.shot && p <= FEEL.pullFrom ? "1" : "0";
    };

    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      step(dt);
      render(now / 1000);
      raf = requestAnimationFrame(tick);
    };
    // Only while the glass is on the screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      last = performance.now();
      s.clock = 0;
      raf = requestAnimationFrame(tick);
    });
    observer.observe(stage);

    // Your own scrolling always wins from the scrolling that is done for you.
    const stop = () => {
      if (s.shot && s.phase !== "shot") s.shot = null;
    };
    const events = ["wheel", "touchstart", "keydown"] as const;
    for (const name of events) window.addEventListener(name, stop, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      for (const name of events) window.removeEventListener(name, stop);
      s.phase = "rest";
      s.shot = s.grip = null;
    };
  }, [track, progress, hit, cracked, fallen]);

  function shoot() {
    const s = sim.current;
    const top = track.current?.getBoundingClientRect().top ?? 0;
    const filled = top <= 1;
    s.touched = true;
    s.phase = "shot";
    s.grip = null;
    s.shot = { time: 0, x: s.x, y: s.y, from: window.scrollY, flight: filled ? FEEL.flight : FEEL.flightFrom };
    const power = clamp(Math.hypot(s.x, s.y) / limit(), 0, 1);
    void sound.unlock().then(() => sound.play("release", power));
  }

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    const s = sim.current;
    if (s.phase !== "rest" || s.shot || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    s.grip = { id: event.pointerId, dx: s.x - event.clientX, dy: s.y - event.clientY };
    s.phase = "held";
    s.touched = true;
    s.notch = 0;
    s.taut = false;
    void sound.unlock();
    sound.play("grab");
  };

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const s = sim.current;
    if (s.grip?.id !== event.pointerId) return;
    const dx = event.clientX + s.grip.dx;
    const dy = event.clientY + s.grip.dy;
    const distance = Math.hypot(dx, dy);
    const max = limit();
    const pull = softPull(distance / max);
    const factor = distance > 0 ? (pull * max) / distance : 0;
    s.x = dx * factor;
    s.y = dy * factor;
    const notch = Math.floor(pull * FEEL.notches);
    if (notch > s.notch) sound.play("stretch", pull);
    s.notch = notch;
    const taut = strainOf(pull) > 0.5;
    if (taut && !s.taut) sound.play("strain");
    s.taut = taut;
  };

  const onPointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    const s = sim.current;
    if (s.grip?.id !== event.pointerId) return;
    s.grip = null;
    if (Math.hypot(s.x, s.y) < FEEL.minPull) s.phase = "rest";
    else shoot();
  };

  const onPointerCancel = (event: PointerEvent<HTMLButtonElement>) => {
    const s = sim.current;
    if (s.grip?.id !== event.pointerId) return;
    s.grip = null;
    s.phase = "rest";
  };

  return (
    <div ref={root} className="break-pane pointer-events-none absolute inset-0 text-[#e8f1f5]">
      <svg aria-hidden data-glass-paths className="absolute inset-0 h-full w-full overflow-visible">
        <path ref={band} className="fill-current" fillOpacity={0.16} />
      </svg>
      <button
        ref={ball}
        type="button"
        data-glass-ignore
        aria-label="Shoot the D through the glass"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onLostPointerCapture={onPointerCancel}
        onKeyDown={(event) => {
          const s = sim.current;
          if ((event.key !== "Enter" && event.key !== " ") || event.repeat) return;
          event.preventDefault();
          if (s.phase !== "rest" || s.shot) return;
          s.y = limit() * 0.8;
          shoot();
        }}
        className="pointer-events-auto absolute top-1/2 left-1/2 flex size-[0.9em] [transform:translate(-50%,-50%)] cursor-grab touch-none items-center justify-center rounded-full font-blur text-[clamp(84px,min(15vw,21svh),200px)] leading-none select-none focus-visible:outline-2 focus-visible:outline-current active:cursor-grabbing"
      >
        {/* The letter's own box lies a little too high, as in the intro (Slingshot.tsx). */}
        <span className="block [transform:translate(-0.008em,0.048em)]">D</span>
      </button>
      <div ref={hint} aria-hidden className="absolute inset-x-6 bottom-[6svh] text-center text-[16px] leading-[1.5] transition-opacity duration-300">
        <p>Pull back the D and let go</p>
        <p className="text-[14px] text-[#b8cbd6]">or keep scrolling</p>
      </div>
    </div>
  );
}
