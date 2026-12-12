"use client";

import { cn } from "@heroui/react";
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
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PotatoBody } from "./potato-svg";
import { usePotatoBuddy } from "./use-potato-buddy";

const SIZE = 64;
const MARGIN = 6;
/** Pixels walked along the edge per pixel scrolled. */
const STRIDE = 0.6;
/**
 * Top speed: the most it walks for one scroll update (roughly one frame), so a fast
 * flick on a long page is a brisk walk instead of a lap of the screen.
 */
const MAX_STEP = 6;
const STOP_AFTER_MS = 160;
const FLEE_SECONDS = 0.7;
/** Hop out of the header, and back into it. */
const LEAVE_SECONDS = 0.6;
const RETURN_SECONDS = 0.5;
/** Leaves once the header has scrolled away; comes back only near the very top, so it doesn't flicker. */
const LEAVE_AT = 160;
const RETURN_AT = 24;
/** A scroll jump this big (a restored scroll position, an anchor link) puts it straight on the edge. */
const JUMP = 400;
/** Feet point at the edge it walks on: bottom, right, top, left. */
const SIDE_ANGLES = [0, -90, -180, -270];

const FOOT_CLASS = "absolute bottom-0 h-2.5 w-4 rounded-full bg-[#6E4A2A]";

type Track = { width: number; height: number; inset: number; w: number; h: number; perimeter: number };
type Entry = "fly" | "instant";
type Phase = { kind: "docked" } | { kind: "out" | "returning"; entry: Entry };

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

/** The spot on the top edge straight below a point, as a 0–1 position. */
function topEdgeBelow(cx: number, t: Track) {
  const along = Math.min(Math.max(t.width - t.inset - cx, 0), t.w);
  return (t.w + t.h + along) / t.perimeter;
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

/** The header slot's centre and size, read live so a flight lands where the slot is now. */
function slotBox(slot: HTMLElement) {
  const r = slot.getBoundingClientRect();
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, size: r.width };
}

type WanderingProps = {
  slot: HTMLElement;
  entry: Entry;
  returning: boolean;
  onReturned: () => void;
};

/**
 * A potato that wanders round the edges of the screen. It hops out of the header
 * slot, then scrolling walks it towards a random spot on the edge, then on to a new
 * one; hovering or tapping it makes it dash somewhere else. It faces the way it walks
 * and blinks while it waits. When `returning`, it hops back into the slot.
 */
