"use client";

import { SystemGraph } from "@/components/SystemGraph";
import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { portfolio, roleLine } from "@/data/portfolio";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-page-grid" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-violet/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 top-6 hidden w-[32rem] opacity-[0.16] lg:block">
        <SystemGraph />
      </div>

      <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
        <div>
          <motion.h1
            id="hero-heading"
            className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.05, ease }}
          >
            {portfolio.name}
          </motion.h1>

          <motion.p
            className="mt-4 max-w-xl text-base text-accent sm:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.12, ease }}
          >
            {roleLine}
          </motion.p>

          <motion.p
            className="mt-6 max-w-xl text-xl font-medium leading-snug text-foreground sm:text-2xl lg:text-[1.7rem] lg:leading-snug"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.18, ease }}
          >
            {portfolio.hero.statement}
          </motion.p>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.24, ease }}
          >
            {portfolio.hero.paragraph}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.3, ease }}
          >
            <AppLink
              href="/#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-[#081018] transition-opacity hover:opacity-90"
            >
              View My Work
              <ArrowRight size={16} />
            </AppLink>
            <AppLink
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/4 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-white/20 hover:bg-white/7"
            >
              Contact Me
            </AppLink>
          </motion.div>

          <motion.p
            className="mt-8 inline-flex items-center gap-2 text-sm text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.4 }}
          >
            <MapPin size={15} className="text-accent" aria-hidden="true" />
            {portfolio.location} · {portfolio.availability}
          </motion.p>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-[28rem]"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.2, ease }}
        >
          <HeroPortrait />
        </motion.div>
      </Container>
    </section>
  );
}

function HeroPortrait() {
  return (
    <div className="relative px-4 pb-10 pt-6 sm:px-6">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(142,180,255,0.22),transparent_68%)] blur-2xl" />

      <div
        className="pointer-events-none absolute inset-2 rounded-[2rem] border border-dashed border-accent/25 sm:inset-1"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-6 translate-x-3 translate-y-3 rounded-[1.7rem] border border-accent/20 sm:translate-x-4 sm:translate-y-4"
        aria-hidden="true"
      />

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full orbit-spin"
        viewBox="0 0 360 440"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="18"
          width="324"
          height="404"
          rx="36"
          fill="none"
          stroke="rgba(110,231,242,0.16)"
          strokeDasharray="3 12"
        />
        <circle cx="180" cy="18" r="3.5" fill="#8eb4ff" />
        <circle cx="342" cy="220" r="3.5" fill="#6ee7f2" />
        <circle cx="180" cy="422" r="3.5" fill="#b5a4ff" />
        <circle cx="18" cy="220" r="3.5" fill="#8eb4ff" />
      </svg>

      <div className="relative overflow-hidden rounded-[1.65rem] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <Image
          src={portfolio.photos.hero}
          alt={`${portfolio.name} in a workspace, Software Architect and AI Engineer`}
          width={900}
          height={1100}
          priority
          className="aspect-[4/5] w-full object-cover object-[center_18%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/55 via-transparent to-white/5" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15" />
      </div>

      <div className="absolute left-1 top-10 z-10 sm:-left-2 sm:top-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0c1018]/80 px-3 py-1.5 text-xs text-foreground shadow-lg backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available remotely
        </div>
      </div>

      <div className="absolute bottom-2 right-1 z-10 sm:-bottom-1 sm:-right-3">
        <div className="rounded-2xl border border-white/12 bg-[#0c1018]/85 px-4 py-3 shadow-xl backdrop-blur-md">
          <p className="font-display text-sm font-semibold text-foreground">
            Software Architect
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <MapPin size={12} className="text-accent" aria-hidden="true" />
            {portfolio.location}
          </p>
        </div>
      </div>
    </div>
  );
}
