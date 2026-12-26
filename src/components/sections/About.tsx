import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import { about } from "@/content/profile";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Portrait } from "@/components/ui/Portrait";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page py-20 md:py-24">
      <Reveal className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 lg:col-span-4">
          <Portrait src={site.portraitAbout} alt={site.portraitAboutAlt} position="80% 40%" />
        </div>

        <div className="md:col-span-7 lg:col-start-6">
          <h2 id="about-title" className="sr-only">
            About
          </h2>
          <blockquote className="heading-4 text-fg md:heading-3">{about.closing}</blockquote>

          {/* Godwin's bio, word for word, for anyone who wants it */}
          <details className="group mt-6">
            <summary className="title-3 inline-flex cursor-pointer list-none items-center gap-2 py-2 text-accent underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Read my bio</span>
              <span className="hidden group-open:inline">Show less</span>
              <CaretDownIcon size={16} aria-hidden className="transition-transform group-open:rotate-180" />
            </summary>
            <div className="body-3 mt-2 space-y-4 text-muted">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>{about.closing}</p>
            </div>
          </details>
        </div>
      </Reveal>
    </section>
  );
}
