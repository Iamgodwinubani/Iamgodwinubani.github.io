import Image from "next/image";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { book } from "@/content/book";
import { SpinBook } from "./SpinBook";
import { buttonClasses } from "@/components/ui/Button";

/** The book as a standing object (styles: `.book-3d` in globals.css) beside one line from its foreword. */
export function Book() {
  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className="grid items-center gap-16 overflow-hidden bg-[#0c2661] px-6 pb-20 pt-28 text-white md:gap-20 md:px-12 md:pb-24 md:landscape:min-h-svh md:landscape:grid-cols-2 md:landscape:gap-8"
    >
      <h2 id="book-title" className="sr-only">
        {book.title}
      </h2>
      <SpinBook>
          <span aria-hidden className="book-3d-shadow" />
          <span aria-hidden className="book-3d-pages" />
          <span aria-hidden className="book-3d-spine">
            <span>{book.shortTitle}</span>
            <span>Godwin Ubani</span>
          </span>
          <Image
            src={book.cover.src}
            width={book.cover.width}
            height={book.cover.height}
            alt={book.coverAlt}
            loading="eager"
            fetchPriority="low"
            draggable={false}
            className="book-3d-front"
          />
      </SpinBook>
      <div className="max-w-[640px]">
        <p className="text-[clamp(1.875rem,3.6vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] md:portrait:text-[2.75rem]">
          {book.line.map((sentence) => (
            <span key={sentence} className="mb-[0.5em] block text-balance last:mb-0">
              {sentence}
            </span>
          ))}
        </p>
        <a
          href={book.pdf}
          download={book.downloadName}
          className={buttonClasses("primary", "mt-10 !bg-white !text-[#0c2661] hover:!bg-[#dbe6ff] focus-visible:!outline-white")}
        >
          <DownloadSimpleIcon size={20} aria-hidden />
          Download the book
        </a>
      </div>
    </section>
  );
}
