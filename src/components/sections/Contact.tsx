import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { cta, site, socials } from "@/content/site";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bg-2">
      <Reveal className="container-page grid gap-12 py-20 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-6">
          <SectionHeader
            id="contact-title"
            title="Think we'd be a good fit?"
            intro="I'm building my own companies, and I work with others when the fit is right. I read every message myself."
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className={buttonClasses("primary")}>
              {cta}
            </a>
            <CopyEmail />
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <address className="title-2 not-italic text-fg">
            <a
              href={`mailto:${site.email}`}
              className="block break-all py-2 underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {site.email}
            </a>
            <p className="py-2">{site.location}</p>
          </address>

          <h3 className="title-3 mt-6 text-muted">Find me on</h3>
          <ul className="mt-3 grid grid-cols-2 gap-3" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="title-3 flex items-center justify-between rounded-lg border border-line-strong bg-bg p-3 text-fg transition-[color,border-color,transform] hover:border-accent hover:text-accent active:scale-[0.98]"
                >
                  {s.label}
                  <ArrowUpRightIcon size={16} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
