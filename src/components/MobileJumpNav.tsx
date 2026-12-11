"use client";

import { CHAPTERS, type ChapterAct } from "@/data/portfolio";

export interface MobileJumpNavProps {
  activeChapterId: ChapterAct["id"];
  onNavigate: (chapterId: ChapterAct["id"]) => void;
}

export function MobileJumpNav({
  activeChapterId,
  onNavigate,
}: MobileJumpNavProps) {
  const activeChapter =
    CHAPTERS.find((chapter) => chapter.id === activeChapterId) ?? CHAPTERS[0];
  const activeWord = activeChapter.indexLabel.replace(/^\d+\s+/, "");

  return (
    <nav
      aria-label="Mobile chapter navigation"
      className="md:hidden fixed bottom-4 inset-x-4 z-30 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto max-w-full flex items-center gap-1 bg-[#050507]/80 backdrop-blur-xl border border-white/15 rounded-full px-2 py-1.5 shadow-2xl">
        <div className="flex items-center gap-1">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigate(chapter.id)}
                aria-current={isActive ? "location" : undefined}
                aria-label={`Jump to ${chapter.indexLabel}`}
                className={`min-w-[40px] h-10 px-2 rounded-full font-mono text-xs tracking-wider transition-all flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  isActive
                    ? "bg-white/15 text-[#F5F0EB] border"
                    : "text-white/55 hover:text-ivory"
                }`}
                style={
                  isActive
                    ? {
                        borderColor: chapter.accentHex,
                        boxShadow: `0 0 12px ${chapter.accentHex}40`,
                      }
                    : undefined
                }
              >
                {chapter.shortLabel}
              </button>
            );
          })}
        </div>

        <div
          className="h-5 w-px bg-white/15 mx-0.5 shrink-0"
          aria-hidden="true"
        />

        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] tracking-[0.16em] uppercase text-[#F5F0EB] bg-white/5 border truncate max-w-[96px]"
          style={{ borderColor: `${activeChapter.accentHex}66` }}
        >
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: activeChapter.accentHex }}
          />
          <span className="truncate">{activeWord}</span>
        </span>
      </div>
    </nav>
  );
}
