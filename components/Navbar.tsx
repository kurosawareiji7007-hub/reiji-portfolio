"use client";

import { getTalkHref, portfolio } from "@/data/portfolio";
import { AppLink } from "@/components/ui/AppLink";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const talkHref = getTalkHref();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-white/8 bg-[#07080d]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-8 lg:px-10"
        aria-label="Primary"
      >
        <Link
          href="/"
          className="font-display text-[15px] font-semibold tracking-tight text-foreground sm:text-base"
        >
          {portfolio.name}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {portfolio.nav.map((link) => (
            <li key={link.href}>
              <AppLink
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </AppLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <AppLink
            href={talkHref}
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-[#081018] transition-opacity hover:opacity-90 sm:inline-flex"
            aria-label="Let's Talk"
          >
            Let&apos;s Talk
          </AppLink>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            className="border-t border-white/8 bg-[#07080d]/95 lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col gap-1 px-5 py-4 sm:px-8">
              {portfolio.nav.map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={link.href}
                    className="block rounded-lg px-3 py-3 text-base text-foreground/90 hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
              <li className="pt-2">
                <AppLink
                  href={talkHref}
                  className="inline-flex w-full items-center justify-center rounded-full bg-accent px-4 py-3 text-sm font-medium text-[#081018]"
                  onClick={() => setOpen(false)}
                >
                  Let&apos;s Talk
                </AppLink>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
