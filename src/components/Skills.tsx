"use client";

import { motion } from "motion/react";
import { skillCategories } from "@/data/skills";
import {
  FADE_UP_VARIANTS,
  STAGGER_CONTAINER_VARIANTS,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-5xl border-t border-hairline px-6 py-24"
    >
      <SectionHeader
        index="02"
        title="Skills"
        id="skills-heading"
        meta="4 Core Domains"
        subtitle="Organized by capability area rather than arbitrary percentages—focused on tools I actively build and ship with."
      />

      <motion.div
        variants={STAGGER_CONTAINER_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {skillCategories.map((category) => (
          <motion.article
            key={category.id}
            variants={FADE_UP_VARIANTS}
            className="flex flex-col justify-between rounded-lg border border-hairline bg-surface p-6 transition-colors hover:border-strong"
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                <h3 className="text-base font-semibold tracking-tight text-primary">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-tertiary">
                  {category.index} · {category.skills.length}{" "}
                  {category.skills.length === 1 ? "tool" : "tools"}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-secondary">
                {category.description}
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label={category.title}>
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded border border-hairline bg-canvas px-3 py-1.5 font-mono text-xs text-primary transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
