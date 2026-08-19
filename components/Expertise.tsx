import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";
import {
  Brain,
  Code2,
  Gamepad2,
  Layers,
  Smartphone,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

const icons: Record<(typeof portfolio.expertise)[number]["icon"], LucideIcon> = {
  architecture: Layers,
  ai: Brain,
  fullstack: Code2,
  mobile: Smartphone,
  game: Gamepad2,
  blockchain: Waypoints,
};

export function Expertise() {
  return (
    <Section id="expertise" labelledBy="expertise-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Core Expertise"
            title="A systems view of product engineering."
            description="I work across the layers that make intelligent products real—from architecture and AI to mobile, games, and decentralized infrastructure."
            titleId="expertise-heading"
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.expertise.map((item) => {
            const Icon = icons[item.icon];
            return (
              <StaggerItem key={item.title}>
                <article className="group h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-white/[0.05] sm:p-7">
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-accent/10 text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
