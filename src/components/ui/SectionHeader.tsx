type SectionHeaderProps = {
  title: string;
  intro?: string;
  id?: string;
};

/** Section opener: a plain heading and an optional sentence under it. */
export function SectionHeader({ title, intro, id }: SectionHeaderProps) {
  return (
    <header className="max-w-[680px]">
      <h2 id={id} className="heading-3 text-fg md:heading-2">
        {title}
      </h2>
      {intro ? <p className="title-2 mt-4 text-muted">{intro}</p> : null}
    </header>
  );
}
