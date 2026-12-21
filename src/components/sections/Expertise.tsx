import { expertise } from "@/content/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="container-page pt-20 md:pt-32">
      <SectionHeader id="expertise-title" title="What I bring to a company" />
      <ul className="mt-8 grid gap-x-8 md:mt-12 md:grid-cols-2">
        {expertise.map((item) => (
          <li key={item.title} className="border-t border-line py-6 md:py-8">
            <h3 className="text-2xl font-semibold tracking-[-0.025em] text-fg">{item.title}</h3>
            <p className="mt-2 max-w-md text-pretty text-lg leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
