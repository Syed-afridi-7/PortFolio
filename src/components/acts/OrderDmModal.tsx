"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { INIS_CRAFT, type CraftCollection } from "@/data/portfolio";
import { formatOrderDmMessage } from "@/lib/scrollSync";

export interface OrderDmModalProps {
  isOpen: boolean;
  initialCollectionId?: string;
  initialVariant?: string;
  onClose: () => void;
}

type CopyStatus = "idle" | "copied" | "error";

function resolveCollection(collectionId?: string): CraftCollection {
  return (
    INIS_CRAFT.collections.find((c) => c.id === collectionId) ??
    INIS_CRAFT.collections[0]
  );
}

function resolveVariant(
  collection: CraftCollection,
  preferredVariant?: string
): string {
  if (preferredVariant && collection.variants.includes(preferredVariant)) {
    return preferredVariant;
  }
  return collection.variants[0] ?? "";
}

async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  const textarea = document.createElement("textarea");
  try {
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    if (textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
  }
}

export function OrderDmModal({
  isOpen,
  initialCollectionId,
  initialVariant,
  onClose,
}: OrderDmModalProps) {
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>(
    () => resolveCollection(initialCollectionId).id
  );
  const [selectedVariant, setSelectedVariant] = useState<string>(() => {
    const col = resolveCollection(initialCollectionId);
    return resolveVariant(col, initialVariant);
  });
  const [selectedPalette, setSelectedPalette] = useState<string>(
    INIS_CRAFT.colorPalettePresets[1]?.name ??
      INIS_CRAFT.colorPalettePresets[0]?.name ??
      ""
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [customNotes, setCustomNotes] = useState<string>("");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  // Clear pending copy timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Sync incoming selection props whenever the modal opens or target changes
  useEffect(() => {
    if (!isOpen) return;
    const col = resolveCollection(initialCollectionId);
    const variant = resolveVariant(col, initialVariant);
    setSelectedCollectionId(col.id);
    setSelectedVariant(variant);
    if (col.id === "plush-heart-cases") {
      setSelectedPalette("Cocoa & Cream");
    }
    setCopyStatus("idle");
  }, [isOpen, initialCollectionId, initialVariant]);

  // Body scroll lock, focus management, Escape & Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !modalRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !modalRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, [isOpen, onClose]);

  const activeCollection = useMemo(
    () => resolveCollection(selectedCollectionId),
    [selectedCollectionId]
  );

  const dmMessage = useMemo(
    () =>
      formatOrderDmMessage({
        collection: activeCollection.name,
        variant: selectedVariant,
        palette: selectedPalette,
        quantity,
        customNotes,
      }),
    [
      activeCollection.name,
      selectedVariant,
      selectedPalette,
      quantity,
      customNotes,
    ]
  );

  if (!isOpen) return null;

  const resetCopyStatus = () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setCopyStatus("idle");
  };

  const handleSelectCollection = (collection: CraftCollection) => {
    setSelectedCollectionId(collection.id);
    if (!collection.variants.includes(selectedVariant)) {
      setSelectedVariant(collection.variants[0] ?? "");
    }
    resetCopyStatus();
  };

  const handleCopyMessage = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    const ok = await copyTextSafely(dmMessage);
    setCopyStatus(ok ? "copied" : "error");
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
      copyTimerRef.current = null;
    }, 2600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-dm-modal-title"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-obsidian/80 backdrop-blur-md"
      />

      {/* Modal Surface */}
      <div
        ref={modalRef}
        data-lenis-prevent=""
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-accent-blush/30 bg-[#0B0A0F]/95 p-6 text-ivory shadow-2xl sm:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-blush">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{`${INIS_CRAFT.brandName} // ${INIS_CRAFT.handle}`}</span>
            </div>
            <h3
              id="order-dm-modal-title"
              className="mt-1.5 font-display text-3xl font-semibold text-ivory"
            >
              Custom Order DM Builder
            </h3>
            <p className="mt-1 text-xs text-muted">
              Configure your handcrafted piece, copy the formatted inquiry, and
              send it directly on Instagram.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close custom order builder"
            className="rounded-full border border-white/15 bg-white/5 p-2 text-muted transition-colors hover:border-accent-blush/50 hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Form Steps */}
        <div className="mt-6 space-y-6">
          {/* Step 1: Collection */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blush">
              01 {"//"} Choose Collection
            </p>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {INIS_CRAFT.collections.map((collection) => {
                const isSelected = collection.id === activeCollection.id;
                return (
                  <button
                    key={collection.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectCollection(collection)}
                    className={`rounded-2xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush ${
                      isSelected
                        ? "border-accent-blush bg-accent-blush/15 text-ivory shadow-[0_0_0_1px_rgba(244,167,185,0.35)]"
                        : "border-white/10 bg-white/[0.03] text-ivory/80 hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-accent-blush/90">
                      {collection.badge}
                    </span>
                    <span className="mt-1 block text-sm font-semibold leading-snug">
                      {collection.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Variant */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blush">
              02 {"//"} Choose Design Variant
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeCollection.variants.map((variant) => {
                const isSelected = variant === selectedVariant;
                return (
                  <button
                    key={variant}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedVariant(variant);
                      resetCopyStatus();
                    }}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush ${
                      isSelected
                        ? "border-accent-blush bg-accent-blush text-obsidian"
                        : "border-white/15 bg-white/5 text-ivory/85 hover:border-accent-blush/60"
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Color Palette */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blush">
              03 {"//"} Color Palette Preset
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {INIS_CRAFT.colorPalettePresets.map((preset) => {
                const isSelected = preset.name === selectedPalette;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedPalette(preset.name);
                      resetCopyStatus();
                    }}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush ${
                      isSelected
                        ? "border-accent-blush bg-accent-blush/15 text-ivory"
                        : "border-white/15 bg-white/5 text-ivory/80 hover:border-white/30"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white/25"
                      style={{ backgroundColor: preset.hex }}
                      aria-hidden="true"
                    />
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Quantity & Custom Notes */}
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <label
                htmlFor="order-quantity-display"
                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blush"
              >
                04 {"//"} Quantity
              </label>
              <div className="mt-2.5 inline-flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3 py-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuantity((q) => Math.max(1, q - 1));
                    resetCopyStatus();
                  }}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="rounded-lg p-1 text-ivory/80 transition-colors hover:bg-white/10 disabled:opacity-35"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  id="order-quantity-display"
                  className="font-mono text-sm font-medium text-ivory"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setQuantity((q) => Math.min(10, q + 1));
                    resetCopyStatus();
                  }}
                  disabled={quantity >= 10}
                  aria-label="Increase quantity"
                  className="rounded-lg p-1 text-ivory/80 transition-colors hover:bg-white/10 disabled:opacity-35"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="sm:col-span-8">
              <label
                htmlFor="order-custom-notes"
                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blush"
              >
                Custom Note (Optional)
              </label>
              <input
                id="order-custom-notes"
                type="text"
                maxLength={240}
                value={customNotes}
                onChange={(e) => {
                  setCustomNotes(e.target.value);
                  resetCopyStatus();
                }}
                placeholder="e.g., iPhone 15 Pro, gift card note, or keychain initials"
                className="mt-2.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-ivory placeholder:text-muted focus:border-accent-blush focus:outline-none focus:ring-1 focus:ring-accent-blush"
              />
            </div>
          </div>

          {/* Step 5: Live DM Message Preview */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blush">
                05 {"//"} Live Instagram DM Preview
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-crimson/50 bg-accent-crimson/20 px-3 py-0.5 font-mono text-[10px] text-ivory/90">
                <ShieldCheck
                  className="h-3 w-3 text-accent-blush"
                  aria-hidden="true"
                />
                {INIS_CRAFT.orderNotice}
              </span>
            </div>

            <pre className="mt-2.5 whitespace-pre-wrap rounded-2xl border border-white/10 bg-obsidian/90 p-4 font-mono text-xs leading-relaxed text-ivory/90">
              {dmMessage}
            </pre>
          </div>
        </div>

        {copyStatus === "error" && (
          <p
            role="status"
            aria-live="polite"
            className="mt-4 inline-flex items-center gap-1.5 text-xs text-accent-blush"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Clipboard access was blocked. Please select and copy the preview
              text above manually.
            </span>
          </p>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-accent-blush/35 bg-gradient-to-r from-accent-crimson to-[#7D1428] px-6 py-3 text-sm font-semibold text-ivory transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush"
          >
            {copyStatus === "copied" ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy DM Message</span>
              </>
            )}
          </button>

          <a
            href={INIS_CRAFT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-accent-blush/35 bg-white/5 px-5 py-3 text-sm font-medium text-ivory transition-colors hover:border-accent-blush hover:bg-accent-blush/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blush"
          >
            <Instagram
              className="h-4 w-4 text-accent-blush"
              aria-hidden="true"
            />
            <span>Open {INIS_CRAFT.handle} on Instagram</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
