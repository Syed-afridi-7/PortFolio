"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export interface HeroActProps {
  onExploreTech: () => void;
  onVisitCraft: () => void;
}

interface MagneticButtonProps {
  onClick: () => void;
  className: string;
  children: ReactNode;
  ariaLabel?: string;
}

function MagneticButton({
  onClick,
  className,
  children,
  ariaLabel,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isMagneticEnabled, setIsMagneticEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapability = () => {
      setIsMagneticEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    updateCapability();
    pointerQuery.addEventListener("change", updateCapability);
    motionQuery.addEventListener("change", updateCapability);

    return () => {
      pointerQuery.removeEventListener("change", updateCapability);
      motionQuery.removeEventListener("change", updateCapability);
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (!isMagneticEnabled || !buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = ((event.clientX - centerX) / (rect.width / 2)) * 6;
      const deltaY = ((event.clientY - centerY) / (rect.height / 2)) * 6;

      setOffset({
        x: Math.max(-6, Math.min(6, Number(deltaX.toFixed(2)))),
        y: Math.max(-6, Math.min(6, Number(deltaY.toFixed(2)))),
      });
    },
    [isMagneticEnabled]
  );

  const resetOffset = useCallback(() => {
    setOffset((prev) => (prev.x === 0 && prev.y === 0 ? prev : { x: 0, y: 0 }));
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetOffset}
      onPointerCancel={resetOffset}
      onBlur={resetOffset}
      style={
        isMagneticEnabled
          ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
          : undefined
      }
      className={`transition-[transform,color,background-color,border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none ${className}`}
    >
      {children}
    </button>
  );
}

export function HeroAct({ onExploreTech, onVisitCraft }: HeroActProps) {
  return (
    <section
      id="couture"
      aria-labelledby="hero-headline"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="w-full lg:w-[46%] lg:max-w-[640px]">
          <div
            data-reveal
            className="opacity-100 inline-flex items-center gap-3 rounded-full bg-[#050507]/70 backdrop-blur-md border border-white/15 px-3.5 py-1.5"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.85)]"
            />
            <span className="font-mono text-xs tracking-[0.24em] uppercase text-accent-cyan">
              {PROFILE.personaSubtitle}
            </span>
          </div>

          <h1
            id="hero-headline"
            data-reveal
            className="opacity-100 mt-5 font-display font-bold italic text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-ivory drop-shadow-[0_6px_28px_rgba(5,5,7,0.85)]"
          >
            {PROFILE.heroTitle}
          </h1>

          <div
            data-reveal
            className="opacity-100 mt-6 glass-card bg-[#050507]/68 rounded-2xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            <p className="text-base sm:text-[17px] leading-relaxed text-ivory/90">
              {PROFILE.bio}
            </p>
            <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-ivory/75">
              <span>{PROFILE.education.degree}</span>
              <span className="text-accent-cyan/90">
                CLO 3D · Parametric CAD · Craft
              </span>
            </div>
          </div>

          <div
            data-reveal
            className="opacity-100 mt-7 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              onClick={onExploreTech}
              className="group inline-flex items-center gap-2.5 rounded-full bg-ivory px-6 py-3.5 text-sm font-semibold tracking-wide text-obsidian shadow-[0_12px_32px_rgba(245,240,235,0.16)] hover:bg-accent-cyan hover:text-obsidian focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <span>Explore Fashion Tech</span>
              <ArrowDownRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              onClick={onVisitCraft}
              className="group inline-flex items-center gap-2 rounded-full bg-[#050507]/75 backdrop-blur-xl px-5 py-3.5 text-sm font-medium tracking-wide text-ivory border border-[#F4A7B9]/65 shadow-[0_0_24px_rgba(244,167,185,0.18)] hover:border-accent-blush hover:bg-[#9E1B32]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <Sparkles
                className="w-4 h-4 text-accent-blush transition-transform duration-200 group-hover:rotate-12 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <span>Visit Inis Craft Store</span>
            </MagneticButton>
          </div>

          <div
            data-reveal
            className="opacity-100 mt-10 flex items-center gap-4"
            aria-label="Scroll down to explore portfolio acts"
          >
            <div
              aria-hidden="true"
              className="relative flex flex-col items-center h-12 w-4 justify-start"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse motion-reduce:animate-none" />
              <span className="mt-1 w-px flex-1 bg-gradient-to-b from-accent-cyan/80 via-ivory/45 to-transparent animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-ivory/80">
                Scroll to Unfold
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-muted mt-0.5">
                ACT 01 // 00:00–00:04 · FLOATING GOWN
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
