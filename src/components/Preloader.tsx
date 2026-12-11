"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export interface PreloaderProps {
  progress: number; // 0..100
  isReady: boolean;
}

export function Preloader({ progress, isReady }: PreloaderProps) {
  const [isMounted, setIsMounted] = useState(!isReady);

  useEffect(() => {
    if (!isReady) {
      setIsMounted(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsMounted(false);
    }, 750);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isReady]);

  if (!isMounted) {
    return null;
  }

  const clampedProgress = Math.min(
    100,
    Math.max(0, Math.round(Number.isFinite(progress) ? progress : 0))
  );

  return (
    <div
      role={isReady ? undefined : "status"}
      aria-live={isReady ? undefined : "polite"}
      aria-hidden={isReady ? "true" : undefined}
      className={`fixed inset-0 z-50 bg-[#050507] flex flex-col items-center justify-center px-6 transition-opacity duration-700 ${
        isReady ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-xs flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-1.5">
          <span className="font-display text-4xl sm:text-5xl font-semibold tracking-[0.22em] text-ivory select-none">
            {PROFILE.monogram}
          </span>
          <span className="font-mono text-[10px] tracking-[0.34em] uppercase text-white/60">
            FASHION TECH ATELIER
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Loading 3D atelier frames"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clampedProgress}
          className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden"
        >
          <div
            className="h-full bg-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.85)] transition-[width] duration-150 ease-out"
            style={{ width: `${clampedProgress}%` }}
          />
        </div>

        <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-[0.2em] uppercase">
          <span className="text-white/60">CALIBRATING 3D ATELIER</span>
          <span className="tabular-nums text-[#22D3EE]">
            {String(clampedProgress).padStart(3, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
}
