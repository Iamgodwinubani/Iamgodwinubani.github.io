import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { faq } from "@/content/faq";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Faq() {
  return (
    <section id="questions" aria-labelledby="faq-title" className="container-page py-20 md:py-24">
      <Reveal className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHeader id="faq-title" title="Good to know" />
        </div>
        <div className="space-y-3 md:col-span-7">
          {faq.map((item) => (
            <details key={item.q} className="group rounded-xl border border-line transition-colors hover:border-line-strong">
              <summary className="title-2 flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-4 text-fg [&::-webkit-details-marker]:hidden">
                {item.q}
                <PlusIcon size={20} aria-hidden className="shrink-0 text-accent transition-transform group-open:rotate-45" />
              </summary>
              <p className="body-3 max-w-[600px] px-4 pb-4 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
