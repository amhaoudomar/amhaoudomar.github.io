"use client";

import { useRef } from "react";
import { ARTS } from "./StickerArt";

type Props = {
  art: keyof typeof ARTS | string;
  /** position in % of the parent section */
  x: number;
  y: number;
  /** width in px at a 1400px-wide screen (scales with the viewport) */
  w: number;
  rot?: number;
  /** hide on small screens to keep text readable */
  desktopOnly?: boolean;
  label: string;
  /** seconds offset for the idle float animation */
  delay?: number;
};

let zTop = 20;

/** A desk object you can grab and throw around the page. */
export default function Sticker({ art, x, y, w, rot = 0, desktopOnly, label, delay = 0 }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const drag = useRef({ on: false, sx: 0, sy: 0, ox: 0, oy: 0, x: 0, y: 0 });
  const Art = ARTS[art] ?? ARTS.star;

  const down = (e: React.PointerEvent) => {
    const d = drag.current;
    d.on = true;
    d.sx = e.clientX;
    d.sy = e.clientY;
    d.ox = d.x;
    d.oy = d.y;
    el.current?.setPointerCapture(e.pointerId);
    el.current?.classList.add("is-dragging");
    // bring to front, but always stay below the header/menu (z 60+)
    zTop = Math.min(zTop + 1, 49);
    if (el.current) el.current.style.zIndex = String(zTop);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on || !el.current) return;
    d.x = d.ox + e.clientX - d.sx;
    d.y = d.oy + e.clientY - d.sy;
    el.current.style.translate = `${d.x}px ${d.y}px`;
  };
  const up = () => {
    drag.current.on = false;
    el.current?.classList.remove("is-dragging");
  };

  return (
    <div
      ref={el}
      role="img"
      aria-label={label}
      title="Drag me"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      data-cursor="grab"
      className={`sticker absolute ${desktopOnly ? "hidden md:block" : ""}`}
      style={{ left: `${x}%`, top: `${y}%`, width: `clamp(${Math.round(w * 0.55)}px, ${(w / 14).toFixed(2)}vw, ${w}px)` }}
    >
      <div data-pop>
        <div className="sticker-float" style={{ animationDelay: `${-delay}s` }}>
          <div className="sticker-tilt" style={{ ["--r" as string]: `${rot}deg` }}>
            <Art />
          </div>
        </div>
      </div>
    </div>
  );
}
