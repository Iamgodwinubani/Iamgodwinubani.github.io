import type { HTMLAttributes } from "react";

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** Kept for API compatibility; content is no longer animated in. */
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "span";
};

/**
 * Layout wrapper. Sections used to fade and lift in on scroll; that was
 * dropped so the hero's load sequence is the page's one motion moment,
 * and content is visible immediately (better for reading and LCP).
 */
export function Reveal({ delay: _delay, as: Tag = "div", children, ...rest }: RevealProps) {
  void _delay;
  return <Tag {...rest}>{children}</Tag>;
}
