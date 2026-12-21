import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Portrait } from "@/components/ui/Portrait";
import { isOwnCompany, projects } from "@/content/projects";
import { site } from "@/content/site";
import { book } from "@/content/book";

const linkClasses =
  "font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export function Hero() {
  const companies = projects.filter(isOwnCompany);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="container-page grid items-center gap-12 pt-[calc(var(--nav-h)+32px)] md:grid-cols-12 md:gap-8 md:pt-[calc(var(--nav-h)+48px)]"
    >
      <div className="md:col-span-7">
        <p className="text-pretty text-base text-muted md:text-lg">
          {site.name}, technopreneur and software engineer. Based in {site.location.split(",")[0]}.
        </p>

        <h1
          id="hero-title"
          className="mt-5 text-balance text-[clamp(2.9rem,6.6vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg"
        >
          I build things that move ideas forward.
        </h1>

        <p className="mt-6 max-w-[34rem] text-pretty text-lg leading-relaxed text-muted md:mt-8 md:text-xl">
          I build technology companies that solve real problems: software, AI, cybersecurity, clean energy and
          cross-border commerce. <span className="text-fg">Rooted in Africa, built for the world.</span>
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/#work">See what I&apos;ve built</ButtonLink>
          <ButtonLink href="/#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>

        <p className="mt-8 max-w-[34rem] text-pretty leading-relaxed text-muted">
          Building{" "}
          {companies.map((p, i) => (
            <span key={p.slug}>
              {i === 0 ? "" : i === companies.length - 1 ? " and " : ", "}
              <Link href={`/work/${p.slug}`} className={linkClasses}>
                {p.name}
              </Link>
            </span>
          ))}
          . Author of{" "}
          <a href="#book" className={linkClasses}>
            {book.shortTitle}
          </a>
          .
        </p>
      </div>

      <Portrait
        src={site.portrait}
        alt={site.portraitAlt}
        priority
        className="md:col-span-5"
      />
    </section>
  );
}
