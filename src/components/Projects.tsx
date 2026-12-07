"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, projects } from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/data/types";
import {
  EDITORIAL_EASE,
  FADE_UP_VARIANTS,
  TAB_SPRING,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { GitHubIcon } from "./BrandIcons";
import { ProjectModal } from "./ProjectModal";
import { SectionHeader } from "./SectionHeader";

type FilterValue = "All" | ProjectCategory;

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      All: projects.length,
      "Web Apps": 0,
      Academic: 0,
      "AI & Automation": 0,
    };
    for (const p of projects) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-5xl border-t border-hairline px-6 py-24"
    >
      <SectionHeader
        index="03"
        title="Projects"
        id="projects-heading"
        meta={`${projects.length} Selected Builds`}
        subtitle="Filter by focus area and click any project card to inspect the problem, solution, role, and full technical stack."
      />

      <motion.div
        variants={FADE_UP_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap items-center gap-2"
      >
        {projectCategories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`relative inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                isActive
                  ? "border-accent text-accent-foreground"
                  : "border-hairline bg-surface text-secondary hover:border-strong hover:text-primary"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={TAB_SPRING}
                  className="absolute inset-0 -z-0 rounded-[5px] bg-accent"
                />
              ) : null}
              <span className="relative z-10">{category}</span>
              <span
                className={`relative z-10 font-mono text-[11px] ${
                  isActive ? "text-accent-foreground/80" : "text-tertiary"
                }`}
              >
                {String(counts[category]).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-hairline bg-surface transition-colors hover:border-strong"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="flex flex-1 flex-col text-left focus-visible:-outline-offset-2"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-subtle">
                  <Image
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-tertiary">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-primary transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-secondary">
                    {project.summary}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </button>

              <div className="flex items-center justify-between border-t border-hairline px-6 py-3.5 text-xs">
                <div className="flex items-center gap-4">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-primary transition-colors hover:text-accent"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-primary"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="font-mono text-[11px] uppercase tracking-wider text-tertiary transition-colors hover:text-accent"
                >
                  Case Study &rarr;
                </button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
