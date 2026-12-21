import { ArrowUpRight } from "lucide-react";
import { site, socials } from "@/content/site";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { buttonClasses } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Contact() {
  const link = "underline-offset-4 transition-colors hover:text-accent hover:underline";
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-20 bg-bg-2 md:mt-32">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-6">
          <SectionHeader
            id="contact-title"
            title="Think we'd be a good fit?"
            intro="I'm building my own companies, and I work with others when the fit is right. Tell me what you're building. I read every message myself."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${site.email}`} className={buttonClasses("primary")}>
              Email me
            </a>
            <CopyEmail />
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <address className="text-lg not-italic text-fg">
            <a href={`mailto:${site.email}`} className={`block break-all py-2 ${link}`}>
              {site.email}
            </a>
            <a href={site.phoneHref} className={`block py-2 ${link}`}>
              {site.phone}
            </a>
            <p className="py-2">{site.location}</p>
          </address>

          <h3 className="mt-8 text-base font-medium text-muted">Find me on</h3>
          <ul className="mt-2 grid grid-cols-2 gap-x-6" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.href} className="border-b border-line-strong/60">
                <a
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="flex min-h-12 items-center justify-between text-base text-fg transition-colors hover:text-accent"
                >
                  {s.label}
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
