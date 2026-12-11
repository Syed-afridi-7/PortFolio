"use client";

import {
  ArrowUpRight,
  Flower2,
  Heart,
  Instagram,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { INIS_CRAFT, type CraftCollection } from "@/data/portfolio";

export interface CraftStoreActProps {
  onOpenDmBuilder: (
    initialCollectionId?: string,
    initialVariant?: string
  ) => void;
}

const COLLECTION_DOT_CLASS: Record<CraftCollection["accentToken"], string> = {
  blush: "bg-accent-blush",
  crimson: "bg-accent-crimson",
  magenta: "bg-accent-magenta",
  cobalt: "bg-accent-cobalt",
  cyan: "bg-accent-cyan",
};

export function CraftStoreAct({ onOpenDmBuilder }: CraftStoreActProps) {
  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      {/* Warm obsidian scrim: full-width readable on mobile, left-edge only on desktop so right-side 3D florals stay unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-obsidian/80 lg:w-[58%] lg:bg-transparent lg:bg-gradient-to-r lg:from-obsidian/90 lg:via-obsidian/65 lg:to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="w-full lg:w-[46%] lg:max-w-[640px]">
          {/* Chapter & Brand Header */}
          <div data-reveal="" className="opacity-100">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-accent-blush/30 bg-accent-blush/10 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-blush" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-blush">
                04 Craft {"//"} Tactile Bloom &amp; Chenille
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2
                id="craft-heading"
                className="font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl"
              >
                {INIS_CRAFT.brandName}
              </h2>
              <a
                href={INIS_CRAFT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs tracking-wider text-accent-blush transition-colors hover:text-ivory"
              >
                <span>{INIS_CRAFT.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-2 font-display text-2xl italic tracking-wide text-accent-blush sm:text-[26px]">
              {INIS_CRAFT.tagline}
            </p>

            {/* Order Policy Pill */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent-crimson/45 bg-accent-crimson/20 px-4 py-1.5 text-xs font-medium text-ivory/95 backdrop-blur-md">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-accent-blush"
                aria-hidden="true"
              />
              <span className="font-mono tracking-wide">
                {INIS_CRAFT.orderNotice}
              </span>
            </div>
          </div>

          {/* 3 Signature Chenille / Craft Collections */}
          <div className="mt-8 space-y-4">
            {INIS_CRAFT.collections.map((collection, idx) => (
              <article
                key={collection.id}
                data-reveal=""
                className="glass-card group rounded-2xl border-accent-blush/20 bg-obsidian/70 p-5 opacity-100 transition-all duration-300 hover:border-accent-blush/45 hover:bg-obsidian/80"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${COLLECTION_DOT_CLASS[collection.accentToken]}`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blush/90">
                        {`0${idx + 1} // ${collection.badge}`}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-ivory">
                      {collection.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenDmBuilder(collection.id, collection.variants[0])
                    }
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent-blush/35 bg-accent-blush/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-accent-blush transition-colors hover:border-accent-blush hover:bg-accent-blush hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush"
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Order</span>
                  </button>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                  {collection.description}
                </p>

                {/* Interactive Variant Pills */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <Flower2 className="h-3 w-3 text-accent-blush" aria-hidden="true" />
                    Variants:
                  </span>
                  {collection.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => onOpenDmBuilder(collection.id, variant)}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-ivory/90 transition-all hover:border-accent-blush/70 hover:bg-accent-blush/20 hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush"
                      title={`Build DM order for ${collection.name} — ${variant}`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Primary & Secondary CTAs */}
          <div
            data-reveal=""
            className="mt-7 flex flex-wrap items-center gap-3.5 opacity-100"
          >
            <button
              type="button"
              onClick={() => onOpenDmBuilder()}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-accent-blush/35 bg-gradient-to-r from-accent-crimson to-[#7D1428] px-6 py-3.5 text-sm font-semibold tracking-wide text-ivory shadow-[0_10px_30px_-10px_rgba(158,27,50,0.55)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Build a Custom Order DM</span>
              <Heart className="h-3.5 w-3.5 text-ivory/90" aria-hidden="true" />
            </button>

            <a
              href={INIS_CRAFT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-accent-blush/35 bg-obsidian/70 px-5 py-3.5 text-sm font-medium text-ivory backdrop-blur-md transition-colors hover:border-accent-blush hover:bg-accent-blush/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush"
            >
              <Instagram
                className="h-4 w-4 text-accent-blush"
                aria-hidden="true"
              />
              <span>Visit {INIS_CRAFT.handle}</span>
              <ArrowUpRight
                className="h-4 w-4 text-muted"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
