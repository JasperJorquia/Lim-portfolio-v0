"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ExternalLink,
  Eye,
  Images,
  MapPin,
} from "lucide-react";
import {
  tourCertificates,
  tourJournals,
  tourOverview,
  tourPhotos,
} from "@/data/tour";
import {
  EDITORIAL_EASE,
  FADE_UP_VARIANTS,
  TAB_SPRING,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { JournalModal } from "./JournalModal";
import { LightboxModal, type LightboxSlide } from "./LightboxModal";
import { SectionHeader } from "./SectionHeader";

type TourTab = "journals" | "pictures" | "certificates";

const TOUR_TABS: {
  id: TourTab;
  label: string;
  count: number;
  icon: typeof BookOpen;
}[] = [
  { id: "journals", label: "Journals", count: tourJournals.length, icon: BookOpen },
  { id: "pictures", label: "Pictures", count: tourPhotos.length, icon: Images },
  {
    id: "certificates",
    label: "Certificates",
    count: tourCertificates.length,
    icon: Award,
  },
];

export function TourSection() {
  const [activeTab, setActiveTab] = useState<TourTab>("journals");
  const [journalIndex, setJournalIndex] = useState<number | null>(null);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [certIndex, setCertIndex] = useState<number | null>(null);

  const photoSlides: LightboxSlide[] = useMemo(
    () =>
      tourPhotos.map((photo) => ({
        id: photo.id,
        src: photo.src,
        alt: photo.alt,
        title: photo.location,
        subtitle: photo.caption,
        meta: photo.date,
      })),
    []
  );

  const certificateSlides: LightboxSlide[] = useMemo(
    () =>
      tourCertificates.map((cert) => ({
        id: cert.id,
        src: cert.imageSrc,
        alt: cert.imageAlt,
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.credentialNote}`,
        meta: cert.date,
        documentUrl: cert.documentUrl,
      })),
    []
  );

  return (
    <section
      id="tour"
      aria-labelledby="tour-heading"
      className="mx-auto max-w-5xl border-t border-hairline px-6 py-24"
    >
      <SectionHeader
        index="05"
        title="Educational Tour"
        id="tour-heading"
        meta="Field Immersion Archive"
        subtitle="Company visit reflections, curated photography, and workshop credentials organized in a focused tabbed archive."
      />

      {/* Tour overview banner */}
      <motion.div
        variants={FADE_UP_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mb-8 rounded-lg border border-hairline bg-surface p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <h3 className="text-lg font-semibold tracking-tight text-primary sm:text-xl">
              {tourOverview.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-accent">
              {tourOverview.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 font-mono text-xs text-secondary">
            <span className="inline-flex items-center gap-1.5 rounded border border-hairline bg-canvas px-2.5 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={1.7} aria-hidden="true" />
              <span>{tourOverview.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-hairline bg-canvas px-2.5 py-1.5">
              <Calendar className="h-3.5 w-3.5 text-accent" strokeWidth={1.7} aria-hidden="true" />
              <span>{tourOverview.dates}</span>
            </span>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-secondary">
          {tourOverview.summary}
        </p>
      </motion.div>

      {/* 3-Tab Framer Motion Switcher */}
      <div
        role="tablist"
        aria-label="Educational tour content tabs"
        className="mb-8 inline-flex w-full flex-wrap gap-1 rounded-lg border border-hairline bg-surface p-1 sm:w-auto"
      >
        {TOUR_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tour-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`tour-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`relative inline-flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-medium transition-colors sm:flex-initial sm:text-sm ${
                isActive
                  ? "text-accent-foreground"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="tour-tab-pill"
                  transition={TAB_SPRING}
                  className="absolute inset-0 rounded-md bg-accent"
                />
              ) : null}
              <Icon className="relative z-10 h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              <span className="relative z-10">{tab.label}</span>
              <span
                className={`relative z-10 font-mono text-[11px] ${
                  isActive ? "text-accent-foreground/80" : "text-tertiary"
                }`}
              >
                {String(tab.count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Area */}
      <AnimatePresence mode="wait">
        {activeTab === "journals" ? (
          <motion.div
            key="journals-panel"
            id="tour-panel-journals"
            role="tabpanel"
            aria-labelledby="tour-tab-journals"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-surface"
          >
            {tourJournals.map((entry, idx) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setJournalIndex(idx)}
                className="group grid w-full grid-cols-1 gap-4 p-6 text-left transition-colors hover:bg-canvas sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-3">
                  <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                    {entry.day}
                  </p>
                  <p className="mt-1 font-mono text-xs text-tertiary">
                    {entry.date}
                  </p>
                </div>

                <div className="sm:col-span-7">
                  <h4 className="text-base font-semibold tracking-tight text-primary transition-colors group-hover:text-accent">
                    {entry.company}
                  </h4>
                  <p className="mt-0.5 font-mono text-[11px] text-tertiary">
                    {entry.location}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {entry.summary}
                  </p>
                </div>

                <div className="flex items-center sm:col-span-2 sm:justify-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary transition-colors group-hover:text-accent">
                    <span>Read</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            ))}
          </motion.div>
        ) : null}

        {activeTab === "pictures" ? (
          <motion.div
            key="pictures-panel"
            id="tour-panel-pictures"
            role="tabpanel"
            aria-labelledby="tour-tab-pictures"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className={`grid grid-cols-1 gap-5 ${
              tourPhotos.length <= 2
                ? "sm:grid-cols-2"
                : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {tourPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setPhotoIndex(idx)}
                className="group overflow-hidden rounded-lg border border-hairline bg-surface text-left transition-colors hover:border-strong"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={
                      tourPhotos.length <= 2
                        ? "(max-width: 640px) 100vw, 480px"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                    }
                    style={
                      photo.objectPosition
                        ? { objectPosition: photo.objectPosition }
                        : undefined
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="line-clamp-2 text-xs leading-relaxed text-white">
                      {photo.caption}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-hairline px-3.5 py-3">
                  <span className="truncate text-xs font-medium text-primary">
                    {photo.location}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-tertiary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </button>
            ))}
          </motion.div>
        ) : null}

        {activeTab === "certificates" ? (
          <motion.div
            key="certificates-panel"
            id="tour-panel-certificates"
            role="tabpanel"
            aria-labelledby="tour-tab-certificates"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className={`grid grid-cols-1 gap-5 ${
              tourCertificates.length === 1
                ? "max-w-lg"
                : tourCertificates.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {tourCertificates.map((cert, idx) => (
              <article
                key={cert.id}
                className="group flex flex-col justify-between overflow-hidden rounded-lg border border-hairline bg-surface transition-colors hover:border-strong"
              >
                <button
                  type="button"
                  onClick={() => setCertIndex(idx)}
                  className="text-left"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-hairline bg-subtle">
                    <Image
                      src={cert.imageSrc}
                      alt={cert.imageAlt}
                      fill
                      sizes={
                        tourCertificates.length === 1
                          ? "(max-width: 640px) 100vw, 512px"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      }
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {cert.date}
                    </p>
                    <h4 className="mt-1.5 text-sm font-semibold leading-snug text-primary transition-colors group-hover:text-accent">
                      {cert.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-secondary">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-tertiary">
                      {cert.credentialNote}
                    </p>
                  </div>
                </button>

                <div className="flex items-center justify-between border-t border-hairline px-5 py-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setCertIndex(idx)}
                    className="inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-accent"
                  >
                    <Eye className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                    <span>Preview</span>
                  </button>

                  {cert.documentUrl ? (
                    <a
                      href={cert.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-secondary transition-colors hover:text-primary"
                    >
                      <span>View File</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Journal Reader Modal */}
      <JournalModal
        entries={tourJournals}
        activeIndex={journalIndex}
        onSelectIndex={setJournalIndex}
      />

      {/* Photo Gallery Lightbox */}
      <LightboxModal
        slides={photoSlides}
        activeIndex={photoIndex}
        onSelectIndex={setPhotoIndex}
        ariaLabel="Educational tour photo lightbox"
      />

      {/* Certificate Preview Lightbox */}
      <LightboxModal
        slides={certificateSlides}
        activeIndex={certIndex}
        onSelectIndex={setCertIndex}
        ariaLabel="Certificate preview lightbox"
      />
    </section>
  );
}
