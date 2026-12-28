"use client";

import { MotionConfig, motion, useMotionValue, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";
import { useEnter } from "@/components/motion/useEnter";
import { sound } from "@/lib/sound/engine";

// The feel of the pull, in one place.
const PULL = {
  elastic: 0.42, // how far the photo follows the hand: 1 is all the way, 0 not at all
  spring: { bounceStiffness: 420, bounceDamping: 13 }, // how it shoots back: less damping swings longer
  turn: 0.05, // degrees it turns for every pixel it is pulled sideways
  notch: 16, // px between two ticks of the stretching sound
  far: 130, // px that count as a full pull (for the sound)
};

// On a touch screen the photo is only pulled sideways, so a finger can still scroll the page over it.
const TOUCH = "(pointer: coarse)";
const watchTouch = (changed: () => void) => {
  const query = matchMedia(TOUCH);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

type PullPhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Degrees it lies askew. */
  tilt: number;
  /** Its place in the row: a later photo lands a moment later. */
  index: number;
  className?: string;
};

/** A photo you can pull. It lies there in black and white, and has its colours for as long as you hold it. */
export function PullPhoto({ src, alt, sizes, tilt, index, className = "" }: PullPhotoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enter = useEnter(ref);
  const touch = useSyncExternalStore(watchTouch, () => matchMedia(TOUCH).matches, () => false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, (value) => tilt + value * PULL.turn);
  const notch = useRef(0);
  const pulled = () => Math.min(1, Math.hypot(x.get(), y.get()) / PULL.far);

  return (
    <MotionConfig reducedMotion="user">
      {/* The outer box places the photo and lets it land once; the inner one is what you pull. */}
      <motion.div
        ref={ref}
        data-reveal
        className={className}
        initial={{ opacity: 0, y: 90, scale: 0.9 }}
        animate={enter ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ type: "spring", stiffness: 130, damping: 16, delay: index * 0.08 }}
      >
        <motion.div
          drag={touch ? "x" : true}
          dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
          dragElastic={PULL.elastic}
          dragTransition={PULL.spring}
          whileDrag={{ scale: 1.03, zIndex: 5 }}
          style={{ x, y, rotate }}
          className="group relative aspect-3/4 cursor-grab overflow-hidden rounded-[22px] select-none active:cursor-grabbing"
          onDragStart={() => {
            notch.current = 0;
            void sound.unlock().then(() => sound.play("grab"));
          }}
          onDrag={() => {
            const next = Math.floor(Math.hypot(x.get(), y.get()) / PULL.notch);
            if (next > notch.current) sound.play("stretch", pulled());
            notch.current = next;
          }}
          onDragEnd={() => sound.play("release", pulled())}
        >
          <Image src={src} alt={alt} fill sizes={sizes} draggable={false} className="pointer-events-none object-cover grayscale transition-[filter] duration-500 ease-out group-active:grayscale-0" />
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}
