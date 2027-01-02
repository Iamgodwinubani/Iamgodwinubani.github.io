"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

const REST = { x: -15, y: 30 };
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Lets visitors turn the book with a finger or the mouse. It only turns as far as its drawn sides. */
export function SpinBook({ children }: { children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  const turn = useRef({ ...REST });
  const from = useRef<{ px: number; py: number; x: number; y: number } | null>(null);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    from.current = { px: e.clientX, py: e.clientY, ...turn.current };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (body.current) body.current.style.transitionDuration = "0ms";
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const f = from.current;
    if (!f || !body.current) return;
    turn.current = {
      y: clamp(f.y + (e.clientX - f.px) * 0.3, 4, 74),
      x: clamp(f.x - (e.clientY - f.py) * 0.2, -40, -4),
    };
    body.current.style.transform = `rotateX(${turn.current.x}deg) rotateY(${turn.current.y}deg)`;
  };
  const onUp = () => {
    from.current = null;
    if (body.current) body.current.style.transitionDuration = "";
  };

  return (
    <div
      className="book-3d cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div ref={body} className="book-3d-body">
        {children}
      </div>
    </div>
  );
}
