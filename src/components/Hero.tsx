"use client";

import { motion } from "motion/react";
import { ArrowDownRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { EDITORIAL_EASE } from "@/lib/motion";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto max-w-5xl px-6 pt-20 pb-24 sm:pt-28 sm:pb-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-xs tracking-wide text-primary">
              {profile.availability}
            </span>
          </div>

          <span className="hidden font-mono text-xs uppercase tracking-widest text-tertiary sm:inline">
            {profile.location}
          </span>
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent sm:text-sm">
          {profile.role}
        </p>

        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-primary sm:text-5xl lg:text-[3.5rem]">
          {profile.name}
          <span className="mt-2 block font-normal text-secondary">
            {profile.headline}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          {profile.valueProposition}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            <span>View Projects</span>
            <ArrowDownRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </a>

          <a
            href={profile.resume.url}
            download={profile.resume.fileName}
            className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-5 py-3 text-sm font-medium text-primary transition-colors hover:border-strong hover:bg-subtle"
          >
            <Download className="h-4 w-4 text-secondary" strokeWidth={1.7} aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-3 sm:gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
              Discipline
            </p>
            <p className="mt-1 text-sm font-medium text-primary">
              Frontend Systems &amp; AI Automation
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
              Core Stack
            </p>
            <p className="mt-1 text-sm font-medium text-primary">
              Next.js · TypeScript · MySQL · Claude
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
              Portfolio Index
            </p>
            <p className="mt-1 font-mono text-sm text-secondary">
              01 About — 07 Contact
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
