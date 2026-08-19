"use client";

import { ProjectCover } from "@/components/ProjectCover";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function FeaturedProject() {
  const project = portfolio.featuredProject;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % project.architecture.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [project.architecture.length, reduce]);

  return (
    <Section id="projects" labelledBy="projects-heading">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects with end-to-end ownership."
            titleId="projects-heading"
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <article className="group overflow-hidden rounded-[1.5rem] border border-white/8 bg-white/[0.03]">
            <ProjectCover
              image={project.image}
              eyebrow="Featured Project"
              title={project.title}
              featured
            />

            <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
              <div>
                <ul className="flex flex-wrap gap-2" aria-label="Project categories">
                  {project.category.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-accent/20 bg-accent/8 px-3 py-1 text-xs text-accent sm:text-sm"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {project.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border border-white/8 bg-black/20 p-5">
                  <p className="font-display text-lg font-semibold text-foreground">
                    {project.highlight}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {project.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2/80">
                  System architecture
                </p>
                <ol className="mt-4" aria-label="Architecture flow">
                  {project.architecture.map((node, index) => {
                    const isActive = active === index;
                    return (
                      <li key={node.id}>
                        <div
                          className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all duration-500 ${
                            isActive
                              ? "border-accent/35 bg-accent/10"
                              : "border-white/8 bg-white/[0.03]"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              isActive ? "bg-accent" : "bg-white/25"
                            }`}
                          />
                          <span className="text-sm text-foreground">
                            {node.label}
                          </span>
                        </div>
                        {index < project.architecture.length - 1 ? (
                          <div className="flex justify-start py-1 pl-6">
                            <motion.span
                              className="h-3 w-px bg-gradient-to-b from-accent/70 to-white/15"
                              animate={
                                reduce
                                  ? undefined
                                  : { opacity: active === index ? 1 : 0.35 }
                              }
                            />
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </article>
        </Reveal>

        <Stagger className="mt-6 grid gap-6 md:grid-cols-2">
          {portfolio.projects.map((item) => (
            <StaggerItem key={item.title}>
              <article className="group h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] transition-colors duration-300 hover:border-accent/25">
                <ProjectCover
                  image={item.image}
                  eyebrow={item.subtitle}
                  title={item.title}
                />
                <div className="p-5 sm:p-6">
                  <ul className="flex flex-wrap gap-1.5">
                    {item.category.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
