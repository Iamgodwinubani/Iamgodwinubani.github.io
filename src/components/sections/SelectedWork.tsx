import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectVisual } from "@/components/projects/ProjectVisual";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-page pt-32 md:pt-48">
      <SectionHeader
        id="work-title"
        label="Selected work"
        title="Things I've built."
        intro="A product I founded, and websites for the clients and brands I work with."
      />

      <ul className="mt-16 md:mt-24">
        {projects.map((project, i) => {
          const flip = i % 2 === 1;
          return (
            <li
              key={project.slug}
              className="group/card relative grid gap-8 border-t border-line py-12 first:border-t-0 md:grid-cols-12 md:gap-6 md:py-20"
            >
              {/* Text */}
              <div
                className={`flex flex-col justify-between gap-10 md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}
              >
                <div>
                  <p className="flex flex-wrap items-center gap-3 text-[13px]">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-medium ${
                        project.kind === "Founder" ? "border-accent/50 text-accent" : "border-line-strong text-muted"
                      }`}
                    >
                      {project.kind === "Founder" ? "Founded by me" : "Client"}
                    </span>
                    <span style={{ color: project.color }}>{project.category}</span>
                  </p>
                  <h3 className="mt-6 text-[clamp(2.75rem,6vw,5rem)] font-medium leading-none tracking-[-0.05em] text-fg">
                    {/* Stretched link: the whole card opens the case study */}
                    <Link
                      href={`/work/${project.slug}`}
                      className="outline-offset-8 after:absolute after:inset-0 after:content-['']"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted">{project.summary}</p>
                </div>

                <div className="flex flex-col gap-8">
                  <ul className="flex flex-wrap gap-2" aria-label={`${project.name} focus areas`}>
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-line px-3 py-1 text-[12.5px] text-muted">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-[15px] font-medium">
                    <span className="inline-flex items-center gap-2 text-fg" aria-hidden>
                      <span className="relative">
                        Read the case study
                        <span
                          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-expo group-hover/card:scale-x-100"
                          style={{ background: project.color }}
                        />
                      </span>
                      <ArrowRight size={16} strokeWidth={1.75} />
                    </span>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-flex items-center gap-1.5 text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-fg"
                      >
                        Visit website
                        <span className="sr-only"> of {project.name} (opens in a new tab)</span>
                        <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Visual */}
              <div className={`md:col-span-7 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-6"}`}>
                <div className="overflow-hidden">
                  <ProjectVisual
                    project={project}
                    className="transition-[border-color] duration-500 group-hover/card:border-line-strong"
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
