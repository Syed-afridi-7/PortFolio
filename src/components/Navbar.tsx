"use client";

import { Sparkles } from "lucide-react";
import { CHAPTERS, PROFILE, type ChapterAct } from "@/data/portfolio";

export interface NavbarProps {
  activeChapterId: ChapterAct["id"];
  scrollProgress: number; // 0..1
  onNavigate: (chapterId: ChapterAct["id"]) => void;
}

export function Navbar({
  activeChapterId,
  scrollProgress,
  onNavigate,
}: NavbarProps) {
  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((Number.isFinite(scrollProgress) ? scrollProgress : 0) * 100))
  );

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#050507]/60 backdrop-blur-md border-b border-white/10">
      <nav
        aria-label="Primary portfolio navigation"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={() => onNavigate("couture")}
          className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-md px-1 py-1"
          aria-label={`${PROFILE.monogram} — Return to Couture act`}
        >
          <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-[0.18em] text-ivory leading-none group-hover:text-[#22D3EE] transition-colors">
            {PROFILE.monogram}
          </span>
          <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-white/55 border border-white/15 rounded px-1.5 py-0.5 leading-none">
            FASHION TECH
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <li key={chapter.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(chapter.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-2.5 lg:px-3 py-2 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-md ${
                    isActive
                      ? "text-ivory"
                      : "text-white/55 hover:text-ivory"
                  }`}
                >
                  <span>{chapter.indexLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-[#22D3EE] shadow-[0_0_8px_rgba(34,211,238,0.8)] opacity-100 scale-x-100"
                        : "bg-white/20 opacity-0 scale-x-50"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => onNavigate("craft")}
          className="inline-flex items-center gap-1.5 shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F5F0EB] bg-gradient-to-r from-[#9E1B32]/85 to-[#F4A7B9]/30 border border-[#F4A7B9]/55 shadow-[0_0_18px_rgba(244,167,185,0.22)] hover:border-[#F4A7B9] hover:from-[#9E1B32] hover:to-[#F4A7B9]/45 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A7B9]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F4A7B9]" aria-hidden="true" />
          <span>Inis Craft Store</span>
        </button>
      </nav>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#22D3EE] via-[#E84393] to-[#F4A7B9] transition-[width] duration-75 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}
