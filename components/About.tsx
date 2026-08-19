import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";
import { GraduationCap, MapPin, Radar, Sparkles } from "lucide-react";
import Image from "next/image";

const highlightIcons = [MapPin, GraduationCap, Sparkles, Radar];

export function About() {
  return (
    <Section id="about" labelledBy="about-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title={portfolio.about.heading}
            titleId="about-heading"
          />
        </Reveal>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5" delay={0.06}>
            <div className="relative mx-auto max-w-sm lg:sticky lg:top-28 lg:mx-0 lg:max-w-none">
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(142,180,255,0.16),transparent_70%)] blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/12">
                <Image
                  src={portfolio.photos.portrait}
                  alt={`Portrait of ${portfolio.name}`}
                  width={800}
                  height={1000}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/50 via-transparent to-white/5" />
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {portfolio.location}
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
                {portfolio.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {portfolio.about.highlights.map((item, index) => {
                  const Icon = highlightIcons[index] ?? Sparkles;
                  return (
                    <li
                      key={item.label}
                      className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4"
                    >
                      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-2/80">
                        <Icon size={13} aria-hidden="true" />
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm font-medium text-foreground">
                        {item.value}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.22}>
              <aside className="glass-panel mt-6 rounded-2xl p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2/80">
                  Also working across
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {portfolio.secondaryExpertise.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/8 bg-white/4 px-3 py-1.5 text-sm text-foreground/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
