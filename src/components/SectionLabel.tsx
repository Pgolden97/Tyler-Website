type SectionLabelProps = {
  kicker?: string;
  title: string;
  subtitle?: string;
};

export function SectionLabel({ kicker, title, subtitle }: SectionLabelProps) {
  return (
    <header className="section-label">
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2 className="chapter-title">{title}</h2>
      {subtitle ? <p className="chapter-sub">{subtitle}</p> : null}
    </header>
  );
}
