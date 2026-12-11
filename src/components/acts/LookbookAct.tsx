"use client";

import { ArrowUpRight, Layers } from "lucide-react";
import { LOOKBOOK_PROJECTS, type LookbookProject } from "@/data/portfolio";

export interface LookbookActProps {
  onSelectProject: (project: LookbookProject) => void;
}

export function LookbookAct({ onSelectProject }: LookbookActProps) {
  return (
    <section
      id="motion"
      aria-labelledby="lookbook-heading"
      className="relative min-h-screen flex items-center py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="w-full lg:w-[46%] lg:max-w-[640px]">
          <div data-reveal className="opacity-100">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-magenta">
              ACT 02 // 00:04–00:08 · SWEEPING SATIN KINETICS
            </p>
            <h2
              id="lookbook-heading"
              className="mt-3 font-display font-bold italic text-4xl sm:text-5xl leading-[1.02] tracking-tight text-ivory drop-shadow-[0_6px_24px_rgba(5,5,7,0.8)]"
            >
              Design Vision &amp; Editorial Lookbook
            </h2>
          </div>

          <blockquote
            data-reveal
            className="opacity-100 mt-5 glass-card bg-[#050507]/68 rounded-r-2xl rounded-l-md border-l-2 border-l-accent-magenta p-4 sm:p-5"
          >
            <p className="font-display italic text-xl sm:text-[22px] leading-relaxed text-ivory/90">
              &ldquo;Every silhouette begins as tension, grain, and geometry—calibrated in
              parametric 3D space so the physical garment moves with effortless,
              handcrafted warmth.&rdquo;
            </p>
          </blockquote>

          <div className="mt-7 space-y-4">
            {LOOKBOOK_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                data-reveal
                onClick={() => onSelectProject(project)}
                aria-label={`${project.index}: ${project.title} — Inspect Case Study`}
                className="opacity-100 group w-full text-left glass-card bg-[#050507]/70 rounded-2xl p-5 transition-all duration-300 hover:bg-[#050507]/85 hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-magenta focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: project.accentHex,
                        boxShadow: `0 0 12px ${project.accentHex}`,
                      }}
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/80">
                      {project.index}
                    </span>
                    <span className="font-mono text-[11px] text-white/35">
                      /
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted">
                      {project.year}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/70 border border-white/10 bg-white/[0.04] rounded-full px-2.5 py-0.5">
                    {project.category}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold italic text-2xl sm:text-3xl text-ivory group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-ivory/75">
                      {project.subtitle}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/80 group-hover:text-accent-magenta transition-colors">
                    <span className="hidden sm:inline">Inspect Case Study</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2">
                  <Layers
                    className="w-3.5 h-3.5 mt-0.5 shrink-0 text-ivory/70"
                    aria-hidden="true"
                  />
                  <span className="text-xs leading-snug text-ivory/85">
                    {project.silhouette}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.softwareTools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-white/10 bg-[#050507]/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-ivory/80"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <span className="sm:hidden font-mono text-[10px] uppercase tracking-[0.16em] text-accent-magenta">
                    Inspect Case Study
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
