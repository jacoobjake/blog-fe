"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type AnimationPlaybackControls,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PotatoBody } from "./potato-svg";
import { usePotatoBuddy } from "./use-potato-buddy";

const SIZE = 64;
const MARGIN = 6;
/** Pixels walked along the edge per pixel scrolled. */
const STRIDE = 0.6;
const STOP_AFTER_MS = 160;
const FLEE_SECONDS = 0.7;
/** Feet point at the edge it walks on: bottom, right, top, left. */
const SIDE_ANGLES = [0, -90, -180, -270];

const FOOT_CLASS = "absolute bottom-0 h-2.5 w-4 rounded-full bg-[#6E4A2A]";

type Track = { width: number; height: number; inset: number; w: number; h: number; perimeter: number };

function measureTrack(): Track {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const inset = SIZE / 2 + MARGIN;
  const w = Math.max(0, width - 2 * inset);
  const h = Math.max(0, height - 2 * inset);
  return { width, height, inset, w, h, perimeter: Math.max(1, 2 * (w + h)) };
}

/** 0–1 around the screen edge (wrapped), clockwise from the bottom-left corner. */
const wrap = (f: number) => ((f % 1) + 1) % 1;

/** Which edge a position is on, and the potato's centre there. */
function locate(f: number, t: Track) {
  const d = wrap(f) * t.perimeter;
  const { width, height, inset, w, h } = t;
  if (d < w) return { side: 0, cx: inset + d, cy: height - inset };
  if (d < w + h) return { side: 1, cx: width - inset, cy: height - inset - (d - w) };
  if (d < 2 * w + h) return { side: 2, cx: width - inset - (d - w - h), cy: inset };
  return { side: 3, cx: inset, cy: inset + (d - 2 * w - h) };
}

/** Signed shortest way round the loop from `from` to `to`, in 0–1 units. */
function shortestStep(from: number, to: number) {
  const diff = wrap(to - from);
  return diff > 0.5 ? diff - 1 : diff;
}

/** A random spot at least a quarter of the way round from `from`. */
function randomSpot(from: number) {
  return wrap(from + 0.25 + Math.random() * 0.5);
}

/**
 * A potato that wanders round the edges of the screen. Scrolling walks it towards a
 * random spot on the edge, then on to a new one; hovering or tapping it makes it
 * dash somewhere else. It faces the way it walks and blinks while it waits.
 */
function WanderingPotato() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const position = useMotionValue(0.08);
  // Mounts only in the browser (the setting is off on the server), so window is there.
  const [initialTrack] = useState(measureTrack);
  const track = useRef<Track>(initialTrack);
  const target = useRef(0.3);
  const flight = useRef<AnimationPlaybackControls | null>(null);
  const stopTimer = useRef<number | undefined>(undefined);

  const [rotation, setRotation] = useState(0);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [walking, setWalking] = useState(false);
  const [dashing, setDashing] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const side = useRef(0);

  const x = useTransform(() => locate(position.get(), track.current).cx - SIZE / 2);
  const y = useTransform(() => locate(position.get(), track.current).cy - SIZE / 2);

  useEffect(() => {
    const measure = () => {
      track.current = measureTrack();
      // Nudge the value so x and y recompute for the new size.
      position.set(position.get() + 1e-9);
    };
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(stopTimer.current);
      flight.current?.stop();
    };
  }, [position]);

  useEffect(() => {
    if (walking) return;
    const blink = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 140);
    }, 3200);
    return () => window.clearInterval(blink);
  }, [walking]);

  const startWalking = () => {
    setWalking(true);
    window.clearTimeout(stopTimer.current);
    stopTimer.current = window.setTimeout(() => setWalking(false), STOP_AFTER_MS);
  };

  // Turn to stand on whichever edge it's on, the short way round.
  useMotionValueEvent(position, "change", (latest) => {
    const next = locate(latest, track.current).side;
    if (next === side.current) return;
    let delta = SIDE_ANGLES[next] - SIDE_ANGLES[side.current];
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    side.current = next;
    setRotation((current) => current + delta);
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const t = track.current;
    if (flight.current) return;
    const scrolled = Math.abs(latest - (scrollY.getPrevious() ?? latest));
    if (!scrolled) return;

    const from = position.get();
    const remaining = shortestStep(from, target.current);
    const step = Math.min(Math.abs(remaining), (scrolled * STRIDE) / t.perimeter);
    const direction = remaining < 0 ? -1 : 1;
    position.set(from + direction * step);
    setFacing(direction);
    startWalking();

    if (step >= Math.abs(remaining)) target.current = randomSpot(target.current);
  });

  const flee = () => {
    if (flight.current) return;
    const from = position.get();
    const to = randomSpot(from);
    const delta = shortestStep(from, to);
    target.current = randomSpot(to);
    setFacing(delta < 0 ? -1 : 1);

    if (reduceMotion) {
      position.set(from + delta);
      return;
    }
    setWalking(true);
    setDashing(true);
    window.clearTimeout(stopTimer.current);
    flight.current = animate(position, from + delta, {
      duration: FLEE_SECONDS,
      ease: "easeInOut",
      onComplete: () => {
        flight.current = null;
        setWalking(false);
        setDashing(false);
      },
    });
  };

  const waddle = walking && !reduceMotion;
  const stepSeconds = dashing ? 0.18 : 0.36;

  return (
    <motion.div
      aria-hidden="true"
      onPointerEnter={flee}
      style={{ x, y, width: SIZE, height: SIZE }}
      className="fixed left-0 top-0 z-40 select-none print:hidden"
    >
      <div
        className="relative size-full motion-safe:transition-transform motion-safe:duration-300"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <div className="relative size-full" style={{ transform: `scaleX(${facing})` }}>
          <motion.div
            className="absolute inset-x-0 top-0"
            animate={waddle ? { y: [0, -5, 0], rotate: [-7, 7, -7] } : { y: 0, rotate: 0 }}
            transition={waddle ? { duration: stepSeconds, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
          >
            <PotatoBody blinking={blinking} className="w-full drop-shadow-[0_4px_6px_rgba(43,31,20,.25)]" />
          </motion.div>
          <motion.span
            className={`${FOOT_CLASS} left-4`}
            animate={waddle ? { y: [0, -4, 0] } : { y: 0 }}
            transition={waddle ? { duration: stepSeconds, repeat: Infinity } : { duration: 0.2 }}
          />
          <motion.span
            className={`${FOOT_CLASS} right-4`}
            animate={waddle ? { y: [-4, 0, -4] } : { y: 0 }}
            transition={waddle ? { duration: stepSeconds, repeat: Infinity } : { duration: 0.2 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function PotatoBuddy() {
  const { enabled } = usePotatoBuddy();
  return enabled ? <WanderingPotato /> : null;
}
