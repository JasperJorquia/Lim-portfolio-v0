"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Globe, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import type { SocialPlatform } from "@/data/types";
import { EDITORIAL_EASE, FADE_UP_VARIANTS, VIEWPORT_ONCE } from "@/lib/motion";
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { SectionHeader } from "./SectionHeader";

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "github":
      return <GitHubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" />;
    case "x":
      return <XIcon className="h-4 w-4" />;
    default:
      return <Globe className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = profile.contact.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    } catch {
      setCopied(false);
    }
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-5xl border-t border-hairline px-6 py-24"
    >
      <SectionHeader
        index="07"
        title="Contact"
        id="contact-heading"
        meta="Direct Channels"
      />

      <motion.div
        variants={FADE_UP_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="space-y-10"
      >
        <div className="max-w-2xl">
          <h3 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            {profile.contact.heading}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-secondary">
            {profile.contact.subtext}
          </p>
        </div>

        {/* Direct Email + One-Click Copy */}
        <div className="flex flex-col justify-between gap-4 rounded-lg border border-hairline bg-surface p-6 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-widest text-tertiary">
              Direct Email
            </p>
            <a
              href={`mailto:${profile.contact.email}`}
              className="mt-1.5 inline-flex max-w-full items-center gap-2.5 truncate text-lg font-semibold tracking-tight text-primary transition-colors hover:text-accent sm:text-xl"
            >
              <Mail className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.7} aria-hidden="true" />
              <span className="truncate">{profile.contact.email}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
              copied
                ? "border-accent bg-accent text-accent-foreground"
                : "border-hairline bg-canvas text-primary hover:border-strong hover:bg-subtle"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-secondary" strokeWidth={1.7} aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {profile.contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} (${social.handle})`}
              className="group flex items-center justify-between rounded-lg border border-hairline bg-surface p-4 transition-colors hover:border-strong"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-hairline bg-canvas text-secondary transition-colors group-hover:border-accent/40 group-hover:text-accent">
                  <SocialIcon platform={social.platform} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-primary">
                    {social.label}
                  </p>
                  <p className="truncate font-mono text-[11px] text-tertiary">
                    {social.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-tertiary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </motion.div>

      {/* Copy Feedback Toast */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed right-6 bottom-6 z-50"
      >
        <AnimatePresence>
          {copied ? (
            <motion.div
              key="copy-toast"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-md border border-strong bg-ink-solid px-4 py-2.5 text-xs font-medium text-ink-solid-foreground"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Email copied to clipboard</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
