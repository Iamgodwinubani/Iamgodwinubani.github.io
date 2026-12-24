import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Portrait } from "@/components/ui/Portrait";
import { isOwnCompany, projects } from "@/content/projects";
import { cta, site } from "@/content/site";
import { book } from "@/content/book";

const linkClasses =
  "text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export function Hero() {
  const companies = projects.filter(isOwnCompany);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="container-page grid items-center gap-12 pt-24 md:grid-cols-12 md:gap-8"
    >
      <div className="md:col-span-7">
        <p className="title-3 text-muted">{site.name}, technopreneur and software engineer</p>

        <h1 id="hero-title" className="text-headline heading-3 mt-4 max-w-[680px] pb-2 sm:heading-2 lg:heading-1">
          <span className="block">I build things </span>
          <span className="block text-balance">that move ideas forward.</span>
        </h1>

        <p className="title-2 mt-4 max-w-[600px] text-muted">
          I build technology companies that solve real problems in software, AI, cybersecurity, clean energy and trade
          across borders. <span className="text-fg">Rooted in Africa, built for the world.</span>
        </p>

        <ButtonLink href="/#contact" className="mt-6">
          {cta}
        </ButtonLink>

        {/* Proof: the real companies and the book */}
        <p className="body-3 mt-8 max-w-[600px] text-muted">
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

      <Portrait src={site.portrait} alt={site.portraitAlt} priority className="md:col-span-5" />
    </section>
  );
}