function WanderingPotato({ slot, entry, returning, onReturned }: WanderingProps) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  // Mounts only in the browser (the setting is off on the server), so window is there.
  const [start] = useState(() => {
    const t = measureTrack();
    return { track: t, position: topEdgeBelow(slotBox(slot).cx, t) };
  });
  const track = useRef<Track>(start.track);
  const position = useMotionValue(start.position);
  /** 0 = sitting in the header slot, 1 = on the screen edge. */
  const away = useMotionValue(entry === "instant" ? 1 : 0);
  const rotation = useMotionValue(SIDE_ANGLES[2]);
  const side = useRef(2);
  const target = useRef(randomSpot(start.position));
  const flight = useRef<AnimationPlaybackControls | null>(null);
  const stopTimer = useRef<number | undefined>(undefined);

  const [facing, setFacing] = useState<1 | -1>(1);
  const [walking, setWalking] = useState(false);
  const [dashing, setDashing] = useState(false);
  const [blinking, setBlinking] = useState(false);

  // Blend between the slot and the edge. Upright in the slot, standing on the edge out there.
  const x = useTransform(() => {
    const k = away.get();
    const edge = locate(position.get(), track.current).cx;
    return (k < 1 ? slotBox(slot).cx * (1 - k) + edge * k : edge) - SIZE / 2;
  });
  const y = useTransform(() => {
    const k = away.get();
    const edge = locate(position.get(), track.current).cy;
    return (k < 1 ? slotBox(slot).cy * (1 - k) + edge * k : edge) - SIZE / 2;
  });
  const scale = useTransform(() => {
    const k = away.get();
    const docked = slotBox(slot).size / SIZE;
    return docked + (1 - docked) * k;
  });
  const rotate = useTransform(() => rotation.get() * away.get());

  // Hop out of the header on arrival.
  useEffect(() => {
    if (entry === "instant") return;
    if (reduceMotion) {
      away.set(1);
      return;
    }
    flight.current = animate(away, 1, {
      duration: LEAVE_SECONDS,
      ease: [0.34, 1.4, 0.64, 1],
      onComplete: () => {
        flight.current = null;
      },
    });
    return () => flight.current?.stop();
  }, [away, entry, reduceMotion]);

  // Hop back into the header.
  useEffect(() => {
    if (!returning) return;
    flight.current?.stop();
    window.clearTimeout(stopTimer.current);
    if (reduceMotion) {
      away.set(0);
      onReturned();
      return;
    }
    flight.current = animate(away, 0, {
      duration: RETURN_SECONDS,
      ease: "easeInOut",
      onComplete: () => {
        flight.current = null;
        onReturned();
      },
    });
    return () => flight.current?.stop();
  }, [away, onReturned, reduceMotion, returning]);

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
    const to = rotation.get() + delta;
    if (reduceMotion) rotation.set(to);
    else animate(rotation, to, { duration: 0.3, ease: "easeOut" });
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (flight.current || returning) return;
    const t = track.current;
    const scrolled = Math.abs(latest - (scrollY.getPrevious() ?? latest));
    if (!scrolled) return;

    const from = position.get();
    const remaining = shortestStep(from, target.current);
    const step = Math.min(Math.abs(remaining), Math.min(scrolled * STRIDE, MAX_STEP) / t.perimeter);
    const direction = remaining < 0 ? -1 : 1;
    position.set(from + direction * step);
    setFacing(direction);
    startWalking();

    if (step >= Math.abs(remaining)) target.current = randomSpot(target.current);
  });

  const flee = () => {
    if (flight.current || returning) return;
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
      // Portalled out of the wordmark link in the DOM, but React still bubbles events up
      // its own tree to that link: without this, a tap on the roaming potato goes home.
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      style={{ x, y, scale, width: SIZE, height: SIZE }}
      className="fixed left-0 top-0 z-40 select-none print:hidden"
    >
      <motion.div className="relative size-full" style={{ rotate }}>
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
      </motion.div>
    </motion.div>
  );
}

/**
 * The header's potato. It sits in the wordmark at the top of the page; once the
 * header scrolls away it hops out and wanders the screen edges, and it hops back in
 * near the top. Turned off (or before hydration), it just stays in the header.
 */
export default function PotatoDock({ className }: { className?: string }) {
  const { enabled } = usePotatoBuddy();
  const { scrollY } = useScroll();
  const [slot, setSlot] = useState<HTMLSpanElement | null>(null);
  const [phase, setPhase] = useState<Phase>({ kind: "docked" });

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (!enabled) {
      if (phase.kind !== "docked") setPhase({ kind: "docked" });
      return;
    }
    if (phase.kind === "docked" && latest > LEAVE_AT) {
      const jumped = latest - (scrollY.getPrevious() ?? 0) > JUMP;
      setPhase({ kind: "out", entry: jumped ? "instant" : "fly" });
    } else if (phase.kind === "out" && latest < RETURN_AT) {
      setPhase({ kind: "returning", entry: phase.entry });
    }
  });

  const onReturned = useCallback(() => setPhase({ kind: "docked" }), []);
  const out = enabled && phase.kind !== "docked";

  return (
    <>
      <span
        ref={setSlot}
        aria-hidden="true"
        className={cn("inline-block shrink-0", className)}
        style={{ visibility: out ? "hidden" : undefined }}
      >
        <PotatoBody className="block w-full" />
      </span>
      {out && slot
        ? createPortal(
            <WanderingPotato
              slot={slot}
              entry={phase.entry}
              returning={phase.kind === "returning"}
              onReturned={onReturned}
            />,
            document.body,
          )
        : null}
    </>
  );
}
