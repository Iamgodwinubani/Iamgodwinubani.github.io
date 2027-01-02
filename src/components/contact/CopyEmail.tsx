"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** The address itself is the button: one tap copies it. */
export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy my email, ${site.email}`}
        className="block max-w-full text-left text-[min(8.3vw,8.5rem)] font-semibold leading-[1.1] tracking-[-0.055em] transition-opacity hover:opacity-70"
      >
        {site.email}
      </button>
      <p className="title-2 mt-3 text-muted" role="status" aria-live="polite">
        {state === "copied" ? "Copied. Talk soon." : state === "failed" ? "Press and hold the address to copy it." : "Tap to copy"}
      </p>
    </div>
  );
}
