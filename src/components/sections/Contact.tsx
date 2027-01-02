import { site } from "@/content/site";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { buttonClasses } from "@/components/ui/Button";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page py-24 md:py-40">
      <h2 id="contact-title" className="heading-5 mb-4 text-fg md:heading-4 md:mb-6">
        Let&apos;s talk.
      </h2>
      <CopyEmail />
      <a href={`mailto:${site.email}`} className={buttonClasses("primary", "mt-8")}>
        Email me
      </a>
    </section>
  );
}
