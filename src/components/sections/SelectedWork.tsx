import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { projects } from "@/content/projects";

/**
 * One poster per project, in the project's own colour. Each sticks to the top while the next slides over it.
 * On phones and upright tablets a poster is shorter than the screen, so the next one always peeks in.
 * Very short screens (phones held sideways) scroll normally, because a poster would not fit.
 */
export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-[#f6f6f6]">
      <h2 id="work-title" className="sr-only">
        Work
      </h2>
      <ul>
        {projects.map((project) => (
          <li
            key={project.slug}
            className="group/card relative top-0 flex h-[64svh] min-h-[480px] flex-col overflow-hidden rounded-t-3xl px-6 pt-24 text-white md:px-12 md:landscape:h-svh [@media(min-height:560px)]:sticky"
            style={{ backgroundColor: project.color }}
          >
            <h3 className="text-[13vw] font-semibold leading-[0.95] tracking-[-0.055em] md:landscape:text-[min(8vw,16svh)]">
              {/* Stretched link: the whole poster opens the project page */}
              <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:z-[1] after:content-['']">
                {project.name}
              </Link>
            </h3>
            <div className="title-3 mb-8 mt-3 flex items-start justify-between gap-6 md:title-2 md:mb-12 md:mt-4">
              <p className="flex flex-wrap gap-x-6">
                <span>{project.kind}</span>
                <span>{project.category}</span>
              </p>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit site: ${project.name}`}
                  className="relative z-10 -my-2 inline-flex shrink-0 items-center gap-1 py-2 underline-offset-4 hover:underline"
                >
                  Visit
                  <ArrowUpRightIcon size={20} aria-hidden />
                </a>
              ) : null}
            </div>
            {project.screenshot ? (
              <Image
                src={project.screenshot.src}
                width={project.screenshot.width}
                height={project.screenshot.height}
                alt={`${project.name} website`}
                className="mt-auto h-auto w-[125%] max-w-none shrink-0 rounded-tl-xl transition-transform duration-500 md:landscape:mx-auto md:landscape:w-[78%] md:landscape:rounded-t-2xl md:group-hover/card:-translate-y-2"
              />
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
