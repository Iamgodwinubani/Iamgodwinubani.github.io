import { ArrowUpRight } from "lucide-react";
import { site, socials } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { buttonClasses } from "@/components/ui/Button";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page pt-32 md:pt-48">
      <div className="border-t border-line pt-6">
        <Reveal>
          <p className="flex items-center gap-2.5 text-[15px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Get in touch
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            id="contact-title"
            className="mt-10 max-w-[13ch] text-[clamp(3rem,9vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.055em] text-fg md:mt-14"
          >
            Have something worth building<span className="text-accent">?</span>
          </h2>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-16 md:mt-20 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5">
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted md:text-xl">
            An idea, a product, a brand that deserves to be taken seriously. Tell me what you&apos;re working on.
            I read every message myself.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={`mailto:${site.email}`} className={buttonClasses("primary")}>
              <span>Email me</span>
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden className="transition-transform duration-300 ease-expo group-hover:-translate-y-px group-hover:translate-x-0.5" />
            </a>
            <CopyEmail />
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <dl className="border-t border-line">
            {[
              { label: "Email", value: site.email, href: `mailto:${site.email}` },
              { label: "Phone", value: site.phone, href: site.phoneHref },
              { label: "Location", value: site.location, href: null },
            ].map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-line py-5">
                <dt className="label-sm shrink-0 text-subtle">{row.label}</dt>
                <dd className="min-w-0 text-right text-[15px] text-fg sm:text-base">
                  {row.href ? (
                    <a href={row.href} className="break-all underline-offset-4 transition-colors hover:text-accent hover:underline">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="label-sm mt-12 text-subtle">Find me on</h3>
          <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.href} className="bg-bg">
                <a
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group flex items-center justify-between gap-3 px-5 py-4 text-[15px] text-fg transition-colors hover:bg-white/[0.03] hover:text-accent"
                >
                  {s.label}
                  <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden className="text-subtle transition-[color,transform] duration-300 ease-expo group-hover:-translate-y-px group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
