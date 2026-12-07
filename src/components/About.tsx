"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { FADE_UP_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-5xl border-t border-hairline px-6 py-24"
    >
      <SectionHeader
        index="01"
        title="About Me"
        id="about-heading"
        meta="Profile & Intent"
      />

      <motion.div
        variants={FADE_UP_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12"
      >
        <figure className="md:col-span-4">
          <div className="rounded-lg border border-hairline bg-surface p-2">
            <div className="relative aspect-square w-full overflow-hidden rounded border border-hairline bg-white">
              <Image
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover object-top grayscale transition-all duration-500 ease-out hover:grayscale-0"
              />
            </div>
          </div>
          <figcaption className="mt-3 font-mono text-[11px] tracking-wider text-tertiary">
            {profile.portrait.caption}
          </figcaption>
        </figure>

        <div className="space-y-8 md:col-span-8">
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Background
            </h3>
            <p className="text-base leading-relaxed text-primary">
              {profile.about.background}
            </p>
          </div>

          <div className="border-t border-hairline pt-6 space-y-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Interests
            </h3>
            <p className="text-base leading-relaxed text-secondary">
              {profile.about.interests}
            </p>
          </div>

          <div className="border-t border-hairline pt-6 space-y-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Career Goals
            </h3>
            <p className="text-base leading-relaxed text-secondary">
              {profile.about.careerGoals}
            </p>
          </div>
        </div>
      </motion.div>

      <motion.dl
        variants={FADE_UP_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mt-14 grid grid-cols-1 divide-y divide-hairline rounded-lg border border-hairline bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {profile.quickMetadata.map((item) => (
          <div key={item.label} className="p-5">
            <dt className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
              {item.label}
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-primary">
              {item.value}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
