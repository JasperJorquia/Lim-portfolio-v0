"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { EDITORIAL_EASE, TAB_SPRING } from "@/lib/motion";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "tour", label: "Tour" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-primary"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-hairline bg-surface font-mono text-xs font-medium text-primary transition-colors group-hover:border-accent group-hover:text-accent">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-primary"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={TAB_SPRING}
                    className="absolute inset-x-3 -bottom-[17px] h-[2px] bg-accent"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href={profile.resume.url}
            download={profile.resume.fileName}
            className="hidden items-center gap-2 rounded-md bg-accent px-3.5 py-2 text-xs font-medium tracking-wide text-accent-foreground transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-secondary transition-colors hover:border-strong hover:text-primary md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-black/35 backdrop-blur-[1px] md:hidden"
            />
            <motion.nav
              key="mobile-drawer"
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="relative z-40 border-b border-hairline bg-surface px-6 py-5 md:hidden"
            >
              <ul className="flex flex-col divide-y divide-hairline">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between py-3.5 text-sm transition-colors ${
                          isActive
                            ? "font-medium text-accent"
                            : "text-primary hover:text-accent"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-tertiary">
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 border-t border-hairline pt-4">
                <a
                  href={profile.resume.url}
                  download={profile.resume.fileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  <Download className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
