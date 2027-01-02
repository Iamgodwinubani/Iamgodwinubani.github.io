"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon, PlusIcon } from "@phosphor-icons/react";
import { projects } from "@/content/projects";

/** Every project as one big line. Open a line and it fills with the project's colour and shows the work. */
export function SelectedWork() {
  const [open, setOpen] = useState<string[]>([]);

  return (
    <section id="work" aria-labelledby="work-title" className="py-20 md:py-32">
      <h2 id="work-title" className="sr-only">
        Work
      </h2>
      <ul>
        {projects.map((p) => {
          const isOpen = open.includes(p.slug);
          return (
            <li
              key={p.slug}
              className={`work-row transition-colors duration-500 ${isOpen ? "text-white" : "text-fg"}`}
              style={{ "--project": p.color, backgroundColor: isOpen ? p.color : undefined } as React.CSSProperties}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`work-${p.slug}`}
                  onClick={() => setOpen((o) => (isOpen ? o.filter((s) => s !== p.slug) : [...o, p.slug]))}
                  className="container-page flex items-center justify-between gap-4 py-3 text-left -outline-offset-4 md:py-4"
                >
                  <span className="text-[clamp(2.25rem,8.4vw,8rem)] font-semibold leading-[1.05] tracking-[-0.055em]">
                    {p.name}
                  </span>
                  <span className="flex shrink-0 items-center gap-6">
                    <span className="title-2 hidden md:block">{p.kind}</span>
                    <PlusIcon size={28} aria-hidden className={`transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} />
                  </span>
                </button>
              </h3>
              <div
                id={`work-${p.slug}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-700 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className="container-page grid items-start gap-8 pb-10 pt-3 md:grid-cols-12 md:pb-16 md:pt-6">
                    {p.screenshot ? (
                      <Image
                        src={p.screenshot.src}
                        width={p.screenshot.width}
                        height={p.screenshot.height}
                        alt={`${p.name} website`}
                        loading="lazy"
                        className="h-auto w-full rounded-xl md:col-span-8 md:rounded-2xl"
                      />
                    ) : null}
                    <div className="md:col-span-4">
                      <p className="title-2 mb-1 md:hidden">{p.kind}</p>
                      <p className="title-1">{p.summary}</p>
                      <div className="mt-5 flex items-center gap-6">
                        <Link href={`/work/${p.slug}`} className="button-md rounded-lg bg-white px-4 py-2 text-fg focus-visible:outline-white">
                          See the story
                        </Link>
                        {p.link ? (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit site: ${p.name}`}
                            className="button-md inline-flex items-center gap-1 py-2 underline-offset-4 hover:underline focus-visible:outline-white"
                          >
                            Visit
                            <ArrowUpRightIcon size={20} aria-hidden />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
