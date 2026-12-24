import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { projects } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectVisual } from "@/components/projects/ProjectVisual";

export function SelectedWork() {
  // With an odd number of projects, the first one takes a full row so the grid has no gap.
  const featureFirst = projects.length % 2 === 1;

  return (
    <section id="work" aria-labelledby="work-title" className="container-page pt-20 md:pt-24">
      <Reveal>
        <SectionHeader
          id="work-title"
          title="Things I've built"
          intro="Companies I'm building, and a few I've worked with because the fit was right."
        />
        <p className="caption-2 mt-6 text-subtle md:hidden">Swipe to see all {projects.length} projects</p>
      </Reveal>

      <Reveal>
        {/* Phones: a sideways swipe row with the next card peeking in. Larger screens: two columns. */}
        <ul
          aria-label="Projects"
          className="no-scrollbar -mx-6 mt-4 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 py-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-12 md:grid md:snap-none md:grid-cols-2 md:gap-x-8 md:gap-y-16 md:overflow-visible md:p-0"
        >
          {projects.map((project, i) => (
            <li
              key={project.slug}
              className={`group/card relative flex w-[84%] shrink-0 snap-start flex-col sm:w-[62%] md:w-auto ${
                featureFirst && i === 0 ? "md:col-span-2 md:flex-row md:items-center md:gap-8" : ""
              }`}
            >
              <ProjectVisual
                project={project}
                className={`aspect-[16/9] shrink-0 rounded-xl transition-colors group-hover/card:border-line-strong ${
                  featureFirst && i === 0 ? "md:w-3/5" : ""
                }`}
              />
              <div className="flex flex-1 flex-col">
              <p className="caption-1 mt-4 flex flex-wrap gap-x-3">
                <span className="text-fg">{project.kind}</span>
                <span style={{ color: project.color }}>{project.category}</span>
              </p>
              <h3 className="heading-5 mt-1 text-fg md:heading-4">
                {/* Stretched link: the whole card opens the project page */}
                <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
                  {project.name}
                </Link>
              </h3>
              <p className="body-3 mt-2 max-w-lg text-muted">{project.summary}</p>
              <div className="title-3 mt-auto flex flex-wrap items-center gap-x-6 pt-2">
                <span className="py-2 text-accent underline-offset-4 group-hover/card:underline" aria-hidden>
                  See the story
                </span>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit site: ${project.name}`}
                    className="relative z-10 inline-flex items-center gap-1 py-2 text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
                  >
                    Visit site
                    <ArrowUpRightIcon size={16} aria-hidden />
                  </a>
                ) : null}
              </div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
