import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { getAdjacentProjects, getProject, kindLabel, projects } from "@/content/projects";
import { cta, site } from "@/content/site";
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
    <article className="pt-20 md:pt-24">
      <JsonLd data={projectSchema(project)} />
      <div className="container-page">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 title-3 py-2 text-muted transition-colors hover:text-fg"
        >
          <ArrowLeftIcon size={20} aria-hidden />
          All work
        </Link>

        <header className="mt-6 grid gap-6 md:mt-8 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <p className="title-3" style={{ color: project.color }}>
              {project.category}
            </p>
            <h1 className="heading-3 mt-2 text-fg sm:heading-2 lg:heading-1">
              {project.name}
            </h1>
          </div>
          <div className="md:col-span-5">
            <p className="title-2 text-muted">{project.summary}</p>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "mt-6")}>
                Visit {project.name}
                <ArrowUpRightIcon size={20} aria-hidden />
              </a>
            ) : null}
          </div>
        </header>

        <ProjectVisual project={project} priority className="mt-10 rounded-xl md:mt-12 md:rounded-2xl" />

        <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          <dl className="grid grid-cols-2 content-start gap-6 md:col-span-4 md:grid-cols-1">
            <div>
              <dt className="caption-1 text-subtle">My part</dt>
              <dd className="body-3 mt-1 text-fg">{kindLabel[project.kind]}</dd>
            </div>
            <div>
              <dt className="caption-1 text-subtle">Areas</dt>
              <dd className="body-3 mt-1 text-fg">{project.tags.join(", ")}</dd>
            </div>
          </dl>

          <section aria-labelledby="story-title" className="md:col-span-7 md:col-start-6">
            <h2 id="story-title" className="heading-5 text-fg md:heading-4">
              The story
            </h2>
            <div className="mt-4 space-y-4 title-2 text-muted">
              {project.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        </div>

        <section aria-labelledby="focus-title" className="mt-16 md:mt-24">
          <h2 id="focus-title" className="heading-5 text-fg md:heading-4">
            What it does
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.focus.map((item) => (
              <li key={item.title} className="rounded-2xl border border-line p-6">
                <h3 className="heading-6 text-fg">{item.title}</h3>
                <p className="body-3 mt-2 max-w-md text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-bg-2 p-6 md:mt-20 md:flex-row md:items-center md:p-8">
          <p className="heading-5 text-fg md:heading-4">
            Think we&apos;d be a good fit?
          </p>
          <ButtonLink href="/#contact" className="shrink-0">
            {cta}
          </ButtonLink>
        </div>

        <nav aria-label="More projects" className="my-12 grid grid-cols-2 gap-6 md:my-20">
          {[
            { label: "Previous", p: prev },
            { label: "Next", p: next },
          ].map(({ label, p }) => (
            <Link key={label} href={`/work/${p.slug}`} className="group py-2 last:text-right">
              <span className="block caption-1 text-subtle">{label}</span>
              <span className="mt-1 heading-6 block text-fg transition-colors group-hover:text-accent md:heading-4">
                {p.name}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
