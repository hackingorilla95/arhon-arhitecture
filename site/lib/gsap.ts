"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/*
 * One registration point for the whole app. This module is loaded lazily through
 * loadMotion()/useMotion() in "@/lib/motion" — do not import it statically.
 */
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Flip, DrawSVGPlugin);

/*
 * House eases, from the drawing board:
 *  "draft"  — a pen drawing a line: slow start, steady stroke, soft stop.
 *  "settle" — a volume landing on its footprint: fast in, long settle.
 */
CustomEase.create("draft", "0.65,0,0.35,1");
CustomEase.create("settle", "0.22,1,0.36,1");

if (typeof window !== "undefined") {
  /* Mobile address-bar show/hide must not re-layout every pin. */
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { DrawSVGPlugin, Flip, gsap, ScrollTrigger, SplitText };
