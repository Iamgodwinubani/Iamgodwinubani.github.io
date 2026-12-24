"use client";

import { ArrowUpIcon } from "@phosphor-icons/react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        // Move focus back to the top of the document for keyboard users
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="group inline-flex items-center gap-3 title-4 self-start md:self-auto text-muted transition-colors hover:text-fg"
    >
      Back to top
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong transition-[border-color,transform] duration-300 ease-expo group-hover:border-fg">
        <ArrowUpIcon size={16} aria-hidden />
      </span>
    </button>
  );
}
