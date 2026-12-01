"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";

/**
 * Scroll-driven motion for the page:
 *  - [data-reveal="lines"]  masked words slide up (use <Title> / <SplitWords>)
 *  - [data-reveal="fade"]   fade + rise
 *  - [data-reveal="stagger"] children appear one by one
 *  - [data-pop]             stickers pop in with a bounce, like they're being slapped on the page
 *  - [data-drift]           slow parallax drift on scroll (value = strength)
 */
export default function Reveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      // Things in the first screen (#top) animate right away on load, so they can never stay hidden
      // at the bottom edge of a phone screen waiting for a scroll.
      const onLoad = (el: Element) => !!el.closest("#top");

      gsap.utils.toArray<HTMLElement>("[data-reveal='lines']").forEach((el) => {
        gsap.from(el.querySelectorAll(".mask > span"), {
          yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.08,
          ...(onLoad(el) ? { delay: 0.2 } : { scrollTrigger: { trigger: el, start: "top 90%" } }),
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal='fade']").forEach((el) => {
        gsap.from(el, {
          opacity: 0, y: 30, duration: 1, ease: "expo.out",
          ...(onLoad(el) ? { delay: 0.5 } : { scrollTrigger: { trigger: el, start: "top 92%" } }),
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal='stagger']").forEach((el) => {
        gsap.from(el.children, { opacity: 0, y: 24, duration: 0.9, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: el, start: "top 90%" } });
      });

      gsap.utils.toArray<HTMLElement>("[data-pop]").forEach((el, i) => {
        gsap.from(el, {
          scale: 0, rotate: -25, opacity: 0, duration: 0.9, ease: "back.out(2.2)", delay: (i % 5) * 0.06,
          scrollTrigger: { trigger: el, start: "top 98%", toggleActions: "play none none none" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const k = Number(el.dataset.drift) || 1;
        gsap.to(el, { yPercent: -18 * k, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, root);

    // Re-measure once web fonts have loaded (they change text heights)
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      ctx.revert();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}

/** Splits text into masked words. Text wrapped in *asterisks* (one word or several) becomes bold italic. */
export function SplitWords({ text }: { text: string }) {
  const words: { w: string; accent: boolean }[] = [];
  text.split(/(\*[^*]+\*)/).forEach((part) => {
    const accent = part.startsWith("*") && part.endsWith("*") && part.length > 2;
    (accent ? part.slice(1, -1) : part)
      .split(" ")
      .filter(Boolean)
      .forEach((w) => words.push({ w, accent }));
  });
  return (
    <>
      {words.map(({ w, accent }, i) => (
        <span key={i} className={`mask ${i < words.length - 1 ? "mr-[0.2em]" : ""}`}>
          <span className={accent ? "accent" : undefined}>{w}</span>
        </span>
      ))}
    </>
  );
}

/** Big two-tone title: light words + *bold italic* words, optional emoji. */
export function Title({
  lines,
  emoji,
  as: Tag = "h2",
  className = "",
  id,
}: {
  lines: string[];
  emoji?: string;
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} data-reveal="lines" className={`title ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="block whitespace-nowrap" style={{ paddingLeft: i > 0 && lines.length > 1 ? `${i * 0.9}em` : undefined }}>
          <SplitWords text={l} />
          {emoji && i === lines.length - 1 && (
            <span className="mask ml-[0.2em]">
              <span className="not-italic" aria-hidden="true">{emoji}</span>
            </span>
          )}
        </span>
      ))}
    </Tag>
  );
}
