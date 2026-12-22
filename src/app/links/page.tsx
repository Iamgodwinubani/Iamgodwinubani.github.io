import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, UserPlus } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { book } from "@/content/book";
import { isOwnCompany, projects } from "@/content/projects";
import { site, socials } from "@/content/site";

const description = `The companies ${site.name} is building, the book Shield Up, and every way to reach me.`;

// Setting openGraph here drops the site-wide image, so it is named again.
const image = { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${site.name}, technopreneur and software engineer` };

export const metadata: Metadata = {
  title: "Links",
  description,
  alternates: { canonical: "/links/" },
  openGraph: { title: `${site.name}: all my links`, description, url: "/links/", type: "profile", images: [image] },
  twitter: { card: "summary_large_image", title: `${site.name}: all my links`, description, images: [image] },
};

/** One page for social media bios: everything Godwin does, one tap away. */
export default function LinksPage() {
  const companies = projects.filter((p) => isOwnCompany(p) && p.link);

  return (
    <main id="main" className="mx-auto w-full max-w-[30rem] flex-1 px-5 pb-14 pt-8 sm:pt-14">
      <header>
        <div className="flex items-center gap-5">
          <Image
            src={site.portrait}
            alt={site.portraitAlt}
            width={744}
            height={930}
            priority
            className="h-32 w-[6.4rem] shrink-0 rounded-xl object-cover"
          />
          <div>
            <h1 className="text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.045em] text-fg">{site.name}</h1>
            <p className="mt-2 text-base leading-snug text-muted">Technopreneur and software engineer</p>
          </div>
        </div>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-fg">
          I build technology companies that solve real problems. Rooted in Africa, built for the world.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <a href="/godwin-ubani.vcf" className={buttonClasses("primary", "!gap-2 whitespace-nowrap !px-2")}>
            <UserPlus size={18} strokeWidth={1.75} aria-hidden />
            Save contact
          </a>
          <a href={`mailto:${site.email}`} className={buttonClasses("secondary", "!gap-2 whitespace-nowrap !px-2")}>
            Email me
          </a>
        </div>
      </header>

      <section aria-labelledby="building" className="mt-10">
        <h2 id="building" className="text-xl font-semibold tracking-[-0.02em] text-fg">
          What I&apos;m building
        </h2>
        <ul className="mt-2">
          {companies.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <a
                href={p.link!}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 py-3.5"
              >
                {p.screenshot ? (
                  <Image
                    src={p.screenshot.src}
                    alt=""
                    width={p.screenshot.width}
                    height={p.screenshot.height}
                    className="h-14 w-[5.5rem] shrink-0 rounded-md border border-line object-cover object-left-top"
                  />
                ) : null}
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold leading-tight tracking-[-0.02em] text-fg group-hover:text-accent">
                    {p.name}
                  </span>
                  <span className="mt-0.5 block text-[15px] leading-snug text-muted">{p.category}</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden className="shrink-0 text-muted" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <a
        href={book.pdf}
        target="_blank"
        rel="noopener"
        className="mt-10 flex items-center gap-5 rounded-2xl bg-[#e9f0ff] p-5 transition-colors hover:bg-[#dce7ff]"
      >
        <Image
          src={book.cover.src}
          alt=""
          width={book.cover.width}
          height={book.cover.height}
          className="h-auto w-20 shrink-0 rounded-[3px] shadow-[0_12px_24px_-8px_rgba(12,38,97,0.5)]"
        />
        <span>
          <span className="block text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#0c2661]">
            {book.shortTitle}
          </span>
          <span className="mt-1 block text-[15px] leading-snug text-fg">My book on staying safe online. Free to read.</span>
          <span className="mt-2 block text-base font-medium text-[#1d4fb8]">Read the book</span>
        </span>
      </a>

      <section aria-labelledby="follow" className="mt-10">
        <h2 id="follow" className="text-xl font-semibold tracking-[-0.02em] text-fg">
          Follow me
        </h2>
        <ul className="mt-2 grid grid-cols-2 gap-x-6">
          {socials.map((s) => (
            <li key={s.href} className="border-b border-line">
              <a
                href={s.href}
                target="_blank"
                rel="me noopener noreferrer"
                className="flex min-h-[3.25rem] items-center justify-between text-[17px] text-fg transition-colors hover:text-accent"
              >
                {s.label}
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden className="text-muted" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Link
        href="/"
        className="mt-10 flex min-h-14 items-center justify-between rounded-2xl bg-bg-2 px-5 py-4 text-[17px] font-medium text-fg transition-colors hover:text-accent"
      >
        See my full portfolio
        <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
      </Link>
    </main>
  );
}
