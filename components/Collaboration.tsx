import { Container } from "@/components/ui/Container";
import { AppLink } from "@/components/ui/AppLink";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getTalkHref, portfolio } from "@/data/portfolio";

export function Collaboration() {
  const talkHref = getTalkHref();

  return (
    <Section labelledBy="collaboration-heading">
      <Container>
        <div className="overflow-hidden rounded-[1.75rem] border border-white/8 bg-gradient-to-br from-[#14182a] via-[#10131c] to-[#0c1018] px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-2/85 sm:text-xs">
              Collaboration
            </p>
            <h2
              id="collaboration-heading"
              className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
            >
              {portfolio.collaboration.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {portfolio.collaboration.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <p className="mt-8 text-sm font-medium text-foreground">I&apos;m open to:</p>
          <Stagger className="mt-4 flex flex-wrap gap-2.5" stagger={0.04}>
            {portfolio.collaboration.openTo.map((item) => (
              <StaggerItem key={item}>
                <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-foreground/90">
                  {item}
                </span>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.16} className="mt-8">
            <AppLink
              href={talkHref}
              className="inline-flex rounded-full bg-accent px-5 py-3 text-sm font-medium text-[#081018] transition-opacity hover:opacity-90"
            >
              Let&apos;s Talk
            </AppLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
