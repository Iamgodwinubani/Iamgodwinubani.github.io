import Image from "next/image";
import { BookOpen, Download } from "lucide-react";
import { book } from "@/content/book";
import { buttonClasses } from "@/components/ui/Button";

/**
 * The book. A full-bleed band in the cover's own blue light, so it reads
 * as a distinct object on the page rather than another project card.
 */
export function Book() {
  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className="relative mt-32 overflow-hidden border-y border-line bg-[#05070d] md:mt-48"
    >
      {/* Light from the cover's shield, falling across the band */}
      <div
        className="pointer-events-none absolute -left-40 top-1/2 h-[60rem] w-[60rem] -translate-y-1/2 rounded-full opacity-60 blur-3xl md:-left-20"
        style={{ background: "radial-gradient(closest-side, rgba(56,122,255,0.28), rgba(56,122,255,0) 70%)" }}
        aria-hidden
      />

      <div className="container-page relative grid gap-14 py-20 md:grid-cols-12 md:gap-6 md:py-32">
        {/* Cover */}
        <div className="md:col-span-5 lg:col-span-4">
          <a
            href={book.pdf}
            target="_blank"
            rel="noopener"
            className="group/cover block max-w-[13rem] sm:max-w-[16rem] md:sticky md:top-[calc(var(--nav-h)+40px)] md:max-w-none"
            aria-label={`Read ${book.title} (PDF, opens in a new tab)`}
          >
            <Image
              src={book.cover.src}
              width={book.cover.width}
              height={book.cover.height}
              alt={book.coverAlt}
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 38vw, 20rem"
              className="h-auto w-full rounded-[3px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.06)] transition-transform duration-700 ease-expo group-hover/cover:-translate-y-1.5"
            />
          </a>
        </div>

        {/* Copy */}
        <div className="flex flex-col md:col-span-7 md:col-start-6 lg:col-span-7 lg:col-start-6">
          <p className="text-[15px] text-[#8fb2ff]">My first book</p>
          <h2
            id="book-title"
            className="mt-4 text-[clamp(3.25rem,9vw,8rem)] font-semibold uppercase leading-[0.86] tracking-[-0.04em] text-fg"
          >
            Shield Up
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-xl leading-snug tracking-[-0.02em] text-fg/85 md:text-2xl">
            Defending your digital world. {book.subtitle}.
          </p>

          <div className="mt-10 max-w-[38rem] space-y-5 text-pretty text-[17px] leading-[1.65] text-muted md:text-lg">
            <p>{book.intro}</p>
            <p>{book.body}</p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={book.pdf} target="_blank" rel="noopener" className={buttonClasses("primary")}>
              <BookOpen size={16} strokeWidth={1.75} aria-hidden />
              <span>Read the book</span>
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            <a href={book.pdf} download={book.downloadName} className={buttonClasses("secondary")}>
              <Download size={16} strokeWidth={1.75} aria-hidden />
              <span>Download PDF</span>
            </a>
          </div>
          <p className="mt-4 text-[13px] text-subtle">
            Free. {book.pages} pages, {book.edition.toLowerCase()} ({book.year}). Opens on any phone or computer.
          </p>

          {/* Contents: a real sequence, so it keeps its chapter numbers */}
          <div className="mt-16 border-t border-white/10 pt-6 md:mt-20">
            <h3 className="text-[15px] font-medium text-fg">What&apos;s inside</h3>
            <ol className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {book.chapters.map((chapter, i) => (
                <li key={chapter} className="flex items-baseline gap-4 border-b border-white/[0.07] py-3 text-[15px]">
                  <span className="w-5 shrink-0 tabular-nums text-[#8fb2ff]">{i + 1}</span>
                  <span className="text-fg/90">{chapter}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
