import Image from "next/image";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { book } from "@/content/book";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** The book, on a flat band in a pale tint of the cover's blue. */
export function Book() {
  return (
    <section id="book" aria-labelledby="book-title" className="bg-[#e9f0ff]">
      <Reveal className="container-page grid items-center gap-10 py-20 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-5 lg:col-span-4">
          <Image
              src={book.cover.src}
              width={book.cover.width}
              height={book.cover.height}
              alt={book.coverAlt}
              className="h-auto w-full max-w-52 rounded-sm shadow-[0_32px_64px_-24px_rgba(12,38,97,0.55)] md:max-w-none"
            />
        </div>

        <div className="md:col-span-7 lg:col-start-6">
          <h2 id="book-title" className="heading-2 text-[#0c2661] md:heading-1">
            {book.shortTitle}
          </h2>
          <p className="title-1 mt-4 max-w-[600px] text-fg">My book on defending your digital world.</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={book.pdf} download={book.downloadName} className={buttonClasses("primary", "!bg-[#1d4fb8] hover:!bg-[#0c2661]")}>
              <DownloadSimpleIcon size={20} aria-hidden />
              Download the book
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
