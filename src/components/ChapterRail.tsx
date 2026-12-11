"use client";

import { CHAPTERS, type ChapterAct } from "@/data/portfolio";

export interface ChapterRailProps {
  activeChapterId: ChapterAct["id"];
  scrollProgress: number;
  onNavigate: (chapterId: ChapterAct["id"]) => void;
}

export function ChapterRail({
  activeChapterId,
  scrollProgress,
  onNavigate,
}: ChapterRailProps) {
  const clampedProgress = Math.min(
    100,
    Math.max(0, Math.round((Number.isFinite(scrollProgress) ? scrollProgress : 0) * 100))
  );

  return (
    <aside
      aria-label="Chapter progress rail"
      className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
    >
      <span className="font-mono text-[10px] tracking-[0.22em] text-white/60 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] tabular-nums mb-1">
        {String(clampedProgress).padStart(3, "0")}%
      </span>

      <nav aria-label="Story chapters" className="flex flex-col items-end gap-3">
        {CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeChapterId;

          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onNavigate(chapter.id)}
              aria-current={isActive ? "location" : undefined}
              aria-label={`Jump to ${chapter.indexLabel}: ${chapter.title}`}
              className="group flex items-center gap-2.5 py-0.5 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded px-1"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.2em] uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] transition-colors duration-200 ${
                  isActive
                    ? "text-[#F5F0EB]"
                    : "text-white/60 group-hover:text-ivory"
                }`}
              >
                {chapter.indexLabel}
              </span>

              <span className="relative flex items-center justify-center w-5 h-3">
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-300 ${
                    isActive ? "w-5 h-[2px]" : "w-2 h-[2px] bg-white/30 group-hover:w-3.5 group-hover:bg-white/65"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: chapter.accentHex,
                          boxShadow: `0 0 10px ${chapter.accentHex}`,
                        }
                      : undefined
                  }
                />
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: chapter.accentHex,
                      boxShadow: `0 0 8px ${chapter.accentHex}`,
                    }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
