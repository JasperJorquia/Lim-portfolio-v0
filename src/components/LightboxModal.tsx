"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { LIGHTBOX_IMAGE_VARIANTS, MODAL_BACKDROP_VARIANTS } from "@/lib/motion";

export interface LightboxSlide {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  meta: string;
  documentUrl?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onSelectIndex: (index: number | null) => void;
  ariaLabel: string;
}

export function LightboxModal({
  slides,
  activeIndex,
  onSelectIndex,
  ariaLabel,
}: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const current = activeIndex !== null ? slides[activeIndex] : null;
  const total = slides.length;

  useEffect(() => {
    if (activeIndex === null) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onSelectIndex(null);
      } else if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % total);
      } else if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [activeIndex, total, onSelectIndex]);

  const handlePrev = () => {
    if (activeIndex === null || total <= 1) return;
    onSelectIndex((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    if (activeIndex === null || total <= 1) return;
    onSelectIndex((activeIndex + 1) % total);
  };

  return (
    <AnimatePresence>
      {current && activeIndex !== null ? (
        <motion.div
          key="lightbox-overlay"
          variants={MODAL_BACKDROP_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => onSelectIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0f0f0e]/94 p-4 text-[#f4f3ef] backdrop-blur-sm sm:p-8"
        >
          {/* Top toolbar */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
          >
            <div className="font-mono text-xs tracking-widest text-[#a1a099]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
              <span className="mx-2 text-[#52524c]">|</span>
              <span>{current.meta}</span>
            </div>

            <div className="flex items-center gap-2">
              {current.documentUrl ? (
                <a
                  href={current.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#f4f3ef] transition-colors hover:border-white/30 hover:bg-white/10"
                >
                  <span>Open Full View</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                </a>
              ) : null}

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => onSelectIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#f4f3ef] transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Main image stage */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center gap-3 sm:gap-5"
          >
            {total > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous item"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#f4f3ef] transition-colors hover:border-white/35 hover:bg-white/10"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </button>
            ) : null}

            <div className="relative aspect-[4/3] max-h-[68vh] w-full max-w-3xl overflow-hidden rounded-lg border border-white/15 bg-[#181816]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  variants={LIGHTBOX_IMAGE_VARIANTS}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="relative h-full w-full"
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 768px"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {total > 1 ? (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next item"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#f4f3ef] transition-colors hover:border-white/35 hover:bg-white/10"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Caption bar */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="mx-auto flex w-full max-w-3xl flex-col items-center text-center"
          >
            <p className="text-sm font-medium text-[#f4f3ef] sm:text-base">
              {current.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#a1a099] sm:text-sm">
              {current.subtitle}
            </p>
            {total > 1 ? (
              <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[#7c7b74]">
                Use &larr; / &rarr; arrow keys to navigate · Esc to close
              </p>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
