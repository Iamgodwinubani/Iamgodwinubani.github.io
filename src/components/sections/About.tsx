import { ChevronDown } from "lucide-react";
import { about } from "@/content/profile";
import { site } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Portrait } from "@/components/ui/Portrait";

export function About() {
  // Godwin's bio word for word: the opening and the ending always show, the middle opens on tap.
  const lead = about.paragraphs[0];
  const middle = about.paragraphs.slice(1, -1);
  const last = about.paragraphs[about.paragraphs.length - 1];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-page grid gap-10 pt-20 md:grid-cols-12 md:gap-8 md:pt-32"
    >
      <div className="md:col-span-5 lg:col-span-4">
        <Portrait src={site.portraitAbout} alt={site.portraitAboutAlt} position="80% 40%" />
      </div>

      <div className="md:col-span-7 lg:col-start-6">
        <SectionHeader id="about-title" title="Technopreneur" />
        <p className="mt-6 text-pretty text-xl leading-relaxed text-fg">{lead}</p>

        <details className="group mt-4">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 py-2.5 text-base font-medium text-accent underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Read my full bio</span>
            <span className="hidden group-open:inline">Show less</span>
            <ChevronDown size={18} aria-hidden className="transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="mt-4 space-y-5 text-pretty text-lg leading-relaxed text-muted">
            {middle.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </details>

        <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{last}</p>
        <blockquote className="mt-6 text-pretty rounded-2xl bg-bg-2 p-6 text-2xl font-medium leading-snug tracking-[-0.02em] text-fg md:p-8 md:text-[1.75rem]">
          {about.closing}
        </blockquote>
      </div>
    </section>
  );
}
