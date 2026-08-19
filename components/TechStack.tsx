import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

export function TechStack() {
  return (
    <Section labelledBy="stack-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Technical Stack"
            title="Languages, platforms, and architectural capabilities."
            description="A focused set of languages, platforms, and architectural capabilities used to design and ship complete products."
            titleId="stack-heading"
          />
        </Reveal>

        <div className="mt-12 space-y-8">
          {portfolio.techStack.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.04}>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  {group.category}
                </h3>
                <Stagger className="mt-3 flex flex-wrap gap-2.5" stagger={0.04}>
                  {group.items.map((item) => (
                    <StaggerItem key={item}>
                      <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-foreground/90 transition-colors duration-200 hover:border-accent/35 hover:bg-accent/10 hover:text-foreground">
                        {item}
                      </span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
