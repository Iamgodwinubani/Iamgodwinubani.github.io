import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";

/** Simple reading page, used for privacy and terms. */
export function TextPage({ title, updated, sections }: { title: string; updated: string; sections: { title: string; body: string }[] }) {
  return (
    <article className="container-page pb-16 pt-24 md:pb-24">
      <div className="max-w-[680px]">
        <Link href="/" className="title-3 inline-flex items-center gap-2 py-2 text-muted transition-colors hover:text-fg">
          <ArrowLeftIcon size={20} aria-hidden />
          Home
        </Link>
        <h1 className="heading-3 mt-4 text-fg md:heading-2">{title}</h1>
        <p className="caption-2 mt-3 text-subtle">Updated {updated}</p>
        {sections.map((s) => (
          <section key={s.title} className="mt-8">
            <h2 className="heading-6 text-fg">{s.title}</h2>
            <p className="body-3 mt-2 text-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
