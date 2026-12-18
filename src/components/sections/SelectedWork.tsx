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
        label="Work"
        title="Things I've built."
        intro="A company I founded, one I lead as CTO, and websites for businesses across Nigeria, Tanzania and China."
      />

      {/* Phones: a sideways swipe row with the next card peeking in. Desktop: a stacked list. */}
      <ul
        aria-label="Projects"
        className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-24 md:block md:snap-none md:overflow-visible md:px-0 md:pb-0"
      >
        {projects.map((project, i) => {
          const flip = i % 2 === 1;
          return (
            <li
              key={project.slug}
              className="group/card relative grid w-[84%] shrink-0 snap-start content-start gap-6 rounded-2xl border border-line bg-bg-2 p-4 sm:w-[70%] md:w-auto md:grid-cols-12 md:gap-6 md:rounded-none md:border-x-0 md:border-b-0 md:bg-transparent md:p-0 md:py-20 md:first:border-t-0"
            >
              {/* Text */}
              <div
                className={`flex flex-col justify-between gap-8 md:col-span-5 md:gap-10 ${flip ? "md:order-2 md:col-start-8" : ""}`}
              >
                <div>
                  <p className="flex flex-wrap items-center gap-3 text-[13px]">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-medium ${
                        project.kind === "Client" ? "border-line-strong text-muted" : "border-accent/50 text-accent"
                      }`}
                    >
                      {project.kind}
                    </span>
                    <span style={{ color: project.color }}>{project.category}</span>
                  </p>
                  <h3 className="mt-5 text-[clamp(2.25rem,6vw,5rem)] font-medium leading-none tracking-[-0.05em] text-fg">
                    {/* Stretched link: the whole card opens the case study */}
                    <Link
                      href={`/work/${project.slug}`}
                      className="outline-offset-8 after:absolute after:inset-0 after:content-['']"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-muted md:mt-6 md:text-lg">{project.summary}</p>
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
                        See the story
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
                        aria-label={`Visit ${project.name}`}
                        className="relative z-10 inline-flex items-center gap-1.5 text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-fg"
                      >
                        Visit site
                        <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Visual */}
              <div className={`order-first md:col-span-7 ${flip ? "md:order-1 md:col-start-1" : "md:order-none md:col-start-6"}`}>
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
