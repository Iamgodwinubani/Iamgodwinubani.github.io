import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import { about } from "@/content/profile";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Portrait } from "@/components/ui/Portrait";

export function About() {
  // Godwin's bio word for word: the opening and the ending always show, the middle opens on tap.
  const lead = about.paragraphs[0];
  const middle = about.paragraphs.slice(1, -1);
  const last = about.paragraphs[about.paragraphs.length - 1];

  return (
    <section id="about" aria-labelledby="about-title" className="container-page pt-20 md:pt-24">
      <Reveal className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 lg:col-span-4">
          <Portrait src={site.portraitAbout} alt={site.portraitAboutAlt} position="80% 40%" />
        </div>

        <div className="md:col-span-7 lg:col-start-6">
          <SectionHeader id="about-title" title="Technopreneur" />
          <p className="title-2 mt-6 text-fg">{lead}</p>

          <details className="group mt-2">
            <summary className="title-3 inline-flex cursor-pointer list-none items-center gap-2 py-2 text-accent underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Read my full bio</span>
              <span className="hidden group-open:inline">Show less</span>
              <CaretDownIcon size={16} aria-hidden className="transition-transform group-open:rotate-180" />
            </summary>
            <div className="body-3 mt-2 space-y-4 text-muted">
              {middle.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </details>

          <p className="body-3 mt-4 text-muted">{last}</p>
          <blockquote className="heading-5 mt-6 rounded-2xl bg-bg-2 p-6 text-fg md:p-8">{about.closing}</blockquote>
        </div>
      </Reveal>
    </section>
  );
}
