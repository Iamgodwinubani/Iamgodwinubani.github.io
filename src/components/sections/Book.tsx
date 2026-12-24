import Image from "next/image";
import { BookOpenIcon, DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { book } from "@/content/book";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** The book, on a flat band in a pale tint of the cover's blue. */
export function Book() {
  return (
    <section id="book" aria-labelledby="book-title" className="bg-[#e9f0ff]">
      <Reveal className="container-page grid gap-10 py-20 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-5 lg:col-span-4">
          <a
            href={book.pdf}
            target="_blank"
            rel="noopener"
            className="block max-w-52 transition-transform duration-500 hover:-translate-y-1 md:sticky md:top-24 md:max-w-none"
            aria-label={`Read ${book.title}`}
          >
            <Image
              src={book.cover.src}
              width={book.cover.width}
              height={book.cover.height}
              alt={book.coverAlt}
              className="h-auto w-full rounded-sm shadow-[0_32px_64px_-24px_rgba(12,38,97,0.55)]"
            />
          </a>
        </div>

        <div className="md:col-span-7 lg:col-start-6">
          <p className="title-3 text-[#1d4fb8]">My first book</p>
          <h2 id="book-title" className="heading-2 mt-2 text-[#0c2661] md:heading-1">
            {book.shortTitle}
          </h2>
          <p className="title-1 mt-4 max-w-[600px] text-fg">Defending your digital world. {book.subtitle}.</p>

          <div className="body-3 mt-6 max-w-[600px] space-y-4 text-muted">
            <p>{book.intro}</p>
            <p>{book.body}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={book.pdf}
              target="_blank"
              rel="noopener"
              className={buttonClasses("primary", "!bg-[#1d4fb8] hover:!bg-[#0c2661]")}
            >
              <BookOpenIcon size={20} aria-hidden />
              Read the book
            </a>
            <a href={book.pdf} download={book.downloadName} className={buttonClasses("secondary")}>
              <DownloadSimpleIcon size={20} aria-hidden />
              Download
            </a>
          </div>

          {/* Contents: a real sequence, so it keeps its chapter numbers */}
          <h3 className="heading-6 mt-12 text-fg">What&apos;s inside</h3>
          <ol className="body-3 mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {book.chapters.map((chapter, i) => (
              <li key={chapter} className="flex gap-3 text-fg">
                <span className="w-6 shrink-0 tabular-nums text-[#1d4fb8]">{i + 1}</span>
                {chapter}
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
