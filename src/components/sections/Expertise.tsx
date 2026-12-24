import { BuildingsIcon, CodeIcon, CompassIcon, PenNibIcon } from "@phosphor-icons/react/dist/ssr";
import { expertise } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons = { companies: BuildingsIcon, engineering: CodeIcon, product: CompassIcon, design: PenNibIcon };

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="container-page pt-20 md:pt-24">
      <Reveal>
        <SectionHeader id="expertise-title" title="What I bring to a company" />
        <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2">
          {expertise.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="rounded-2xl border border-line p-6 md:p-8">
                <Icon size={32} className="text-accent" aria-hidden />
                <h3 className="heading-5 mt-4 text-fg">{item.title}</h3>
                <p className="body-3 mt-2 max-w-md text-muted">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
