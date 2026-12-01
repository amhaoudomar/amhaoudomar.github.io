"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

/**
 * Custom cursor (white + difference blend, so it works on paper, blue and black).
 * - grows on links/buttons
 * - shows "DRAG" over stickers
 * Hidden on touch devices and with reduced motion.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || prefersReducedMotion() || !dot.current || !ring.current) return;

    document.documentElement.classList.add("has-cursor");
    const d = dot.current, r = ring.current;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.1, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.1, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });

    let state = "";
    const setState = (next: string) => {
      if (next === state) return;
      state = next;
      const size = next === "grab" ? 78 : next === "hover" ? 56 : 30;
      gsap.to(r, { width: size, height: size, duration: 0.4, ease: "expo.out" });
      gsap.to(d, { scale: next ? 0 : 1, duration: 0.25 });
      gsap.to(label.current, { opacity: next === "grab" ? 1 : 0, duration: 0.2 });
    };

    const move = (e: PointerEvent) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      gsap.to([d, r], { opacity: 1, duration: 0.3, overwrite: "auto" });
      const t = (e.target as Element)?.closest?.("[data-cursor], a, button");
      setState(!t ? "" : t.getAttribute("data-cursor") ?? "hover");
    };
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.3 });

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] mix-blend-difference">
      <div ref={dot} className="fixed left-0 top-0 h-2 w-2 rounded-full bg-white opacity-0" />
      <div ref={ring} className="fixed left-0 top-0 flex h-[30px] w-[30px] items-center justify-center rounded-full border-[1.5px] border-white opacity-0">
        <span ref={label} className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-white opacity-0">
          Drag
        </span>
      </div>
    </div>
  );
}
