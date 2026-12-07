"use client";

import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import type { TourJournalEntry } from "@/data/types";
import { Modal } from "./Modal";

interface JournalModalProps {
  entries: TourJournalEntry[];
  activeIndex: number | null;
  onSelectIndex: (index: number | null) => void;
}

export function JournalModal({
  entries,
  activeIndex,
  onSelectIndex,
}: JournalModalProps) {
  const entry = activeIndex !== null ? entries[activeIndex] : null;
  const hasPrev = activeIndex !== null && activeIndex > 0;
  const hasNext = activeIndex !== null && activeIndex < entries.length - 1;

  return (
    <Modal
      open={entry !== null}
      onClose={() => onSelectIndex(null)}
      titleId="journal-modal-title"
      headerMeta={entry ? `${entry.day} · ${entry.date}` : "Field Journal"}
      maxWidthClassName="max-w-2xl"
    >
      {entry && activeIndex !== null ? (
        <article className="space-y-6">
          <header className="space-y-2 border-b border-hairline pb-5">
            <h3
              id="journal-modal-title"
              className="text-xl font-semibold tracking-tight text-primary sm:text-2xl"
            >
              {entry.company}
            </h3>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-tertiary">
              <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={1.7} aria-hidden="true" />
              <span>{entry.location}</span>
            </p>
          </header>

          <div className="space-y-4 text-sm leading-relaxed text-secondary sm:text-base">
            {entry.reflection.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="rounded-lg border border-hairline bg-canvas p-5">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-accent">
              Key Learnings
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-primary">
              {entry.keyLearnings.map((learning) => (
                <li key={learning} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between border-t border-hairline pt-4">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && onSelectIndex(activeIndex - 1)}
              className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 py-2 text-xs font-medium text-primary transition-colors hover:border-strong disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              <span>Previous Entry</span>
            </button>

            <span className="font-mono text-xs text-tertiary">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(entries.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && onSelectIndex(activeIndex + 1)}
              className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 py-2 text-xs font-medium text-primary transition-colors hover:border-strong disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next Entry</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </article>
      ) : null}
    </Modal>
  );
}
