"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Download, ExternalLink, Eye, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { FADE_UP_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";
import { Modal } from "./Modal";

export function ResumeBand() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="mx-auto max-w-5xl border-t border-hairline px-6 py-24"
    >
      <motion.div
        variants={FADE_UP_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="rounded-lg border border-hairline bg-surface p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-medium tracking-widest text-accent">
                06
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-tertiary">
                Curriculum Vitae · {profile.resume.fileSize}
              </span>
              <span className="font-mono text-xs text-tertiary">
                ({profile.resume.updatedAt})
              </span>
            </div>

            <h2
              id="resume-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-primary"
            >
              Downloadable Resume
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-secondary">
              {profile.resume.summary}
            </p>

            <ul className="mt-4 space-y-1.5 text-xs text-secondary sm:text-sm">
              {profile.resume.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3 md:flex-col md:items-stretch">
            <a
              href={profile.resume.url}
              download={profile.resume.fileName}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              <Download className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>

            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-hairline bg-canvas px-5 py-3 text-sm font-medium text-primary transition-colors hover:border-strong hover:bg-subtle"
            >
              <Eye className="h-4 w-4 text-secondary" strokeWidth={1.7} aria-hidden="true" />
              <span>Quick Preview</span>
            </button>
          </div>
        </div>
      </motion.div>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        titleId="resume-preview-title"
        headerMeta={`${profile.resume.fileName} · ${profile.resume.updatedAt}`}
        maxWidthClassName="max-w-4xl"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-accent" strokeWidth={1.7} aria-hidden="true" />
              <h3
                id="resume-preview-title"
                className="text-base font-semibold text-primary"
              >
                {profile.name} — Curriculum Vitae
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={profile.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-strong"
              >
                <span>Open in Tab</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              </a>

              <a
                href={profile.resume.url}
                download={profile.resume.fileName}
                className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-md border border-hairline bg-canvas">
            <iframe
              src={`${profile.resume.url}#view=FitH`}
              title={`${profile.name} Resume PDF Preview`}
              className="h-[66vh] w-full bg-white"
            />
          </div>
        </div>
      </Modal>
    </section>
  );
}
