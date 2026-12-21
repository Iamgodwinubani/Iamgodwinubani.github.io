import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAdjacentProjects, getProject, kindLabel, projects } from "@/content/projects";
import { site } from "@/content/site";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { projectSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name}: ${project.category}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: {
      title: `${title} | ${site.name}`,
      description: project.summary,
      url: `/work/${project.slug}/`,
      type: "article",
      ...(project.screenshot
        ? { images: [{ url: project.screenshot.src, width: project.screenshot.width, height: project.screenshot.height, alt: `${project.name} website` }] }
        : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description: project.summary },
  };
}

export const dynamicParams = false;

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <article className="pt-[calc(var(--nav-h)+16px)] md:pt-[calc(var(--nav-h)+32px)]">
      <JsonLd data={projectSchema(project)} />
      <div className="container-page">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 py-2 text-base text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft size={18} strokeWidth={1.75} aria-hidden />
          All work
        </Link>

        <header className="mt-6 grid gap-6 md:mt-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <p className="text-base md:text-lg" style={{ color: project.color }}>
              {project.category}
            </p>
            <h1 className="mt-2 text-balance text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg">
              {project.name}
            </h1>
          </div>
          <div className="md:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-muted md:text-xl">{project.summary}</p>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "mt-6")}>
                Visit {project.name}
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden />
              </a>
            ) : null}
          </div>
        </header>

        <ProjectVisual project={project} priority className="mt-10 rounded-xl md:mt-14 md:rounded-2xl" />

        <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          <dl className="grid grid-cols-2 content-start gap-6 md:col-span-4 md:grid-cols-1">
            <div>
              <dt className="text-[15px] text-subtle">My part</dt>
              <dd className="mt-1 text-base text-fg">{kindLabel[project.kind]}</dd>
            </div>
            <div>
              <dt className="text-[15px] text-subtle">Areas</dt>
              <dd className="mt-1 text-base text-fg">{project.tags.join(", ")}</dd>
            </div>
          </dl>

          <section aria-labelledby="story-title" className="md:col-span-7 md:col-start-6">
            <h2 id="story-title" className="text-3xl font-semibold tracking-[-0.03em] text-fg">
              The story
            </h2>
            <div className="mt-4 space-y-5 text-pretty text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
              {project.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        </div>

        <section aria-labelledby="focus-title" className="mt-16 md:mt-24">
          <h2 id="focus-title" className="text-3xl font-semibold tracking-[-0.03em] text-fg">
            What it does
          </h2>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {project.focus.map((item) => (
              <li key={item.title} className="border-t border-line py-6">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg">{item.title}</h3>
                <p className="mt-2 max-w-md text-pretty text-lg leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-bg-2 p-6 md:mt-20 md:flex-row md:items-center md:p-10">
          <p className="text-pretty text-2xl font-semibold tracking-[-0.025em] text-fg md:text-3xl">
            Building something like {project.name}?
          </p>
          <ButtonLink href="/#contact" className="shrink-0">
            Talk to me
          </ButtonLink>
        </div>

        <nav aria-label="More projects" className="my-12 grid grid-cols-2 gap-6 md:my-20">
          {[
            { label: "Previous", p: prev },
            { label: "Next", p: next },
          ].map(({ label, p }) => (
            <Link key={label} href={`/work/${p.slug}`} className="group py-2 last:text-right">
              <span className="block text-[15px] text-subtle">{label}</span>
              <span className="mt-1 block text-xl font-semibold tracking-[-0.03em] text-fg group-hover:text-accent md:text-3xl">
                {p.name}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
