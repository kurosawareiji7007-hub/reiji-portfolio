import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

export function EngineeringPhilosophy() {
  return (
    <Section labelledBy="philosophy-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Engineering Philosophy"
            title="How I Think About Engineering"
            titleId="philosophy-heading"
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
          {portfolio.philosophy.map((item, index) => (
            <StaggerItem key={item.title}>
              <article className="h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-accent/20 sm:p-8">
                <p className="font-mono text-xs text-accent/80">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {item.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
