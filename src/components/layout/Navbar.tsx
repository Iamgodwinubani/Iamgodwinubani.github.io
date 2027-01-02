"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [observed, setActive] = useState<string>("top");
  const isHome = pathname === "/";
  const active = isHome ? observed : pathname.startsWith("/work") ? "work" : "";
  // The opening screen already shows the name in full, so the bar leaves it out there.
  const showName = active !== "top" || open;
  const pendingScroll = useRef<string | null>(null);
  const scrollToIdRef = useRef<(id: string) => void>(() => {});

  // On the home page, close the menu first (releasing the scroll lock), then scroll.
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isHome) {
      setOpen(false);
      return;
    }
    e.preventDefault();
    history.replaceState(null, "", id === "top" ? "/" : `#${id}`);
    if (open) {
      // Scroll happens once the scroll lock is released (see effect below).
      pendingScroll.current = id;
      setOpen(false);
    } else {
      scrollToId(id);
    }
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  useEffect(() => {
    scrollToIdRef.current = scrollToId;
  });

  // Track which section is in view (home page only)
  useEffect(() => {
    if (!isHome) return;
    const ids = ["top", ...navLinks.map((l) => l.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      if (pendingScroll.current) {
        scrollToIdRef.current(pendingScroll.current);
        pendingScroll.current = null;
      }
    };
  }, [open]);

  // Close the menu when the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[70] -translate-y-20 title-4 rounded-lg bg-fg px-4 py-2 text-bg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      {/* Compact bar that floats off the top edge. Outer radius 16, gap 8, so links inside use radius 8. */}
      <header data-at-top={showName ? undefined : ""} className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3">
        <nav
          aria-label="Primary"
          className={`flex w-full items-center justify-between rounded-2xl p-2 transition-colors ${
            showName ? "pointer-events-auto bg-bg/85 backdrop-blur-xl" : ""
          }`}
        >
          <Link
            href="/#top"
            onClick={(e) => goTo(e, "top")}
            className={`title-3 rounded-lg px-2 py-2 text-fg transition-opacity ${
              showName ? "" : "pointer-events-none opacity-0"
            }`}
            tabIndex={showName ? undefined : -1}
            aria-hidden={!showName}
            aria-label={`${site.name}, home`}
          >
            {site.name}
          </Link>

          <ul className="pointer-events-auto hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={(e) => goTo(e, link.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`title-4 block rounded-lg px-3 py-2 transition-colors ${
                      !showName
                        ? "text-white hover:opacity-70"
                        : isActive
                          ? "text-fg"
                          : "text-muted hover:text-fg"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="pointer-events-auto relative flex h-10 w-10 items-center justify-center rounded-lg transition-transform active:scale-[0.98] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute h-0.5 w-6 transition-transform duration-500 ${showName ? "bg-fg" : "bg-white"} ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-0.5 w-6 transition-transform duration-500 ${showName ? "bg-fg" : "bg-white"} ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </nav>
      </header>

      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-40 overflow-y-auto bg-bg/95 pt-24 backdrop-blur-2xl md:hidden">
          <ul className="container-page space-y-2">
            {navLinks.map((link, i) => (
              <li key={link.id} className="menu-item" style={{ animationDelay: `${i * 60}ms` }}>
                <Link
                  href={link.href}
                  onClick={(e) => goTo(e, link.id)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={`heading-4 block py-2 active:text-accent ${active === link.id ? "text-accent" : "text-fg"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="menu-item pt-6" style={{ animationDelay: "300ms" }}>
              <a href={`mailto:${site.email}`} className="title-2 text-muted">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </>
  );
}
