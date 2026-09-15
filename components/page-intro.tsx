type PageIntroProps = {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ index, eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="page-intro shell">
      <p className="page-index">{index}</p>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
      <p className="page-description">{description}</p>
    </section>
  );
}
