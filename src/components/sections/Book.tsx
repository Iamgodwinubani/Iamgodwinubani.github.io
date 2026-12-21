import Image from "next/image";
import { BookOpen, Download } from "lucide-react";
import { book } from "@/content/book";
import { buttonClasses } from "@/components/ui/Button";

/**
 * The book. A full-width band in a pale tint of the cover's blue, so it reads
 * as a distinct object on the page rather than another project card.
 */
export function Book() {
  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className="mt-20 bg-[#e9f0ff] md:mt-32"
    >
      <div className="container-page grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        {/* Cover */}
        <div className="md:col-span-5 lg:col-span-4">
          <a
            href={book.pdf}
            target="_blank"
            rel="noopener"
            className="group/cover block max-w-[13rem] sm:max-w-[16rem] md:sticky md:top-[calc(var(--nav-h)+40px)] md:max-w-none"
            aria-label={`Read ${book.title}`}
          >
            <Image
              src={book.cover.src}
              width={book.cover.width}
              height={book.cover.height}
              alt={book.coverAlt}
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 38vw, 20rem"
              className="h-auto w-full rounded-[3px] shadow-[0_30px_60px_-20px_rgba(12,38,97,0.55)] transition-transform duration-700 ease-expo group-hover/cover:-translate-y-1.5"
            />
          </a>
        </div>

        {/* Copy */}
        <div className="flex flex-col md:col-span-7 md:col-start-6 lg:col-span-7 lg:col-start-6">
          <p className="text-base text-[#1d4fb8] md:text-lg">My first book</p>
          <h2
            id="book-title"
            className="mt-2 text-[clamp(3rem,7.5vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#0c2661]"
          >
            Shield Up
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-xl leading-snug tracking-[-0.02em] text-fg md:text-2xl">
            Defending your digital world. {book.subtitle}.
          </p>

          <div className="mt-8 max-w-[38rem] space-y-5 text-pretty text-[17px] leading-[1.65] text-muted md:text-lg">
            <p>{book.intro}</p>
            <p>{book.body}</p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={book.pdf} target="_blank" rel="noopener" className={buttonClasses("primary", "!bg-[#1d4fb8] hover:!bg-[#0c2661]")}>
              <BookOpen size={16} strokeWidth={1.75} aria-hidden />
              <span>Read the book</span>
            </a>
            <a href={book.pdf} download={book.downloadName} className={buttonClasses("secondary")}>
              <Download size={16} strokeWidth={1.75} aria-hidden />
              <span>Download</span>
            </a>
          </div>

          {/* Contents: a real sequence, so it keeps its chapter numbers */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-fg">What&apos;s inside</h3>
            <ol className="mt-3 grid gap-x-10 sm:grid-cols-2">
              {book.chapters.map((chapter, i) => (
                <li key={chapter} className="flex items-baseline gap-4 border-b border-[#1d4fb8]/20 py-3 text-base">
                  <span className="w-5 shrink-0 tabular-nums text-[#1d4fb8]">{i + 1}</span>
                  <span className="text-fg">{chapter}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
