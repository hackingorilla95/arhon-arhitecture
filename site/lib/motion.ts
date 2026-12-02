"use client";

import { useEffect, useLayoutEffect, useRef, type DependencyList, type RefObject } from "react";

/*
 * Layout effect on purpose: its cleanup runs before React detaches the DOM, so pins
 * (pin-spacer wrappers) and SplitText are reverted while React's nodes are still where
 * React left them. A passive-effect cleanup runs too late and React's removeChild throws.
 */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/*
 * GSAP (+ plugins) is not in the first-load bundle. It is fetched once, after
 * hydration, by the first controller that needs it; every controller shares the
 * same promise. Import motion helpers from here, never from "@/lib/gsap" directly
 * (a static import would pull GSAP back into the initial chunk).
 */

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 1024px)";
/** Seconds until the page sheet has lifted enough to show content; intros start after it. */
export const INTRO_DELAY = 0.7;

export type Motion = typeof import("./gsap");
type Ctx = ReturnType<Motion["gsap"]["context"]>;
/** Wraps a function so tweens it creates later still belong to the controller (reverted on cleanup). */
export type ContextSafe = <F extends (...args: never[]) => unknown>(fn: F) => F;

let pending: Promise<Motion> | null = null;
let loaded: Motion | null = null;

export function loadMotion(): Promise<Motion> {
  return (pending ??= import("./gsap").then((m) => (loaded = m)));
}

/** The GSAP module if it has already arrived, else null (for synchronous event handlers). */
export const motionNow = () => loaded;

/**
 * useGSAP, lazily: runs `setup` inside a gsap.context once GSAP has loaded,
 * re-runs when `dependencies` change, reverts everything on cleanup/unmount.
 * `setup` may return a cleanup function, as with useGSAP.
 */
export function useMotion(
  setup: (m: Motion, contextSafe: ContextSafe) => void | (() => void),
  { scope, dependencies = [] }: { scope?: RefObject<Element | null>; dependencies?: DependencyList } = {},
) {
  const fn = useRef(setup);
  fn.current = setup;
  useIsoLayoutEffect(() => {
    let ctx: Ctx | null = null;
    let dead = false;
    loadMotion().then((m) => {
      if (dead) return;
      ctx = m.gsap.context((self) => {
        /* add(null, fn) wraps fn without running it — what @gsap/react's contextSafe does. */
        const safe = ((f: unknown) => (self.add as unknown as (n: null, f: unknown) => unknown)(null, f)) as ContextSafe;
        return fn.current(m, safe);
      }, scope?.current ?? undefined);
    });
    return () => {
      dead = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
