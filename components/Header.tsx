"use client";

import { Fragment, useEffect, useState } from "react";
import { nav, site } from "@/content";

/**
 * Header: name on one line + nav.
 * - Desktop: "About, Hustles, Receipts, Contact"
 * - Mobile: a MENU button that opens a full-screen menu
 * After scrolling it gets a white bar with black text, so it stays readable on every section.
 */
export default function Header() {
  const [open, setOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  // once the page is scrolled, the header gets a white bar (text stays black)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll while the mobile menu is open; close it with Escape
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-5 py-4 font-mono text-[15px] uppercase tracking-[0.06em] sm:px-10 lg:text-[16px] ${
          scrolled ? "is-scrolled sm:py-4" : "sm:py-6"
        }`}
      >
        <a href="#top" onClick={() => setOpen(false)} className="whitespace-nowrap text-[17px] sm:text-[19px] lg:text-[21px]" aria-label={`${site.firstName} ${site.lastName}, back to top`}>
          <span className="font-bold">{site.firstName}</span> {site.lastName}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-x-2">
            {nav.map((n, i) => (
              <Fragment key={n.href}>
                <li>
                  <a href={n.href} className="wipe">
                    {n.label}
                  </a>
                </li>
                {i < nav.length - 1 && <li aria-hidden="true">,</li>}
              </Fragment>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="relative z-[61] font-bold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close ✕" : "Menu ☰"}
        </button>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        className={`grid-black fixed inset-0 z-[60] flex flex-col justify-center px-6 text-white transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile">
          <ul className="space-y-4">
            {nav.map((n, i) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-white/10 pb-4 font-display text-[clamp(2.8rem,13vw,3.6rem)] font-medium leading-none tracking-[-0.03em]">
                  <span className="font-mono text-[14px] font-normal tracking-normal text-lime">0{i + 1}</span>
                  <span>{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="typewriter mt-14 text-[13px] text-white/60">{site.location}</p>
      </div>
    </>
  );
}
