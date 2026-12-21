"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [observed, setActive] = useState<string>("top");
  const isHome = pathname === "/";
  const active = isHome ? observed : pathname.startsWith("/work") ? "work" : "";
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
    const top = id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY - 80;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  useEffect(() => {
    scrollToIdRef.current = scrollToId;
  });

  // Hairline under the bar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section is in view (home page only)
  useEffect(() => {
    if (!isHome) return;
    const ids = navLinks.map((l) => l.id);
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
        className="fixed left-4 top-3 z-[70] -translate-y-20 rounded-full bg-fg px-4 py-2 text-bg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-bg ${scrolled || open ? "border-line" : "border-transparent"}`}
      >
        <nav aria-label="Primary" className="container-page flex h-[var(--nav-h)] items-center justify-between">
          <Link
            href="/#top"
            onClick={(e) => goTo(e, "top")}
            className="group flex items-center gap-2.5 text-lg font-semibold tracking-[-0.02em] text-fg"
            aria-label={`${site.name}, home`}
          >
            <span className="inline-block h-2.5 w-2.5 bg-accent transition-transform duration-500 ease-expo group-hover:rotate-45" aria-hidden />
            {site.name}
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      onClick={(e) => goTo(e, link.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`rounded-full px-3.5 py-2.5 text-[15px] transition-colors duration-300 ${
                        isActive ? "bg-bg-2 text-fg" : "text-muted hover:text-fg"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            type="button"
            className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute h-0.5 w-6 bg-fg transition-transform duration-500 ease-expo ${open ? "rotate-45" : "-translate-y-[4px]"}`}
            />
            <span
              className={`absolute h-0.5 w-6 bg-fg transition-transform duration-500 ease-expo ${open ? "-rotate-45" : "translate-y-[4px]"}`}
            />
          </button>
        </nav>
      </header>

      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg pt-[var(--nav-h)] md:hidden">
          <ul className="container-page pt-6">
            {navLinks.map((link) => (
              <li key={link.id} className="border-b border-line">
                <Link
                  href={link.href}
                  onClick={(e) => goTo(e, link.id)}
                  className="block py-4 text-3xl font-semibold tracking-[-0.03em] text-fg active:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={`mailto:${site.email}`} className="container-page py-8 text-lg text-muted">
            {site.email}
          </a>
        </div>
      ) : null}
    </>
  );
}
