import { stack } from "@/content/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Stack() {
  return (
    <section id="technology" aria-labelledby="technology-title" className="container-page pt-32 md:pt-48">
      <SectionHeader id="technology-title" label="Technology" title="Tools I work with." />

      <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 md:mt-24">
        {stack.map((group, gi) => (
          <Reveal key={group.group} delay={0.05 * gi} className="bg-bg p-6 md:p-8">
            <h3 className="label-sm text-muted">{group.group}</h3>
            <ul className="mt-10 space-y-0.5">
              {group.items.map((item) => (
                <li key={item} className="border-b border-line py-3 text-[19px] font-medium tracking-[-0.02em] text-fg last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
