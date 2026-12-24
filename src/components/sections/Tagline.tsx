"use client";

import { useEffect, useRef } from "react";

// Each sentence starts on its own line.
const SENTENCES = ["The next generation of great technology companies can come from Africa.", "I am here to build them."];

/** One large statement. Each word goes from muted to full colour as you scroll. */
export function Tagline() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    let lit = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts as the text enters the lower screen, ends when it reaches the middle.
      const progress = (vh * 0.85 - top) / (vh * 0.4 + height / 2);
      lit = Math.max(lit, Math.min(words.length, Math.floor(progress * words.length)));
      words.forEach((word, i) => (word.style.opacity = i < lit ? "1" : "0.3"));
      if (lit === words.length) stop();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    update();
    if (lit < words.length) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    return () => {
      stop();
      cancelAnimationFrame(frame);
      words.forEach((word) => (word.style.opacity = ""));
    };
  }, []);

  return (
    <section aria-label="What I believe" className="container-page py-24">
      <p ref={ref} className="heading-4 max-w-[680px] text-fg sm:heading-3 md:heading-2">
        {SENTENCES.map((sentence) => (
          <span key={sentence} className="block text-balance">
            {sentence.split(" ").map((word, i) => (
              <span key={i} data-word className="transition-opacity duration-500">
                {word}{" "}
              </span>
            ))}
          </span>
        ))}
      </p>
    </section>
  );
}
