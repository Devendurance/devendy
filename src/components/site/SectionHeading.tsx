type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, id }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="annotation section-annotation">{eyebrow}</p>}
      <h2 id={id} className="pixel-title">{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
