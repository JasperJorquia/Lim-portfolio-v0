"use client";

import { motion } from "motion/react";
import { educationList } from "@/data/education";
import {
  FADE_UP_VARIANTS,
  STAGGER_CONTAINER_VARIANTS,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-5xl border-t border-hairline px-6 py-24"
    >
      <SectionHeader
        index="04"
        title="Education"
        id="education-heading"
        meta="Academic Record"
        subtitle="Formal academic foundation in web systems, relational databases, and software engineering."
      />

      <motion.ol
        variants={STAGGER_CONTAINER_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="relative space-y-10 pl-7 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-hairline sm:pl-9"
      >
        {educationList.map((item, idx) => (
          <motion.li
            key={item.id}
            variants={FADE_UP_VARIANTS}
            className="relative"
          >
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-7 flex h-[11px] w-[11px] items-center justify-center rounded-full border-2 bg-canvas sm:-left-9 ${
                idx === 0 ? "border-accent" : "border-strong"
              }`}
            />

            <article className="rounded-lg border border-hairline bg-surface p-6 transition-colors hover:border-strong">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-primary">
                  {item.degree}
                </h3>
                <span className="font-mono text-xs font-medium text-accent">
                  {item.period}
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-secondary">
                <span className="font-medium text-primary/90">
                  {item.institution}
                </span>
                <span className="text-tertiary" aria-hidden="true">
                  /
                </span>
                <span>{item.location}</span>
                {item.status ? (
                  <>
                    <span className="text-tertiary" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-xs text-tertiary">
                      {item.status}
                    </span>
                  </>
                ) : null}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-hairline pt-5 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
                    Relevant Coursework
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded border border-hairline bg-canvas px-2.5 py-1 text-xs text-secondary"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
                    Honors &amp; Achievements
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-secondary">
                    {item.honors.map((honor) => (
                      <li key={honor} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{honor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
