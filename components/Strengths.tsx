import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";
import {
  Handshake,
  Lightbulb,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
} from "lucide-react";

const icons = [
  Sparkles,
  Lightbulb,
  Users,
  RefreshCcw,
  Target,
  ShieldCheck,
  Handshake,
  Workflow,
];

export function Strengths() {
  return (
    <Section labelledBy="strengths-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Strengths"
            title="How I show up in a team."
            titleId="strengths-heading"
          />
        </Reveal>

        <Stagger className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.strengths.map((strength, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <StaggerItem key={strength}>
                <div className="flex h-full items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 transition-colors duration-200 hover:border-accent/25 hover:bg-white/[0.05]">
                  <Icon
                    size={16}
                    className="shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-foreground">{strength}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
