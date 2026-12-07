"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/types";
import { GitHubIcon } from "./BrandIcons";
import { Modal } from "./Modal";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <Modal
      open={project !== null}
      onClose={onClose}
      titleId="project-modal-title"
      headerMeta={
        project ? `${project.category} · ${project.year}` : "Project Details"
      }
      maxWidthClassName="max-w-2xl"
    >
      {project ? (
        <div className="space-y-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-hairline bg-subtle">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-cover"
            />
          </div>

          <div>
            <h3
              id="project-modal-title"
              className="text-xl font-semibold tracking-tight text-primary sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 border-t border-hairline pt-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-accent">
                Problem
              </h4>
              <p className="text-sm leading-relaxed text-secondary">
                {project.details.problem}
              </p>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-accent">
                Solution
              </h4>
              <p className="text-sm leading-relaxed text-secondary">
                {project.details.solution}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-hairline pt-5">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
              Role &amp; Responsibilities
            </h4>
            <p className="text-sm leading-relaxed text-primary">
              {project.details.role}
            </p>
          </div>

          {project.details.outcomes.length > 0 ? (
            <div className="space-y-2 border-t border-hairline pt-5">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
                Key Outcomes
              </h4>
              <ul className="space-y-1.5 text-sm text-secondary">
                {project.details.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="space-y-2.5 border-t border-hairline pt-5">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
              Tech Stack
            </h4>
            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-primary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-hairline pt-5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:border-strong hover:bg-subtle"
              >
                <GitHubIcon className="h-4 w-4 text-secondary" />
                <span>View Source</span>
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
