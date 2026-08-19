import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

export function AreasOfInterest() {
  return (
    <Section labelledBy="interests-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Areas of Interest"
            title="Industries and technologies I want to go deeper in."
            titleId="interests-heading"
          />
        </Reveal>

        <Stagger className="mt-12 flex flex-wrap gap-3" stagger={0.05}>
          {portfolio.interests.map((interest, index) => (
            <StaggerItem key={interest}>
              <div
                className={`rounded-2xl border border-white/8 bg-white/[0.03] transition-colors duration-300 hover:border-accent/30 hover:bg-accent/10 ${
                  index === 0
                    ? "px-6 py-5 sm:px-8 sm:py-7"
                    : "px-5 py-4 sm:px-6"
                }`}
              >
                <p
                  className={`font-display font-semibold tracking-tight text-foreground ${
                    index === 0 ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"
                  }`}
                >
                  {interest}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
