type SectionHeaderProps = {
  title: string;
  intro?: string;
  id?: string;
};

/** Section opener: a plain heading and an optional sentence under it. */
export function SectionHeader({ title, intro, id }: SectionHeaderProps) {
  return (
    <header>
      <h2
        id={id}
        className="text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-fg"
      >
        {title}
      </h2>
      {intro ? <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted md:text-xl">{intro}</p> : null}
    </header>
  );
}
