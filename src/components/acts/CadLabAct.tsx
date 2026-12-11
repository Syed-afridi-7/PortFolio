"use client";

import { useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import {
  Box,
  Crosshair,
  FlaskConical,
  Ruler,
  Scissors,
  SlidersHorizontal,
} from "lucide-react";
import { CAD_LAB } from "@/data/portfolio";

type TechPackTab = "pom" | "construction";

const TAB_ORDER: readonly TechPackTab[] = ["pom", "construction"];

const PILLAR_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  "apparel-cad": Box,
  "textile-science": FlaskConical,
  "garment-production": SlidersHorizontal,
};

function HudCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-accent-cyan/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-accent-cyan/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-accent-cyan/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-accent-cyan/70"
      />
    </>
  );
}

export function CadLabAct() {
  const [activeTab, setActiveTab] = useState<TechPackTab>("pom");
  const tabRefs = useRef<Record<TechPackTab, HTMLButtonElement | null>>({
    pom: null,
    construction: null,
  });
  const { pillars, techPack } = CAD_LAB;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentTab: TechPackTab
  ) => {
    const currentIndex = TAB_ORDER.indexOf(currentTab);
    let nextIndex = -1;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % TAB_ORDER.length;
        break;
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = TAB_ORDER.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = TAB_ORDER[nextIndex];
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  return (
    <section
      id="cad-lab"
      aria-labelledby="cad-lab-heading"
      className="relative min-h-screen flex items-center py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="w-full lg:w-[46%] lg:max-w-[640px]">
          {/* Blueprint Telemetry Header */}
          <div data-reveal className="opacity-100">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-md border border-accent-cyan/35 bg-[#050507]/75 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
              <Crosshair className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>ACT 03 // 00:08–00:12</span>
              <span className="text-accent-cyan/40">|</span>
              <span className="text-ivory/90">{techPack.styleCode}</span>
            </div>

            <h2
              id="cad-lab-heading"
              className="mt-4 font-display font-bold italic text-4xl sm:text-5xl leading-[1.02] tracking-tight text-ivory drop-shadow-[0_6px_24px_rgba(5,5,7,0.85)]"
            >
              Parametric CAD &amp; Textile Engineering
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ivory/80">
              {techPack.garmentName} — {techPack.fabrication}.
            </p>
          </div>

          {/* 3 Capability Pillars */}
          <div className="mt-7 space-y-3.5">
            {pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] ?? Box;

              return (
                <article
                  key={pillar.id}
                  data-reveal
                  className="opacity-100 relative glass-card bg-[#050507]/72 border border-accent-cyan/30 hover:border-accent-cyan/60 transition-colors rounded-xl p-4 sm:p-5"
                >
                  <HudCorners />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon
                        className="w-4 h-4 text-accent-cyan shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
                        {pillar.code}
                      </span>
                    </div>

                    <span className="rounded-full border border-accent-cyan/35 bg-accent-cyan/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-accent-cyan">
                      {pillar.metrics}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display font-bold text-xl sm:text-2xl text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-ivory/80">
                    {pillar.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {pillar.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-accent-cyan/20 bg-[#050507]/85 px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-ivory/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Tech Pack & Spec Preview */}
          <div
            data-reveal
            className="opacity-100 relative mt-6 glass-card bg-[#050507]/78 border border-accent-cyan/35 rounded-xl overflow-hidden"
          >
            <HudCorners />

            {/* Telemetry Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-accent-cyan/20 bg-accent-cyan/[0.06] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
              <div className="flex items-center gap-2 text-accent-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
                <span>TECH PACK PREVIEW // {techPack.styleCode}</span>
              </div>
              <div className="flex items-center gap-3 text-ivory/75">
                <span>{techPack.season}</span>
                <span className="text-accent-cyan/40">•</span>
                <span>UNIT: {techPack.unit.toUpperCase()}</span>
              </div>
            </div>

            {/* Tab Controls */}
            <div
              role="tablist"
              aria-label="Tech pack specifications"
              className="grid grid-cols-2 border-b border-white/10 bg-[#050507]/60 p-1.5 gap-1.5"
            >
              <button
                ref={(el) => {
                  tabRefs.current.pom = el;
                }}
                id="tab-pom"
                type="button"
                role="tab"
                tabIndex={activeTab === "pom" ? 0 : -1}
                aria-selected={activeTab === "pom"}
                aria-controls="panel-pom"
                onClick={() => setActiveTab("pom")}
                onKeyDown={(event) => handleTabKeyDown(event, "pom")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                  activeTab === "pom"
                    ? "bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/45 shadow-[0_0_16px_rgba(34,211,238,0.14)]"
                    : "text-ivory/70 hover:text-ivory border border-transparent hover:bg-white/[0.04]"
                }`}
              >
                <Ruler className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Measurement Specs (POM)</span>
              </button>

              <button
                ref={(el) => {
                  tabRefs.current.construction = el;
                }}
                id="tab-construction"
                type="button"
                role="tab"
                tabIndex={activeTab === "construction" ? 0 : -1}
                aria-selected={activeTab === "construction"}
                aria-controls="panel-construction"
                onClick={() => setActiveTab("construction")}
                onKeyDown={(event) => handleTabKeyDown(event, "construction")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                  activeTab === "construction"
                    ? "bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/45 shadow-[0_0_16px_rgba(34,211,238,0.14)]"
                    : "text-ivory/70 hover:text-ivory border border-transparent hover:bg-white/[0.04]"
                }`}
              >
                <Scissors className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Construction &amp; Seams</span>
              </button>
            </div>

            {/* Tab Panels */}
            {activeTab === "pom" ? (
              <div
                id="panel-pom"
                role="tabpanel"
                tabIndex={0}
                aria-labelledby="tab-pom"
                className="overflow-x-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-inset"
              >
                <table className="w-full min-w-[500px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.02] font-mono text-[10px] uppercase tracking-[0.16em] text-accent-cyan/90">
                      <th scope="col" className="py-2.5 pl-4 pr-2 font-medium">
                        Code
                      </th>
                      <th scope="col" className="py-2.5 px-2 font-medium">
                        Point of Measure
                      </th>
                      <th
                        scope="col"
                        className="py-2.5 px-2 text-right font-medium"
                      >
                        S
                      </th>
                      <th
                        scope="col"
                        className="py-2.5 px-2 text-right font-medium"
                      >
                        M
                      </th>
                      <th
                        scope="col"
                        className="py-2.5 px-2 text-right font-medium"
                      >
                        L
                      </th>
                      <th
                        scope="col"
                        className="py-2.5 pl-2 pr-4 text-right font-medium"
                      >
                        Tol.
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-xs">
                    {techPack.measurements.map((row) => (
                      <tr
                        key={row.code}
                        className="hover:bg-accent-cyan/[0.04] transition-colors"
                      >
                        <td className="py-2.5 pl-4 pr-2 font-mono text-[11px] text-accent-cyan whitespace-nowrap">
                          {row.code}
                        </td>
                        <td className="py-2.5 px-2 text-ivory/90">
                          {row.pointOfMeasure}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono tabular-nums text-ivory/85">
                          {row.s}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono tabular-nums text-ivory font-medium">
                          {row.m}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono tabular-nums text-ivory/85">
                          {row.l}
                        </td>
                        <td className="py-2.5 pl-2 pr-4 text-right font-mono tabular-nums text-muted whitespace-nowrap">
                          {row.tolerance}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div
                id="panel-construction"
                role="tabpanel"
                tabIndex={0}
                aria-labelledby="tab-construction"
                className="overflow-x-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-inset"
              >
                <table className="w-full min-w-[560px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.02] font-mono text-[10px] uppercase tracking-[0.16em] text-accent-cyan/90">
                      <th scope="col" className="py-2.5 pl-4 pr-2 font-medium">
                        ISO Code
                      </th>
                      <th scope="col" className="py-2.5 px-2 font-medium">
                        Zone
                      </th>
                      <th scope="col" className="py-2.5 px-2 font-medium">
                        Seam Type
                      </th>
                      <th scope="col" className="py-2.5 px-2 font-medium">
                        SPI
                      </th>
                      <th scope="col" className="py-2.5 px-2 font-medium">
                        SA
                      </th>
                      <th scope="col" className="py-2.5 pl-2 pr-4 font-medium">
                        Note
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-xs">
                    {techPack.constructionCallouts.map((callout) => (
                      <tr
                        key={callout.id}
                        className="hover:bg-accent-cyan/[0.04] transition-colors align-top"
                      >
                        <td className="py-2.5 pl-4 pr-2 font-mono text-[11px] text-accent-cyan whitespace-nowrap">
                          {callout.isoCode}
                        </td>
                        <td className="py-2.5 px-2 font-medium text-ivory whitespace-nowrap">
                          {callout.zone}
                        </td>
                        <td className="py-2.5 px-2 text-ivory/85">
                          {callout.seamType}
                        </td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-ivory/85 whitespace-nowrap">
                          {callout.spi}
                        </td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-ivory/85 whitespace-nowrap">
                          {callout.seamAllowance}
                        </td>
                        <td className="py-2.5 pl-2 pr-4 text-ivory/75 leading-relaxed">
                          {callout.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
