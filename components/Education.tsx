import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

export function Education() {
  return (
    <Section labelledBy="education-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic foundation."
            titleId="education-heading"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {portfolio.education.map((item, index) => (
            <Reveal key={item.school} delay={index * 0.08}>
              <article className="h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 sm:p-7">
                <p className="font-mono text-xs tracking-wide text-accent-2/85">
                  {item.period}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-foreground">
                  {item.school}
                </h3>
                <p className="mt-2 text-sm text-accent sm:text-base">
                  {item.credential}
                </p>
                {item.focus ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.focus}
                  </p>
                ) : null}
                {item.location ? (
                  <p className="mt-4 text-sm text-muted">{item.location}</p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
