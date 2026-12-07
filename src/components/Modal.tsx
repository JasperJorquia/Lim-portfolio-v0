"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { MODAL_BACKDROP_VARIANTS, MODAL_SURFACE_VARIANTS } from "@/lib/motion";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  maxWidthClassName?: string;
  headerMeta?: string;
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  titleId,
  maxWidthClassName = "max-w-2xl",
  headerMeta,
  children,
}: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="modal-overlay"
          variants={MODAL_BACKDROP_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            variants={MODAL_SURFACE_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(event) => event.stopPropagation()}
            className={`relative flex max-h-[88vh] w-full ${maxWidthClassName} flex-col overflow-hidden rounded-lg border border-hairline bg-surface text-primary`}
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5 sm:px-6">
              <span className="font-mono text-xs uppercase tracking-wider text-tertiary">
                {headerMeta ?? "Details"}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-canvas text-secondary transition-colors hover:border-strong hover:text-primary"
              >
                <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-6 sm:px-6">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
