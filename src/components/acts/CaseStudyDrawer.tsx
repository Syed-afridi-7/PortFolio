"use client";

import { useEffect, useRef } from "react";
import { Cpu, Image as ImageIcon, Layers, Scissors, X } from "lucide-react";
import type { AccentToken, GallerySlot, LookbookProject } from "@/data/portfolio";

export interface CaseStudyDrawerProps {
  project: LookbookProject | null;
  onClose: () => void;
}

const ASPECT_CLASS_MAP: Record<GallerySlot["aspectRatio"], string> = {
  "3/4": "aspect-[3/4]",
  "4/5": "aspect-[4/5]",
  "16/10": "aspect-[16/10]",
};

const ACCENT_TEXT_CLASS: Record<AccentToken, string> = {
  crimson: "text-accent-blush",
  magenta: "text-accent-magenta",
  cyan: "text-accent-cyan",
  blush: "text-accent-blush",
  cobalt: "text-blue-300",
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (
          active === first ||
          !(active instanceof Node) ||
          !panelRef.current.contains(active)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        active === last ||
        !(active instanceof Node) ||
        !panelRef.current.contains(active)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#050507]/75 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-over panel */}
      <aside
        ref={panelRef}
        tabIndex={-1}
        data-lenis-prevent
        className="relative z-10 h-full w-full max-w-2xl overflow-y-auto bg-[#050507]/92 backdrop-blur-2xl border-l border-white/15 shadow-[-24px_0_80px_rgba(0,0,0,0.75)] flex flex-col focus:outline-none"
      >
        {/* Sticky top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#050507]/85 backdrop-blur-xl px-5 sm:px-8 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{
                backgroundColor: project.accentHex,
                boxShadow: `0 0 12px ${project.accentHex}`,
              }}
            />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-ivory">
              {project.index}
            </span>
            <span className="font-mono text-xs text-white/30">/</span>
            <span className="font-mono text-xs tracking-[0.14em] text-muted">
              {project.year}
            </span>
            <span className="hidden sm:inline font-mono text-xs text-white/30">
              /
            </span>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/75">
              {project.category}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-ivory/85 hover:border-white/40 hover:bg-white/10 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 sm:px-8 py-7 sm:py-9 space-y-8">
          <header>
            <p className="sm:hidden font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/75 mb-2">
              {project.category}
            </p>
            <h2
              id="case-study-drawer-title"
              className="font-display font-bold italic text-4xl sm:text-5xl leading-[0.98] text-ivory"
            >
              {project.title}
            </h2>
            <p
              className={`mt-2 font-mono text-xs uppercase tracking-[0.22em] ${ACCENT_TEXT_CLASS[project.accentToken]}`}
            >
              {project.subtitle}
            </p>
          </header>

          {/* Concept Notes */}
          <section aria-labelledby="concept-notes-heading">
            <h3
              id="concept-notes-heading"
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
            >
              Concept &amp; Engineering Notes
            </h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-ivory/90">
              {project.conceptNote}
            </p>
          </section>

          {/* Fabric & Silhouette Specs */}
          <section
            aria-label="Material and silhouette specifications"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          >
            <div className="glass-card bg-[#050507]/75 rounded-xl p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/75">
                <Layers className="w-3.5 h-3.5 text-accent-cyan" aria-hidden="true" />
                <span>Fabric Composition</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ivory/90">
                {project.fabricComposition}
              </p>
            </div>

            <div className="glass-card bg-[#050507]/75 rounded-xl p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/75">
                <Scissors className="w-3.5 h-3.5 text-accent-magenta" aria-hidden="true" />
                <span>Silhouette Architecture</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ivory/90">
                {project.silhouette}
              </p>
            </div>
          </section>

          {/* Software Pipeline */}
          <section aria-labelledby="software-pipeline-heading">
            <div className="flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-accent-cyan" aria-hidden="true" />
              <h3
                id="software-pipeline-heading"
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
              >
                Software Pipeline
              </h3>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.softwareTools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-xs text-ivory/90"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>

          {/* Gallery Slots */}
          <section aria-labelledby="gallery-plates-heading">
            <div className="flex items-center justify-between gap-2">
              <h3
                id="gallery-plates-heading"
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
              >
                Editorial &amp; Technical Plates
              </h3>
              <span className="font-mono text-[10px] tracking-[0.14em] text-ivory/60">
                {project.gallerySlots.length} SLOTS
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              {project.gallerySlots.map((slot) => {
                const aspectClass =
                  ASPECT_CLASS_MAP[slot.aspectRatio] ?? "aspect-[3/4]";

                return (
                  <figure
                    key={slot.id}
                    className="glass-card bg-[#050507]/70 rounded-2xl overflow-hidden border border-white/12"
                  >
                    <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                      {slot.src ? (
                        // eslint-disable-next-line @next/next/no-img-element -- supports arbitrary user-swapped local/external plate URLs
                        <img
                          src={slot.src}
                          alt={slot.label}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div
                          className="relative h-full w-full p-4 flex flex-col justify-between"
                          style={{ background: slot.placeholderGradient }}
                        >
                          {/* Subtle technical frame corners */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-white/35"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-white/35"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-white/35"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-white/35"
                          />

                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/80 bg-[#050507]/60 border border-white/15 rounded px-2 py-0.5">
                              {slot.aspectRatio} PLATE
                            </span>
                            <ImageIcon
                              className="w-4 h-4 text-ivory/60"
                              aria-hidden="true"
                            />
                          </div>

                          <div className="my-auto text-center px-2">
                            <p className="font-display italic text-xl text-ivory">
                              {slot.label}
                            </p>
                            <p className="mt-1.5 font-mono text-[10px] tracking-[0.08em] text-ivory/70">
                              Swap image in src/data/portfolio.ts
                            </p>
                          </div>

                          <div className="h-1 w-12 mx-auto rounded-full bg-white/20" />
                        </div>
                      )}
                    </div>

                    <figcaption className="p-3.5 border-t border-white/10 bg-[#050507]/85">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory">
                        {slot.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                        {slot.caption}
                      </p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
