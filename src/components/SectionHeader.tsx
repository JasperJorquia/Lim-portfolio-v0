"use client";

import { motion } from "motion/react";
import { FADE_UP_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";

interface SectionHeaderProps {
  index: string;
  title: string;
  id: string;
  subtitle?: string;
  meta?: string;
}

export function SectionHeader({
  index,
  title,
  id,
  subtitle,
  meta,
}: SectionHeaderProps) {
  return (
    <motion.header
      variants={FADE_UP_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="mb-12 border-b border-hairline pb-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs font-medium tracking-widest text-accent">
            {index}
          </span>
          <h2
            id={id}
            className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
          >
            {title}
          </h2>
        </div>
        {meta ? (
          <span className="font-mono text-xs uppercase tracking-wider text-tertiary">
            {meta}
          </span>
        ) : null}
      </div>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </motion.header>
  );
}
