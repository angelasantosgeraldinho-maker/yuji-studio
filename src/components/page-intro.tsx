type PageIntroProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
};

export function PageIntro({ eyebrow, title, accent, description }: PageIntroProps) {
  return (
    <header className="border-b border-border">
      <div className="section-shell py-16 md:py-24">
        <p className="eyebrow enter-up">{eyebrow}</p>
        <h1 className="display-title section-heading enter-up mt-6">
          {title}{accent && <> <em className="text-primary">{accent}</em></>}
        </h1>
        <p className="enter-up enter-delay mt-7 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">{description}</p>
      </div>
    </header>
  );
}
