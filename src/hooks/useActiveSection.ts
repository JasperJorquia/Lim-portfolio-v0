"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the currently visible section ID for sticky navigation scroll-spy.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (visibleMap.size > 0) {
          // Pick the section closest to the top of the viewport among currently intersecting ones
          let bestId = "";
          let bestTop = Number.POSITIVE_INFINITY;

          for (const id of visibleMap.keys()) {
            const el = document.getElementById(id);
            if (!el) continue;
            const rect = el.getBoundingClientRect();
            const distance = Math.abs(rect.top - 96);
            if (distance < bestTop) {
              bestTop = distance;
              bestId = id;
            }
          }

          if (bestId) {
            setActiveId(bestId);
          }
        } else if (window.scrollY < 160) {
          setActiveId("");
        }
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 140) {
        setActiveId("");
      }
    };

    window.addEventListener("scroll", handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopReset);
    };
  }, [sectionIds]);

  return activeId;
}
