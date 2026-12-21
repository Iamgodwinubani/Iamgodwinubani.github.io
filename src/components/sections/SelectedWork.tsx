import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectVisual } from "@/components/projects/ProjectVisual";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-page pt-20 md:pt-32">
      <SectionHeader
        id="work-title"
        title="Things I've built"
        intro="Companies I'm building, and websites I've made for businesses across Nigeria, Tanzania and China."
      />
      <p className="mt-6 text-[15px] text-subtle md:hidden">Swipe to see all {projects.length} projects</p>

      {/* Phones: a sideways swipe row with the next card peeking in. Larger screens: two columns. */}
      <ul
        aria-label="Projects"
        className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 py-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-14 md:grid md:snap-none md:grid-cols-2 md:gap-x-8 md:gap-y-16 md:overflow-visible md:p-0"
      >
        {projects.map((project) => (
          <li
            key={project.slug}
            className="group/card relative flex w-[84%] shrink-0 snap-start flex-col sm:w-[62%] md:w-auto"
          >
            <ProjectVisual
              project={project}
              className="aspect-[16/9] rounded-xl transition-colors duration-300 group-hover/card:border-line-strong"
            />
            <p className="mt-5 flex flex-wrap gap-x-3 text-[15px]">
              <span className="font-medium text-fg">{project.kind}</span>
              <span style={{ color: project.color }}>{project.category}</span>
            </p>
            <h3 className="mt-1.5 text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] text-fg">
              {/* Stretched link: the whole card opens the project page */}
              <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {project.name}
              </Link>
            </h3>
            <p className="mt-2 max-w-lg text-pretty text-[17px] leading-relaxed text-muted">{project.summary}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-3 text-base font-medium">
              <span className="py-2.5 text-accent underline-offset-4 group-hover/card:underline" aria-hidden>
                See the story
              </span>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit site: ${project.name}`}
                  className="relative z-10 inline-flex items-center gap-1 py-2.5 text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
                >
                  Visit site
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
