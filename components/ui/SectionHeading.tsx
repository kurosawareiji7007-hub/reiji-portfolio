export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  titleId?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-2/85 sm:text-xs">
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="font-display text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.7rem] lg:leading-[1.15]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
