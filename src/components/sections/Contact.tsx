import { site } from "@/content/site";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-[#f6f6f6]">
      <Reveal className="container-page py-20 md:py-24">
        <h2 id="contact-title" className="heading-3 text-fg sm:heading-2 lg:heading-1">
          Let&apos;s talk.
        </h2>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className={buttonClasses("primary")}>
            Email me
          </a>
          <CopyEmail />
        </div>
      </Reveal>
    </section>
  );
}
