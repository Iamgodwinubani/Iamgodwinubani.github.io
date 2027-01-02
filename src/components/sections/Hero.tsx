"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FacebookLogoIcon,
  GithubLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  TiktokLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react";
import { projects } from "@/content/projects";
import { site, socials } from "@/content/site";

const icons = {
  LinkedIn: LinkedinLogoIcon,
  X: XLogoIcon,
  Instagram: InstagramLogoIcon,
  TikTok: TiktokLogoIcon,
  Facebook: FacebookLogoIcon,
  GitHub: GithubLogoIcon,
};

const COUNT = projects.length;
const STEP = (Math.PI * 2) / COUNT;
const wrap = (i: number) => ((i % COUNT) + COUNT) % COUNT;

/**
 * Where card `i` sits when the ring is turned by `angle` (in radians).
 * --s runs from -1 (left) to 1 (right); --d from 0 (behind him) to 1 (in front).
 * The sizes live in globals.css under `.orbit`.
 */
function place(i: number, angle: number) {
  const t = i * STEP + angle;
  const depth = (Math.cos(t) + 1) / 2;
  return {
    "--s": Math.sin(t).toFixed(4),
    "--d": depth.toFixed(4),
    // The portrait is at 50, so cards pass behind his head and in front of his shoulders.
    zIndex: String(depth > 0.5 ? 51 + Math.round(depth * 20) : Math.round(depth * 40)),
  };
}

/** Godwin in the middle, his work orbiting him. Drag, swipe or use the arrows; the page takes each project's colour. */
export function Hero() {
  const [active, setActive] = useState(0);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const angle = useRef(0);
  const target = useRef(0);
  const frame = useRef(0);
  const drag = useRef<{ x: number; from: number; moved: boolean; lastX: number; lastT: number; speed: number } | null>(null);
  const justDragged = useRef(false);

  const draw = useCallback(() => {
    cards.current.forEach((el, i) => {
      if (!el) return;
      const p = place(i, angle.current);
      el.style.setProperty("--s", p["--s"]);
      el.style.setProperty("--d", p["--d"]);
      el.style.zIndex = p.zIndex;
    });
  }, []);

  const glide = useCallback(
    (ease = 0.1) => {
      cancelAnimationFrame(frame.current);
      let last = performance.now();
      const tick = (now: number) => {
        const gap = target.current - angle.current;
        // Same speed on every screen, whatever its refresh rate
        const share = 1 - Math.pow(1 - ease, Math.min(now - last, 50) / 16.7);
        last = now;
        angle.current = Math.abs(gap) < 0.0005 ? target.current : angle.current + gap * share;
        draw();
        if (angle.current !== target.current) frame.current = requestAnimationFrame(tick);
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        angle.current = target.current;
        draw();
      } else {
        frame.current = requestAnimationFrame(tick);
      }
    },
    [draw],
  );

  /** Turn the ring to the nearest whole card. */
  const settle = useCallback(
    (to: number) => {
      const slot = Math.round(to / STEP);
      target.current = slot * STEP;
      setActive(wrap(-slot));
      glide();
    },
    [glide],
  );

  // One full turn when the page opens, so it is clear the ring moves.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.scrollY < 50) {
      angle.current = Math.PI * 2;
      glide(0.045);
    }
    return () => cancelAnimationFrame(frame.current);
  }, [glide]);

  const go = (by: number) => settle(target.current - by * STEP);

  const onDown = (e: PointerEvent) => {
    justDragged.current = false;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, from: angle.current, moved: false, lastX: e.clientX, lastT: e.timeStamp, speed: 0 };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      cancelAnimationFrame(frame.current);
      d.from = angle.current;
      d.x = e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    const perPixel = 2.4 / Math.min(window.innerWidth, 1100);
    const dt = e.timeStamp - d.lastT;
    if (dt > 0) d.speed = ((e.clientX - d.lastX) / dt) * perPixel;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    angle.current = d.from + dx * perPixel;
    draw();
    setActive(wrap(-Math.round(angle.current / STEP)));
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    justDragged.current = true;
    // A quick flick carries on for a card or two
    const flick = e.timeStamp - d.lastT < 80 ? d.speed * 160 : 0;
    settle(angle.current + Math.max(-2 * STEP, Math.min(2 * STEP, flick)));
  };

  const project = projects[active];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate h-svh min-h-[560px] overflow-hidden text-white transition-colors duration-700"
      style={{ backgroundColor: project.color }}
    >
      <h1
        id="hero-title"
        className="absolute inset-x-0 top-[9svh] text-center text-[15.5vw] font-semibold leading-none tracking-[-0.06em] whitespace-nowrap md:landscape:top-[7.5svh] md:landscape:text-[min(13.5vw,20svh)]"
      >
        {site.name}
      </h1>

      <div
        role="group"
        aria-label="Projects"
        className="orbit absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <Image
          src={site.portraitCutout.src}
          width={site.portraitCutout.width}
          height={site.portraitCutout.height}
          alt={site.portraitAlt}
          priority
          draggable={false}
          className="orbit-portrait"
        />
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            ref={(el) => {
              cards.current[i] = el;
            }}
            href={`/work/${p.slug}`}
            draggable={false}
            tabIndex={i === active ? 0 : -1}
            aria-hidden={i === active ? undefined : true}
            aria-label={`Open ${p.name}`}
            className="orbit-card focus-visible:outline-white"
            style={{ ...place(i, 0), backgroundColor: p.color } as CSSProperties}
            onClick={(e) => {
              if (justDragged.current) {
                e.preventDefault();
              } else if (i !== active) {
                // A card at the side comes to the front first
                e.preventDefault();
                let by = wrap(i - active);
                if (by > COUNT / 2) by -= COUNT;
                go(by);
              }
            }}
          >
            {/* Seen only until the picture has loaded */}
            <span aria-hidden className="heading-5 absolute inset-0 flex items-center justify-center text-white">
              {p.name}
            </span>
            <Image src={`/images/projects/small/${p.slug}.webp`} width={720} height={450} alt="" draggable={false} loading="eager" />
          </Link>
        ))}
      </div>

      {/* What is in front right now */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[90] flex items-end justify-between gap-4 px-6 pb-6 md:px-8 md:pb-8">
        <div aria-live="polite">
          <p className="heading-4 md:heading-2">{project.name}</p>
          <p className="title-3 mt-1 md:title-2">{project.kind}</p>
        </div>
        {/* On computers the chat button sits in this corner, so the arrows stop short of it */}
        <div className="pointer-events-auto flex gap-2 md:mr-20">
          {[
            { label: "Previous project", by: -1, Icon: ArrowLeftIcon },
            { label: "Next project", by: 1, Icon: ArrowRightIcon },
          ].map(({ label, by, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => go(by)}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-fg transition-transform hover:scale-105 focus-visible:outline-white active:scale-95"
            >
              <Icon size={20} aria-hidden />
            </button>
          ))}
        </div>
      </div>

      {/* Lines up with the menu on the right */}
      <ul aria-label="Social profiles" className="absolute left-3 top-5 z-[90] flex sm:left-4 sm:gap-1">
        {socials.map((s) => {
          const Icon = icons[s.label];
          return (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-[opacity,transform] hover:opacity-70 focus-visible:outline-white active:scale-95"
              >
                <Icon size={24} aria-hidden />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
