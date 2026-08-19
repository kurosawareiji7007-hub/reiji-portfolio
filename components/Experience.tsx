import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Hands-on engineering across products and platforms."
            titleId="experience-heading"
          />
        </Reveal>

        <ol className="relative mt-12 space-y-8">
          <span
            className="absolute bottom-2 left-[5px] top-2 w-px bg-white/10"
            aria-hidden="true"
          />
          {portfolio.experience.map((item, index) => (
            <li key={`${item.role}-${item.organization}`} className="relative pl-8 sm:pl-10">
              <span
                className="absolute left-0 top-2 h-3 w-3 rounded-full border border-accent/60 bg-background"
                aria-hidden="true"
              />
              <Reveal delay={index * 0.08}>
                <article className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 sm:p-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                      {item.role}
                    </h3>
                    {item.period ? (
                      <p className="font-mono text-xs tracking-wide text-accent-2/85">
                        {item.period}
                      </p>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm text-accent sm:text-base">
                    {item.organization}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-foreground/80"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
